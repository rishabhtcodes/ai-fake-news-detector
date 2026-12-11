import { SAMPLE_ARTICLES } from '../api'

const PRESET_LABELS = {
  'Likely Fake': 'Fake Example',
  'Likely Real': 'Real Example',
  Misleading: 'Misleading Example',
}

export default function SampleSelector({ onSelect }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
        PRESETS
      </span>
      {SAMPLE_ARTICLES.map((sample) => (
        <button
          key={sample.label}
          type="button"
          onClick={() => onSelect(sample)}
          className="rounded-md border border-zinc-800 bg-zinc-900/60 px-2.5 py-1 text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-white"
        >
          {PRESET_LABELS[sample.label] || sample.label}
        </button>
      ))}
    </div>
  )
}
