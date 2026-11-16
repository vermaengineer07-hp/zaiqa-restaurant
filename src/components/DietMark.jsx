const LABELS = { veg: 'Vegetarian', nonveg: 'Non-vegetarian', egg: 'Contains egg', mixed: 'Veg & non-veg options' }

// Indian food-label style marks: green dot = veg, brown triangle = non-veg.
export default function DietMark({ diet }) {
  const label = LABELS[diet]
  if (diet === 'mixed') {
    return <span className="diet-pair" title={label} aria-label={label}><Mark kind="veg" /><Mark kind="nonveg" /></span>
  }
  return <span title={label} aria-label={label}><Mark kind={diet === 'veg' ? 'veg' : 'nonveg'} egg={diet === 'egg'} /></span>
}

function Mark({ kind, egg }) {
  return (
    <span className={`diet-mark ${kind} ${egg ? 'egg' : ''}`} aria-hidden="true">
      {kind === 'veg' ? <i className="dot" /> : <i className="tri" />}
    </span>
  )
}
