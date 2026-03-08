import { useState } from 'react'
import { Link, NavLink, useLocation, Outlet } from 'react-router-dom'
import { Leaf, ChevronDown } from 'lucide-react'
import { usePersona } from '../context/PersonaContext'
import { PERSONAS } from '../data/landingEvents'

const NAV = [
  { path: '/', label: 'Home' },
  { path: '/events', label: 'Events' },
  { path: '/impact', label: 'Impact Dashboard' },
  { path: '/reports', label: 'Reports' },
  { path: '/resources', label: 'Resources' },
]

export function AppLayout() {
  const { persona, setPersona } = usePersona()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const location = useLocation()
  const current = PERSONAS.find((p) => p.id === persona) || PERSONAS[3]
  const emoji = { organiser: '📋', charity: '❤️', recycling: '♻️', volunteer: '🙋' }[persona] || '🙋'

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-slate-200">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0F1C]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex shrink-0 items-center gap-3 rounded-lg transition-opacity hover:opacity-90">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A0F1C] ring-1 ring-cyan-400/30">
              <Leaf className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <span className="text-lg font-bold text-white">ReClaim SG</span>
              <p className="text-xs text-slate-400">NEA Event Waste Matching Platform</p>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-1">
            {NAV.map(({ path, label }) => {
              const isActive = path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)
              return (
                <NavLink
                  key={path}
                  to={path}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  {label}
                </NavLink>
              )
            })}
          </nav>

          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              className="flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-200 transition-colors hover:bg-cyan-500/30"
            >
              <span>{emoji}</span>
              <span>{current.label}</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" aria-hidden onClick={() => setDropdownOpen(false)} />
                <div className="absolute right-0 top-full z-20 mt-2 w-56 rounded-xl border border-white/10 bg-[#111827] py-2 shadow-xl">
                  {PERSONAS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPersona(p.id)
                        setDropdownOpen(false)
                      }}
                      className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm hover:bg-white/5 ${
                        persona === p.id ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-300'
                      }`}
                    >
                      <span>{({ organiser: '📋', charity: '❤️', recycling: '♻️', volunteer: '🙋' })[p.id]}</span>
                      {p.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </header>
      <main><Outlet /></main>
    </div>
  )
}
