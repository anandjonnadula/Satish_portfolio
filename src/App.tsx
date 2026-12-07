import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { projects } from './data/content'
import Navbar from './components/layout/Navbar'
import { BackToTop, BlueprintOverlay, CustomCursor, Footer } from './components/layout/Chrome'
import ProjectDeepDive from './components/projects/ProjectDeepDive'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Research from './sections/Research'
import Education from './sections/Education'
import Certifications from './sections/Certifications'
import Leadership from './sections/Leadership'
import Contact from './sections/Contact'

const PREFIX = '#project/'
const projectFromHash = () => {
  const h = window.location.hash
  if (!h.startsWith(PREFIX)) return null
  const id = h.slice(PREFIX.length)
  return projects.some((p) => p.id === id) ? id : null
}

export default function App() {
  // The deep dive is addressable (#project/<id>) so it can be shared and closed with Back.
  const [openId, setOpenId] = useState<string | null>(projectFromHash)

  useEffect(() => {
    const sync = () => setOpenId(projectFromHash())
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  const open = useCallback((id: string) => {
    history.pushState(null, '', `${PREFIX}${id}`)
    setOpenId(id)
  }, [])
  const navigate = useCallback((id: string) => {
    history.replaceState(null, '', `${PREFIX}${id}`)
    setOpenId(id)
  }, [])
  const close = useCallback(() => {
    history.replaceState(null, '', '#projects')
    setOpenId(null)
  }, [])

  const project = projects.find((p) => p.id === openId)

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects onOpen={open} />
        <Skills />
        <Research onOpen={open} />
        <Education />
        <Certifications />
        <Leadership />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <BlueprintOverlay />
      <CustomCursor />
      <AnimatePresence>
        {project && <ProjectDeepDive key="deepdive" project={project} onClose={close} onNavigate={navigate} />}
      </AnimatePresence>
    </MotionConfig>
  )
}
