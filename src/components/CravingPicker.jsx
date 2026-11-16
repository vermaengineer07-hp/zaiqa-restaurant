import { useEffect, useRef, useState } from 'react'
import { Snowflake, Flame, Heart, CupSoda, Leaf, Sunrise, Shuffle, Plus, ArrowDown } from 'lucide-react'
import { moods, findItem, defaultOption, priceOf, formatPrice } from '../data/menu'
import { useOrder } from '../context/OrderContext'
import { KulluBand } from './HimachaliArt'
import DietMark from './DietMark'

const ICONS = { sunrise: Sunrise, snowflake: Snowflake, flame: Flame, heart: Heart, cup: CupSoda, leaf: Leaf }

export default function CravingPicker() {
  const [mood, setMood] = useState(null)
  const [display, setDisplay] = useState(null)
  const [spinning, setSpinning] = useState(false)
  const [option, setOption] = useState('')
  const timer = useRef()
  const { add } = useOrder()

  useEffect(() => () => cancelAnimationFrame(timer.current), [])

  const spin = m => {
    const target = m || mood
    if (!target) return
    cancelAnimationFrame(timer.current)
    setMood(target)
    const pool = target.picks
    const final = pool[Math.floor(Math.random() * pool.length)]
    const land = () => {
      const item = findItem(final)
      setDisplay(final)
      setOption(item ? defaultOption(item) : '')
      setSpinning(false)
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { land(); return }

    // Time-based: always lands after DURATION ms, however fast the device is.
    const DURATION = 1400
    const TICKS = 12
    const t0 = performance.now()
    let lastTick = -1
    setSpinning(true)
    const frame = now => {
      const p = Math.min(1, (now - t0) / DURATION)
      if (p >= 1) { land(); return }
      const tick = Math.floor((1 - (1 - p) ** 2) * TICKS) // eases out: names slow down
      if (tick !== lastTick) {
        lastTick = tick
        setDisplay(pool[(tick + Math.floor(Math.random() * pool.length)) % pool.length])
      }
      timer.current = requestAnimationFrame(frame)
    }
    timer.current = requestAnimationFrame(frame)
  }

  const item = display ? findItem(display) : null

  return (
    <section className="craving" aria-labelledby="craving-title">
      <KulluBand />
      <div className="container craving-inner">
        <div className="craving-copy">
          <span className="eyebrow">Can’t decide?</span>
          <h2 id="craving-title">Let the hills <em>choose for you.</em></h2>
          <p>Pick your mood and we’ll find a dish to match it.</p>
          <div className="mood-grid" role="group" aria-label="Choose your mood">
            {moods.map(m => {
              const Icon = ICONS[m.icon]
              return (
                <button key={m.id} className={`mood-chip ${mood?.id === m.id ? 'active' : ''}`} onClick={() => spin(m)} aria-pressed={mood?.id === m.id}>
                  <Icon size={17} /> {m.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className={`craving-result ${spinning ? 'spinning' : ''} ${item && !spinning ? 'landed' : ''}`} aria-live="polite">
          <div className="result-plate" aria-hidden="true"><span /></div>
          {!display && (
            <div className="result-empty">
              <span className="handwritten">Aaj kya khaana hai?</span>
              <p>What are we eating today? Tap a mood ←</p>
            </div>
          )}
          {display && (
            <div className="result-body">
              <span className="result-label">{spinning ? 'The hills are thinking…' : 'Today, try the'}</span>
              <strong className="result-name">{display}</strong>
              {item && !spinning && (
                <>
                  <span className="result-meta"><DietMark diet={item.diet} /> {item.note} · {item.categoryLabel}</span>
                  {item.options ? (
                    <div className="option-row" role="radiogroup" aria-label="Choose portion">
                      {item.options.map(o => (
                        <button key={o.label} role="radio" aria-checked={option === o.label} className={option === o.label ? 'opt active' : 'opt'} onClick={() => setOption(o.label)}>{o.label} <b>{formatPrice(o.price)}</b></button>
                      ))}
                    </div>
                  ) : (
                    <span className="result-price">{formatPrice(item.price)}{item.detail && <small> · {item.detail}</small>}</span>
                  )}
                  <div className="result-actions">
                    <button className="button button-gold" onClick={() => add(item, option)}><Plus size={16} /> Add to my order · {formatPrice(priceOf(item, option) ?? 0)}</button>
                    <button className="button button-ghost" onClick={() => spin()}><Shuffle size={16} /> Try again</button>
                  </div>
                  <a className="result-link" href="#menu">See the full menu <ArrowDown size={14} /></a>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
