import { nav } from './data'
import { useReveal, useScroll, useActiveSection, useDecorMouse, useBridges } from './hooks'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Contact from './components/Contact'

const ids = nav.map((n) => n.id)

export default function App() {
  useReveal()
  useDecorMouse()
  useBridges()
  const { progress, scrolled } = useScroll()
  const active = useActiveSection(ids)

  return (
    <>
      <div className="scroll-bar" style={{ transform: `scaleX(${progress})` }} />
      <Navbar scrolled={scrolled} active={active} />
      <main>
        <Hero progress={progress} />
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
