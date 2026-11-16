import { useEffect, useRef } from 'react'

// Gentle canvas snowfall. Pauses when off-screen and respects reduced motion.
export default function Snowfall({ active }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!active) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, flakes, raf, visible = true
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(160, (w * h) / 9000))
      flakes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 2.4,
        s: 0.3 + Math.random() * 0.9, d: Math.random() * Math.PI * 2, o: 0.4 + Math.random() * 0.6,
      }))
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        if (!reduce) {
          f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.4
          if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w }
        }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${f.o})`; ctx.fill()
      }
      if (visible && !reduce) raf = requestAnimationFrame(draw)
    }
    resize(); draw()
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduce) raf = requestAnimationFrame(draw)
    })
    io.observe(canvas)
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', resize) }
  }, [active])
  return <canvas ref={ref} className={`snowfall ${active ? 'on' : ''}`} aria-hidden="true" />
}
