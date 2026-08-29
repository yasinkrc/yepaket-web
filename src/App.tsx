import { AppShowcase } from './components/AppShowcase'
import { Business } from './components/Business'
import { Faq } from './components/Faq'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Impact } from './components/Impact'
import { Marquee } from './components/Marquee'
import { Steps } from './components/Steps'
import { WhyGrid } from './components/WhyGrid'

export default function App() {
  return (
    <div className="relative">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Steps />
        <WhyGrid />
        <AppShowcase />
        <Impact />
        <Business />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
