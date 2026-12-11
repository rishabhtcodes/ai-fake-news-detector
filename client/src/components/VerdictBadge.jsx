import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react'

const VERDICT_CONFIG = {
  Real: {
    classes: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    Icon: CheckCircle2,
  },
  Fake: {
    classes: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
    Icon: XCircle,
  },
  Misleading: {
    classes: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    Icon: AlertTriangle,
  },
}

export default function VerdictBadge({ verdict, size = 'md' }) {
  const config = VERDICT_CONFIG[verdict] || VERDICT_CONFIG.Misleading
  const { classes, Icon } = config

  const sizeClasses =
    size === 'sm'
      ? 'px-2 py-0.5 text-xs gap-1'
      : 'px-3 py-1 text-sm gap-1.5'

  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'

  return (
    <span
      className={`inline-flex items-center rounded-full border font-semibold ${classes} ${sizeClasses}`}
    >
      <Icon className={iconSize} />
      <span>{verdict}</span>
    </span>
  )
}
