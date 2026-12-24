import { HeartHandshake, Flame, Users, Clock3 } from 'lucide-react'
import { Topi } from './HimachaliArt'
import { Reveal } from '../hooks/useReveal'
import { siteConfig } from '../data/siteConfig'

const values = [
  { icon: HeartHandshake, hindi: 'मेहमान नवाज़ी', title: 'Pahadi hospitality', text: 'In the hills, a guest is family. Walk in hungry, and we’ll look after the rest.' },
  { icon: Flame, hindi: 'गरमा-गरम', title: 'Freshly prepared', text: 'Parathas and rotis off the tawa, momos off the steamer, chicken off the kadai — made with care.' },
  { icon: Users, hindi: 'सबके लिए', title: 'Something for everyone', text: 'Parathas, Chinese, chicken, egg, chai and shakes — favourites for every age and appetite.' },
]

export default function Welcome() {
  return (
    <section className="section welcome" id="welcome">
      <div className="container welcome-layout">
        <Reveal className="welcome-visual">
          <div className="kathkuni-frame">
            <img
              src="/images/gallery/dining-roadside-1000.webp"
              srcSet="/images/gallery/dining-roadside-600.webp 600w, /images/gallery/dining-roadside-1000.webp 1000w"
              sizes="(max-width: 760px) 90vw, 45vw"
              alt="Inside ZAIQA — red chairs, set tables and cars parked by the open shutter"
              loading="lazy" decoding="async"
            />
          </div>
          <div className="welcome-stamp">
            <span lang="hi">आओ जी</span>
            <strong>Come,<br />sit, eat.</strong>
          </div>
          <p className="frame-note">Framed in <em>kath-kuni</em> — the layered wood & stone walls of old Himachali homes.</p>
        </Reveal>

        <Reveal className="welcome-copy" delay={120}>
          <div className="topi-greet">
            <Topi className="topi-wobble" />
            <span className="handwritten">Ram Ram ji!</span>
          </div>
          <span className="eyebrow">Rooted in the hills, made for everyone</span>
          <h2>A neighbourhood place<br /><em>to feel at home.</em></h2>
          <p className="lead">Some of the best memories begin with a shared meal.</p>
          <p>Inspired by the warmth and easy hospitality of Himachal Pradesh, ZAIQA is your roadside stop in Village Jol for freshly prepared favourites, familiar flavours and happy conversations. Drop by with family, meet a friend, or pull over on the way and follow a craving — we’ll be glad to welcome you.</p>
          <div className="hours-chip"><Clock3 size={16} /> {siteConfig.hours}</div>
        </Reveal>
      </div>

      <div className="container values">
        {values.map(({ icon: Icon, hindi, title, text }, i) => (
          <Reveal key={title} className="value-card" delay={i * 110}>
            <span className="value-icon"><Icon size={22} /></span>
            <span className="value-hindi" lang="hi">{hindi}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
