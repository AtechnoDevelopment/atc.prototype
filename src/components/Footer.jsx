import logo from '../assets/logo.png'
import { SITE } from '../data/site'
import { Facebook, Play } from './Icons'

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-white/70">
      <div className="pencil-stripe h-1.5" />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-5 py-8">
        <a href="#top" aria-label={`${SITE.name} home`}>
          <span className="inline-flex items-center rounded-xl bg-white px-2.5 py-1.5">
            <img src={logo} alt={SITE.name} width="134" height="40" className="h-9 w-auto" />
          </span>
        </a>
        <p className="text-sm font-semibold">
          © {new Date().getFullYear()} {SITE.name}, Panabo City
        </p>
        <div className="flex items-center gap-2">
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white/25 px-3 py-1.5 text-sm font-extrabold text-white transition-colors hover:border-yellow hover:text-yellow"
          >
            <Facebook className="size-4" />
            Facebook
          </a>
          <a
            href={SITE.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white/25 px-3 py-1.5 text-sm font-extrabold text-white transition-colors hover:border-yellow hover:text-yellow"
          >
            <Play className="size-4" />
            YouTube
          </a>
        </div>
      </div>
    </footer>
  )
}
