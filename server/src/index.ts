import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
  DB: D1Database
  GROQ_API_KEY: string
  GEMINI_API_KEY: string
}

type AnalysisResult = {
  verdict: 'Real' | 'Fake' | 'Misleading'
  confidence: number
  biasScore: number
  redFlags: string[]
  reasoning: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('/*', cors())

const SYSTEM_PROMPT = `You are a strict fact-checking and media literacy engine. Analyze the provided news headline and content for credibility, sensationalism, logical fallacies, missing sources, and bias.
Return ONLY valid JSON with this exact structure:
{
  "verdict": "Real" | "Fake" | "Misleading",
  "confidence": number (0 to 100),
  "biasScore": number (0 to 100, where 0 is neutral and 100 is heavily biased),
  "redFlags": string[],
  "reasoning": string
}`

async function analyzeWithGroq(apiKey: string, userText: string): Promise<AnalysisResult> {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      response_format: { type: 'json_object' },
      temperature: 0.2,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userText },
      ],
    }),
  })

  if (!res.ok) throw new Error(`Groq error: ${res.status}`)
  const data = (await res.json()) as any
  return JSON.parse(data.choices[0].message.content)
}

async function analyzeWithGemini(apiKey: string, userText: string): Promise<AnalysisResult> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${SYSTEM_PROMPT}\n\n${userText}` }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
      }),
    }
  )

  if (!res.ok) {
    const errData = (await res.json().catch(() => ({}))) as any
    throw new Error(`Gemini error: ${res.status} ${errData?.error?.message || ''}`.trim())
  }
  const data = (await res.json()) as any
  return JSON.parse(data.candidates[0].content.parts[0].text)
}

app.get('/api/health', (c) => c.json({ status: 'ok' }))

app.post('/api/check', async (c) => {
  try {
    const { sessionId, headline, content } = await c.req.json()
    if (!sessionId || !content?.trim()) {
      return c.json({ error: 'sessionId and content are required' }, 400)
    }

    const cleanHeadline = (headline?.trim() || content.trim().slice(0, 80)) as string
    const promptInput = `Headline: ${cleanHeadline}\n\nContent:\n${content.trim()}`

    let result: AnalysisResult
    try {
      result = await analyzeWithGroq(c.env.GROQ_API_KEY, promptInput)
    } catch {
      result = await analyzeWithGemini(c.env.GEMINI_API_KEY, promptInput)
    }

    const id = crypto.randomUUID()
    await c.env.DB.prepare(
      `INSERT INTO checks (id, session_id, headline, content, verdict, confidence, bias_score, red_flags, reasoning)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id,
        sessionId,
        cleanHeadline,
        content.trim(),
        result.verdict,
        Math.round(result.confidence),
        Math.round(result.biasScore),
        JSON.stringify(result.redFlags || []),
        result.reasoning
      )
      .run()

    return c.json({
      id,
      headline: cleanHeadline,
      verdict: result.verdict,
      confidence: Math.round(result.confidence),
      biasScore: Math.round(result.biasScore),
      redFlags: result.redFlags || [],
      reasoning: result.reasoning,
      createdAt: new Date().toISOString(),
    })
  } catch (err: any) {
    return c.json({ error: err.message || 'Analysis failed' }, 500)
  }
})

app.get('/api/history', async (c) => {
  const sessionId = c.req.query('sessionId')
  if (!sessionId) return c.json({ history: [], stats: [] })

  const { results } = await c.env.DB.prepare(
    `SELECT id, headline, verdict, confidence, bias_score, red_flags, reasoning, created_at
     FROM checks WHERE session_id = ? ORDER BY created_at DESC LIMIT 15`
  )
    .bind(sessionId)
    .all()

  const { results: stats } = await c.env.DB.prepare(
    `SELECT verdict, COUNT(*) as count FROM checks WHERE session_id = ? GROUP BY verdict`
  )
    .bind(sessionId)
    .all()

  const history = results.map((row: any) => ({
    id: row.id,
    headline: row.headline,
    verdict: row.verdict,
    confidence: row.confidence,
    biasScore: row.bias_score,
    redFlags: JSON.parse(row.red_flags || '[]'),
    reasoning: row.reasoning,
    createdAt: row.created_at,
  }))

  return c.json({ history, stats })
})

export default app