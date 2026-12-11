import VerdictBadge from './VerdictBadge'
import ScoreMeters from './ScoreMeters'
import RedFlagsList from './RedFlagsList'

function formatTimestamp(value) {
  if (!value) return 'JUST NOW'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'JUST NOW'
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function ResultCard({ result }) {
  if (!result) return null

  return (
    <div className="space-y-6 rounded-xl border border-zinc-800/80 bg-[#111114] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <VerdictBadge verdict={result.verdict} />
        <span className="font-mono text-[11px] uppercase tracking-wider tabular-nums text-zinc-500">
          {formatTimestamp(result.createdAt)}
        </span>
      </div>

      <h2 className="text-lg font-semibold leading-snug tracking-tight text-zinc-100">
        {result.headline}
      </h2>

      <ScoreMeters confidence={result.confidence} biasScore={result.biasScore} />

      <div>
        <h3 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          ANALYSIS SUMMARY
        </h3>
        <p className="text-sm leading-relaxed text-zinc-300">
          {result.reasoning}
        </p>
      </div>

      <RedFlagsList redFlags={result.redFlags} />
    </div>
  )
}
