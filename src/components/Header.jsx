import { useEffect, useState } from 'react'
import { Menu, X, Phone, ShoppingBag, Instagram, Facebook, MessageCircle } from 'lucide-react'
import { siteConfig, whatsappLink } from '../data/siteConfig'
import { useOrder } from '../context/OrderContext'
import { useScrollSpy } from '../hooks/useReveal'

const links = [
  ['Our story', 'welcome'],
  ['Menu', 'menu'],
  ['Gallery', 'gallery'],
  ['Find us', 'visit'],
]

export function Wordmark({ className = '' }) {
  return (
    <span className={`wordmark ${className}`}>
      <span className="wordmark-name">ZaiQa</span>
      <span className="wordmark-tag">Eat good, feel good.</span>
    </span>
  )
}

export default function Header({ status }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const { count, openDrawer } = useOrder()
  const active = useScrollSpy(['home', ...links.map(l => l[1])])

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40)
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? window.scrollY / max : 0)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
  }, [open])

  return (
    <header className={`site-header ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <a className="brand-lockup" href="#home" aria-label="ZaiQa — home" onClick={() => setOpen(false)}>
        <Wordmark />
      </a>
      <span className={`header-status ${status.isOpen ? 'open' : 'closed'}`} title={siteConfig.hours}>
        <span className="live-dot" />{status.isOpen ? 'Open now' : 'Closed'}
      </span>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-call" href={`tel:${siteConfig.phoneLink}`}><Phone size={15} /> {siteConfig.phoneDisplay}</a>
        <div className="nav-extras">
          <a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
          {siteConfig.social.instagram && <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer"><Instagram size={18} /> Instagram</a>}
          {siteConfig.social.facebook && <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer"><Facebook size={18} /> Facebook</a>}
        </div>
      </nav>
      <div className="header-actions">
        <a className="icon-circle header-call" href={`tel:${siteConfig.phoneLink}`} aria-label={`Call ${siteConfig.phoneDisplay}`}><Phone size={18} /></a>
        <button className="icon-circle order-btn" onClick={openDrawer} aria-label={`Open my order, ${count} items`}>
          <ShoppingBag size={18} />
          {count > 0 && <span key={count} className="order-badge">{count}</span>}
        </button>
        <button className="icon-circle mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
