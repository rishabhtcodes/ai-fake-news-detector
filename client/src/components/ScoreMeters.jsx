export default function ScoreMeters({ confidence = 0, biasScore = 0 }) {
  const clampedConfidence = Math.min(100, Math.max(0, Math.round(confidence)))
  const clampedBias = Math.min(100, Math.max(0, Math.round(biasScore)))

  const getBiasBarColor = (score) => {
    if (score < 35) return 'bg-emerald-500'
    if (score <= 70) return 'bg-amber-500'
    return 'bg-rose-500'
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="rounded-lg border border-zinc-800/70 bg-[#0c0c0f] p-3.5">
        <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          AI Confidence
        </div>
        <div className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-zinc-100">
          {clampedConfidence}%
        </div>
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${clampedConfidence}%` }}
          />
        </div>
      </div>

      <div className="rounded-lg border border-zinc-800/70 bg-[#0c0c0f] p-3.5">
        <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Bias Intensity
        </div>
        <div className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-zinc-100">
          {clampedBias}%
        </div>
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${getBiasBarColor(clampedBias)}`}
            style={{ width: `${clampedBias}%` }}
          />
        </div>
      </div>
    </div>
  )
}
