import { useMemo, useState } from 'react'
import { Search, X, Soup, Drumstick, Egg, Wheat, Coffee, Sunrise, Sparkles, Plus, Minus, Flame } from 'lucide-react'
import { menuCategories, comingSoon, defaultOption, priceOf, formatPrice } from '../data/menu'
import { useOrder } from '../context/OrderContext'
import { Reveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import DietMark from './DietMark'

const ICONS = { sunrise: Sunrise, soup: Soup, drumstick: Drumstick, egg: Egg, wheat: Wheat, coffee: Coffee }
const DIETS = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'nonveg', label: 'Non-veg' },
]

const matchesDiet = (item, diet) => {
  if (diet === 'all') return true
  if (diet === 'veg') return item.diet === 'veg' || item.diet === 'mixed'
  return item.diet !== 'veg'
}

export default function MenuSection() {
  const [active, setActive] = useState('all')
  const [diet, setDiet] = useState('all')
  const [query, setQuery] = useState('')

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return menuCategories
      .filter(c => active === 'all' || c.id === active)
      .map(c => ({
        ...c,
        items: c.items.filter(i => matchesDiet(i, diet) && (!q || `${i.name} ${i.note} ${(i.options || []).map(o => o.label).join(' ')} ${c.label}`.toLowerCase().includes(q))),
      }))
      .filter(c => c.items.length)
  }, [active, diet, query])

  const total = groups.reduce((n, g) => n + g.items.length, 0)

  return (
    <section className="section menu-section" id="menu">
      <div className="container">
        <SectionHeading eyebrow="Made with care, served with warmth" hindi="ज़ायक़े की थाली" title="Something for every craving" text="Pick a portion, tap Add, and send your whole order to us on WhatsApp in one go — with the total worked out for you." />

        <div className="menu-toolbar">
          <label className="menu-search">
            <Search size={17} aria-hidden="true" />
            <input type="search" placeholder="Search momos, chicken, shakes…" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search the menu" />
            {query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}
          </label>
          <div className="diet-toggle" role="radiogroup" aria-label="Dietary preference">
            {DIETS.map(d => (
              <button key={d.id} role="radio" aria-checked={diet === d.id} className={diet === d.id ? `active ${d.id}` : d.id} onClick={() => setDiet(d.id)}>
                {d.id !== 'all' && <DietMark diet={d.id} />} {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-tabs" role="tablist" aria-label="Menu categories">
          <button role="tab" aria-selected={active === 'all'} className={active === 'all' ? 'tab active' : 'tab'} onClick={() => setActive('all')}>
            <Sparkles size={18} /><span>All favourites</span>
          </button>
          {menuCategories.map(c => {
            const Icon = ICONS[c.icon]
            return (
              <button key={c.id} role="tab" aria-selected={active === c.id} className={active === c.id ? 'tab active' : 'tab'} onClick={() => setActive(c.id)}>
                <Icon size={18} /><span>{c.label}</span><small lang="hi">{c.hindi}</small>
              </button>
            )
          })}
        </div>

        <p className="menu-count" aria-live="polite">{total} {total === 1 ? 'dish' : 'dishes'}{query && ` matching “${query}”`}</p>

        {total === 0 && (
          <div className="menu-empty">
            <span className="handwritten">Arre! Nothing here…</span>
            <p>No dishes match that. Try another word, or <button onClick={() => { setQuery(''); setDiet('all'); setActive('all') }}>show everything</button>.</p>
          </div>
        )}

        <div className="menu-groups">
          {groups.map(category => (
            <div className="menu-group" key={category.id}>
              {active === 'all' && (
                <div className="menu-group-title"><span>{category.label}</span><small lang="hi">{category.hindi}</small><i /></div>
              )}
              <div className="menu-grid">
                {category.items.map((item, index) => (
                  <MenuCard key={item.name} item={item} index={index} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <Reveal className="coming-soon">
          <div className="tandoor" aria-hidden="true"><Flame className="f1" /><Flame className="f2" /><Flame className="f3" /></div>
          <div>
            <span className="eyebrow">A little more to look forward to</span>
            <h3>Coming soon to the table</h3>
            <p>We’re getting the tandoor ready. Watch this space.</p>
          </div>
          <div className="coming-items">
            {comingSoon.map(item => <span key={item}>{item}</span>)}
          </div>
        </Reveal>
        <p className="menu-footnote">All prices in ₹. Please ask our team about today’s availability.</p>
      </div>
    </section>
  )
}

function MenuCard({ item, index }) {
  const { add, lines, setQty } = useOrder()
  const [option, setOption] = useState(() => defaultOption(item))
  const key = `${item.name}|${option}`
  const qty = lines.find(l => l.key === key)?.qty || 0
  const price = priceOf(item, option)

  return (
    <Reveal as="article" className={`menu-card ${qty ? 'in-order' : ''}`} delay={Math.min(index, 6) * 50}>
      <div className="menu-card-top">
        <span className="menu-number">{String(index + 1).padStart(2, '0')}</span>
        <DietMark diet={item.diet} />
      </div>
      <h3>{item.name}</h3>
      <p className="menu-note">{item.note}</p>
      {item.options ? (
        <div className="option-row" role="radiogroup" aria-label={`${item.name} options`}>
          {item.options.map(o => (
            <button key={o.label} role="radio" aria-checked={option === o.label} className={option === o.label ? 'opt active' : 'opt'} onClick={() => setOption(o.label)}>
              {o.label} <b>{formatPrice(o.price)}</b>
            </button>
          ))}
        </div>
      ) : (
        <p className="menu-price">{formatPrice(item.price)}{item.detail && <small>{item.detail}</small>}</p>
      )}
      <div className="card-action">
        {qty === 0 ? (
          <button className="add-btn" onClick={() => add(item, option)} aria-label={`Add ${item.name}${option ? `, ${option}` : ''}, ${formatPrice(price)}, to order`}>
            <Plus size={16} /> Add
          </button>
        ) : (
          <div className="stepper" aria-label={`${item.name} quantity`}>
            <button onClick={() => setQty(key, qty - 1)} aria-label="Remove one"><Minus size={15} /></button>
            <span key={qty}>{qty}</span>
            <button onClick={() => setQty(key, qty + 1)} aria-label="Add one"><Plus size={15} /></button>
          </div>
        )}
      </div>
    </Reveal>
  )
}
