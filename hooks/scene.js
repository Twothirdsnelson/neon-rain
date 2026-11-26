// Neon rain: a charcoal city night, rain falling in three depths, abstract
// neon signs glowing at the edges, their colors smeared down a wet street.
// The rain loops seamlessly; frozen without animation it reads as a still of
// rain, and every sign rests lit.

function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const f = n => n.toFixed(1)

const MAGENTA = '#ff4fc3'
const CYAN = '#4fe3ff'
const AMBER = '#ffd079'
const RAINCOLOR = '#aab8d8'

// One rain layer: slanted streaks in a band 1000 tall, repeated once below,
// so a 1000-point vertical slide loops without a seam.
function rain(seed, count, width, minOp, maxOp) {
  const r = rng(seed)
  let out = ''
  for (let i = 0; i < count; i++) {
    const x = r() * 1700 - 50
    const y = r() * 1000
    const len = 26 + r() * 34
    const op = minOp + r() * (maxOp - minOp)
    for (const dy of [0, 1000]) {
      out += `<line x1="${f(x)}" y1="${f(y + dy)}" x2="${f(x - len * 0.12)}" y2="${f(y + dy + len)}" stroke="${RAINCOLOR}" stroke-width="${width}" opacity="${f(op)}"/>`
    }
  }
  return out
}

// Windows on a building: a sparse lit grid, most dark, a few colored.
function windows(seed, bx, bw, by, bh) {
  const r = rng(seed)
  let out = ''
  for (let wx = bx + 10; wx < bx + bw - 12; wx += 18) {
    for (let wy = by + 14; wy < by + bh - 60; wy += 24) {
      const roll = r()
      if (roll > 0.3) continue
      const color = roll < 0.03 ? CYAN : roll < 0.06 ? MAGENTA : AMBER
      const cls = roll < 0.02 ? ' class="win-slow"' : ''
      out += `<rect x="${f(wx)}" y="${f(wy)}" width="5" height="8" fill="${color}" opacity="${f(0.15 + r() * 0.35)}"${cls}/>`
    }
  }
  return out
}

// The skyline: a far hazy row and a near dark row, windows on the near one.
function skyline() {
  const r = rng(17)
  let far = ''
  let x = -20
  while (x < 1620) {
    const w = 70 + r() * 120
    const h = 180 + r() * 220
    far += `<rect x="${f(x)}" y="${f(1000 - 240 - h)}" width="${f(w + 2)}" height="${f(h + 240)}" fill="#14102a"/>`
    x += w
  }
  let near = ''
  let wins = ''
  x = -30
  let seed = 100
  while (x < 1630) {
    const w = 90 + r() * 150
    const h = 240 + r() * 260
    const top = 1000 - 80 - h
    near += `<rect x="${f(x)}" y="${f(top)}" width="${f(w + 2)}" height="${f(h + 80)}" fill="#07070f"/>`
    if (r() > 0.35) {
      near += `<rect x="${f(x + w * 0.3)}" y="${f(top - 14)}" width="${f(w * 0.4)}" height="14" fill="#07070f"/>`
    }
    wins += windows(seed++, x, w, top, h)
    x += w
  }
  return { far, near, wins }
}
const SKY = skyline()

const STYLE = `
  .rain-a { animation: fall 2.1s linear infinite; }
  .rain-b { animation: fall 2.9s linear infinite; }
  .rain-c { animation: fall 3.8s linear infinite; }
  @keyframes fall { 0% { transform: translateY(-1000px); } 100% { transform: translateY(0px); } }
  .neon-m { animation: neon-m 11s ease-in-out infinite; }
  @keyframes neon-m { 0%, 100% { opacity: 0.85; } 50% { opacity: 0.65; } }
  .neon-c { animation: neon-c 13s ease-in-out infinite; animation-delay: 3s; }
  @keyframes neon-c { 0%, 100% { opacity: 0.8; } 50% { opacity: 0.6; } }
  .win-slow { animation: win-slow 9s ease-in-out infinite; }
  @keyframes win-slow { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.12; } }
  .shimmer { animation: shimmer 7s ease-in-out infinite; }
  @keyframes shimmer { 0%, 100% { opacity: 0.16; } 50% { opacity: 0.24; } }
  .shimmer-late { animation: shimmer 8s ease-in-out infinite; animation-delay: 2.5s; }
  .haze { animation: haze 30s ease-in-out infinite; }
  @keyframes haze { 0%, 100% { transform: translateX(0px); opacity: 0.1; } 50% { transform: translateX(40px); opacity: 0.16; } }
`

