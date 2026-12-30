import Header from './components/Header'
import Hero from './components/Hero'
import Welcome from './components/Welcome'
import CravingPicker from './components/CravingPicker'
import MenuSection from './components/MenuSection'
import Gallery from './components/Gallery'
import Visit from './components/Visit'
import GoogleReview from './components/GoogleReview'
import Footer from './components/Footer'
import OrderDrawer from './components/OrderDrawer'
import FloatingActions from './components/FloatingActions'
import { KulluBand } from './components/HimachaliArt'
import { OrderProvider } from './context/OrderContext'
import { useOpenStatus } from './hooks/useOpenStatus'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { whatsappLink } from './data/siteConfig'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './hooks/useReveal'

function App() {
  const status = useOpenStatus()
  useSmoothScroll()
  return (
    <OrderProvider>
      <a className="skip-link" href="#menu">Skip to menu</a>
      <Header status={status} />
      <main>
        <Hero status={status} />
        <KulluBand />
        <Welcome />
        <CravingPicker />
        <MenuSection />
        <Gallery />

        <section className="mountain-callout">
          <div className="mountain-callout-bg" />
          <Reveal className="container mountain-callout-content">
            <span className="eyebrow">Good food. Good mood.</span>
            <h2>Your table is<br /><em>waiting.</em></h2>
            <p>Make today a little more delicious. Visit us in Village Jol.</p>
            <a className="button button-gold" href={whatsappLink()} target="_blank" rel="noreferrer">Say hello on WhatsApp <ArrowUpRight size={17} /></a>
          </Reveal>
        </section>

        <Visit status={status} />
        <GoogleReview />
      </main>
      <Footer />
      <OrderDrawer />
      <FloatingActions />
    </OrderProvider>
  )
}

export default App
