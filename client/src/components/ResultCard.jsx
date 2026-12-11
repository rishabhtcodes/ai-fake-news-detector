import { BrainCircuit } from 'lucide-react'
import VerdictBadge from './VerdictBadge'
import ScoreMeters from './ScoreMeters'
import RedFlagsList from './RedFlagsList'

export default function ResultCard({ result }) {
  if (!result) return null

  return (
    <div className="space-y-5 rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 shadow-lg">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Analysis Result
          </span>
          <h2 className="text-base font-semibold leading-snug text-zinc-100">
            {result.headline}
          </h2>
        </div>
        <VerdictBadge verdict={result.verdict} />
      </div>

      <ScoreMeters confidence={result.confidence} biasScore={result.biasScore} />

      <RedFlagsList redFlags={result.redFlags} />

      <div>
        <h3 className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-zinc-400">
          <BrainCircuit className="h-3.5 w-3.5 text-zinc-500" />
          <span>AI Reasoning</span>
        </h3>
        <div className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-4 text-sm leading-relaxed text-zinc-300">
          {result.reasoning}
        </div>
      </div>
    </div>
  )
}