const DEFS = `
<defs>
  <linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#05050c"/>
    <stop offset="0.5" stop-color="#0a0817"/>
    <stop offset="0.82" stop-color="#1b1232"/>
    <stop offset="1" stop-color="#241640"/>
  </linearGradient>
  <radialGradient id="mglow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="${MAGENTA}" stop-opacity="0.4"/>
    <stop offset="1" stop-color="${MAGENTA}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="cglow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="${CYAN}" stop-opacity="0.35"/>
    <stop offset="1" stop-color="${CYAN}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="wetm" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${MAGENTA}" stop-opacity="0.35"/>
    <stop offset="1" stop-color="${MAGENTA}" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="wetc" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${CYAN}" stop-opacity="0.3"/>
    <stop offset="1" stop-color="${CYAN}" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="weta" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${AMBER}" stop-opacity="0.2"/>
    <stop offset="1" stop-color="${AMBER}" stop-opacity="0"/>
  </linearGradient>
</defs>`

// Rain density presets: per layer, [seed, streaks, width, min opacity, max opacity].
const PRESETS = {
  low: [
    [5, 40, 1, 0.04, 0.1],
    [6, 34, 1.2, 0.06, 0.13],
    [7, 24, 1.5, 0.08, 0.18],
  ],
  medium: [
    [5, 70, 1, 0.05, 0.12],
    [6, 60, 1.2, 0.08, 0.16],
    [7, 45, 1.6, 0.1, 0.22],
  ],
  heavy: [
    [5, 100, 1.1, 0.06, 0.14],
    [6, 85, 1.3, 0.09, 0.19],
    [7, 65, 1.8, 0.12, 0.26],
  ],
}

function scene(intensity) {
  const [far, mid, near] = PRESETS[intensity] ?? PRESETS.low
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<style>${STYLE}</style>
${DEFS}
<rect x="0" y="0" width="1600" height="1000" fill="url(#night)"/>
<!-- low haze over the far roofs -->
<ellipse cx="800" cy="640" rx="900" ry="120" fill="#3a2a5c" class="haze" opacity="0.12"/>
${SKY.far}
${SKY.near}
${SKY.wins}
<!-- a magenta sign down the left edge -->
<g class="neon-m">
  <ellipse cx="196" cy="600" rx="150" ry="210" fill="url(#mglow)"/>
  <rect x="186" y="470" width="9" height="240" rx="4" fill="${MAGENTA}" opacity="0.9"/>
  <rect x="206" y="500" width="5" height="180" rx="2" fill="${MAGENTA}" opacity="0.55"/>
</g>
<!-- a cyan sign on the right -->
<g class="neon-c">
  <ellipse cx="1404" cy="530" rx="170" ry="150" fill="url(#cglow)"/>
  <rect x="1330" y="500" width="150" height="8" rx="4" fill="${CYAN}" opacity="0.85"/>
  <rect x="1352" y="524" width="106" height="5" rx="2" fill="${CYAN}" opacity="0.5"/>
  <rect x="1464" y="446" width="7" height="130" rx="3" fill="${CYAN}" opacity="0.6"/>
</g>
<!-- the wet street -->
<rect x="0" y="920" width="1600" height="80" fill="#04040a"/>
<rect x="0" y="918" width="1600" height="3" fill="#2a2244" opacity="0.6"/>
<g>
  <rect x="150" y="922" width="80" height="78" fill="url(#wetm)" class="shimmer"/>
  <rect x="1340" y="922" width="130" height="78" fill="url(#wetc)" class="shimmer-late"/>
  <rect x="620" y="922" width="60" height="60" fill="url(#weta)" class="shimmer"/>
  <rect x="980" y="922" width="50" height="56" fill="url(#weta)" class="shimmer-late"/>
</g>
<!-- rain in three depths, far to near -->
<g class="rain-c">${rain(...far)}</g>
<g class="rain-b">${rain(...mid)}</g>
<g class="rain-a">${rain(...near)}</g>
</svg>`
}

export { scene }
