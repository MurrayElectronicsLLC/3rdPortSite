import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { LogoBar } from './components/LogoBar'
import { Features } from './components/Features'
import { HowItWorks } from './components/HowItWorks'
import { Metrics } from './components/Metrics'
import { Pricing } from './components/Pricing'
import { Testimonials } from './components/Testimonials'
import { CTA } from './components/CTA'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoBar />
        <Features />
        <HowItWorks />
        <Metrics />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default App
