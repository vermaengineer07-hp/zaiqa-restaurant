import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { priceOf } from '../data/menu'

const OrderContext = createContext(null)
const STORAGE_KEY = 'zaiqa-order-v2'

// Keep only saved lines that still match a dish & option on the current menu.
const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    return saved.filter(l => l && l.qty > 0 && priceOf(l.name, l.option) !== null)
  } catch { return [] }
}

export function OrderProvider({ children }) {
  const [lines, setLines] = useState(load)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef()

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)) } catch { /* storage unavailable */ }
  }, [lines])

  const showToast = useCallback(message => {
    clearTimeout(toastTimer.current)
    setToast({ message, id: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const add = useCallback((item, option = '') => {
    const key = `${item.name}|${option}`
    setLines(prev => {
      const found = prev.find(l => l.key === key)
      if (found) return prev.map(l => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
      return [...prev, { key, name: item.name, option, diet: item.diet, qty: 1 }]
    })
    showToast(`${item.name}${option ? ` (${option})` : ''} added to your order`)
  }, [showToast])

  const setQty = useCallback((key, qty) => {
    setLines(prev => (qty <= 0 ? prev.filter(l => l.key !== key) : prev.map(l => (l.key === key ? { ...l, qty } : l))))
  }, [])

  const clear = useCallback(() => setLines([]), [])
  const priced = useMemo(() => lines.map(l => {
    const price = priceOf(l.name, l.option) ?? 0
    return { ...l, price, lineTotal: price * l.qty }
  }), [lines])
  const total = priced.reduce((n, l) => n + l.lineTotal, 0)
  const count = lines.reduce((n, l) => n + l.qty, 0)
  const qtyOf = useCallback(name => lines.filter(l => l.name === name).reduce((n, l) => n + l.qty, 0), [lines])

  const value = useMemo(() => ({
    lines: priced, count, total, add, setQty, clear, qtyOf, drawerOpen, toast,
    openDrawer: () => setDrawerOpen(true), closeDrawer: () => setDrawerOpen(false),
  }), [priced, count, total, add, setQty, clear, qtyOf, drawerOpen, toast])

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}

export const useOrder = () => useContext(OrderContext)
