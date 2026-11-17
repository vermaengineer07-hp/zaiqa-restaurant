import { useEffect, useRef, useState } from 'react'
import { X, Plus, Minus, Trash2, Phone, ShoppingBag, MessageCircle, LocateFixed, MapPin, Loader2, Bike } from 'lucide-react'
import { useOrder } from '../context/OrderContext'
import { siteConfig, whatsappLink, distanceKm, deliveryFee, pinLink } from '../data/siteConfig'
import DietMark from './DietMark'
import { formatPrice } from '../data/menu'

const MODES = ['Dine-in', 'Takeaway', 'Delivery']
const D = siteConfig.delivery

export default function OrderDrawer() {
  const { lines, count, total, setQty, clear, drawerOpen, closeDrawer } = useOrder()
  const [mode, setMode] = useState('Dine-in')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [address, setAddress] = useState('')
  const [geo, setGeo] = useState({ state: 'idle' }) // idle | loading | ok | error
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

  const isDelivery = mode === 'Delivery'
  const km = geo.state === 'ok' ? distanceKm(geo.coords) : null
  const fee = isDelivery && km !== null ? deliveryFee(total, km) : null
  const outOfRange = isDelivery && km !== null && fee === null
  const grandTotal = total + (fee ?? 0)
  const needsMoreForFree = isDelivery && total < D.freeMinOrder ? D.freeMinOrder - total : 0
  const canSend = !isDelivery || (!outOfRange && (geo.state === 'ok' || address.trim().length > 3))

  const shareLocation = () => {
    if (!navigator.geolocation) { setGeo({ state: 'error', msg: 'Location isn’t supported on this browser — please type your address.' }); return }
    setGeo({ state: 'loading' })
    navigator.geolocation.getCurrentPosition(
      p => setGeo({ state: 'ok', coords: { lat: p.coords.latitude, lng: p.coords.longitude } }),
      e => setGeo({ state: 'error', msg: e.code === 1 ? 'Location permission denied — allow it in browser settings, or type your address.' : 'Couldn’t get your location — please try again or type your address.' }),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    )
  }

  const deliveryLines = isDelivery ? [
    '',
    '*Delivery details*',
    address.trim() ? `Address: ${address.trim()}` : null,
    geo.state === 'ok' ? `My location: ${pinLink(geo.coords)}` : 'Location: not shared',
    km !== null ? `Approx. distance: ${km.toFixed(1)} km` : null,
  ] : []

  const message = [
    'Ram Ram ji ZAIQA! I would like to order:',
    '',
    ...lines.map(l => `• ${l.qty} × ${l.name}${l.option ? ` (${l.option})` : ''} — ${formatPrice(l.lineTotal)}`),
    '',
    isDelivery ? `Subtotal: ${formatPrice(total)}` : `Total: ${formatPrice(total)}`,
    isDelivery ? `Delivery: ${fee === null ? 'to be confirmed' : fee === 0 ? 'FREE' : formatPrice(fee)}` : null,
    isDelivery ? `Total: ${formatPrice(grandTotal)}${fee === null ? ' + delivery' : ''}` : null,
    '',
    `Order type: ${mode}`,
    name.trim() ? `Name: ${name.trim()}` : null,
    note.trim() ? `Note: ${note.trim()}` : null,
    ...deliveryLines,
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
            <div className="drawer-body">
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

                {isDelivery && (
                  <div className="delivery-box">
                    <p className="delivery-rules"><Bike size={16} /> <span><b>Free delivery</b> on orders of {formatPrice(D.freeMinOrder)}+ within {D.freeRadiusKm} km. Otherwise {formatPrice(D.baseFee)} within {D.baseRadiusKm} km, + {formatPrice(D.perKmBeyond)}/km beyond (up to {D.maxRadiusKm} km).</span></p>
                    <button type="button" className={`locate-btn ${geo.state}`} onClick={shareLocation} disabled={geo.state === 'loading'}>
                      {geo.state === 'loading' ? <Loader2 size={16} className="spin" /> : geo.state === 'ok' ? <MapPin size={16} /> : <LocateFixed size={16} />}
                      {geo.state === 'loading' ? 'Finding you…' : geo.state === 'ok' ? `Location added · ~${km.toFixed(1)} km away` : 'Share my current location'}
                    </button>
                    {geo.state === 'ok' && !outOfRange && <small className="geo-hint">Not at the delivery spot? Type the address below too.</small>}
                    {geo.state === 'error' && <small className="geo-hint error">{geo.msg}</small>}
                    {outOfRange && <small className="geo-hint error">Sorry, you’re about {km.toFixed(0)} km away — beyond our {D.maxRadiusKm} km delivery area. Takeaway is always welcome!</small>}
                    {!outOfRange && needsMoreForFree > 0 && <small className="geo-hint good">Add {formatPrice(needsMoreForFree)} more for free delivery (within {D.freeRadiusKm} km).</small>}
                    <label><span>Delivery address / landmark {geo.state === 'ok' && <em>(optional)</em>}</span><textarea rows={2} value={address} onChange={e => setAddress(e.target.value)} placeholder="House no., village, nearby landmark…" autoComplete="street-address" /></label>
                  </div>
                )}

                <label><span>Your name <em>(optional)</em></span><input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Rohit" autoComplete="name" /></label>
                <label><span>Anything else? <em>(optional)</em></span><textarea rows={2} value={note} onChange={e => setNote(e.target.value)} placeholder="Less spicy, arriving at 8 PM…" /></label>
              </div>
            </div>

            <div className="drawer-foot">
              {isDelivery && (
                <div className="drawer-sub">
                  <span>Items</span><span>{formatPrice(total)}</span>
                  <span>Delivery</span><span className={fee === 0 ? 'free' : ''}>{fee === null ? (outOfRange ? 'Not available' : 'Share location') : fee === 0 ? 'FREE' : formatPrice(fee)}</span>
                </div>
              )}
              <div className="drawer-total"><span>Total <small>({count} {count === 1 ? 'item' : 'items'})</small></span><strong>{formatPrice(grandTotal)}</strong></div>
              <a className={`button button-whatsapp ${canSend ? '' : 'disabled'}`} href={canSend ? whatsappLink(message) : undefined} aria-disabled={!canSend} target="_blank" rel="noreferrer"
                onClick={e => { if (!canSend) { e.preventDefault(); if (!outOfRange) shareLocation() } }}>
                <MessageCircle size={18} /> {canSend ? 'Send order on WhatsApp' : outOfRange ? 'Outside delivery area' : 'Share location to continue'}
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
