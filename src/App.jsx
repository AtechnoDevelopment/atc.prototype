import { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import Resources from './components/Resources'
import EnrollBand from './components/EnrollBand'
import Contact from './components/Contact'
import Footer from './components/Footer'
import EnrollPage from './components/EnrollPage'

// The site is a single static page. Pages that live at '#/name' are routed
// here; plain '#about' anchors keep their normal in-page scroll behaviour.
function readRoute() {
  const { hash } = window.location
  if (!hash.startsWith('#/')) return ''
  return hash.slice(2).replace(/\/+$/, '')
}

function scrollToTop() {
  const root = document.documentElement
  const previous = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  window.scrollTo(0, 0)
  root.style.scrollBehavior = previous
}

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const previousRoute = useRef(route)

  useEffect(() => {
    const onHashChange = () => {
      const next = readRoute()
      setRoute(next)
      if (next || previousRoute.current) scrollToTop()
      previousRoute.current = next
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  if (route === 'enroll') return <EnrollPage />

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Programs />
        <Resources />
        <EnrollBand />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
