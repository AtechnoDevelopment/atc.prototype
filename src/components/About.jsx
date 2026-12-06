import Section from './Section'
import {
  Award,
  Eye,
  InfinitySymbol,
  Key,
  Lightbulb,
  Pencil,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Target,
  Users,
} from './Icons'
import { ACCENTS } from './accents'
import classroom from '../assets/Background_Children.jpeg'

const POINTS = [
  { icon: Star, color: 'orange', title: 'Proven phonics system', text: 'From letter sounds to short sentences and reading passages.' },
  { icon: Pencil, color: 'blue', title: 'Original materials', text: 'Books, worksheets and multimedia created by ATC.' },
  { icon: Sparkles, color: 'green', title: 'Starts early', text: 'Pupils as young as 3 and 4 practice reading in English and Filipino.' },
]

const VALUES = [
  { icon: Award, color: 'orange', title: 'Excellence', text: 'We deliver top-quality education and services that meet the highest standards.' },
  { icon: Lightbulb, color: 'yellow', title: 'Innovation', text: 'We embrace new teaching methods and keep finding better ways to help learners.' },
  { icon: Users, color: 'blue', title: 'Collaboration', text: 'We build a supportive community around open communication and teamwork.' },
  { icon: Sprout, color: 'green', title: 'Growth mindset', text: 'We treat challenges as steps forward and value steady personal and academic growth.' },
  { icon: Key, color: 'pink', title: 'Empowerment', text: 'We help learners take ownership of their learning with skills they can use in real life.' },
  { icon: ShieldCheck, color: 'indigo', title: 'Integrity', text: 'We hold ourselves to high standards of honesty and ethical behavior in all we do.' },
  { icon: InfinitySymbol, color: 'cyan', title: 'Lifelong learning', text: 'We encourage learners to keep expanding their knowledge long after they leave ATC.' },
]

const LADDER = [
  { title: 'Fundamentals', text: 'Letter sounds, number sense and the study habits every lesson depends on.', color: 'orange' },
  { title: 'Pre-requisites', text: 'We check what is already solid and fill the gaps before moving up.', color: 'yellow' },
  { title: 'Scaffolded practice', text: 'Guided steps with feedback, so each rung is secure before the next one.', color: 'green' },
  { title: 'Target knowledge or skill', text: 'Independent, confident use of everything that was built along the way.', color: 'indigo' },
]

const LADDER_INDENT = ['sm:ml-0', 'sm:ml-[4%]', 'sm:ml-[8%]', 'sm:ml-[12%]']

const JUMP_LINKS = [
  { href: '#mission', label: 'Mission' },
  { href: '#vision', label: 'Vision' },
  { href: '#values', label: 'Values' },
  { href: '#methodology', label: 'Methodology' },
]

function IdentityCard({ id, icon: Icon, color, label, shadow, children }) {
  const accent = ACCENTS[color]
  return (
    <article
      id={id}
      className={`relative overflow-hidden rounded-2xl border-[3px] border-ink bg-white p-6 pt-8 sm:p-7 sm:pt-9 ${shadow}`}
    >
      <span className={`absolute inset-x-0 top-0 h-2.5 ${accent.bar}`} aria-hidden="true" />
      <div className="flex items-center gap-3">
        <span className={`grid size-11 shrink-0 place-items-center rounded-xl border-2 border-ink ${accent.badge}`}>
          <Icon className="size-5" />
        </span>
        <h3 className="text-2xl font-extrabold leading-none text-indigo-dark">{label}</h3>
      </div>
      <p className="mt-4 text-[1.02rem] font-semibold leading-relaxed text-ink">{children}</p>
    </article>
  )
}

