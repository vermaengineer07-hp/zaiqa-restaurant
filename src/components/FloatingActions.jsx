import { BookOpen, Phone, ShoppingBag, MessageCircle, CheckCircle2 } from 'lucide-react'
import { siteConfig, whatsappLink } from '../data/siteConfig'
import { useOrder } from '../context/OrderContext'

export default function FloatingActions() {
  const { count, openDrawer, toast } = useOrder()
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
        <a className="float-wa" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat with ZAIQA on WhatsApp">
          <MessageCircle size={20} /><span>Chat with us</span>
        </a>
      </div>

      {/* Mobile bottom dock */}
      <nav className="mobile-dock" aria-label="Quick actions">
        <a href="#menu"><BookOpen size={20} /><span>Menu</span></a>
        <a href={`tel:${siteConfig.phoneLink}`}><Phone size={20} /><span>Call</span></a>
        <button onClick={openDrawer} className="dock-order">
          <span className="dock-order-icon"><ShoppingBag size={21} />{count > 0 && <b key={count}>{count}</b>}</span><span>Order</span>
        </button>
        <a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={20} /><span>WhatsApp</span></a>
      </nav>
    </>
  )
}
