import { useParams, Link, useNavigate } from 'react-router-dom'
import { Leaf, Download, Share2, CheckCircle, Car, ChevronDown } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'
import { getReportByEventId } from '../data/reportsData'

const GREEN = '#22C55E'
const AMBER = '#F59E0B'
const BLUE = '#3B82F6'
const CYAN = '#0d9488'

export default function ReportDetailPage() {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const report = getReportByEventId(eventId)

  if (!report) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-12 text-center">
        <p className="text-lg text-slate-600">Report not found.</p>
        <Link to="/reports" className="mt-4 inline-block text-teal-600 hover:underline">Back to Reports</Link>
      </div>
    )
  }

  const donutData = [
    { name: 'Diverted', value: report.diversionPct, color: CYAN },
    { name: 'Incinerated', value: 100 - report.diversionPct, color: '#94a3b8' },
  ]

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Light theme header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => navigate('/reports')} className="text-sm font-medium text-teal-600 hover:underline">
              ← Back to Reports
            </button>
            <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
              <Leaf className="h-5 w-5" />
            </div>
            <span className="font-bold text-slate-800">ReClaim SG</span>
          </Link>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Download className="mr-2 inline h-4 w-4" /> Download PDF
            </button>
            <button type="button" className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700">
              <Share2 className="mr-2 inline h-4 w-4" /> Share Report
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">POST-EVENT IMPACT REPORT</h1>
            <p className="mt-2 text-lg font-semibold text-slate-700">{report.name}</p>
            <p className="text-slate-600">{report.venue} · {report.date} · {report.attendance?.toLocaleString()} attendees</p>
            <p className="mt-2 text-sm text-slate-500">Report generated: {report.generatedDate} · Report ID: {report.reportId}</p>
          </div>
          <div className="h-12 w-24 rounded border border-slate-200 bg-slate-100 flex items-center justify-center text-xs text-slate-400">NEA Logo</div>
        </div>

        <section className="mb-10">
          <h2 className="mb-4 text-lg font-bold text-slate-900">1. Executive Summary</h2>
          <p className="text-slate-700 leading-relaxed">{report.executiveSummary}</p>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-lg font-bold text-slate-900">2. Diversion Summary</h2>
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <div className="h-56 w-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={donutData} dataKey="value" cx="50%" cy="50%" innerRadius={56} outerRadius={80} paddingAngle={2}>
                    {donutData.map((e, i) => (
                      <Cell key={i} fill={e.color} />
                    ))}
                  </Pie>
                  <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-2xl font-bold fill-slate-800">{report.diversionPct}%</text>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-left font-medium text-slate-600">
                    <th className="p-3">Stream</th>
                    <th className="p-3">Generated</th>
                    <th className="p-3">Diverted</th>
                    <th className="p-3">Incinerated</th>
                    <th className="p-3">Rate</th>
                    <th className="p-3">Primary Recipient</th>
                  </tr>
                </thead>
                <tbody>
                  {report.streamBreakdown.map((row, i) => (
                    <tr key={i} className="border-b border-slate-100">
                      <td className="p-3 font-medium">{row.stream}</td>
                      <td className="p-3">{row.generated} t</td>
                      <td className="p-3">{row.diverted} t</td>
                      <td className="p-3">{row.incinerated} t</td>
                      <td className="p-3">{row.rate}%</td>
                      <td className="p-3 text-slate-600">{row.recipient}</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-semibold">
                    <td className="p-3">Total</td>
                    <td className="p-3">{report.totalGenerated} t</td>
                    <td className="p-3">{report.diverted} t</td>
                    <td className="p-3">{report.incinerated} t</td>
                    <td className="p-3">{report.diversionPct}%</td>
                    <td className="p-3">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-lg font-bold text-slate-900">3. Environmental Impact</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-green-200 bg-green-50 p-4">
              <p className="text-sm font-medium text-green-800">CO₂ Avoided</p>
              <p className="text-2xl font-bold text-green-900">{report.co2Avoided} tonnes CO₂e</p>
            </div>
            <div className="rounded-lg border border-green-200 bg-green-50 p-4">
              <p className="text-sm font-medium text-green-800">Landfill Space Saved</p>
              <p className="text-2xl font-bold text-green-900">~{report.landfillSaved} m³</p>
            </div>
            <div className="rounded-lg border border-green-200 bg-green-50 p-4">
              <p className="text-sm font-medium text-green-800">Equivalent</p>
              <p className="text-lg font-bold text-green-900">🚗 {report.carsEquivalent} cars off the road for a year</p>
            </div>
          </div>
          <div className="mt-4 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={report.co2ByStream} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <XAxis dataKey="stream" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" name="CO₂e (t)" fill={CYAN} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-lg font-bold text-slate-900">4. Economic Impact</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm font-medium text-amber-800">Disposal Savings</p>
              <p className="text-2xl font-bold text-amber-900">SGD ${report.disposalSavings?.toLocaleString()}</p>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm font-medium text-amber-800">Material Recovery Value</p>
              <p className="text-2xl font-bold text-amber-900">SGD ${report.materialRecovery?.toLocaleString()}</p>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm font-medium text-amber-800">Total Economic Value</p>
              <p className="text-2xl font-bold text-amber-900">SGD ${report.totalEconomic?.toLocaleString()}</p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-lg font-bold text-slate-900">5. Social Impact</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
              <p className="text-sm font-medium text-blue-800">Meals Redistributed</p>
              <p className="text-2xl font-bold text-blue-900">{report.mealsRedistributed?.toLocaleString()}</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
              <p className="text-sm font-medium text-blue-800">Goods Items Donated</p>
              <p className="text-2xl font-bold text-blue-900">{report.goodsDonated?.toLocaleString()}</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
              <p className="text-sm font-medium text-blue-800">Volunteer Hours</p>
              <p className="text-2xl font-bold text-blue-900">{report.volunteerHours} hours ({report.volunteersCount} volunteers)</p>
            </div>
          </div>
          <ul className="mt-4 list-inside list-disc text-slate-700">
            {report.beneficiaries?.map((b, i) => (
              <li key={i}>{b.name}: {b.meals?.toLocaleString()} meals{b.goods ? `, ${b.goods}` : ''}</li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-lg font-bold text-slate-900">6. Compliance</h2>
          <ul className="space-y-2">
            {report.compliance?.map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="h-5 w-5 shrink-0 text-green-600" /> {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-lg font-bold text-slate-900">7. Recommendations for Next Event</h2>
          <ul className="list-inside list-disc space-y-2 text-slate-700">
            {report.recommendations?.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </section>

        <footer className="border-t border-slate-200 pt-8">
          <p className="text-sm text-slate-600">This report was auto-generated by the ReClaim SG platform and fulfils mandatory waste reporting obligations under the Resource Sustainability Act.</p>
          <p className="mt-1 text-sm text-slate-600">For queries: waste_reporting@nea.gov.sg</p>
          <div className="mt-6 flex gap-3">
            <button type="button" className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700">
              <Download className="h-4 w-4" /> Download PDF
            </button>
            <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Share2 className="h-4 w-4" /> Share Report
            </button>
          </div>
        </footer>
      </main>
    </div>
  )
}
