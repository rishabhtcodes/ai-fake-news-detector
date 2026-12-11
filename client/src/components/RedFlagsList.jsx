import { Flag, ShieldCheck } from 'lucide-react'

export default function RedFlagsList({ redFlags = [] }) {
  return (
    <div>
      <h3 className="mb-2.5 text-xs font-medium uppercase tracking-wider text-zinc-400">
        Detected Red Flags
      </h3>
      {redFlags.length === 0 ? (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2.5 text-xs font-medium text-emerald-400">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>No major manipulation or clickbait flags detected.</span>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {redFlags.map((flag, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-300"
            >
              <Flag className="h-3 w-3 shrink-0 text-rose-400" />
              <span>{flag}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
