import Button from './Button'
import SoundBlender from './SoundBlender'
import { SITE, STATS } from '../data/site'
import { MapPin, Pencil, Star } from './Icons'

const STAT_COLORS = ['text-yellow', 'text-cyan', 'text-green', 'text-pink']

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden border-b-[3px] border-indigo bg-cyan paper-grid-light">
        <Star className="pointer-events-none absolute -right-10 -top-10 size-32 rotate-12 text-yellow/25" />
        <Star className="pointer-events-none absolute bottom-10 left-[42%] hidden size-16 -rotate-12 text-white/30 lg:block" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.05fr_0.95fr] md:py-20">
          <div>
            <span className="mb-5 inline-flex max-w-full -rotate-1 items-center gap-1.5 rounded-lg border-2 border-ink bg-yellow px-3 py-1 text-[0.68rem] font-extrabold uppercase leading-tight tracking-[0.08em] text-ink sm:text-xs sm:tracking-[0.12em]">
              <MapPin className="size-3.5" />
              Panabo City, Davao del Norte
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.05] text-indigo-dark md:text-[3.4rem]">
              Where young learners learn to <span className="marker-yellow">read</span> with confidence
            </h1>
            <p className="mt-5 max-w-xl text-lg font-semibold leading-relaxed text-indigo-dark">
              Phonics-based reading, plus math, science, English and more. Our reading program aims to get pupils reading proficiently in about 15 hours of sessions.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button href={SITE.facebook} external>Enroll now</Button>
              <Button href="#resources" variant="secondary">Browse free resources</Button>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm font-extrabold text-indigo-dark">
              <Pencil className="size-4" />
              Ages 3 and up · small-group sessions · original ATC materials
            </p>
          </div>
          <SoundBlender />
        </div>
      </section>

      <div className="border-b-[3px] border-ink bg-indigo paper-grid-light">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-6 px-5 py-7 sm:grid-cols-4">
          {STATS.map(({ value, label }, i) => (
            <div key={label} className="border-l-[3px] border-white/25 pl-4 first:border-l-0 first:pl-0 sm:border-l-[3px] sm:pl-4 sm:first:border-l-0 sm:first:pl-0">
              <dt className={`font-display text-xl font-extrabold leading-none sm:text-2xl md:text-3xl ${STAT_COLORS[i % STAT_COLORS.length]}`}>{value}</dt>
              <dd className="mt-1.5 text-sm font-semibold text-white/80">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  )
}
