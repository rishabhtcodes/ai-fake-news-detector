import { Loader2 } from 'lucide-react'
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

  const trimmedContent = content.trim()
  const wordCount = trimmedContent ? trimmedContent.split(/\s+/).length : 0
  const charCount = content.length

  return (
    <form
      onSubmit={onSubmit}
      className="overflow-hidden rounded-xl border border-zinc-800/80 bg-[#111114]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 px-4 py-3">
        <SampleSelector onSelect={onSelectSample} />
        <span className="font-mono text-[11px] tabular-nums text-zinc-500">
          {wordCount} words · {charCount.toLocaleString()} chars
        </span>
      </div>

      <div className="divide-y divide-zinc-800/80">
        <input
          id="headline"
          type="text"
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          placeholder="Article headline..."
          required
          disabled={loading}
          className="w-full bg-transparent px-4 py-3.5 text-base font-medium text-zinc-100 placeholder:text-zinc-600 focus:outline-none disabled:opacity-60"
        />
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste the full article text or excerpt to evaluate factual credibility, bias, and manipulation signals..."
          required
          disabled={loading}
          className="min-h-[200px] w-full resize-y bg-transparent px-4 py-3.5 text-sm leading-relaxed text-zinc-200 placeholder:text-zinc-600 focus:outline-none disabled:opacity-60"
        />
      </div>

      <div className="flex items-center justify-between border-t border-zinc-800/80 bg-[#0d0d10] px-4 py-3">
        <button
          type="button"
          onClick={handleClear}
          disabled={loading || (!headline && !content)}
          className="text-xs font-medium text-zinc-400 transition hover:text-zinc-200 disabled:pointer-events-none disabled:opacity-40"
        >
          Clear
        </button>

        <button
          type="submit"
          disabled={loading || !headline.trim() || !content.trim()}
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{loading ? 'Verifying...' : 'Run Verification'}</span>
        </button>
      </div>
    </form>
  )
}
