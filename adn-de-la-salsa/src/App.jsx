import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import Benefits from './components/Benefits.jsx'
import Uses from './components/Uses.jsx'
import MissionVision from './components/MissionVision.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Benefits />
        <Uses />
        <MissionVision />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
