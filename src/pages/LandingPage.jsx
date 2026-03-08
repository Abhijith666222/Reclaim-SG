import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CalendarPlus,
  Heart,
  Recycle,
  Users,
  MapPin,
  Calendar,
  Plus,
} from 'lucide-react'
import { usePersona } from '../context/PersonaContext'
import { StarfieldBackground } from '../components/StarfieldBackground'
import { TextParticle } from '../components/TextParticle'
import { BackgroundGradientAnimation } from '../components/BackgroundGradientAnimation'
import { PERSONAS, DEMO_EVENTS } from '../data/landingEvents'

const CYAN = '#4FD1C5'
const CYAN_RGB = '79, 209, 197'

function StreamDot({ status }) {
  const colors = {
    matched: 'bg-emerald-500',
    partial: 'bg-amber-500',
    none: 'bg-red-500',
  }
  return (
    <span
      className={`inline-block h-2 w-2 shrink-0 rounded-full ${colors[status] || colors.partial}`}
      style={{ boxShadow: status === 'matched' ? `0 0 6px ${CYAN}` : undefined }}
    />
  )
}

function EventCard({
  event,
  persona,
  onClick,
  index,
  isInView,
  cardRef,
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const isCharity = persona === 'charity'
  const isRecycling = persona === 'recycling'
  const isVolunteer = persona === 'volunteer'
  const payRate = event.volunteers.payRate || ''

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * 8, y: -x * 8 })
  }
  const handleMouseLeave = () => setTilt({ x: 0, y: 0 })

  const foodLabel =
    event.food.status === 'matched'
      ? '✓ Fully matched'
      : event.food.status === 'none'
        ? `${event.food.unmatched} available — needs partners`
        : `${event.food.unmatched} of ${event.food.total} unmatched`
  const goodiesLabel =
    event.goodies.status === 'matched'
      ? '✓ Fully matched'
      : event.goodies.status === 'none'
        ? `${event.goodies.unmatched} available — needs partners`
        : `${event.goodies.unmatched} of ${event.goodies.total} unmatched`
  const volunteerLabel =
    event.volunteers.status === 'matched'
      ? '✓ Full'
      : `${event.volunteers.filled} of ${event.volunteers.total} slots filled`

  const emphasizeFood = isCharity
  const emphasizeGoodies = isCharity
  const emphasizeVolunteer = isVolunteer

  return (
    <div
      ref={cardRef}
      className={`reclaim-card-enter-wrap ${['reclaim-card-enter-1', 'reclaim-card-enter-2', 'reclaim-card-enter-3', 'reclaim-card-enter-4'][Math.min(index, 3)]}`}
    >
      <article
        role="button"
        tabIndex={0}
        onClick={() => onClick?.(event)}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick?.(event)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ '--tilt-x': `${tilt.x}deg`, '--tilt-y': `${tilt.y}deg` }}
        className={`group relative w-full max-w-4xl mx-auto rounded-[26px] isolation-isolate reclaim-card-3d ${isInView ? 'reclaim-card-in-view' : ''}`}
      >
      <div className="reclaim-card-border" aria-hidden />
      <div className="reclaim-card-glass relative w-full overflow-hidden rounded-[26px] min-h-[320px] sm:min-h-[380px]" style={{ height: 'min(72vh, 420px)' }}>
        <img
          src={event.imageUrl}
          alt={event.name}
          className="absolute inset-0 h-full w-full object-cover scale-[1.03] bg-slate-800"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C]/92 via-[#0A0F1C]/25 to-transparent" />
        <div className="reclaim-card-reflection" aria-hidden />
        <div className="reclaim-card-grain" aria-hidden />

        <div className="absolute inset-x-4 bottom-4 left-0 right-0 z-10 text-left sm:inset-x-6 sm:bottom-6">
          <h3 className="text-2xl font-bold text-white drop-shadow-md sm:text-3xl">
            {event.name}
          </h3>
          <p className="mt-1 text-slate-300 text-base sm:text-lg">
            {event.venue}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-sm text-slate-200">
              <Calendar className="h-3.5 w-3.5" /> {event.date}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-sm text-slate-200">
              <Users className="h-3.5 w-3.5" /> {event.attendance.toLocaleString()} attendees
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-sm text-slate-200">
              <MapPin className="h-3.5 w-3.5" /> {event.venue.split(' ').slice(0, 2).join(' ')}
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-1.5 rounded-lg bg-black/40 px-3 py-2 backdrop-blur-sm">
            <div className={`flex items-center gap-2 text-sm ${emphasizeFood ? 'text-base font-medium text-cyan-300' : 'text-slate-300'}`}>
              <StreamDot status={event.food.status} />
              <span>Food: {foodLabel}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <StreamDot status={event.materials.status} />
              <span>Materials: {event.materials.label}</span>
            </div>
            <div className={`flex items-center gap-2 text-sm ${emphasizeGoodies ? 'text-base font-medium text-cyan-300' : 'text-slate-300'}`}>
              <StreamDot status={event.goodies.status} />
              <span>Goodies: {goodiesLabel}</span>
            </div>
            <div className={`flex items-center gap-2 text-sm ${emphasizeVolunteer ? 'text-base font-medium text-cyan-300' : 'text-slate-300'}`}>
              <StreamDot status={event.volunteers.status} />
              <span>Volunteers: {volunteerLabel}{payRate ? ` · ${payRate}` : ''}</span>
            </div>
            {isRecycling && event.packaging && (
              <div className="flex items-center gap-2 text-sm font-medium text-cyan-300">
                <StreamDot status="partial" />
                <span>Packaging: {event.packaging}</span>
              </div>
            )}
          </div>

          {isVolunteer && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onClick?.(event); }}
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/30"
            >
              Sign Up to Help →
            </button>
          )}
        </div>
      </div>
    </article>
    </div>
  )
}

