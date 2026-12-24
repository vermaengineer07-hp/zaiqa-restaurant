import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ShoppingBag, Phone, Snowflake, Sunrise, Sun, Sunset, Moon } from 'lucide-react'
import { MountainScene, seeded } from './HimachaliArt'
import Snowfall from './Snowfall'
import { siteConfig } from '../data/siteConfig'
import { useOrder } from '../context/OrderContext'

const PHASES = [
  { id: 'dawn', label: 'Dawn', icon: Sunrise },
  { id: 'day', label: 'Day', icon: Sun },
  { id: 'dusk', label: 'Dusk', icon: Sunset },
  { id: 'night', label: 'Night', icon: Moon },
]

const GREETINGS = [
  'Ram Ram ji!',
  'Khana kha ke jaana!',
  'Chai piyoge?',
  'Momos garma-garam hain!',
  'Aao ji, baitho ji!',
]

export default function Hero({ status }) {
  const heroRef = useRef(null)
  const [phase, setPhase] = useState(status.phase)
  const month = new Date().getMonth()
  const [snow, setSnow] = useState(month >= 10 || month <= 1) // Nov–Feb
  const [swing, setSwing] = useState(0)
  const [greeting, setGreeting] = useState(null)
  const { openDrawer, count } = useOrder()

  const stars = useMemo(() => {
    const r = seeded(3)
    return Array.from({ length: 70 }, () => ({ x: r() * 100, y: r() * 62, s: 1 + r() * 2, d: r() * 5 }))
  }, [])

  // Pointer + scroll parallax, written to CSS variables (no React re-render).
  useEffect(() => {
    const el = heroRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, mx = 0, my = 0, tx = 0, ty = 0, visible = true
    const onMove = e => {
      const r = el.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2
    }
    const tick = () => {
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06
      const sy = Math.min(window.scrollY, el.offsetHeight)
      el.style.setProperty('--mx', mx.toFixed(3))
      el.style.setProperty('--my', my.toFixed(3))
      el.style.setProperty('--sy', sy.toFixed(1))
      if (visible) raf = requestAnimationFrame(tick)
    }
    // Only animate while the hero is on screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      el.classList.toggle('is-paused', !visible)
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    el.addEventListener('pointermove', onMove)
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener('pointermove', onMove) }
  }, [])

  const ringSign = () => {
    setSwing(s => s + 1)
    setGreeting(GREETINGS[(swing) % GREETINGS.length])
  }

  return (
    <section className={`hero sky-${phase}`} id="home" ref={heroRef}>
      <div className="sky" aria-hidden="true">
        {PHASES.map(p => <div key={p.id} className={`sky-layer sky-layer-${p.id}`} />)}
        <div className="stars">
          {stars.map((s, i) => <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />)}
        </div>
        <div className="celestial" />
      </div>
      <MountainScene />
      <Snowfall active={snow} />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-watermark" aria-hidden="true">ज़ायक़ा</div>

      <div className="container hero-content">
        <div className="hero-copy">
          <span className={`live-pill ${status.isOpen ? (status.closingSoon ? 'soon' : 'open') : 'closed'}`}>
            <span className="live-dot" /> {status.label}
          </span>
          <p className="hero-greet">Ram Ram ji · <span lang="hi">स्वागत है</span></p>
          <h1>A taste of <em>the hills,</em><br />right by the road.</h1>
          <p className="hero-sub">Hot parathas for breakfast, steaming momos, kadai chicken and a warm cup of chai — served with true pahadi hospitality in Village Jol, Bilaspur.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#menu">Explore the menu <ArrowDown size={17} /></a>
            <button className="button button-glass" onClick={openDrawer}>
              <ShoppingBag size={17} /> {count ? `My order (${count})` : 'Build your order'}
            </button>
            <a className="button button-ghost" href={`tel:${siteConfig.phoneLink}`}><Phone size={16} /> Call</a>
          </div>
        </div>

        <div className="sign-wrap">
          <button
            key={swing}
            className={`hanging-sign ${swing ? 'swing-hard' : ''}`}
            onClick={ringSign}
            aria-label="ZAIQA wooden signboard — tap to say hello"
          >
            <span className="rope rope-l" /><span className="rope rope-r" />
            <span className="sign-board"><img src="/images/zaiqa-logo-600.webp" srcSet="/images/zaiqa-logo-600.webp 600w, /images/zaiqa-logo-1200.webp 1200w" sizes="(max-width: 760px) 190px, 360px" width="1200" height="800" alt="ZAIQA — Eat good, feel good" /></span>
          </button>
          {greeting && <span key={`g${swing}`} className="sign-bubble" role="status">{greeting}</span>}
          {!greeting && <span className="sign-hint">Tap the board ✦</span>}
        </div>
      </div>

      <div className="container hero-bottom">
        <div className="sky-switch" role="group" aria-label="Change the pahadi sky">
          <span className="sky-switch-label">Pahadi sky</span>
          {PHASES.map(({ id, label, icon: Icon }) => (
            <button key={id} className={phase === id ? 'active' : ''} onClick={() => setPhase(id)} aria-pressed={phase === id} title={label}>
              <Icon size={15} /><span>{label}</span>
            </button>
          ))}
          <button className={`snow-toggle ${snow ? 'active' : ''}`} onClick={() => setSnow(s => !s)} aria-pressed={snow} title="Toggle snowfall">
            <Snowflake size={15} /><span>Snow</span>
          </button>
        </div>
        <a className="scroll-cue" href="#welcome" aria-label="Scroll to discover"><span /></a>
      </div>
    </section>
  )
}
