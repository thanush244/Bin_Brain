import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Solutions from './components/Solutions'
import CaseStudies from './components/CaseStudies'
import Contact from './components/Contact'
import Footer from './components/Footer'
import HowItWorks from './components/HowItWorks'
import Impact from './components/Impact'
import UseCases from './components/UseCases'
import Pricing from './components/Pricing'
import Security from './components/Security'
import Resources from './components/Resources'
import Company from './components/Company'
import WaterRippleEffect from './components/WaterRippleEffect'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <WaterRippleEffect />
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Solutions />
      <HowItWorks />
      <Impact />
      <UseCases />
      <Pricing />
      <Security />
      <CaseStudies />
      <Resources />
      <Company />
      <Contact />
      <Footer />
    </div>
  )
}

export default App