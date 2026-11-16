import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { Reveal } from '../hooks/useReveal'

const photos = [
  { title: 'Momos to share', tag: 'A little bite of joy', image: 'photo-1563245372-f21724e3856d', size: 'tall' },
  { title: 'Made for the table', tag: 'Chicken favourites', image: 'photo-1603894584373-5ac82b2ae398', size: 'wide' },
  { title: 'Crispy moments', tag: 'Golden spring rolls', image: 'photo-1544025162-d76694265947', size: '' },
  { title: 'Wok-fired comfort', tag: 'Noodles & more', image: 'photo-1585032226651-759b368d7246', size: '' },
  { title: 'A happy treat', tag: 'Cool, creamy shakes', image: 'photo-1572490122747-3968b75cc699', size: 'wide' },
]
const photoUrl = (id, w = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const go = useCallback(d => setOpen(i => (i + d + photos.length) % photos.length), [])

  useEffect(() => {
    if (open === null) return
    const onKey = e => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, go])

  const tilt = e => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -6}deg`)
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`)
  }
  const untilt = e => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <SectionHeading eyebrow="A feast for the eyes" hindi="झलक" title="A glimpse of the good stuff" text="A few delicious reasons to gather around the table. Tap any photo to look closer." />
        <div className="gallery-grid">
          {photos.map((photo, i) => (
            <Reveal key={photo.title} className={`gallery-cell ${photo.size}`} delay={i * 80}>
              <button className="gallery-card" onClick={() => setOpen(i)} onPointerMove={tilt} onPointerLeave={untilt} aria-label={`View photo: ${photo.title}`}>
                <img src={photoUrl(photo.image)} alt={photo.title} loading="lazy" />
                <span className="gallery-cap"><span>{photo.tag}</span><strong>{photo.title}</strong></span>
                <span className="gallery-expand"><Expand size={16} /></span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={photos[open].title} onClick={() => setOpen(null)}>
          <figure onClick={e => e.stopPropagation()}>
            <img key={open} src={photoUrl(photos[open].image, 1800)} alt={photos[open].title} />
            <figcaption><span>{photos[open].tag}</span><strong>{photos[open].title}</strong><small>{open + 1} / {photos.length}</small></figcaption>
          </figure>
          <button className="lb-btn lb-close" onClick={() => setOpen(null)} aria-label="Close"><X /></button>
          <button className="lb-btn lb-prev" onClick={e => { e.stopPropagation(); go(-1) }} aria-label="Previous photo"><ChevronLeft /></button>
          <button className="lb-btn lb-next" onClick={e => { e.stopPropagation(); go(1) }} aria-label="Next photo"><ChevronRight /></button>
        </div>
      )}
    </section>
  )
}
