import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import Resources from './components/Resources'
import EnrollBand from './components/EnrollBand'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:border-2 focus:border-ink focus:bg-yellow focus:px-4 focus:py-2 focus:font-extrabold focus:text-ink"
      >
        Skip to content
      </a>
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
