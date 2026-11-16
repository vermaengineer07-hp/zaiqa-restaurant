import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const LOCK_CLASSES = ['drawer-open', 'lightbox-open', 'nav-open']

// Buttery wheel scrolling on desktop. Touch devices keep native scrolling,
// and visitors who prefer reduced motion get the browser default.
export function useSmoothScroll() {
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduce) return

    const offset = () => -(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 78) - 8
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, anchors: { offset: offset() }, autoRaf: true })
    document.documentElement.classList.add('has-smooth-scroll')

    // Pause page scrolling while the order drawer, lightbox or menu is open.
    const sync = () => {
      const locked = LOCK_CLASSES.some(c => document.body.classList.contains(c))
      locked ? lenis.stop() : lenis.start()
    }
    const mo = new MutationObserver(sync)
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] })

    return () => { mo.disconnect(); lenis.destroy(); document.documentElement.classList.remove('has-smooth-scroll') }
  }, [])
}
