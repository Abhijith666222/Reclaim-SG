import { useState, useMemo } from 'react'
import {
  Search,
  ShieldCheck,
  Scale,
  FileCheck,
  DollarSign,
  ClipboardCheck,
  BookOpen,
  Award,
  Palette,
  Users,
  FileText,
  ClipboardList,
  Calculator,
  Leaf,
  Heart,
  Recycle,
  GraduationCap,
} from 'lucide-react'
import { RESOURCE_CATEGORIES, RESOURCES } from '../data/resourcesData'

const ICONS = {
  ShieldCheck,
  Scale,
  FileCheck,
  DollarSign,
  Search,
  ClipboardCheck,
  BookOpen,
  Award,
  Palette,
  Users,
  FileText,
  ClipboardList,
  Calculator,
  Leaf,
  Heart,
  Recycle,
  GraduationCap,
}

export default function ResourcesPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  const filtered = useMemo(() => {
    let list = RESOURCES
    if (category !== 'all') list = list.filter((r) => r.category === category)
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter((r) => r.title.toLowerCase().includes(q) || r.description?.toLowerCase().includes(q) || r.tag?.toLowerCase().includes(q))
    }
    return list
  }, [search, category])

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8">
      <h1 className="text-3xl font-bold text-white">Resource Library</h1>
      <p className="mt-1 text-slate-400">Guidelines, compliance documents, and best practices for sustainable event waste management in Singapore.</p>

      <div className="mt-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/20 bg-[#111827]/80 py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {RESOURCE_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              category === c.id ? 'bg-cyan-500/30 text-cyan-200' : 'border border-white/20 text-slate-400 hover:bg-white/5'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((r) => {
          const Icon = ICONS[r.icon] || FileText
          return (
            <div
              key={r.id}
              className="flex flex-col rounded-xl border border-white/10 bg-[#111827]/80 p-6 transition-shadow hover:shadow-lg hover:shadow-cyan-500/5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{r.title}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-400 line-clamp-3">{r.description}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-slate-400">{r.tag}</span>
                <a
                  href={r.href}
                  className="text-sm font-semibold text-cyan-400 hover:text-cyan-300"
                  {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {r.cta}
                </a>
              </div>
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-slate-500">No resources match your search.</p>
      )}

      <div className="mt-12 rounded-xl border border-white/10 bg-[#111827]/60 px-6 py-4">
        <p className="text-sm text-slate-400">Can't find what you need? Contact us at resources@reclaim.gov.sg</p>
        <p className="mt-1 text-xs text-slate-500">All guidelines and templates are aligned with NEA, SFA, and MSE regulatory frameworks as of March 2026.</p>
      </div>
    </div>
  )
}
