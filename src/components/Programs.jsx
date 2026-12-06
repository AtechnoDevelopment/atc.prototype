import Section from './Section'
import { PROGRAMS } from '../data/site'
import { PROGRAM_ICONS } from './Icons'
import { ACCENTS } from './accents'

export default function Programs() {
  return (
    <Section
      id="programs"
      tone="cream"
      kicker="What we teach"
      title="Programs"
      intro="From first letter sounds to licensure review, choose what fits your child or your goal."
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
        {PROGRAMS.map(({ icon, color, title, text, items }) => {
          const accent = ACCENTS[color]
          const Icon = PROGRAM_ICONS[icon]
          return (
            <article
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border-[3px] border-ink bg-white p-6 pt-8 transition-transform duration-150 hover:-translate-y-1"
              style={{ boxShadow: `5px 5px 0 0 ${accent.hex}` }}
            >
              <span className={`absolute inset-x-0 top-0 h-2.5 ${accent.bar}`} aria-hidden="true" />
              <div className={`mb-4 inline-grid size-12 place-items-center rounded-xl ${accent.badge}`}>
                <Icon className="size-6" />
              </div>
              <h3 className="mb-2 text-xl font-extrabold text-indigo-dark">{title}</h3>
              {text && <p className="text-[0.95rem] text-muted">{text}</p>}
              {items && (
                <ul className="mt-3 space-y-1.5">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-muted">
                      <span className={`mt-[7px] size-1.5 shrink-0 rounded-full ${accent.dot}`} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          )
        })}
      </div>
    </Section>
  )
}
