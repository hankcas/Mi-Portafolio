import { useLayoutEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'

function App() {
  // The inline script in index.html already applied the theme. The pre-rendered
  // HTML cannot know it, so the button icon is synced right after loading.
  const [darkMode, setDarkMode] = useState(false)

  useLayoutEffect(() => {
    setDarkMode(document.documentElement.dataset.theme === 'dark')
  }, [])

  useRevealOnScroll()

  const toggleTheme = () => {
    const theme = darkMode ? 'light' : 'dark'
    setDarkMode(!darkMode)
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // localStorage can be blocked (private mode): the theme still works for this visit.
    }
  }

  return (
    <>
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default App
