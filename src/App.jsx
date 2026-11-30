import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Expertise from './components/Expertise'
import Teknofest from './components/Teknofest'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <About />
      <Expertise />
      <Teknofest />
      <Contact />
    </div>
  )
}
