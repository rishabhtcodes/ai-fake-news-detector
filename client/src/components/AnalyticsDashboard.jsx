import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'
import { BarChart3, ShieldAlert, CheckCircle2, Activity } from 'lucide-react'

const VERDICT_COLORS = {
  Real: '#10b981',
  Fake: '#f43f5e',
  Misleading: '#f59e0b',
}

export default function AnalyticsDashboard({ history = [], stats = [] }) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/70 py-16 text-center shadow-lg">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-500">
          <BarChart3 className="h-6 w-6" />
        </div>
        <h3 className="text-base font-semibold text-zinc-200">No Analytics Data Yet</h3>
        <p className="mt-1 max-w-sm text-sm text-zinc-500">
          Run at least one credibility check in the Analyzer tab to unlock verdict distributions and bias trends.
        </p>
      </div>
    )
  }

  const totalChecks = history.length
  const flaggedCount = history.filter(
    (item) => item.verdict === 'Fake' || item.verdict === 'Misleading'
  ).length
  const flaggedRate = Math.round((flaggedCount / totalChecks) * 100)
  const avgConfidence = Math.round(
    history.reduce((sum, item) => sum + (item.confidence || 0), 0) / totalChecks
  )

  const pieData =
    stats.length > 0
      ? stats.map((s) => ({ name: s.verdict, value: s.count }))
      : ['Real', 'Fake', 'Misleading']
          .map((verdict) => ({
            name: verdict,
            value: history.filter((h) => h.verdict === verdict).length,
          }))
          .filter((d) => d.value > 0)

  const barData = history
    .slice(0, 8)
    .reverse()
    .map((item, idx) => ({
      name: `#${idx + 1}`,
      Confidence: Math.round(item.confidence || 0),
      Bias: Math.round(item.biasScore || 0),
    }))

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 shadow-lg">
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-zinc-400">
            <span>Total Checks</span>
            <Activity className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 text-3xl font-bold text-zinc-100">{totalChecks}</p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 shadow-lg">
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-zinc-400">
            <span>Fake / Misleading Rate</span>
            <ShieldAlert className="h-4 w-4 text-rose-400" />
          </div>
          <p className="mt-2 text-3xl font-bold text-zinc-100">{flaggedRate}%</p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 shadow-lg">
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-zinc-400">
            <span>Avg Confidence</span>
            <CheckCircle2 className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-2 text-3xl font-bold text-zinc-100">{avgConfidence}%</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 shadow-lg">
          <h3 className="mb-4 text-sm font-semibold text-zinc-100">
            Verdict Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                >
                  {pieData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={VERDICT_COLORS[entry.name] || '#71717a'}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#09090b',
                    borderColor: '#27272a',
                    borderRadius: '0.5rem',
                    color: '#f4f4f5',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex justify-center gap-4 text-xs text-zinc-400">
            {pieData.map((entry) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: VERDICT_COLORS[entry.name] || '#71717a' }}
                />
                <span>
                  {entry.name} ({entry.value})
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 shadow-lg">
          <h3 className="mb-4 text-sm font-semibold text-zinc-100">
            Confidence vs Bias (Recent Checks)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="name" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#09090b',
                    borderColor: '#27272a',
                    borderRadius: '0.5rem',
                    color: '#f4f4f5',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="Confidence" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Bias" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
