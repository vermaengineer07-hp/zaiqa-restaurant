import { Star, ArrowUpRight, MousePointerClick, PenLine } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { deodarPath } from './HimachaliArt'
import { Reveal } from '../hooks/useReveal'

// Decorative treeline along the bottom of the card.
const treeline = Array.from({ length: 26 }, (_, i) => deodarPath(i * 34 + (i % 3) * 9, 80, 30 + ((i * 41) % 38))).join('')

const steps = [
  { icon: MousePointerClick, text: 'Tap the button below' },
  { icon: Star, text: 'Pick your stars' },
  { icon: PenLine, text: 'Share a line or two' },
]

export default function GoogleReview() {
  return (
    <section className="review-section" id="review" aria-labelledby="review-title">
      <div className="container">
        <Reveal className="review-card">
          <svg className="review-trees" viewBox="0 0 880 80" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d={treeline} /></svg>

          <div className="review-copy">
            <span className="eyebrow">Your words matter <span className="review-hindi" lang="hi">आपकी राय</span></span>
            <h2 id="review-title">Enjoyed Your Visit to <em>ZAIQA?</em></h2>
            <p>
              If our momos, parathas or a warm cup of chai made your day a little better, we’d love to hear about it.
              A few kind words on Google help fellow travellers find our little roadside kitchen in Village Jol —
              and they make our whole team smile.
            </p>
            <div className="review-actions">
              <a className="button button-gold review-button" href={siteConfig.googleReviewLink} target="_blank" rel="noopener noreferrer">
                <Star size={18} fill="currentColor" /> Write a Google Review <ArrowUpRight size={17} />
              </a>
              <span className="review-note">Opens Google · takes less than a minute</span>
            </div>
          </div>

          <div className="review-side">
            <div className="review-stars" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => <Star key={i} fill="currentColor" style={{ '--i': i }} />)}
            </div>
            <span className="handwritten review-thanks">Dhanyavaad ji!</span>
            <ol className="review-steps" aria-label="How to leave a review">
              {steps.map(({ icon: Icon, text }) => (
                <li key={text}><span className="review-step-icon"><Icon size={16} /></span>{text}</li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
