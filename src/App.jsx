import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import PanicMeter from './components/PanicMeter.jsx'
import Process from './components/Process.jsx'
import RotCalculator from './components/RotCalculator.jsx'
import WallSection from './components/WallSection.jsx'
import Projects from './components/Projects.jsx'
import About from './components/About.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // Val från plankan, tjänsterna och panikmätaren följer med ner till formuläret.
  const [service, setService] = useState('')
  const [panic, setPanic] = useState(null)

  return (
    <>
      <a className="skip" href="#innehall">Hoppa till innehållet</a>
      <Header />
      <main id="innehall">
        <Hero onPick={setService} />
        <Services onPick={setService} />
        <PanicMeter onPanic={setPanic} />
        <Process />
        <RotCalculator />
        <WallSection />
        <Projects />
        <About />
        <Faq />
        <Contact service={service} onService={setService} panic={panic} onClearPanic={() => setPanic(null)} />
      </main>
      <Footer />
    </>
  )
}
