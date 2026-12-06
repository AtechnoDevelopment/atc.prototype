import { useMemo, useState } from 'react'
import Section from './Section'
import resources from '../data/resources.json'
import { ACCENTS } from './accents'
import { ArrowRight, Calculator, Search } from './Icons'

const unique = (values) => [...new Set(values)]
const CATEGORIES = ['All', ...unique(resources.map((r) => r.category))]
const GRADES = unique(resources.map((r) => r.grade).filter((g) => /^Grade \d$/.test(g)))

const CATEGORY_ACCENT = {
  All: 'indigo',
  Reading: 'orange',
  Phonics: 'pink',
  Math: 'blue',
  'MELC practice sheets': 'green',
  'IELTS and ESL': 'cyan',
  'LET review': 'indigo',
  'E-books and audio': 'yellow',
  'Parent support': 'pink',
  Activities: 'green',
}
const accentFor = (category) => ACCENTS[CATEGORY_ACCENT[category] ?? 'indigo']

const field = 'w-full rounded-xl border-[3px] border-indigo/25 bg-white px-4 py-2.5 font-semibold text-ink transition-colors hover:border-indigo/50 focus:border-indigo'

export default function Resources() {
  const [query, setQuery] = useState('')
  const [grade, setGrade] = useState('')
  const [category, setCategory] = useState('All')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return resources.filter((r) =>
      (category === 'All' || r.category === category) &&
      (!grade || r.grade === grade) &&
      (!q || `${r.title} ${r.category} ${r.grade} ${r.description}`.toLowerCase().includes(q)),
    )
  }, [query, grade, category])

  return (
    <Section
      id="resources"
      kicker="Free downloads"
      title="Free learning resources"
      intro="Each card opens a shared Google Drive folder with PowerPoint or PDF files. Search, or filter by topic and grade."
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search resources</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, e.g. phonics, Grade 3, IELTS"
            className={`${field} pl-11`}
          />
        </label>
        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          aria-label="Filter by grade"
          className={`${field} sm:w-48`}
        >
          <option value="">All grades</option>
          {GRADES.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>

      <div role="group" aria-label="Filter by topic" className="mb-5 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const selected = category === c
          const accent = accentFor(c)
          return (
            <button
              key={c}
              type="button"
              aria-pressed={selected}
              onClick={() => setCategory(c)}
              className={`cursor-pointer rounded-full border-2 px-4 py-1.5 text-sm font-extrabold transition-transform duration-150 hover:-translate-y-0.5 ${
                selected
                  ? `${accent.badge} border-ink shadow-hard-sm`
                  : 'border-indigo/25 bg-white text-indigo hover:border-indigo'
              }`}
            >
              {c}
            </button>
          )
        })}
      </div>

      <p className="mb-4 text-sm font-bold text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? 'folder' : 'folders'}
        {category !== 'All' && ` in ${category}`}
      </p>

      {visible.length === 0 ? (
        <div className="rounded-xl border-[3px] border-dashed border-indigo/30 bg-white/60 px-6 py-10 text-center">
          <Search className="mx-auto mb-3 size-8 text-indigo/40" />
          <p className="font-display text-xl font-extrabold text-indigo-dark">No matches yet</p>
          <p className="mt-1 text-muted">Try a different word, or clear the grade and topic filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {visible.map((r) => {
            const accent = accentFor(r.category)
            return (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex min-h-36 flex-col gap-1.5 overflow-hidden rounded-xl border-[3px] border-ink/15 bg-white p-5 pl-7 transition-all duration-150 hover:-translate-y-1 hover:border-ink hover:shadow-hard-sm"
              >
                <span className={`absolute inset-y-0 left-0 w-2 ${accent.bar}`} aria-hidden="true" />
                <span className={`self-start rounded-full px-2.5 py-0.5 text-[0.68rem] font-extrabold uppercase tracking-wider ${accent.badge}`}>
                  {r.category}
                </span>
                <span className="font-display text-lg font-bold leading-snug text-indigo-dark">{r.title}</span>
                <span className="text-sm text-muted">{r.grade} · {r.description}</span>
                <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-extrabold text-indigo transition-all group-hover:gap-2">
                  Open folder
                  <ArrowRight className="size-4" />
                </span>
              </a>
            )
          })}
        </div>
      )}

      <div className="mt-7 flex max-w-md items-start gap-3 rounded-xl border-[3px] border-dashed border-indigo/35 bg-yellow-tint/70 p-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-yellow text-ink">
          <Calculator className="size-5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-extrabold text-indigo-dark">Numbers</h3>
          <p className="text-sm text-muted">Anything about numbers and arithmetic.</p>
          <span className="mt-2 inline-block rounded-full bg-ink px-3 py-0.5 text-[0.68rem] font-extrabold uppercase tracking-wider text-yellow">
            Available soon
          </span>
        </div>
      </div>

      <p className="mt-7 max-w-3xl text-sm leading-relaxed text-muted">
        We do not own most of the files here. They are collective resources found online for free. MELC sheets follow the DepEd curriculum, and some are modified or translated by ATC. All are free, not for sale, and for single use only.
      </p>
    </Section>
  )
}
