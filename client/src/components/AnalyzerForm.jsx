import { Loader2, SearchCheck, RotateCcw } from 'lucide-react'
import SampleSelector from './SampleSelector'

export default function AnalyzerForm({
  headline,
  setHeadline,
  content,
  setContent,
  loading,
  onSubmit,
  onSelectSample,
}) {
  const handleClear = () => {
    setHeadline('')
    setContent('')
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 shadow-lg"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <SampleSelector onSelect={onSelectSample} />
        {(headline || content) && (
          <button
            type="button"
            onClick={handleClear}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200 disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="headline"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-400"
          >
            Article Headline
          </label>
          <input
            id="headline"
            type="text"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="Paste the news headline here..."
            required
            disabled={loading}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-60"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="content"
              className="block text-xs font-medium uppercase tracking-wider text-zinc-400"
            >
              Article Content
            </label>
            <span className="text-xs text-zinc-500">
              {content.length.toLocaleString()} chars
            </span>
          </div>
          <textarea
            id="content"
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste the full article text or excerpt to analyze for misinformation, clickbait, and bias..."
            required
            disabled={loading}
            className="w-full resize-y rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-60"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !headline.trim() || !content.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Analyzing Article...</span>
            </>
          ) : (
            <>
              <SearchCheck className="h-4 w-4" />
              <span>Analyze Credibility</span>
            </>
          )}
        </button>
      </div>
    </form>
  )
}
