import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Eye } from 'lucide-react'
import { REPORTS_LIST, REPORT_STATUS } from '../data/reportsData'

function RateBadge({ rate }) {
  if (rate >= 70) return <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm font-bold text-green-400">{rate}%</span>
  if (rate >= 50) return <span className="rounded-full bg-amber-500/20 px-3 py-1 text-sm font-bold text-amber-400">{rate}%</span>
  return <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm font-bold text-red-400">{rate}%</span>
}

export default function ReportsListPage() {
  const [statusFilter, setStatusFilter] = useState('all')
  const filters = Object.entries(REPORT_STATUS)

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8">
      <h1 className="text-3xl font-bold text-white">Post-Event Impact Reports</h1>
      <p className="mt-1 text-slate-400">Downloadable impact reports for completed events. Reports are auto-generated after all collections are confirmed.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {filters.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setStatusFilter(key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              statusFilter === key ? 'bg-cyan-500/30 text-cyan-200' : 'border border-white/20 text-slate-400 hover:bg-white/5'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
        {REPORTS_LIST.filter((r) => statusFilter === 'all' || (statusFilter === 'completed' && r.status === 'finalised')).map((report) => (
          <div
            key={report.eventId}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#111827]/80 p-6"
          >
            <div>
              <h2 className="text-lg font-bold text-white">{report.name}</h2>
              <p className="mt-1 text-sm text-slate-400">{report.date}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <RateBadge rate={report.rate} />
                <span className="text-sm text-slate-500">
                  {report.tonnesDiverted} t diverted · {report.meals.toLocaleString()} meals · {report.co2} t CO₂e saved
                </span>
              </div>
              <p className="mt-2 text-sm text-green-400">
                {report.status === 'finalised' ? '✅ Report Finalised' : '⏳ Awaiting final collection confirmation'}
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                to={`/reports/${report.eventId}`}
                className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-500/20 px-4 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/30"
              >
                <Eye className="h-4 w-4" /> View Report
              </Link>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/10"
              >
                <Download className="h-4 w-4" /> Download PDF
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
