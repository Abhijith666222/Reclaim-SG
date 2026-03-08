import { useState } from 'react'
import {
  TrendingUp,
  ChevronDown,
  Leaf,
  DollarSign,
  Heart,
  Car,
  TreeDeciduous,
  Home,
} from 'lucide-react'
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  ReferenceLine,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  HERO_METRICS,
  REPORTING_PERIOD,
  DATE_RANGES,
  ENVIRONMENTAL_BREAKDOWN,
  ECONOMIC_BREAKDOWN,
  MONTHLY_TRENDS,
  STREAM_PERFORMANCE,
  TOP_EVENTS,
} from '../data/impactDashboardData'

const GREEN = '#22C55E'
const AMBER = '#F59E0B'
const BLUE = '#3B82F6'
const CYAN = '#4FD1C5'

export default function ImpactDashboardPage() {
  const [dateRange, setDateRange] = useState('12m')
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false)
  const currentRangeLabel = DATE_RANGES.find((r) => r.id === dateRange)?.label || 'Last 12 Months'

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-8">
      {/* Page header */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Platform Impact Dashboard</h1>
          <p className="mt-1 text-slate-400">Aggregated metrics across all registered events on ReClaim SG</p>
          <p className="mt-2 text-sm text-slate-500">
            Reporting period: {REPORTING_PERIOD.label} | {REPORTING_PERIOD.eventCount} events registered
          </p>
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={() => setDateDropdownOpen((o) => !o)}
            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200"
          >
            {currentRangeLabel} <ChevronDown className="h-4 w-4" />
          </button>
          {dateDropdownOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setDateDropdownOpen(false)} />
              <div className="absolute right-0 top-full z-20 mt-2 w-52 rounded-xl border border-white/10 bg-[#111827] py-2 shadow-xl">
                {DATE_RANGES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => { setDateRange(r.id); setDateDropdownOpen(false) }}
                    className={`w-full px-4 py-2 text-left text-sm ${dateRange === r.id ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-300 hover:bg-white/5'}`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Row 1: Hero metric cards */}
      <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {HERO_METRICS.map((m, i) => (
          <div
            key={i}
            className="rounded-xl border border-white/10 bg-[#111827]/80 p-6 shadow-lg"
            style={{ boxShadow: '0 0 0 1px rgba(79,209,197,0.08)' }}
          >
            <p className="text-sm font-medium text-slate-400">{m.title}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">{m.value}</span>
              {m.unit && <span className="text-slate-400">{m.unit}</span>}
            </div>
            <p className="mt-1 flex items-center gap-1 text-sm text-green-400">
              <TrendingUp className="h-4 w-4" /> {m.trend}
            </p>
            <p className="mt-2 text-xs text-slate-500">{m.subText}</p>
            {m.sparkline && (
              <div className="mt-3 h-10 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={m.sparkline.map((v, j) => ({ i: j, v }))}>
                    <Area type="monotone" dataKey="v" stroke={CYAN} fill={CYAN} fillOpacity={0.2} strokeWidth={1} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Row 2: Three pillars */}
      <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Environmental */}
        <div className="rounded-xl border border-white/10 bg-[#111827]/80 p-6" style={{ borderLeftWidth: 4, borderLeftColor: GREEN }}>
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Leaf className="h-5 w-5" style={{ color: GREEN }} /> Environmental Impact
          </h2>
          <p className="mt-2 text-2xl font-bold text-white">312.4 tonnes</p>
          <p className="text-sm text-slate-400">waste diverted from incineration</p>
          <p className="mt-1 text-xl font-semibold text-white">228.7 tonnes CO₂e</p>
          <p className="text-sm text-slate-400">emissions avoided</p>
          <div className="mt-4 space-y-2">
            {ENVIRONMENTAL_BREAKDOWN.map((row, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{row.label}</span>
                <span className="text-white">{row.tonnes} t ({row.pct}%)</span>
              </div>
            ))}
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-700">
            {ENVIRONMENTAL_BREAKDOWN.map((row, i) => (
              <span
                key={i}
                className="inline-block h-full"
                style={{ width: `${row.pct}%`, backgroundColor: [GREEN, BLUE, AMBER, '#14B8A6'][i] }}
              />
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-400">
            312.4 tonnes diverted = extending landfill lifespan by an estimated 0.8 days
          </p>
          <div className="mt-2 text-sm text-slate-300">Semakau capacity used: ██████████░░ ~78%</div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="flex items-center gap-1"><Car className="h-4 w-4" /> 49 cars off the road for a year</span>
            <span className="flex items-center gap-1"><TreeDeciduous className="h-4 w-4" /> 5,700 trees planted equivalent</span>
            <span className="flex items-center gap-1"><Home className="h-4 w-4" /> 52 households' annual waste eliminated</span>
          </div>
        </div>

        {/* Economic */}
        <div className="rounded-xl border border-white/10 bg-[#111827]/80 p-6" style={{ borderLeftWidth: 4, borderLeftColor: AMBER }}>
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <DollarSign className="h-5 w-5" style={{ color: AMBER }} /> Economic Impact
          </h2>
          <p className="mt-2 text-2xl font-bold text-white">SGD $27,491</p>
          <p className="text-sm text-slate-400">disposal costs saved ($88–124/t)</p>
          <p className="mt-2 text-lg font-semibold text-white">SGD $18,276</p>
          <p className="text-sm text-slate-400">material value recovered</p>
          <p className="mt-1 text-sm text-white">SGD $1,200 estimated tax benefit facilitated</p>
          <p className="mt-3 text-xl font-bold text-cyan-400">Total economic value: ~SGD $46,967</p>
          <div className="mt-4 h-24">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ECONOMIC_BREAKDOWN} dataKey="value" nameKey="label" cx="50%" cy="50%" innerRadius={32} outerRadius={48} paddingAngle={2} label={({ value }) => `${value}%`}>
                  {ECONOMIC_BREAKDOWN.map((_, i) => (
                    <Cell key={i} fill={[AMBER, '#14B8A6', '#8B5CF6'][i]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Platform operating cost: ~$85,000/year → Net cost per tonne diverted: $122. At 100 events/year, platform reaches full cost-neutrality.
          </p>
        </div>

        {/* Social */}
        <div className="rounded-xl border border-white/10 bg-[#111827]/80 p-6" style={{ borderLeftWidth: 4, borderLeftColor: BLUE }}>
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Heart className="h-5 w-5" style={{ color: BLUE }} /> Social Impact
          </h2>
          <p className="mt-2 text-2xl font-bold text-white">38,420 meals</p>
          <p className="text-sm text-slate-400">redistributed to beneficiaries</p>
          <p className="mt-2 text-lg font-semibold text-white">12,840 goods items</p>
          <p className="text-sm text-slate-400">donated to community organisations</p>
          <p className="mt-1 text-sm text-white">23 charities and NGOs actively receiving</p>
          <p className="mt-2 text-sm text-white">847 volunteers · 2,118 volunteer hours</p>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p>🏠 Migrant worker dormitories: 14,200 meals + 4,800 goods</p>
            <p>👵 Senior care centres: 8,600 meals + 2,100 goods</p>
            <p>🧒 Children's homes: 3,400 meals + 3,200 goods</p>
            <p>🏢 Family service centres: 12,220 meals + 2,740 goods</p>
          </div>
          <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-4 text-sm italic text-slate-300">
            "The funpacks brought so much joy to our children. They felt included in the National Day celebrations even though they couldn't attend." — Chen Su Lan Methodist Children's Home
          </div>
        </div>
      </div>

      {/* Row 3: Monthly trends chart */}
      <div className="mb-10 rounded-xl border border-white/10 bg-[#111827]/80 p-6">
        <h2 className="text-xl font-bold text-white">Monthly Diversion Trends</h2>
        <div className="mt-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MONTHLY_TRENDS} margin={{ top: 10, right: 50, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="divertedFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CYAN} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={CYAN} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis yAxisId="left" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.1)' }} labelStyle={{ color: '#e2e8f0' }} />
              <Line yAxisId="right" type="monotone" dataKey="rate" name="Diversion %" stroke={GREEN} strokeWidth={2} dot={{ fill: GREEN }} />
              <Area yAxisId="left" type="monotone" dataKey="generated" name="Generated (t)" stroke="#64748b" fill="#64748b" fillOpacity={0.2} strokeDasharray="4 4" />
              <Area yAxisId="left" type="monotone" dataKey="diverted" name="Diverted (t)" stroke={CYAN} fill="url(#divertedFill)" strokeWidth={2} />
              <ReferenceLine yAxisId="right" y={70} stroke="#22C55E" strokeDasharray="4 4" label={{ value: '2030 Target', fill: '#94a3b8' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 4: Stream performance */}
      <div className="mb-10">
        <h2 className="mb-4 text-xl font-bold text-white">Performance by Waste Stream</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {STREAM_PERFORMANCE.map((s) => (
            <div key={s.id} className="rounded-xl border border-white/10 bg-[#111827]/80 p-5">
              <p className="font-semibold text-white">{s.name}</p>
              <p className="mt-1 text-sm text-slate-400">{s.volume}</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="relative h-14 w-14">
                  <svg className="h-14 w-14 -rotate-90">
                    <circle cx="28" cy="28" r="24" fill="none" stroke="#334155" strokeWidth="5" />
                    <circle cx="28" cy="28" r="24" fill="none" stroke={s.color} strokeWidth="5" strokeDasharray={`${s.rate * 1.51} 151`} />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">{s.rate}%</span>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Top: {s.topRecipient}</p>
                  <p className="text-sm text-green-400">{s.trend}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 5: Top events table */}
      <div className="mb-10 overflow-hidden rounded-xl border border-white/10 bg-[#111827]/80">
        <h2 className="border-b border-white/10 px-6 py-4 text-xl font-bold text-white">Top Performing Events by Diversion Rate</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-slate-400">
                <th className="p-3">Rank</th>
                <th className="p-3">Event</th>
                <th className="p-3">Date</th>
                <th className="p-3">Attendance</th>
                <th className="p-3">Generated</th>
                <th className="p-3">Diverted</th>
                <th className="p-3">Rate</th>
                <th className="p-3">Streams Matched</th>
              </tr>
            </thead>
            <tbody>
              {TOP_EVENTS.map((e) => (
                <tr
                  key={e.rank}
                  className={`border-b border-white/5 ${e.rate >= 70 ? 'bg-green-500/5' : ''}`}
                >
                  <td className="p-3 font-medium text-white">{e.rank}</td>
                  <td className="p-3 text-white">{e.name}</td>
                  <td className="p-3 text-slate-300">{e.date}</td>
                  <td className="p-3 text-slate-300">{e.attendance.toLocaleString()}</td>
                  <td className="p-3 text-slate-300">{e.generated} t</td>
                  <td className="p-3 text-slate-300">{e.diverted} t</td>
                  <td className="p-3 font-semibold text-white">{e.rate}%</td>
                  <td className="p-3 text-slate-300">{e.streamsMatched} {e.allMatched ? '✅' : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* NEA compliance summary */}
      <div className="rounded-xl border border-white/10 bg-[#111827]/60 px-6 py-4">
        <p className="text-sm text-slate-400">
          All data on this dashboard is automatically reported to NEA under the Resource Sustainability Act mandatory waste reporting framework.
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Platform administered by the National Environment Agency under the Zero Waste Masterplan.
        </p>
        <p className="mt-1 text-xs text-slate-500">Data updated weekly. Last updated: 7 Mar 2026.</p>
      </div>
    </div>
  )
}
