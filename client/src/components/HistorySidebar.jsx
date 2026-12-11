const DOT_COLORS = {
  Real: 'bg-emerald-400',
  Fake: 'bg-rose-400',
  Misleading: 'bg-amber-400',
}

export default function HistorySidebar({ history = [], selectedId, onSelect }) {
  return (
    <aside className="overflow-hidden rounded-xl border border-zinc-800/80 bg-[#111114]">
      <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-3">
        <h2 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
          VERIFICATION LOG
        </h2>
        <span className="rounded bg-zinc-800/80 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-zinc-400">
          {history.length}
        </span>
      </div>

      {history.length === 0 ? (
        <div className="px-4 py-10 text-center font-mono text-xs leading-relaxed text-zinc-500">
          No records in this session. Submit an article to begin logging.
        </div>
      ) : (
        <div className="max-h-[600px] divide-y divide-zinc-800/60 overflow-y-auto">
          {history.map((item) => {
            const isSelected = item.id === selectedId
            const dotColor = DOT_COLORS[item.verdict] || 'bg-amber-400'
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item)}
                className={`w-full px-4 py-3 text-left transition-colors ${
                  isSelected
                    ? 'border-l-2 border-l-zinc-100 bg-zinc-900/80'
                    : 'hover:bg-zinc-900/40'
                }`}
              >
                <p className="line-clamp-2 text-sm font-medium leading-snug text-zinc-200">
                  {item.headline}
                </p>
                <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 uppercase tracking-wider">
                    <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                    {item.verdict}
                  </span>
                  <span className="tabular-nums text-zinc-500">
                    {Math.round(item.confidence)}%
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </aside>
  )
}
