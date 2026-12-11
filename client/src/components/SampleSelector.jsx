import { Sparkles } from 'lucide-react'
import { SAMPLE_ARTICLES } from '../api'

export default function SampleSelector({ onSelect }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400">
        <Sparkles className="h-3.5 w-3.5 text-zinc-500" />
        Try sample:
      </span>
      {SAMPLE_ARTICLES.map((sample) => (
        <button
          key={sample.label}
          type="button"
          onClick={() => onSelect(sample)}
          className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-100"
        >
          {sample.label}
        </button>
      ))}
    </div>
  )
}
