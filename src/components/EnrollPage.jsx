import { useEffect } from 'react'
import logo from '../assets/logo.png'
import EnrollForm from './EnrollForm'
import { SITE } from '../data/site'
import { ArrowRight, Mail, MapPin, Phone, Star } from './Icons'

const STEPS = [
  { id: 'step-student', label: 'Student', tone: 'bg-yellow' },
  { id: 'step-guardian', label: 'Guardian', tone: 'bg-cyan' },
  { id: 'step-program', label: 'Program', tone: 'bg-green' },
  { id: 'step-payment', label: 'Payment', tone: 'bg-orange' },
  { id: 'step-consent', label: 'Consent', tone: 'bg-pink' },
]

function scrollToStep(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function EnrollPage() {
  useEffect(() => {
    const previous = document.title
    document.title = `Enrollment form – ${SITE.name}`
    return () => {
      document.title = previous
    }
  }, [])

  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-30 bg-paper/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-2.5 sm:px-5 sm:py-3">
          <a href="#/" aria-label={`${SITE.name} home`} className="shrink-0">
            <span className="inline-flex items-center rounded-xl border-2 border-indigo bg-white px-2 py-1.5">
              <img src={logo} alt={SITE.name} width="170" height="51" className="h-10 w-auto sm:h-[46px]" />
            </span>
          </a>
          <a
            href="#/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-1.5 py-2 text-xs font-extrabold text-indigo underline decoration-yellow decoration-[3px] underline-offset-[6px] hover:text-indigo-dark sm:px-2 sm:text-sm"
          >
            <span aria-hidden="true">←</span> Back to site
          </a>
        </div>
        <div className="pencil-stripe h-1.5" />
      </header>

      <div className="relative overflow-hidden border-b-[3px] border-indigo bg-cyan paper-grid-light">
        <Star className="pointer-events-none absolute -right-8 -top-8 size-32 rotate-12 text-yellow/30" />
        <div className="relative mx-auto max-w-4xl px-5 py-10 md:py-14">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-dark">Enrollment</p>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] text-indigo-dark md:text-5xl">
            Enroll at <span className="marker-yellow">Ajarn Tutorial Center</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-semibold leading-relaxed text-indigo-dark">
            Fill this in once and we will confirm your slot. Bring or upload your proof of payment if you pay online.
          </p>

          <nav aria-label="Form sections" className="-mx-1 mt-6 flex flex-wrap gap-2 px-1">
            {STEPS.map((step, i) => (
              <button
                key={step.id}
                type="button"
                onClick={() => scrollToStep(step.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-white px-2.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_0_#141c3a] transition-transform hover:-translate-y-0.5"
              >
                <span className={`grid size-4 place-items-center rounded border border-ink text-[0.6rem] ${step.tone}`}>
                  {i + 1}
                </span>
                {step.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <main className="mx-auto max-w-4xl px-5 py-10 md:py-14">
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border-[3px] border-indigo bg-white p-4 shadow-hard-indigo">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted">Before you start</p>
            <ul className="mt-2 grid gap-1.5 text-sm font-semibold text-ink">
              <li>Student's name, age and grade level</li>
              <li>Parent or guardian contact and address</li>
              <li>Chosen program and preferred schedule</li>
              <li>Payment reference and screenshot (online)</li>
            </ul>
          </div>
          <div className="rounded-2xl border-[3px] border-indigo bg-yellow p-4 shadow-hard-indigo">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/70">Taking about 5 minutes</p>
            <p className="mt-1.5 font-extrabold text-ink">Fields marked with a pink asterisk are required.</p>
            <p className="mt-1 text-sm font-semibold text-ink/80">
              The exact fee is confirmed by staff. Nothing is charged on this page.
            </p>
          </div>
        </div>

        <EnrollForm />

        <div className="mt-10 text-center">
          <a
            href="#/"
            className="inline-flex items-center gap-2 rounded-xl border-[3px] border-indigo bg-white px-5 py-2.5 font-extrabold text-indigo shadow-[5px_5px_0_0_#2e3b96] transition-transform hover:-translate-y-0.5"
          >
            Back to the main page
            <ArrowRight className="size-4" />
          </a>
        </div>
      </main>

      <footer className="on-dark bg-ink text-white/70">
        <div className="pencil-stripe h-1.5" />
        <div className="mx-auto grid max-w-4xl gap-3 px-5 py-7 text-sm font-semibold sm:grid-cols-3">
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-4 text-yellow" />
            {SITE.address}
          </span>
          <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 hover:text-yellow">
            <Phone className="size-4 text-yellow" />
            {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-yellow">
            <Mail className="size-4 text-yellow" />
            {SITE.email}
          </a>
        </div>
      </footer>
    </div>
  )
}
