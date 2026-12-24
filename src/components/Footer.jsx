import { ArrowUp, ArrowUpRight, Instagram, Facebook } from 'lucide-react'
import { siteConfig, whatsappLink } from '../data/siteConfig'
import { KulluBand, deodarPath } from './HimachaliArt'

const treeline = Array.from({ length: 48 }, (_, i) => deodarPath(i * 31 + (i % 3) * 7, 90, 38 + ((i * 37) % 45))).join('')

export default function Footer() {
  return (
    <footer className="site-footer">
      <svg className="footer-trees" viewBox="0 0 1440 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d={treeline} /><rect y="84" width="1440" height="6" />
      </svg>
      <div className="footer-wood">
        <div className="container footer-main">
          <div className="footer-brand">
            <span className="footer-sign"><img src="/images/zaiqa-logo-600.webp" srcSet="/images/zaiqa-logo-600.webp 600w, /images/zaiqa-logo-1200.webp 1200w" sizes="200px" width="1200" height="800" alt="ZAIQA — Eat good, feel good" /></span>
            <p>A little taste of the hills.<br />A lot of reasons to come back.</p>
            <span className="footer-hindi" lang="hi">फिर आना जी!</span>
            <span className="footer-hindi-en">Do come again!</span>
          </div>
          <div className="footer-column"><span className="footer-label">Explore</span><a href="#welcome">Our story</a><a href="#menu">Our menu</a><a href="#gallery">Food gallery</a><a href="#visit">Find us</a></div>
          <div className="footer-column"><span className="footer-label">Visit us</span><span>{siteConfig.address}</span><span>{siteConfig.hours}</span><a href={`tel:${siteConfig.phoneLink}`}>Call {siteConfig.phoneDisplay}</a></div>
          <div className="footer-column footer-social"><span className="footer-label">Stay connected</span><a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp {siteConfig.whatsappDisplay} <ArrowUpRight size={14} /></a>{siteConfig.social.instagram && <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer"><Instagram size={14} /> Instagram</a>}{siteConfig.social.facebook && <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer"><Facebook size={14} /> Facebook</a>}</div>
        </div>
        <KulluBand height={16} />
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} ZAIQA · Village Jol, Bilaspur. Made with warmth in Himachal.</span><a href="#home">Back to top <ArrowUp size={13} /></a></div>
      </div>
    </footer>
  )
}
