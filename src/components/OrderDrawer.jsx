import { useEffect, useRef, useState } from 'react'
import { X, Plus, Minus, Trash2, Phone, ShoppingBag, MessageCircle } from 'lucide-react'
import { useOrder } from '../context/OrderContext'
import { siteConfig, whatsappLink } from '../data/siteConfig'
import DietMark from './DietMark'
import { formatPrice } from '../data/menu'

const MODES = ['Dine-in', 'Takeaway']

export default function OrderDrawer() {
  const { lines, count, total, setQty, clear, drawerOpen, closeDrawer } = useOrder()
  const [mode, setMode] = useState('Dine-in')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const panelRef = useRef(null)
  const drag = useRef(null)

  // Swipe the bottom sheet down to close it (mobile).
  const onDragStart = e => {
    if (window.innerWidth > 760 || e.target.closest('button')) return
    drag.current = { y: e.clientY, dy: 0 }
    panelRef.current.style.transition = 'none'
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onDragMove = e => {
    if (!drag.current) return
    drag.current.dy = Math.max(0, e.clientY - drag.current.y)
    panelRef.current.style.transform = `translateY(${drag.current.dy}px)`
  }
  const onDragEnd = () => {
    if (!drag.current) return
    const { dy } = drag.current
    drag.current = null
    panelRef.current.style.transition = ''
    panelRef.current.style.transform = ''
    if (dy > 90) closeDrawer()
  }
  const dragProps = { onPointerDown: onDragStart, onPointerMove: onDragMove, onPointerUp: onDragEnd, onPointerCancel: onDragEnd }

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = e => e.key === 'Escape' && closeDrawer()
    document.addEventListener('keydown', onKey)
    document.body.classList.add('drawer-open')
    panelRef.current?.focus()
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('drawer-open') }
  }, [drawerOpen, closeDrawer])

  const message = [
    'Ram Ram ji ZAIQA! I would like to order:',
    '',
    ...lines.map(l => `• ${l.qty} × ${l.name}${l.option ? ` (${l.option})` : ''} — ${formatPrice(l.lineTotal)}`),
    '',
    `Total: ${formatPrice(total)}`,
    '',
    `Order type: ${mode}`,
    name.trim() ? `Name: ${name.trim()}` : null,
    note.trim() ? `Note: ${note.trim()}` : null,
    '',
    'Please confirm availability. Thank you!',
  ].filter(v => v !== null).join('\n')

  return (
    <div className={`drawer-root ${drawerOpen ? 'open' : ''}`} aria-hidden={!drawerOpen}>
      <div className="drawer-backdrop" onClick={closeDrawer} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your order" tabIndex={-1} ref={panelRef} data-lenis-prevent>
        <div className="drawer-grab" {...dragProps}><span /></div>
        <div className="drawer-head" {...dragProps}>
          <div>
            <span className="eyebrow">Your thali</span>
            <h3>My order {count > 0 && <small>({count})</small>}</h3>
          </div>
          <button className="icon-btn" onClick={closeDrawer} aria-label="Close order"><X /></button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <ShoppingBag size={42} strokeWidth={1.2} />
            <span className="handwritten">Thali khaali hai!</span>
            <p>Your plate is empty. Add a few favourites from the menu and send them to us on WhatsApp.</p>
            <a className="button button-green" href="#menu" onClick={closeDrawer}>Browse the menu</a>
          </div>
        ) : (
          <>
            <ul className="drawer-lines">
              {lines.map(l => (
                <li key={l.key}>
                  <DietMark diet={l.diet} />
                  <div className="line-text">
                    <strong>{l.name}</strong>
                    <small>{l.option && `${l.option} · `}{formatPrice(l.price)} each</small>
                  </div>
                  <span className="line-total">{formatPrice(l.lineTotal)}</span>
                  <div className="stepper small">
                    <button onClick={() => setQty(l.key, l.qty - 1)} aria-label={`Remove one ${l.name}`}>{l.qty === 1 ? <Trash2 size={14} /> : <Minus size={14} />}</button>
                    <span>{l.qty}</span>
                    <button onClick={() => setQty(l.key, l.qty + 1)} aria-label={`Add one ${l.name}`}><Plus size={14} /></button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="drawer-form">
              <div className="mode-toggle" role="radiogroup" aria-label="Order type">
                {MODES.map(m => <button key={m} role="radio" aria-checked={mode === m} className={mode === m ? 'active' : ''} onClick={() => setMode(m)}>{m}</button>)}
              </div>
              <label><span>Your name <em>(optional)</em></span><input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Rohit" autoComplete="name" /></label>
              <label><span>Anything else? <em>(optional)</em></span><textarea rows={2} value={note} onChange={e => setNote(e.target.value)} placeholder="Less spicy, arriving at 8 PM…" /></label>
            </div>

            <div className="drawer-foot">
              <div className="drawer-total"><span>Total <small>({count} {count === 1 ? 'item' : 'items'})</small></span><strong>{formatPrice(total)}</strong></div>
              <a className="button button-whatsapp" href={whatsappLink(message)} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Send order on WhatsApp
              </a>
              <div className="drawer-foot-row">
                <a href={`tel:${siteConfig.phoneLink}`}><Phone size={14} /> Or call {siteConfig.phoneDisplay}</a>
                <button onClick={clear}>Clear all</button>
              </div>
              <p className="drawer-note">No online payment needed — we’ll confirm availability on WhatsApp.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
