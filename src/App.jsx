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
