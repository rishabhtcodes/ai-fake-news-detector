import { useState, useEffect } from 'react'
import { AlertCircle, X } from 'lucide-react'
import { checkHealth, analyzeNews, fetchHistory } from './api'
import Navbar from './components/Navbar'
import AnalyzerForm from './components/AnalyzerForm'
import ResultCard from './components/ResultCard'
import HistorySidebar from './components/HistorySidebar'
import AnalyticsDashboard from './components/AnalyticsDashboard'

export default function App() {
  const [apiOnline, setApiOnline] = useState(false)
  const [activeTab, setActiveTab] = useState('analyzer')
  const [headline, setHeadline] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [stats, setStats] = useState([])

  useEffect(() => {
    checkHealth()
      .then(setApiOnline)
      .catch(() => setApiOnline(false))
    fetchHistory()
      .then((data) => {
        setHistory(data.history || [])
        setStats(data.stats || [])
        if (data.history?.length > 0) {
          setResult(data.history[0])
        }
      })
      .catch(() => {})
  }, [])

  const handleSelectSample = (sample) => {
    setHeadline(sample.headline)
    setContent(sample.content)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!headline.trim() || !content.trim()) return

    setLoading(true)
    setError('')
    try {
      const data = await analyzeNews(headline.trim(), content.trim())
      setResult(data)
      setHistory((prev) => [data, ...prev])
      setStats((prev) => {
        const existing = prev.find((s) => s.verdict === data.verdict)
        if (existing) {
          return prev.map((s) =>
            s.verdict === data.verdict ? { ...s, count: s.count + 1 } : s
          )
        }
        return [...prev, { verdict: data.verdict, count: 1 }]
      })
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#08080a] text-zinc-100">
      <Navbar
        apiOnline={apiOnline}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100">
            Verification Desk
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Evaluate headlines and articles for factual credibility, bias intensity, and manipulation signals.
          </p>
        </div>

        {error && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => setError('')}
              className="rounded p-1 text-rose-400 transition-colors hover:bg-rose-500/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {activeTab === 'analyzer' ? (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <AnalyzerForm
                headline={headline}
                setHeadline={setHeadline}
                content={content}
                setContent={setContent}
                loading={loading}
                onSubmit={handleSubmit}
                onSelectSample={handleSelectSample}
              />
              <ResultCard result={result} />
            </div>
            <div className="lg:col-span-4">
              <HistorySidebar
                history={history}
                selectedId={result?.id}
                onSelect={(item) => setResult(item)}
              />
            </div>
          </div>
        ) : (
          <AnalyticsDashboard history={history} stats={stats} />
        )}
      </main>
    </div>
  )
}
