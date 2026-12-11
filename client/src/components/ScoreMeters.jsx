export default function ScoreMeters({ confidence = 0, biasScore = 0 }) {
  const clampedConfidence = Math.min(100, Math.max(0, Math.round(confidence)))
  const clampedBias = Math.min(100, Math.max(0, Math.round(biasScore)))

  const getBiasColor = (score) => {
    if (score < 35) return 'bg-emerald-500'
    if (score <= 70) return 'bg-amber-500'
    return 'bg-rose-500'
  }

  const getBiasTextColor = (score) => {
    if (score < 35) return 'text-emerald-400'
    if (score <= 70) return 'text-amber-400'
    return 'text-rose-400'
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3.5">
        <div className="mb-2 flex items-center justify-between text-xs font-medium">
          <span className="text-zinc-400">AI Confidence</span>
          <span className="text-emerald-400">{clampedConfidence}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${clampedConfidence}%` }}
          />
        </div>
      </div>

      <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3.5">
        <div className="mb-2 flex items-center justify-between text-xs font-medium">
          <span className="text-zinc-400">Bias Intensity</span>
          <span className={getBiasTextColor(clampedBias)}>{clampedBias}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${getBiasColor(clampedBias)}`}
            style={{ width: `${clampedBias}%` }}
          />
        </div>
      </div>
    </div>
  )
}
