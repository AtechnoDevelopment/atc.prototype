import Button from './Button'
import Section from './Section'
import { SITE } from '../data/site'
import { ACCENTS } from './accents'
import { Facebook, Mail, MapPin, Phone, Play } from './Icons'

const card = 'rounded-2xl border-[3px] border-indigo bg-white p-6 shadow-hard-indigo'

export default function Contact() {
  const rows = [
    {
      icon: Mail,
      color: 'orange',
      label: 'Email',
      value: <a className="underline decoration-yellow decoration-2 underline-offset-4 hover:text-indigo" href={`mailto:${SITE.email}`}>{SITE.email}</a>,
    },
    {
      icon: Phone,
      color: 'pink',
      label: 'Phone',
      value: <a className="underline decoration-yellow decoration-2 underline-offset-4 hover:text-indigo" href={`tel:${SITE.phone}`}>{SITE.phone}</a>,
    },
    { icon: MapPin, color: 'blue', label: 'Address', value: SITE.address },
  ]

  return (
    <Section
      id="contact"
      tone="cyan"
      kicker="Say hello"
      title="Contact us"
      intro="Message us on Facebook to enroll or ask about schedules."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <ul className={`${card} grid gap-4`}>
          {rows.map(({ icon: Icon, color, label, value }) => (
            <li key={label} className="flex items-start gap-4">
              <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${ACCENTS[color].badge}`}>
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-muted">{label}</span>
                <span className="block wrap-anywhere font-semibold text-ink">{value}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className={card}>
          <div className="mb-3 inline-grid size-11 place-items-center rounded-lg bg-indigo text-white">
            <MapPin className="size-5" />
          </div>
          <h3 className="text-xl font-extrabold text-indigo-dark">Find us</h3>
          <p className="mb-5 mt-1 text-muted">We are in Panabo City, Davao del Norte.</p>
          <div className="flex flex-wrap gap-2.5">
            <Button href={SITE.mapsUrl} external small>Open in Google Maps</Button>
            <Button href={SITE.youtube} external small variant="secondary">
              <Play className="size-4" />
              YouTube
            </Button>
          </div>
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-indigo underline decoration-yellow decoration-2 underline-offset-4 hover:text-indigo-dark"
          >
            <Facebook className="size-4" />
            Message us on Facebook
          </a>
        </div>
      </div>
    </Section>
  )
}
