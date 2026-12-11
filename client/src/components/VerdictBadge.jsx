const VERDICT_CONFIG = {
  Real: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  Fake: 'text-rose-400 bg-rose-500/10 border-rose-500/25',
  Misleading: 'text-amber-400 bg-amber-500/10 border-amber-500/25',
}

export default function VerdictBadge({ verdict }) {
  const classes = VERDICT_CONFIG[verdict] || VERDICT_CONFIG.Misleading

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider ${classes}`}
    >
      {verdict}
    </span>
  )
}
