import { Reveal } from '../hooks/useReveal'

export default function SectionHeading({ eyebrow, hindi, title, text, light = false }) {
  return (
    <Reveal className={`section-heading ${light ? 'section-heading-light' : ''}`}>
      {hindi && <span className="heading-hindi" lang="hi" aria-hidden="true">{hindi}</span>}
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <span className="heading-ornament" aria-hidden="true"><i /><b /><i /></span>
      {text && <p>{text}</p>}
    </Reveal>
  )
}
