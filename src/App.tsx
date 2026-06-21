import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { FuelForMind } from './components/FuelForMind'
import { CleanLabel } from './components/CleanLabel'
import { ClarityBlend } from './components/ClarityBlend'
import { LifestyleCarousel } from './components/LifestyleCarousel'
import { EcoBanner } from './components/EcoBanner'
import { Bundle } from './components/Bundle'
import { EnergyBand } from './components/EnergyBand'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
      </div>
      <Header />
      <main>
        <Hero />
        <FuelForMind />
        <EnergyBand variant="charge" />
        <ClarityBlend />
        <CleanLabel />
        <EnergyBand variant="energy" reverse />
        <LifestyleCarousel />
        <EcoBanner />
        <Bundle />
      </main>
      <Footer />
    </>
  )
}

export default App
