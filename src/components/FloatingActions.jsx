import { Home, BookOpen, MapPin, ShoppingBag, MessageCircle, CheckCircle2 } from 'lucide-react'
import { whatsappLink } from '../data/siteConfig'
import { useOrder } from '../context/OrderContext'
import { useScrollSpy } from '../hooks/useReveal'

const SECTIONS = ['home', 'welcome', 'menu', 'gallery', 'visit']

export default function FloatingActions() {
  const { count, openDrawer, toast, drawerOpen } = useOrder()
  const section = useScrollSpy(SECTIONS)
  const tab = drawerOpen ? 'order' : section === 'menu' ? 'menu' : section === 'visit' ? 'visit' : section === 'gallery' ? '' : 'home'

  return (
    <>
      {toast && (
        <div key={toast.id} className="toast" role="status">
          <CheckCircle2 size={18} /> <span>{toast.message}</span>
          <button onClick={openDrawer}>View</button>
        </div>
      )}

      {/* Desktop floating buttons */}
      <div className="float-stack">
        {count > 0 && (
          <button className="float-order" onClick={openDrawer} aria-label={`View my order, ${count} items`}>
            <ShoppingBag size={19} /><span>My order</span><b key={count}>{count}</b>
          </button>
        )}
        <a className="float-wa" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat with ZaiQa on WhatsApp">
          <MessageCircle size={20} /><span>Chat with us</span>
        </a>
      </div>

      {/* Mobile app-style tab bar */}
      <nav className="mobile-dock" aria-label="Quick actions">
        <a href="#home" className={tab === 'home' ? 'active' : ''}><Home size={21} /><span>Home</span></a>
        <a href="#menu" className={tab === 'menu' ? 'active' : ''}><BookOpen size={21} /><span>Menu</span></a>
        <button onClick={openDrawer} className={`dock-order ${tab === 'order' ? 'active' : ''}`} aria-label={`My order, ${count} items`}>
          <span className="dock-order-icon"><ShoppingBag size={22} />{count > 0 && <b key={count}>{count}</b>}</span><span>Order</span>
        </button>
        <a href="#visit" className={tab === 'visit' ? 'active' : ''}><MapPin size={21} /><span>Visit</span></a>
        <a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={21} /><span>Chat</span></a>
      </nav>
    </>
  )
}
