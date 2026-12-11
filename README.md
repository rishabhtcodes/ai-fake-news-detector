# VeriScan AI — Fake News Detector

VeriScan AI is an AI-powered fake news, misinformation, and bias detection web application. It analyzes news headlines and article content to produce a credibility verdict (`Real`, `Fake`, or `Misleading`), confidence and bias intensity scores, detected manipulation red flags, and detailed AI reasoning, alongside session-scoped history and interactive analytics.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS v4, Lucide React, Recharts
- **Backend:** Cloudflare Workers, Hono, Cloudflare D1 (SQLite)
- **AI Inference:** Groq with Gemini Flash fallback

## Live API Endpoint

```
https://ai-fake-news-detector-api.rishabhtcodes.workers.dev
```

- `GET /api/health` — Health check
- `POST /api/check` — Analyze an article (`{ sessionId, headline, content }`)
- `GET /api/history?sessionId=<id>` — Fetch session history and verdict stats

## Local Development

### Frontend

```bash
cd client
npm install
npm run dev
```

To point the frontend at a custom API URL, set `VITE_API_URL` in `client/.env`:

```env
VITE_API_URL=https://ai-fake-news-detector-api.rishabhtcodes.workers.dev
```

### Production Build

```bash
cd client
npm run build
```

## Deployment (Cloudflare Pages)

1. Connect the repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. Set **Production branch** to `project-2-fake-news-detector`.
3. Set **Root directory** to `client`.
4. Set **Build command** to `npm run build` and **Output directory** to `dist`.
