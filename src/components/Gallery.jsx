import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X, Expand, Instagram } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { Reveal } from '../hooks/useReveal'
import { siteConfig } from '../data/siteConfig'

// `area` places each photo in the desktop grid (see .gallery-grid in styles.css).
const photos = [
  { title: 'Momos to share', tag: 'Steamed, golden & fresh', image: 'photo-1534422298391-e4f8c172dddb', area: 'a' },
  { title: 'Made for the table', tag: 'Chicken favourites', image: 'photo-1565557623262-b51c2513a641', area: 'b' },
  { title: 'A chilled treat', tag: 'Cold coffee & shakes', image: 'photo-1517701604599-bb29b565090c', area: 'c' },
  { title: 'Wok-fired comfort', tag: 'Chowmein & more', image: 'photo-1612929633738-8fe44f7ec841', area: 'd' },
  { title: 'Burger cravings', tag: 'Veg · Chowmein · Chicken', image: 'photo-1561758033-d89a9ad46330', area: 'e' },
]
const photoUrl = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=78`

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
    document.body.classList.add('lightbox-open')
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('lightbox-open') }
  }, [open, go])

  const tilt = e => {
    if (e.pointerType !== 'mouse') return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -5}deg`)
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`)
  }
  const untilt = e => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <SectionHeading eyebrow="A feast for the eyes" hindi="झलक" title="A glimpse of the good stuff" text="A few delicious reasons to gather around the table. Tap any photo to look closer." />
        <div className="gallery-grid">
          {photos.map((photo, i) => (
            <Reveal key={photo.title} className={`gallery-cell area-${photo.area}`} delay={i * 70}>
              <button className="gallery-card" onClick={() => setOpen(i)} onPointerMove={tilt} onPointerLeave={untilt} aria-label={`View photo: ${photo.title}`}>
                <img
                  src={photoUrl(photo.image, 700)}
                  srcSet={`${photoUrl(photo.image, 500)} 500w, ${photoUrl(photo.image, 900)} 900w, ${photoUrl(photo.image, 1300)} 1300w`}
                  sizes="(max-width: 760px) 78vw, (max-width: 1080px) 50vw, 40vw"
                  alt={photo.title} loading="lazy" decoding="async"
                />
                <span className="gallery-cap"><span>{photo.tag}</span><strong>{photo.title}</strong></span>
                <span className="gallery-expand"><Expand size={16} /></span>
              </button>
            </Reveal>
          ))}
        </div>
        {siteConfig.social.instagram && (
          <Reveal className="gallery-insta">
            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">
              <Instagram size={18} /> <span className="insta-label">See more on Instagram</span> <strong>{siteConfig.social.instagramHandle}</strong>
            </a>
          </Reveal>
        )}
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={photos[open].title} onClick={() => setOpen(null)} data-lenis-prevent>
          <figure onClick={e => e.stopPropagation()}>
            <img key={open} src={photoUrl(photos[open].image, 1400)} alt={photos[open].title} />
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
