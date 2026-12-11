import { History, Inbox } from 'lucide-react'
import VerdictBadge from './VerdictBadge'

export default function HistorySidebar({ history = [], selectedId, onSelect }) {
  return (
    <aside className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 shadow-lg">
      <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-zinc-400" />
          <h2 className="text-sm font-semibold text-zinc-100">Recent Checks</h2>
        </div>
        <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-400">
          {history.length}
        </span>
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-500">
            <Inbox className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-zinc-400">No checks yet</p>
          <p className="mt-1 text-xs text-zinc-500">
            Analyzed articles from this session will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
          {history.map((item) => {
            const isSelected = item.id === selectedId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item)}
                className={`w-full rounded-lg border p-3 text-left transition-colors ${
                  isSelected
                    ? 'border-emerald-500/40 bg-zinc-800/80'
                    : 'border-zinc-800 bg-zinc-950/60 hover:border-zinc-700 hover:bg-zinc-900'
                }`}
              >
                <p className="line-clamp-2 text-xs font-medium leading-relaxed text-zinc-200">
                  {item.headline}
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <VerdictBadge verdict={item.verdict} size="sm" />
                  <span className="text-xs font-medium text-zinc-400">
                    {Math.round(item.confidence)}% conf.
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
