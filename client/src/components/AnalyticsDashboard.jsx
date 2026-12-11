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

const VERDICT_COLORS = {
  Real: '#10b981',
  Fake: '#f43f5e',
  Misleading: '#f59e0b',
}

export default function AnalyticsDashboard({ history = [], stats = [] }) {
  if (history.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-800/80 bg-[#111114] px-6 py-16 text-center">
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
          NO TELEMETRY DATA
        </p>
        <p className="mt-2 text-sm text-zinc-500">
          Run at least one verification in the Analyzer tab to populate verdict distributions and bias trends.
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
        <div className="rounded-xl border border-zinc-800/80 bg-[#111114] p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            TOTAL CHECKS
          </div>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-zinc-100">
            {totalChecks}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-[#111114] p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            FLAGGED RATE
          </div>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-zinc-100">
            {flaggedRate}%
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-[#111114] p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            AVG CONFIDENCE
          </div>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-zinc-100">
            {avgConfidence}%
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800/80 bg-[#111114] p-5">
          <h3 className="mb-4 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            VERDICT DISTRIBUTION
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
                    backgroundColor: '#111114',
                    border: '1px solid #27272a',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#f4f4f5',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex justify-center gap-4 font-mono text-[11px] text-zinc-400">
            {pieData.map((entry) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: VERDICT_COLORS[entry.name] || '#71717a' }}
                />
                <span>
                  {entry.name} ({entry.value})
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-[#111114] p-5">
          <h3 className="mb-4 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            CONFIDENCE VS BIAS
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis
                  dataKey="name"
                  stroke="#71717a"
                  tick={{ fill: '#71717a', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                />
                <YAxis
                  stroke="#71717a"
                  domain={[0, 100]}
                  tick={{ fill: '#71717a', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111114',
                    border: '1px solid #27272a',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#f4f4f5',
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
