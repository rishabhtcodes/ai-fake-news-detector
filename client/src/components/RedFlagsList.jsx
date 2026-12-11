export default function RedFlagsList({ redFlags = [] }) {
  return (
    <div>
      <h3 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
        DETECTED SIGNALS
      </h3>
      {redFlags.length === 0 ? (
        <div className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>No major manipulation or clickbait signals detected.</span>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {redFlags.map((flag, index) => (
            <span
              key={index}
              className="flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-300"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
              <span>{flag}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
