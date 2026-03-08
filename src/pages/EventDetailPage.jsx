import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import {
  Utensils,
  Gift,
  Flag,
  Recycle,
  Users,
  MapPin,
  Calendar,
  ArrowLeft,
  CheckCircle,
} from 'lucide-react'
import { usePersona } from '../context/PersonaContext'
import { getEventDetail } from '../data/eventDetailData'
import { PERSONAS } from '../data/landingEvents'
import { BackgroundGradientAnimation } from '../components/BackgroundGradientAnimation'

const CYAN = '#4FD1C5'
const STREAM_COLORS = { A: '#22C55E', B: '#3B82F6', C: '#F59E0B', D: '#14B8A6' }
const PERSONNEL_COLOR = '#8B5CF6'

function getActionButton(streamId, persona, eventName, onAction) {
  const handlers = {
    A: {
      charity: { label: 'Claim Available Food Items →', primary: true },
      volunteer: { label: 'Sign Up to Help with Food Collection →', primary: true },
      organiser: { label: 'Edit Food Surplus Estimates', primary: false },
      recycling: { label: 'Not applicable for your role', primary: false, disabled: true },
    },
    B: {
      charity: { label: 'Claim Available Goodies →', primary: true },
      volunteer: { label: 'Sign Up to Help with Packing & Distribution →', primary: true },
      organiser: { label: 'Edit Goodies Inventory', primary: false },
      recycling: { label: 'Not applicable for your role', primary: false, disabled: true },
    },
    C: {
      charity: { label: 'Express Interest in Materials →', primary: true },
      volunteer: { label: 'Sign Up to Help with Materials Sorting & Packing →', primary: true },
      organiser: { label: 'Edit Materials Inventory / Upload Photos', primary: false },
      recycling: { label: 'Express Interest in Materials →', primary: true },
    },
    D: {
      recycling: { label: 'Apply for Collection Contract →', primary: true },
      organiser: { label: 'Manage Vendor Compliance', primary: false },
      charity: { label: 'Not applicable for your role', primary: false, disabled: true },
      volunteer: { label: 'Sign Up to Help with Bin Collection →', primary: true },
    },
    personnel: {
      volunteer: { label: 'Sign Up for Available Roles →', primary: true },
      organiser: { label: 'Manage Volunteer Roster', primary: false },
      charity: { label: 'Request Volunteer Support for Collection', primary: false },
      recycling: { label: 'Not applicable for your role', primary: false, disabled: true },
    },
  }
  const config = handlers[streamId]?.[persona] || { label: '—', primary: false, disabled: true }
  return { ...config, onClick: () => !config.disabled && onAction(streamId, config.label, eventName) }
}

