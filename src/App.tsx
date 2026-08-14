import Hero from './components/Hero'
import Projects from './components/projects/Projects'
import About from './components/About'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-maroon"
      >
        Skip to projects
      </a>
      <Hero />
      <main>
        <Projects />
        <About />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}