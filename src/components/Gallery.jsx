import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X, Expand, Instagram } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { Reveal } from '../hooks/useReveal'
import { siteConfig } from '../data/siteConfig'

// Real photos of ZAIQA, served from public/images/gallery as <name>-<width>.webp (600, 1000, 1600).
// `area` places each photo in the desktop grid (see .gallery-grid in styles.css);
// `focus` is the CSS object-position used when a cell crops the photo.
const photos = [
  { title: 'Our roadside kitchen', tag: 'Lit up every evening', image: 'storefront', area: 'a', focus: 'center 40%' },
  { title: 'Room for everyone', tag: 'Our dining hall', image: 'dining-hall', area: 'b', focus: 'center 60%' },
  { title: 'Look for our sign', tag: 'Eat good, feel good', image: 'signboard', area: 'c', focus: 'center 52%' },
  { title: 'Smiles at the door', tag: 'Aao ji, baitho ji!', image: 'welcome-team', area: 'd', focus: 'center 68%' },
  { title: 'Pull up, sit down', tag: 'Parking right outside', image: 'dining-roadside', area: 'e', focus: 'center 60%' },
  { title: 'Sunlit corner tables', tag: 'Bright & breezy', image: 'dining-windows', area: 'f', focus: 'center 55%' },
]
const photoUrl = (name, w = 1000) => `/images/gallery/${name}-${w}.webp`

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
                  src={photoUrl(photo.image, 1000)}
                  srcSet={`${photoUrl(photo.image, 600)} 600w, ${photoUrl(photo.image, 1000)} 1000w, ${photoUrl(photo.image, 1600)} 1600w`}
                  sizes="(max-width: 760px) 78vw, (max-width: 1080px) 50vw, 40vw"
                  style={{ objectPosition: photo.focus }}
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
            <img key={open} src={photoUrl(photos[open].image, 1600)} alt={photos[open].title} />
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
