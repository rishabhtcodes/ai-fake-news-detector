const API_BASE =
  import.meta.env.VITE_API_URL ||
  'https://ai-fake-news-detector-api.rishabhtcodes.workers.dev'

export function getSessionId() {
  let id = localStorage.getItem('fnd_session_id')
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem('fnd_session_id', id)
  }
  return id
}

export async function checkHealth() {
  try {
    const res = await fetch(`${API_BASE}/api/health`)
    return res.ok
  } catch {
    return false
  }
}

export async function analyzeNews(headline, content) {
  const res = await fetch(`${API_BASE}/api/check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sessionId: getSessionId(),
      headline,
      content,
    }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Failed to analyze news')
  return data
}

export async function fetchHistory() {
  const params = new URLSearchParams({ sessionId: getSessionId() })
  const res = await fetch(`${API_BASE}/api/history?${params.toString()}`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Failed to load history')
  return data
}

export const SAMPLE_ARTICLES = [
  {
    label: 'Likely Fake',
    headline: 'SHOCKING: Scientists Confirm Drinking 5L of Salt Water Daily Cures All Aging!',
    content:
      'A secret leaked study from an unnamed underground lab proves that big pharma has been hiding this miracle cure for decades. Doctors are furious! Share this before the government deletes it from the internet forever.',
  },
  {
    label: 'Likely Real',
    headline: 'ISRO Completes Final Ground Test for Upcoming Earth Observation Satellite',
    content:
      'The Indian Space Research Organisation announced on Tuesday that its upcoming earth observation satellite has cleared thermal vacuum and vibration tests at the U R Rao Satellite Centre in Bengaluru. Launch is scheduled for next quarter aboard a PSLV vehicle.',
  },
  {
    label: 'Misleading',
    headline: 'New Tax Law Will Take 50% of Every Citizen Bank Account Next Month',
    content:
      'Under a proposed amendment currently being debated in committee, capital gains above a high threshold could face adjusted brackets. Critics argue the headline figure misrepresents how marginal tax rates apply to average savers.',
  },
]
