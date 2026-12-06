import Button from './Button'
import { SITE } from '../data/site'
import { ArrowRight, Star } from './Icons'

export default function EnrollBand() {
  return (
    <div className="on-dark relative overflow-hidden border-b-[3px] border-ink bg-indigo paper-grid-light px-5 py-16 text-center">
      <Star className="pointer-events-none absolute -left-10 top-6 size-40 rotate-12 text-white/[0.07]" />
      <Star className="pointer-events-none absolute -bottom-12 right-4 size-48 -rotate-12 text-yellow/15" />
      <div className="relative mx-auto max-w-2xl">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-tint">Enrollment is open</p>
        <h2 className="text-3xl font-extrabold leading-tight text-yellow md:text-4xl">Invest in your child’s future</h2>
        <p className="mx-auto mb-7 mt-3 max-w-xl text-lg font-semibold text-white/85">
          Reading is the foundation of learning. It boosts your child’s potential and opens the door to the world of words and knowledge.
        </p>
        <Button href={SITE.facebook} external variant="yellow">
          Enroll now
          <ArrowRight className="size-5" />
        </Button>
      </div>
    </div>
  )
}
