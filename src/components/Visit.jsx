import { ArrowUpRight, Clock3, MapPin, Phone, MessageCircle, Navigation, Instagram, Facebook } from 'lucide-react'
import { siteConfig, whatsappLink, mapsUrl } from '../data/siteConfig'
import { formatHour } from '../hooks/useOpenStatus'
import { Milestone } from './HimachaliArt'
import { Reveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function Visit({ status }) {
  return (
    <section className="section visit-section" id="visit">
      <div className="container">
        <SectionHeading eyebrow="Find your way to us" hindi="पधारो" title="Come hungry. Leave happy." text="Right on the roadside at Village Jol — just pull over. We’re always happy to welcome you." />

        <div className="visit-grid">
          <Reveal className="visit-card milestone-card">
            <Milestone />
            <div>
              <span className="handwritten">You’ve arrived!</span>
              <span className={`live-pill dark ${status.isOpen ? (status.closingSoon ? 'soon' : 'open') : 'closed'}`}><span className="live-dot" /> {status.label}</span>
              <ul className="week" aria-label="Opening hours this week">
                {DAYS.map(d => (
                  <li key={d} className={status.weekday === d ? 'today' : ''}>
                    <span>{d}</span><span>{formatHour(siteConfig.openHour)} – {formatHour(siteConfig.closeHour)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="visit-details">
            <Reveal as="a" className="contact-card" href={`tel:${siteConfig.phoneLink}`} delay={60}>
              <span className="contact-icon"><Phone /></span><span><small>Give us a call</small><strong>{siteConfig.phoneDisplay}</strong></span><ArrowUpRight className="contact-arrow" />
            </Reveal>
            <Reveal as="a" className="contact-card" href={whatsappLink()} target="_blank" rel="noreferrer" delay={120}>
              <span className="contact-icon wa"><MessageCircle /></span><span><small>WhatsApp · orders & questions</small><strong>{siteConfig.whatsappDisplay}</strong></span><ArrowUpRight className="contact-arrow" />
            </Reveal>
            <Reveal as="a" className="contact-card" href={mapsUrl} target="_blank" rel="noreferrer" delay={180}>
              <span className="contact-icon"><MapPin /></span><span><small>Find our restaurant</small><strong>{siteConfig.address}</strong></span><ArrowUpRight className="contact-arrow" />
            </Reveal>
            <Reveal className="contact-card" delay={240}>
              <span className="contact-icon"><Clock3 /></span><span><small>Opening hours</small><strong>{siteConfig.hours}</strong></span>
            </Reveal>
            {(siteConfig.social.instagram || siteConfig.social.facebook) && (
              <Reveal className="social-row" delay={300}>
                {siteConfig.social.instagram && <a className="social-btn insta" href={siteConfig.social.instagram} target="_blank" rel="noreferrer"><Instagram size={18} /> Instagram</a>}
                {siteConfig.social.facebook && <a className="social-btn fb" href={siteConfig.social.facebook} target="_blank" rel="noreferrer"><Facebook size={18} /> Facebook</a>}
              </Reveal>
            )}
          </div>

          <Reveal className="map-frame" delay={120}>
            <iframe title="Map showing ZAIQA near Village Jol, Bilaspur" src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapsQuery)}&z=${siteConfig.mapsZoom}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="map-caption"><Navigation size={15} /> Get directions <ArrowUpRight size={15} /></a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
