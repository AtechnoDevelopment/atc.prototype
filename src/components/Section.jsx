const TONES = {
  paper: 'bg-paper',
  cream: 'bg-cream',
  cyan: 'bg-cyan paper-grid-light',
}

function Squiggle() {
  return (
    <svg className="mt-2 h-2.5 w-28 text-yellow" viewBox="0 0 120 10" fill="none" aria-hidden="true">
      <path d="M2 7c8-6 16-6 24 0s16 6 24 0 16-6 24 0 16 6 24 0 16-6 20-1" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export default function Section({ id, tone = 'paper', kicker, title, intro, children }) {
  const dark = tone === 'cyan'
  return (
    <section id={id} className={`py-14 md:py-20 ${TONES[tone]}`}>
      <div className="mx-auto max-w-6xl px-5">
        {(kicker || title) && (
          <div className="mb-10 max-w-2xl">
            {kicker && (
              <p className={`mb-2 text-xs font-extrabold uppercase tracking-[0.18em] ${dark ? 'text-indigo-dark' : 'text-indigo'}`}>{kicker}</p>
            )}
            {title && (
              <h2 className={`text-3xl font-extrabold leading-tight md:text-4xl ${dark ? 'text-indigo-dark' : 'text-indigo-dark'}`}>
                {title}
              </h2>
            )}
            <Squiggle />
            {intro && (
              <p className={`mt-3 text-lg ${dark ? 'text-indigo-dark' : 'text-muted'}`}>{intro}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