function StreamSection({ id, title, icon: Icon, borderColor, statusLabel, children, persona, eventName, onAction }) {
  const btn = getActionButton(id, persona, eventName, onAction)
  const badgeColor = statusLabel === 'Fully matched' ? 'bg-green-500/20 text-green-400' : statusLabel?.includes('Partially') ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-500/20 text-slate-400'
  return (
    <section id={`stream-${id}`} className="reclaim-detail-card rounded-xl overflow-hidden">
      <div className="flex">
        <div className="w-1 shrink-0" style={{ backgroundColor: borderColor }} />
        <div className="flex-1 p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg text-white" style={{ backgroundColor: borderColor }}>
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-white">{title}</h2>
            {statusLabel && (
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${badgeColor}`}>
                {statusLabel}
              </span>
            )}
          </div>
          {children}
          <div className="mt-6">
            <button
              type="button"
              onClick={btn.onClick}
              disabled={btn.disabled}
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                btn.disabled
                  ? 'cursor-not-allowed bg-slate-700/50 text-slate-500'
                  : btn.primary
                    ? 'bg-cyan-500/30 text-cyan-200 hover:bg-cyan-500/50'
                    : 'border border-white/20 text-slate-300 hover:bg-white/5'
              }`}
            >
              {btn.label}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function EventDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { persona, setPersona } = usePersona()
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState(null)

  const event = getEventDetail(id)
  if (!event) {
    return (
      <div className="min-h-screen bg-[#0A0F1C] p-8 text-center text-white">
        <p className="text-lg">Event not found.</p>
        <Link to="/" className="mt-4 inline-block text-cyan-400 hover:underline">Back to Events</Link>
      </div>
    )
  }

  const handleAction = (streamId, label, eventName) => {
    setModal({
      title: `You're signing up as ${PERSONAS.find((p) => p.id === persona)?.label} for ${streamId === 'personnel' ? 'Volunteer Roles' : `Stream ${streamId}`}`,
      message: `Confirm to proceed.`,
      onConfirm: () => {
        setModal(null)
        setToast(`✅ You've signed up for ${label.replace(' →', '')} at ${eventName}!`)
        setTimeout(() => setToast(null), 4000)
      },
      onCancel: () => setModal(null),
    })
  }

  return (
    <BackgroundGradientAnimation
      containerClassName="min-h-screen"
      className="text-slate-200"
    >
      <div className="mx-auto max-w-[1600px] px-4 py-6">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Events
        </Link>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Row 1 left: Event image + summary */}
          <div className="reclaim-detail-card rounded-xl overflow-hidden">
            <img
              src={event.imageUrl}
              alt={event.name}
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h1 className="text-xl font-bold text-white">{event.name}</h1>
              <p className="mt-1 flex items-center gap-1.5 text-slate-400 text-sm">
                <MapPin className="h-4 w-4" /> {event.venue}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-slate-400 text-sm">
                <Calendar className="h-4 w-4" /> {event.date} · {event.time}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-slate-400 text-sm">
                <Users className="h-4 w-4" /> {event.attendance?.toLocaleString()} expected
              </p>
              <div className="my-4 border-t border-white/10 pt-4 flex items-center gap-3">
                <div className="relative h-12 w-12">
                  <svg className="h-12 w-12 -rotate-90">
                    <circle cx="24" cy="24" r="20" fill="none" stroke="#334155" strokeWidth="4" />
                    <circle cx="24" cy="24" r="20" fill="none" stroke={CYAN} strokeWidth="4" strokeDasharray={`${event.matchingPct * 1.26} 126`} />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">{event.matchingPct}%</span>
                </div>
                <span className="text-sm text-slate-300">{event.streamsMatched} streams matched</span>
              </div>
              <div className="space-y-1 text-sm text-slate-400">
                <p>Est. waste: <strong className="text-white">{event.stats.waste}</strong> t · Diversion: <strong className="text-cyan-400">{event.stats.diversion}</strong> t · CO₂: <strong className="text-cyan-400">{event.stats.co2}</strong> t · Savings: <strong className="text-white">~${event.stats.savings?.toLocaleString()}</strong></p>
              </div>
              <div className="mt-4 border-t border-white/10 pt-4">
                {event.neaCompliance.map((line, i) => (
                  <p key={i} className="flex items-center gap-2 text-xs text-slate-400">
                    <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0" /> {line}
                  </p>
                ))}
                <p className="mt-2 text-xs text-slate-500">Contact: {event.contact.contact}</p>
              </div>
            </div>
          </div>

          {/* Row 1 right: Volunteers */}
          <StreamSection
              id="personnel"
              title="Personnel & Volunteer Roles"
              icon={Users}
              borderColor={PERSONNEL_COLOR}
              statusLabel={`${event.personnel.slotsFilled} of ${event.personnel.slotsTotal} filled`}
              persona={persona}
              eventName={event.name}
              onAction={handleAction}
            >
              <p className="text-slate-400 text-sm mb-4">{event.personnel.intro}</p>
              {event.personnel.roles?.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left text-slate-400">
                        <th className="pb-2 pr-2">Role</th>
                        <th className="pb-2 pr-2">Timing</th>
                        <th className="pb-2 pr-2">Slots</th>
                        <th className="pb-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {event.personnel.roles.map((row, i) => (
                        <tr key={i} className="border-b border-white/5">
                          <td className="py-2 pr-2">
                            <span className="font-medium text-white">{row.role}</span>
                            <p className="text-xs text-slate-500">{row.desc}</p>
                          </td>
                          <td className="py-2 pr-2">{row.timing}</td>
                          <td className="py-2 pr-2">{row.slots}</td>
                          <td className="py-2">{row.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {event.personnel.benefits?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {event.personnel.benefits.map((b, i) => (
                    <span key={i} className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">✅ {b}</span>
                  ))}
                </div>
              )}
            </StreamSection>

          {/* Row 2: Stream A | Stream B */}
          <StreamSection
              id="A"
              title="Stream A — Surplus Food Collection"
              icon={Utensils}
              borderColor={STREAM_COLORS.A}
              statusLabel={event.streamA.statusLabel}
              persona={persona}
              eventName={event.name}
              onAction={handleAction}
            >
              <p className="text-slate-400 text-sm mb-4">{event.streamA.intro}</p>
              {event.streamA.tier1 && (
                <>
                  <h3 className="text-sm font-semibold text-white mt-4">{event.streamA.tier1.title}</h3>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/10 text-left text-slate-400">
                          <th className="pb-2 pr-2">Item</th>
                          <th className="pb-2 pr-2">Qty</th>
                          <th className="pb-2 pr-2">Est. Surplus</th>
                          <th className="pb-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {event.streamA.tier1.items.map((row, i) => (
                          <tr key={i} className="border-b border-white/5">
                            <td className="py-2 pr-2">{row.item}</td>
                            <td className="py-2 pr-2">{row.qtyOrdered?.toLocaleString()}</td>
                            <td className="py-2 pr-2">{row.estSurplus}</td>
                            <td className="py-2">{row.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {event.streamA.tier1.collection?.window && (
                    <p className="mt-2 text-slate-500 text-xs">Pickup: {event.streamA.tier1.collection.window} · {event.streamA.tier1.collection.location}</p>
                  )}
                </>
              )}
              {event.streamA.tier2 && (
                <>
                  <h3 className="text-sm font-semibold text-white mt-6">{event.streamA.tier2.title}</h3>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/10 text-left text-slate-400">
                          <th className="pb-2 pr-2">Item</th>
                          <th className="pb-2 pr-2">Est. Surplus</th>
                          <th className="pb-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {event.streamA.tier2.items.map((row, i) => (
                          <tr key={i} className="border-b border-white/5">
                            <td className="py-2 pr-2">{row.item}</td>
                            <td className="py-2 pr-2">{row.estSurplus}</td>
                            <td className="py-2">{row.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {event.streamA.tier2.timeSensitive && (
                    <p className="mt-2 text-amber-400 text-xs">⚠️ Time-sensitive: {event.streamA.tier2.collection?.window}</p>
                  )}
                </>
              )}
            </StreamSection>

            <StreamSection
              id="B"
              title="Stream B — Goodies & Non-Food Items"
              icon={Gift}
              borderColor={STREAM_COLORS.B}
              statusLabel={event.streamB.statusLabel}
              persona={persona}
              eventName={event.name}
              onAction={handleAction}
            >
              <p className="text-slate-400 text-sm mb-4">{event.streamB.intro}</p>
              {event.streamB.items?.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left text-slate-400">
                        <th className="pb-2 pr-2">Item</th>
                        <th className="pb-2 pr-2">Total</th>
                        <th className="pb-2 pr-2">Uncollected</th>
                        <th className="pb-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {event.streamB.items.map((row, i) => (
                        <tr key={i} className="border-b border-white/5">
                          <td className="py-2 pr-2">{row.item}</td>
                          <td className="py-2 pr-2">{row.total?.toLocaleString()}</td>
                          <td className="py-2 pr-2">{row.uncollected}</td>
                          <td className="py-2">{row.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {event.streamB.recipients?.length > 0 && (
                <>
                  <h3 className="text-sm font-semibold text-white mt-4">Recipients</h3>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/10 text-left text-slate-400">
                          <th className="pb-2 pr-2">Organisation</th>
                          <th className="pb-2 pr-2">Items</th>
                          <th className="pb-2">Collection</th>
                        </tr>
                      </thead>
                      <tbody>
                        {event.streamB.recipients.map((row, i) => (
                          <tr key={i} className="border-b border-white/5">
                            <td className="py-2 pr-2">{row.org}</td>
                            <td className="py-2 pr-2">{row.items}</td>
                            <td className="py-2">{row.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </StreamSection>

          {/* Row 3: Stream C | Stream D */}
          <StreamSection
              id="C"
              title="Stream C — Event Materials & Signage"
              icon={Flag}
              borderColor={STREAM_COLORS.C}
              statusLabel={event.streamC.statusLabel}
              persona={persona}
              eventName={event.name}
              onAction={handleAction}
            >
              <p className="text-slate-400 text-sm mb-4">{event.streamC.intro}</p>
              {event.streamC.materials?.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left text-slate-400">
                        <th className="pb-2 pr-2">Material</th>
                        <th className="pb-2 pr-2">Qty</th>
                        <th className="pb-2 pr-2">Condition</th>
                        <th className="pb-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {event.streamC.materials.map((row, i) => (
                        <tr key={i} className="border-b border-white/5">
                          <td className="py-2 pr-2">{row.material}</td>
                          <td className="py-2 pr-2">{row.qty}</td>
                          <td className="py-2 pr-2">{row.condition}</td>
                          <td className="py-2">{row.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {event.streamC.note && (
                <p className="mt-3 rounded-lg bg-white/5 p-3 text-xs text-slate-400">ℹ️ {event.streamC.note}</p>
              )}
              {event.streamC.unmatched && (
                <p className="mt-2 text-amber-400 text-sm">⏳ {event.streamC.unmatched}</p>
              )}
            </StreamSection>

            <StreamSection
              id="D"
              title="Stream D — Vendor Packaging & Recycling"
              icon={Recycle}
              borderColor={STREAM_COLORS.D}
              statusLabel={event.streamD.statusLabel}
              persona={persona}
              eventName={event.name}
              onAction={handleAction}
            >
              <p className="text-slate-400 text-sm mb-4">{event.streamD.intro}</p>
              {event.streamD.materialSpec && (
                <div className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 p-4 text-sm">
                  <p className="font-semibold text-cyan-200">Material procurement standard</p>
                  <p className="mt-1">Approved: {event.streamD.materialSpec.approved}</p>
                  {event.streamD.materialSpec.resinCode && <p>Resin: {event.streamD.materialSpec.resinCode}</p>}
                  {event.streamD.materialSpec.notPermitted && (
                    <p className="mt-2 text-slate-400">❌ Not permitted: {event.streamD.materialSpec.notPermitted}</p>
                  )}
                </div>
              )}
              {event.streamD.vendors?.length > 0 && (
                <p className="mt-3 text-sm text-slate-300">Vendor compliance: {event.streamD.vendors.filter((v) => v?.confirmed).length}/{event.streamD.vendors.length} confirmed ✅</p>
              )}
              {event.streamD.recycler && (
                <p className="mt-2 text-sm">
                  Recycler: <strong className="text-white">{event.streamD.recycler.name}</strong>
                  {event.streamD.recycler.volume && ` · Est. ${event.streamD.recycler.volume}`}
                  {event.streamD.recycler.collection && ` · Collection: ${event.streamD.recycler.collection}`}
                </p>
              )}
            </StreamSection>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70" onClick={modal.onCancel} />
          <div className="relative w-full max-w-md rounded-xl border border-white/10 bg-[#111827] p-6 shadow-xl">
            <h3 className="text-lg font-bold text-white">{modal.title}</h3>
            <p className="mt-2 text-slate-400 text-sm">{modal.message}</p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={modal.onCancel}
                className="flex-1 rounded-lg border border-white/20 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={modal.onConfirm}
                className="flex-1 rounded-lg bg-cyan-500 py-2.5 text-sm font-semibold text-white hover:bg-cyan-600"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-cyan-400/40 bg-[#111827] px-6 py-3 text-sm font-medium text-cyan-200 shadow-lg">
          {toast}
        </div>
      )}

      <footer className="mt-12 border-t border-white/10 py-4 text-center text-sm text-slate-500">
        ReClaim SG · NEA · Zero Waste Masterplan
      </footer>
    </BackgroundGradientAnimation>
  )
}
