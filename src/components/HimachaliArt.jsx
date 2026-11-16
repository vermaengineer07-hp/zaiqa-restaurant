import { useId, useMemo } from 'react'

/* ------------------------------------------------------------------ */
/*  Small deterministic random so the hills look the same every visit */
/* ------------------------------------------------------------------ */
export function seeded(seed) {
  let t = seed
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

const safeId = id => id.replace(/[^a-zA-Z0-9_-]/g, '')

/* ------------------------------------------------------------------ */
/*  Kullu shawl border — the geometric woven band of Himachal          */
/* ------------------------------------------------------------------ */
export function KulluBand({ variant = 'dark', height = 28, className = '' }) {
  const id = safeId(`kullu${useId()}`)
  const base = variant === 'light' ? '#f6ecd9' : '#1b130e'
  const s = height / 28
  return (
    <svg className={`kullu-band ${className}`} width="100%" height={height} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width={56 * s} height={28 * s} patternUnits="userSpaceOnUse">
          <g transform={`scale(${s})`}>
            <rect width="56" height="28" fill={base} />
            <rect width="56" height="3" fill="#c8382f" />
            <rect y="3" width="56" height="2" fill="#f0b429" />
            <rect y="23" width="56" height="2" fill="#f0b429" />
            <rect y="25" width="56" height="3" fill="#c8382f" />
            <polygon points="28,6.5 40,14 28,21.5 16,14" fill="#c2366f" />
            <polygon points="28,10 34,14 28,18 22,14" fill="#f0b429" />
            <polygon points="28,12.4 30.4,14 28,15.6 25.6,14" fill={base} />
            <polygon points="0,6.5 12,14 0,21.5" fill="#2f8a4e" />
            <polygon points="56,6.5 44,14 56,21.5" fill="#2f8a4e" />
            <polygon points="0,10 6,14 0,18" fill="#1f6aa5" />
            <polygon points="56,10 50,14 56,18" fill="#1f6aa5" />
            <polygon points="10,5 14,9 18,5" fill="#e46b2a" />
            <polygon points="38,5 42,9 46,5" fill="#1f6aa5" />
            <polygon points="10,23 14,19 18,23" fill="#1f6aa5" />
            <polygon points="38,23 42,19 46,23" fill="#e46b2a" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Shapes                                                             */
/* ------------------------------------------------------------------ */

// A deodar (Himalayan cedar): narrow, tiered, gently drooping.
export function deodarPath(x, y, h) {
  const w = h * 0.36
  const tiers = 5
  const right = []
  for (let i = 1; i <= tiers; i++) {
    const yb = y - h + (h * 0.84 * i) / tiers
    const hw = (w * i) / tiers
    right.push([x + hw, yb + 2])
    if (i < tiers) right.push([x + hw * 0.45, yb - (h * 0.03)])
  }
  right.push([x + w * 0.06, y - h * 0.16], [x + w * 0.06, y])
  const left = right.map(([px, py]) => [2 * x - px, py]).reverse()
  const pts = [[x, y - h], ...right, ...left]
  return `M${pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}Z`
}

// A Himachali tiered-roof temple (pahari pagoda style).
export function templePath(x, y, w) {
  const h = w * 1.25
  const parts = []
  // stone + wood base
  parts.push(`M${x - w * 0.28} ${y}V${y - h * 0.28}H${x + w * 0.28}V${y}Z`)
  // three roof tiers
  const tiers = [
    { yb: y - h * 0.27, hw: w * 0.52, rise: h * 0.17 },
    { yb: y - h * 0.47, hw: w * 0.4, rise: h * 0.15 },
    { yb: y - h * 0.65, hw: w * 0.28, rise: h * 0.15 },
  ]
  tiers.forEach(({ yb, hw, rise }) => {
    const top = hw * 0.42
    parts.push(`M${x - hw} ${yb + 3}Q${x - hw * 0.8} ${yb - rise * 0.25} ${x - top} ${yb - rise}H${x + top}Q${x + hw * 0.8} ${yb - rise * 0.25} ${x + hw} ${yb + 3}Z`)
    parts.push(`M${x - top * 1.05} ${yb - rise + 1}V${yb - rise - h * 0.04}H${x + top * 1.05}V${yb - rise + 1}Z`)
  })
  // conical top + finial
  const ct = y - h * 0.84
  parts.push(`M${x - w * 0.16} ${ct + 4}Q${x} ${ct - h * 0.16} ${x + w * 0.16} ${ct + 4}Z`)
  parts.push(`M${x - 1.2} ${ct - h * 0.1}V${ct - h * 0.2}H${x + 1.2}V${ct - h * 0.1}Z`)
  return parts.join('')
}

function ridge(base, waves, width = 1440, bottom = 420, step = 10) {
  let d = `M0 ${bottom}`
  for (let x = 0; x <= width; x += step) {
    const y = waves.reduce((acc, [a, f, p]) => acc + a * Math.sin(x / f + p), base)
    d += `L${x} ${y.toFixed(1)}`
  }
  return `${d}L${width} ${bottom}Z`
}
const ridgeY = (x, base, waves) => waves.reduce((acc, [a, f, p]) => acc + a * Math.sin(x / f + p), base)

/* ------------------------------------------------------------------ */
/*  Hero mountain scene (layers are positioned & animated in CSS)      */
/* ------------------------------------------------------------------ */
const PEAKS = [
  [0, 230], [70, 190], [130, 214], [220, 120], [280, 168], [340, 146], [450, 46], [520, 118],
  [585, 96], [670, 160], [740, 126], [845, 34], [915, 104], [985, 86], [1065, 156], [1150, 104],
  [1240, 62], [1320, 136], [1390, 112], [1440, 140],
]

function snowcaps(points) {
  const caps = []
  const shades = []
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i]
    const [lx, ly] = points[i - 1]
    const [rx, ry] = points[i + 1]
    if (py >= ly || py >= ry) continue
    const at = (ax, ay, t) => [px + (ax - px) * t, py + (ay - py) * t]
    const r1 = at(rx, ry, 0.42)
    const r2 = at(rx, ry, 0.2)
    const l1 = at(lx, ly, 0.36)
    const l2 = at(lx, ly, 0.16)
    const dip = (py + Math.min(ly, ry)) / 2
    caps.push(`M${px} ${py}L${r1}L${r2[0] - 6} ${r2[1] + 10}L${px + 4} ${dip - 4}L${l2[0] + 4} ${l2[1] + 12}L${l1}Z`)
    shades.push(`M${px} ${py}L${rx} ${ry}L${px + (rx - px) * 0.35} 420Z`)
  }
  return { caps, shades }
}

export function MountainScene() {
  const scene = useMemo(() => {
    const rand = seeded(7)
    const far = `M0 420L${PEAKS.map(p => p.join(' ')).join('L')}L1440 420Z`
    const { caps, shades } = snowcaps(PEAKS)
    const midWaves = [[22, 150, 0.4], [12, 63, 1.2], [6, 31, 2]]
    const hillWaves = [[18, 210, 2.1], [9, 80, 0.5], [4, 27, 1]]
    const frontWaves = [[14, 170, 1.4], [8, 61, 0.2], [3, 19, 0.7]]
    const hillTrees = []
    for (let x = 10; x < 1440; x += 18 + rand() * 40) {
      if (x > 900 && x < 1080) continue // keep the temple clear
      if (x > 240 && x < 360) continue // keep ZAIQA's little house clear
      hillTrees.push(deodarPath(x, ridgeY(x, 300, hillWaves) + 6, 22 + rand() * 26))
    }
    const frontTrees = []
    for (let x = -10; x < 1460; x += 14 + rand() * 30) {
      frontTrees.push(deodarPath(x, ridgeY(x, 372, frontWaves) + 8, 38 + rand() * 62))
    }
    const templeX = 990
    const templeY = ridgeY(templeX, 300, hillWaves) + 4
    const houseX = 300
    const houseY = ridgeY(houseX, 300, hillWaves) + 3
    return {
      far, caps, shades,
      mid: ridge(232, midWaves),
      hill: ridge(300, hillWaves),
      front: ridge(372, frontWaves),
      hillTrees: hillTrees.join(''),
      frontTrees: frontTrees.join(''),
      temple: templePath(templeX, templeY, 54),
      house: { x: houseX, y: houseY },
    }
  }, [])

  const { house } = scene
  return (
    <div className="mountains" aria-hidden="true">
      <svg className="layer layer-far" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax meet">
        <defs>
          <linearGradient id="zq-shade" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="360">
            <stop offset="0" className="shade-stop" />
            <stop offset="1" className="shade-stop" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={scene.far} className="m-far" />
        <path d={scene.shades.join('')} fill="url(#zq-shade)" />
        <path d={scene.caps.join('')} className="m-snow" />
      </svg>
      <div className="mist mist-1" />
      <svg className="layer layer-mid" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax meet">
        <path d={scene.mid} className="m-mid" />
      </svg>
      <div className="mist mist-2" />
      <svg className="layer layer-hill" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax meet">
        <defs>
          <radialGradient id="zq-glow">
            <stop offset="0" stopColor="#ffc865" stopOpacity=".75" />
            <stop offset="1" stopColor="#ffc865" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={scene.hill} className="m-hill" />
        <path d={scene.hillTrees} className="m-hill-trees" />
        <path d={scene.temple} className="m-temple" />
        <g className="zaiqa-house" transform={`translate(${house.x} ${house.y})`}>
          <path className="steam s1" d="M6 -46c-6 -8 6 -12 0 -20s6 -12 0 -20" />
          <path className="steam s2" d="M14 -44c-6 -8 6 -12 0 -20s6 -12 0 -20" />
          <path d="M-22 0V-24H22V0Z" className="house-wall" />
          <path d="M-22 -16H22M-22 -8H22" className="house-beams" />
          <path d="M-28 -23L0 -40L28 -23Z" className="house-roof" />
          <rect x="4" y="-30" width="6" height="10" className="house-chimney" />
          <rect x="-14" y="-19" width="9" height="9" className="house-window" />
          <rect x="4" y="-19" width="9" height="9" className="house-window" />
          <circle cx="0" cy="-14" r="40" className="house-glow" fill="url(#zq-glow)" />
          <title>ZAIQA, Village Jol</title>
        </g>
      </svg>
      <svg className="layer layer-front" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax meet">
        <path d={scene.front} className="m-front" />
        <path d={scene.frontTrees} className="m-front" />
      </svg>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Himachali topi (Kullu cap)                                         */
/* ------------------------------------------------------------------ */
export function Topi({ className = '' }) {
  const id = safeId(`topi${useId()}`)
  return (
    <svg className={`topi ${className}`} viewBox="0 0 200 124" aria-hidden="true">
      <defs>
        <pattern id={id} width="28" height="20" patternUnits="userSpaceOnUse">
          <rect width="28" height="20" fill="#7a1f3d" />
          <polygon points="14,3 22,10 14,17 6,10" fill="#f0b429" />
          <polygon points="14,7 18,10 14,13 10,10" fill="#2f8a4e" />
          <polygon points="0,3 6,10 0,17" fill="#1f6aa5" />
          <polygon points="28,3 22,10 28,17" fill="#1f6aa5" />
          <rect width="28" height="1.6" fill="#e46b2a" />
        </pattern>
      </defs>
      <ellipse cx="100" cy="116" rx="70" ry="6" fill="rgba(40,22,10,.18)" />
      <path d="M22 30L30 100Q100 116 170 100L178 30Z" fill="#b8ad9c" />
      <ellipse cx="100" cy="30" rx="78" ry="15" fill="#d8cfbf" />
      <ellipse cx="100" cy="30" rx="60" ry="9" fill="#cfc5b3" />
      <path d="M26 64Q100 36 174 64L170 100Q100 116 30 100Z" fill={`url(#${id})`} />
      <path d="M26 64Q100 36 174 64" fill="none" stroke="#f0b429" strokeWidth="3" />
      <path d="M30 100Q100 116 170 100" fill="none" stroke="#5c1830" strokeWidth="3" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Himachal roadside milestone                                         */
/* ------------------------------------------------------------------ */
export function Milestone() {
  return (
    <svg className="milestone" viewBox="0 0 180 240" role="img" aria-label="Roadside milestone: ZAIQA, zero kilometres — you have arrived">
      <ellipse cx="88" cy="226" rx="78" ry="9" fill="rgba(30,20,10,.22)" />
      <path d="M140 92L156 100V222L140 226Z" fill="#c9c3b6" />
      <path d="M20 226V92A60 60 0 0 1 140 92V226Z" fill="#f6f3ec" stroke="#2a1c13" strokeWidth="3" />
      <path d="M20 92A60 60 0 0 1 140 92Z" fill="#f2bf2e" stroke="#2a1c13" strokeWidth="3" />
      <text x="80" y="80" textAnchor="middle" className="ms-hindi">ज़ायक़ा</text>
      <text x="80" y="124" textAnchor="middle" className="ms-name">ZAIQA</text>
      <text x="80" y="180" textAnchor="middle" className="ms-km">0</text>
      <text x="80" y="204" textAnchor="middle" className="ms-unit">km · Village Jol</text>
    </svg>
  )
}