export default function About() {
  return (
    <>
      <Section
        id="about"
        kicker="Who we are"
        title="The tutorial center behind the pencil marks"
        intro="A neighborhood learning center in Panabo City, built around reading, fundamentals and small-group teaching."
      >
        <nav aria-label="About this center" className="mb-10 flex flex-wrap gap-2.5">
          {JUMP_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="inline-flex items-center rounded-full border-2 border-indigo bg-white px-4 py-1.5 text-sm font-extrabold text-indigo shadow-hard-sm transition-colors hover:bg-yellow hover:text-ink"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="grid items-start gap-12 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h3 className="mb-4 text-2xl font-extrabold text-indigo-dark md:text-3xl">Our Reading Program</h3>
            <div className="max-w-xl space-y-3.5 text-[1.05rem] leading-relaxed text-muted">
              <p>ATC’s Reading Program is designed to be efficient and fun for young learners, using the proven system of phonemics. We are actively creating our own original materials: books, worksheets, multimedia and more.</p>
              <p>With our experience, expertise and research, we keep finding new ways to make learning easier and more fun.</p>
            </div>
            <ul className="mt-7 grid gap-3.5">
              {POINTS.map(({ icon: Icon, color, title, text }) => {
                const accent = ACCENTS[color]
                return (
                  <li key={title} className="flex items-start gap-4 rounded-xl border-2 border-indigo/15 bg-white p-4">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${accent.badge}`}>
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <b className="block font-display text-lg leading-snug text-indigo-dark">{title}</b>
                      <span className="text-sm text-muted">{text}</span>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md px-3 py-4 md:rotate-2">
            <div className="relative rounded-xl border-[3px] border-indigo bg-white p-2.5 shadow-hard-indigo">
              <span className="absolute -top-3.1 left-[-30px] z-10 h-7 w-30 -rotate-35 border border-ink/10 bg-yellow/85" aria-hidden="true" />
              <span className="absolute -bottom-1 right-[-40px] z-10 h-7 w-30 rotate-140 border border-ink/10 bg-pink/75" aria-hidden="true" />
              <img
                src={classroom}
                alt="Children learning together at Ajarn Tutorial Center"
                className="aspect-[4/3] w-full rounded-lg object-cover"
                loading="lazy"
              />
            </div>
            <p className="mt-6 text-center text-sm font-extrabold text-indigo-dark/70">Small groups, plenty of practice.</p>
          </div>
        </div>
      </Section>

      <Section
        tone="cyan"
        kicker="What guides us"
        title="Mission, vision, values and methodology"
        intro="The principles behind every session, and the step-by-step method we use to build real skills."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <IdentityCard id="mission" icon={Target} color="orange" label="Mission" shadow="shadow-hard-indigo">
            Provide learning tools and techniques that prepare and empower learners with diverse skills for a changing world. Ajarn Tutorial Center fosters creative application, critical thinking, problem-solving and holistic growth.
          </IdentityCard>
          <IdentityCard id="vision" icon={Eye} color="blue" label="Vision" shadow="shadow-hard-indigo">
            To be a leading educational hub, Ajarn Tutorial Center envisions a future where learners excel, innovate and contribute globally through practical skills, creativity and lifelong learning.
          </IdentityCard>
        </div>

        <div className="mt-14">
          <h3 id="values" className="text-2xl font-extrabold text-indigo-dark md:text-3xl">Our values</h3>
          <p className="mt-1.5 max-w-2xl font-semibold text-indigo-dark">
            Seven commitments that shape how we teach and how learners grow.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, color, title, text }) => {
              const accent = ACCENTS[color]
              return (
                <li
                  key={title}
                  className="rounded-xl border-[2.5px] border-indigo/20 bg-white p-5 transition-colors hover:border-indigo"
                >
                  <span className={`mb-4 grid size-10 place-items-center rounded-lg ${accent.badge}`}>
                    <Icon className="size-5" />
                  </span>
                  <h4 className="text-lg font-extrabold leading-tight text-indigo-dark">{title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h3 id="methodology" className="text-2xl font-extrabold text-indigo-dark md:text-3xl">
              The Learner’s Builder Ladder
            </h3>
            <p className="mt-3 text-lg font-semibold leading-relaxed text-indigo-dark">
              A structured system where learners build the necessary fundamentals and pre-requisites that scaffold their way toward the target knowledge or skill — a step-by-step path to mastery.
            </p>
            <p className="mt-3 font-semibold leading-relaxed text-indigo-dark">
              Every lesson is one rung: we check what a learner already knows, fill the gaps, then build upward until they can use the skill on their own.
            </p>
          </div>

          <ol className="space-y-3">
            {LADDER.map(({ title, text, color }, i) => {
              const accent = ACCENTS[color]
              return (
                <li
                  key={title}
                  className={`flex items-start gap-4 rounded-xl border-[3px] border-ink bg-white p-4 shadow-hard-sm sm:p-5 ${LADDER_INDENT[i]}`}
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-lg font-display text-lg font-extrabold ${accent.badge}`}>
                    {i + 1}
                  </span>
                  <div>
                    <b className="block font-display text-lg leading-snug text-indigo-dark">{title}</b>
                    <span className="text-sm leading-relaxed text-muted">{text}</span>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </Section>
    </>
  )
}
