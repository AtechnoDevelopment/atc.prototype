import logo from '../assets/logo.png'
import Button from './Button'
import { NAV, SITE } from '../data/site'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-paper/95 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 px-5 py-3">
        <a href="#top" aria-label={`${SITE.name} home`} className="shrink-0">
          <span className="inline-flex items-center rounded-xl border-2 border-indigo bg-white px-2.5 py-1.5">
            <img src={logo} alt={SITE.name} width="170" height="51" className="h-[46px] w-auto" />
          </span>
        </a>
        <nav aria-label="Main" className="order-3 flex w-full gap-1 overflow-x-auto md:order-none md:ml-auto md:w-auto">
          {NAV.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-extrabold text-indigo/80 decoration-yellow decoration-[3px] underline-offset-[6px] transition-colors hover:text-indigo hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
        <Button href={SITE.facebook} external small className="ml-auto md:ml-0">Enroll now</Button>
      </div>
      <div className="pencil-stripe h-1.5" />
    </header>
  )
}
