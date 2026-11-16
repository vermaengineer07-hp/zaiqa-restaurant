import { useEffect, useState } from 'react'
import { Menu, X, Phone, ShoppingBag } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { useOrder } from '../context/OrderContext'
import { useScrollSpy } from '../hooks/useReveal'

const links = [
  ['Our story', 'welcome'],
  ['Menu', 'menu'],
  ['Gallery', 'gallery'],
  ['Find us', 'visit'],
]

export default function Header({ status }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const { count, openDrawer } = useOrder()
  const active = useScrollSpy(['home', ...links.map(l => l[1])])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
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
      <a className="brand-lockup" href="#home" aria-label="ZAIQA home">
        <img src="/images/zaiqa-logo.png" alt="ZAIQA — Eat good, feel good" />
      </a>
      <span className={`header-status ${status.isOpen ? 'open' : 'closed'}`} title={siteConfig.hours}>
        <span className="live-dot" />{status.isOpen ? 'Open now' : 'Closed'}
      </span>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-call" href={`tel:${siteConfig.phoneLink}`}><Phone size={15} /> {siteConfig.phoneDisplay}</a>
      </nav>
      <div className="header-actions">
        <button className="order-btn" onClick={openDrawer} aria-label={`Open my order, ${count} items`}>
          <ShoppingBag size={18} />
          {count > 0 && <span key={count} className="order-badge">{count}</span>}
        </button>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