export function LandingPage({ eventsOnly = false }) {
  const navigate = useNavigate()
  const { persona, setPersona } = usePersona()
  const [logoFontSize, setLogoFontSize] = useState(78)
  const [inViewCards, setInViewCards] = useState({})
  const logoContainerRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const el = logoContainerRef.current
    if (!el) return
    const update = () => {
      const w = el.offsetWidth
      setLogoFontSize(w < 400 ? 52 : w < 600 ? 64 : w < 800 ? 72 : 78)
    }
    const ro = new ResizeObserver(update)
    ro.observe(el)
    update()
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const refs = cardRefs.current
    const ob = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const i = entry.target.dataset.cardIndex
          if (i != null && entry.isIntersecting) setInViewCards((prev) => ({ ...prev, [i]: true }))
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -80px 0px' }
    )
    refs.forEach((el) => {
      if (el) {
        ob.observe(el)
      }
    })
    return () => refs.forEach((el) => el && ob.unobserve(el))
  }, [])

  const handlePersonaSelect = (id) => {
    setPersona(id)
    requestAnimationFrame(() => {
      document.getElementById('events-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const handleCardClick = (ev) => {
    navigate(`/event/${ev.id}`)
  }

  const personaIcons = { CalendarPlus, Heart, Recycle, Users }

  return (
    <BackgroundGradientAnimation
      containerClassName="min-h-screen"
      className="text-white"
    >
      {!eventsOnly && (
        <>
      {/* ——— SECTION 1: Hero ——— */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-16">
        <StarfieldBackground particleColor="#94A3B8" density="dense" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-56 bg-gradient-to-b from-[#0A0F1C]/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-56 bg-gradient-to-t from-[#0A0F1C]/80 to-transparent" />

        <div className="relative z-20 mx-auto flex w-full max-w-[58rem] flex-col items-center gap-4 text-center px-2">
          <p
            className="rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]"
            style={{
              borderColor: `${CYAN}66`,
              backgroundColor: `${CYAN}18`,
              color: CYAN,
            }}
          >
            Event Waste Intelligence
          </p>
          <div ref={logoContainerRef} className="h-28 w-full sm:h-36 min-w-0" style={{ width: 'min(95vw, 52rem)' }}>
            <TextParticle
              text="ReClaim SG"
              fontSize={logoFontSize}
              particleColor={CYAN}
              particleSize={1.5}
              particleDensity={5}
              className="w-full h-full"
            />
          </div>
          <p className="max-w-xl text-slate-400 text-base sm:text-lg">
            Connecting event surplus with those who need it most.
          </p>
        </div>
      </section>

      {/* ——— SECTION 2: Persona selector ——— */}
      <section className="relative border-t border-white/10 bg-[#0A0F1C] py-16 px-4">
        <div className="mx-auto max-w-5xl text-center">
          <p
            className="inline-block rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]"
            style={{
              borderColor: `${CYAN}66`,
              backgroundColor: `${CYAN}18`,
              color: CYAN,
            }}
          >
            Select your role
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            I am a...
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PERSONAS.map((p) => {
              const Icon = personaIcons[p.icon]
              const selected = persona === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handlePersonaSelect(p.id)}
                  className={`reclaim-persona-card flex flex-col items-center rounded-xl border p-6 text-left transition-all duration-200 ${
                    selected
                      ? 'border-cyan-400/80 bg-cyan-500/10 shadow-[0_0_24px_rgba(79,209,197,0.2)]'
                      : 'border-slate-600/60 bg-[#111827] hover:border-slate-500'
                  }`}
                >
                  {Icon && <Icon className="mb-3 h-10 w-10 text-cyan-400" />}
                  <span className="text-lg font-bold text-white">{p.label}</span>
                  <span className="mt-2 text-sm text-slate-400">{p.description}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>
        </>
      )}

      {/* ——— SECTION 3: Event listings ——— */}
      <section id="events-section" className="relative border-t border-white/10 bg-[#0A0F1C] py-16 px-4">
        <div className="pointer-events-none absolute inset-0">
          <StarfieldBackground particleColor="#64748B" density="dense" className="opacity-50" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl">
          <p
            className="text-center rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] inline-block"
            style={{
              borderColor: `${CYAN}66`,
              backgroundColor: `${CYAN}18`,
              color: CYAN,
            }}
          >
            Upcoming Events
          </p>
          <h2 className="mt-4 text-center text-3xl font-bold text-white sm:text-4xl">
            Current Events
          </h2>
          <p className="mt-2 text-center text-slate-400 text-base">
            Browse registered events and their waste matching status.
          </p>

          {persona === 'organiser' && !eventsOnly && (
            <button
              type="button"
              onClick={() => navigate('/impact')}
              className="mt-10 flex w-full max-w-4xl mx-auto items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-cyan-400/50 bg-cyan-500/5 py-10 transition-all hover:border-cyan-400/80 hover:bg-cyan-500/10 hover:scale-[1.01]"
            >
              <Plus className="h-8 w-8 text-cyan-400" />
              <span className="text-lg font-semibold text-cyan-300">Create New Event</span>
            </button>
          )}

          <div className="reclaim-cards-3d-wrap mt-10 space-y-12">
            {DEMO_EVENTS.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                persona={persona}
                onClick={handleCardClick}
                index={index}
                isInView={inViewCards[index]}
                cardRef={(el) => {
                  cardRefs.current[index] = el
                  if (el) el.dataset.cardIndex = index
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ——— SECTION 4: Footer ——— */}
      <footer className="border-t border-white/10 bg-[#070B14] py-10 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-base font-medium text-slate-300">
            ReClaim SG — A National Environment Agency Initiative
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Powered by the Zero Waste Masterplan
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            <a href="#/" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#/" className="hover:text-cyan-400 transition-colors">Contact</a>
            <a href="#/" className="hover:text-cyan-400 transition-colors">Privacy</a>
            <a href="#/" className="hover:text-cyan-400 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </BackgroundGradientAnimation>
  )
}

export default LandingPage
