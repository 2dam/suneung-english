// 그림 문항용 선화 부품. 원점은 보통 "바닥에 닿는 곳의 가운데"이고 위쪽이 -y다.
export const INK = '#222'
export const G1 = '#eeeeee'
export const G2 = '#cfcfcf'
export const G3 = '#9a9a9a'

const attrs = (o) =>
  Object.entries(o)
    .map(([k, v]) => `${k}="${v}"`)
    .join(' ')
export const path = (d, fill = 'none', extra = {}) => `<path d="${d}" ${attrs({ fill, ...extra })}/>`
export const rect = (x, y, width, height, fill = '#fff', rx = 0) => `<rect ${attrs({ x, y, width, height, fill, rx })}/>`
export const circle = (cx, cy, r, fill = '#fff') => `<circle ${attrs({ cx, cy, r, fill })}/>`
export const ellipse = (cx, cy, rx, ry, fill = '#fff') => `<ellipse ${attrs({ cx, cy, rx, ry, fill })}/>`
export const line = (x1, y1, x2, y2, extra = {}) => `<line ${attrs({ x1, y1, x2, y2, ...extra })}/>`
export const dot = (x, y, r = 1.8) => circle(x, y, r, INK)
export const text = (x, y, value, size = 14) =>
  `<text ${attrs({ x, y, 'text-anchor': 'middle', 'font-size': size, 'font-family': 'Arial, sans-serif', 'font-weight': 700, fill: INK, stroke: 'none' })}>${String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`
export const at = (x, y, body, scale = 1, rotate = 0) =>
  `<g transform="translate(${x} ${y})${rotate ? ` rotate(${rotate})` : ''}${scale !== 1 ? ` scale(${scale})` : ''}">${body}</g>`
export const flip = (body) => `<g transform="scale(-1 1)">${body}</g>`
export const g = (...parts) => parts.join('')
// 굵은 선을 흰 속 + 검은 테두리로 그려 팔·다리·관처럼 보이게 한다.
export const tube = (d, width = 5, fill = '#fff') =>
  path(d, 'none', { 'stroke-width': width + 3.5, stroke: INK }) + path(d, 'none', { 'stroke-width': width, stroke: fill })

// ───────── 사람 ─────────
// kind: boy | girl | man | woman | oldman | oldwoman
// o.pose: stand | sit | walk   o.l / o.r: 왼손·오른손 위치([x,y])   o.wear: 착용물 배열
const HAIR = {
  boy: () => path('M-20 -126 q-2 -24 20 -23 q23 -1 20 23 q-8 -4 -10 -12 q-12 10 -30 12 Z', G3),
  man: () => path('M-19 -127 q-4 -23 19 -23 q23 0 19 23 l-5 -11 q-14 4 -28 0 Z', INK),
  girl: () => path('M-19 -128 q4 -20 25 -16 q10 2 13 13 q-16 2 -24 -8 q-3 8 -14 11 Z', G3),
  woman: () => path('M-19 -128 q4 -20 25 -16 q10 2 13 13 q-16 2 -24 -8 q-3 8 -14 11 Z', G2),
  oldman: () => path('M-19 -122 q-6 -12 3 -19 l3 9 Z M19 -122 q6 -12 -3 -19 l-3 9 Z', G2),
  oldwoman: () => circle(0, -148, 8, G2) + path('M-19 -126 q0 -20 19 -20 q19 0 19 20 q-9 -3 -13 -10 q-10 8 -25 10 Z', G2),
}
const HAIR_BACK = {
  girl: () => path('M-26 -122 q-3 -38 26 -39 q29 1 26 39 q-3 12 -9 14 l-34 0 q-7 -3 -9 -14 Z', G3) ,
  woman: () => path('M-23 -124 q-3 -34 23 -34 q26 0 23 34 q4 20 -2 30 l-42 0 q-6 -10 -2 -30 Z', G2),
}
const WEAR = {
  glasses: () => circle(-7, -126, 6, 'none') + circle(7, -126, 6, 'none') + line(-1, -126, 1, -126),
  goggles: () => rect(-17, -133, 34, 13, 'none', 6) + line(0, -133, 0, -120) + line(-20, -127, -17, -127) + line(17, -127, 20, -127),
  headphones: () => path('M-21 -122 q-2 -33 21 -33 q23 0 21 33', 'none', { 'stroke-width': 4 }) + rect(-27, -131, 10, 18, G3, 4) + rect(17, -131, 10, 18, G3, 4),
  chefHat: () => path('M-15 -140 l0 -12 q-13 -3 -8 -14 q6 -9 15 -3 q8 -10 18 -1 q13 -6 15 6 q2 10 -10 12 l0 12 Z', '#fff'),
  cap: () => path('M-19 -134 q0 -18 19 -18 q19 0 19 18 Z', G2) + path('M12 -134 q18 -3 22 3 l-22 1 Z', G3),
  helmet: () => path('M-23 -132 q0 -27 23 -27 q23 0 23 27 Z', G1) + line(-27, -132, 27, -132) + line(0, -159, 0, -132),
  strawHat: () => path('M-22 -136 q22 -28 44 0 Z', G1) + ellipse(0, -136, 34, 6, G1),
  crown: () => path('M-17 -141 L-18 -165 L-8 -152 L0 -168 L8 -152 L18 -165 L17 -141 Z', G1),
  partyHat: () => path('M-14 -141 L0 -176 L14 -141 Z', G2) + circle(0, -177, 4) + line(-9, -153, 6, -160),
  pilotCap: () => path('M-21 -138 q-3 -17 21 -17 q24 0 21 17 Z', '#fff') + rect(-21, -139, 42, 7, G3) + circle(0, -147, 4, G3),
  mask: () => path('M-11 -118 q11 -5 22 0 q-2 12 -11 12 q-9 0 -11 -12 Z', '#fff'),
  apron: () => path('M-13 -84 l26 0 l4 38 q-17 5 -34 0 Z', G2) + path('M-13 -84 l-5 -17 M13 -84 l5 -17'),
  labCoat: () => path('M-21 -100 q21 -9 42 0 l5 62 l-52 0 Z', '#fff') + path('M0 -96 L0 -38 M0 -96 l-10 -8 M0 -96 l10 -8') + dot(5, -78) + dot(5, -62) + rect(-19, -66, 11, 12, 'none'),
  raincoat: () => path('M-22 -102 q22 -9 44 0 l12 70 l-68 0 Z', G1) + line(0, -100, 0, -32) + dot(6, -80) + dot(6, -60) + path('M-24 -118 q-6 -36 24 -36 q30 0 24 36', 'none', { 'stroke-width': 5, stroke: INK }),
  tie: () => path('M-4 -99 l8 0 l3 24 l-7 7 l-7 -7 Z', G3),
  whistle: () => path('M-14 -100 L0 -76 L14 -100') + rect(-5, -78, 13, 8, G3, 3),
  gloves: () => '',
  watch: () => '',
}

const shoes = (lx, rx, y = 0) =>
  path(`M${lx + 7} ${y - 6} q-13 -1 -9 6 q0 1 4 1 l11 0 l0 -7 Z`, G3) + path(`M${rx - 7} ${y - 6} q13 -1 9 6 q0 1 -4 1 l-11 0 l0 -7 Z`, G3)

export function person(kind, o = {}) {
  const pose = o.pose || 'stand'
  const skirt = (kind === 'girl' || kind === 'woman' || kind === 'oldwoman') && !o.pants
  const shirt = o.shirt || (kind === 'man' || kind === 'oldman' ? G2 : kind === 'boy' ? '#fff' : G2)
  const wear = o.wear || []
  const drop = pose === 'sit' ? 18 : 0
  let low = ''
  if (pose === 'sit') {
    low += path('M-17 -30 L-18 -6 L-7 -6 L-5 -30 Z M17 -30 L18 -6 L7 -6 L5 -30 Z', skirt ? '#fff' : G2)
    low += shoes(-14, 14)
    low += path('M-20 -40 q20 -6 40 0 l3 14 q-23 5 -46 0 Z', skirt ? shirt : G2)
  } else if (pose === 'walk') {
    low += tube('M-8 -50 L-20 -8', 9, skirt ? '#fff' : G2) + tube('M8 -50 L22 -10', 9, skirt ? '#fff' : G2)
    low += path('M-26 -8 q-6 8 4 8 l12 0 l-2 -8 Z', G3) + path('M18 -10 q16 -2 15 6 l-3 4 l-12 -2 Z', G3)
  } else if (skirt) {
    low += path('M-10 -40 L-11 -6 L-4 -6 L-3 -40 Z M10 -40 L11 -6 L4 -6 L3 -40 Z', '#fff') + shoes(-10, 10)
  } else {
    low += path('M-15 -52 L-17 -6 L-5 -6 L0 -44 L5 -6 L17 -6 L15 -52 Z', G2) + shoes(-12, 12)
  }
  let body = skirt && pose !== 'sit' ? path('M-16 -102 q16 -8 32 0 l14 66 q-30 10 -60 0 Z', shirt) : path('M-20 -100 q20 -10 40 0 l-3 50 q-17 6 -34 0 Z', shirt)
  for (const item of ['labCoat', 'raincoat', 'apron', 'tie', 'whistle']) if (wear.includes(item)) body += WEAR[item]()
  let head = (HAIR_BACK[kind] ? HAIR_BACK[kind]() : '') + rect(-5, -108, 10, 9) + circle(0, -125, 19)
  if (o.closed) head += path('M-10 -126 q4 4 8 0 M2 -126 q4 4 8 0') + path('M-4 -116 q4 2 8 0')
  else head += dot(-7, -126) + dot(7, -126) + (o.open ? ellipse(0, -116, 4, 5, G3) : path('M-5 -118 q5 5 10 0'))
  head += HAIR[kind]()
  if (kind === 'oldman') head += path('M-8 -112 q8 7 16 0', 'none') + path('M-9 -118 q9 -5 18 0')
  for (const item of Object.keys(WEAR)) if (wear.includes(item) && !['labCoat', 'raincoat', 'apron', 'tie', 'whistle'].includes(item)) head += WEAR[item]()
  const arm = (side, hand) => {
    const sx = side * 16
    const sy = -95
    const [hx, hy] = hand || [side * 27, -52 - drop]
    const ex = (sx + hx) / 2 + side * 7
    const ey = (sy + hy - drop) / 2 + 6
    return tube(`M${sx} ${sy} Q${ex} ${ey} ${hx} ${hy - drop}`, 6) + circle(hx, hy - drop, 5.5, wear.includes('gloves') ? G3 : '#fff')
  }
  const upper = body + head + arm(-1, o.l) + arm(1, o.r) + (o.back || '')
  const backpack = wear.includes('backpack') ? rect(-31, -98 + drop, 62, 46, G3, 14) : ''
  const straps = wear.includes('backpack') ? at(0, drop, path('M-14 -101 L-17 -60 M14 -101 L17 -60', 'none', { 'stroke-width': 5, stroke: G3 })) : ''
  const out = backpack + low + at(0, drop, upper) + straps
  return o.s ? at(0, 0, out, o.s) : out
}

// ───────── 가구·건물 ─────────
export const table = (w = 120, h = 56, fill = G1) => rect(-w / 2, -h, w, 9, fill, 2) + rect(-w / 2 + 8, -h + 9, 6, h - 9, G2) + rect(w / 2 - 14, -h + 9, 6, h - 9, G2)
export const counter = (w = 130, h = 62, label = '') => rect(-w / 2, -h, w, h, '#fff') + rect(-w / 2 - 5, -h - 7, w + 10, 9, G2) + (label ? text(0, -h / 2 + 6, label, 15) : line(-w / 2 + 10, -h / 2, w / 2 - 10, -h / 2))
export const chair = () => rect(-18, -78, 6, 78, G2) + rect(-18, -82, 36, 22, G1, 4) + rect(-20, -38, 42, 8, G1) + rect(16, -30, 6, 30, G2)
export const stool = () => ellipse(0, -30, 24, 7, G1) + line(-16, -26, -22, 0) + line(16, -26, 22, 0) + line(0, -23, 0, 0) + line(-18, -12, 18, -12)
export const bench = (w = 130) => rect(-w / 2 + 8, -52, 6, 34, G2) + rect(w / 2 - 14, -52, 6, 34, G2) + rect(-w / 2, -58, w, 10, G1, 3) + rect(-w / 2, -43, w, 10, G1, 3) + rect(-w / 2 - 4, -24, w + 8, 10, '#fff', 3) + rect(-w / 2 + 8, -14, 7, 14, G3) + rect(w / 2 - 15, -14, 7, 14, G3)
export const sofa = (w = 160) => rect(-w / 2, -70, w, 44, G2, 14) + rect(-w / 2 - 8, -48, 22, 40, G1, 8) + rect(w / 2 - 14, -48, 22, 40, G1, 8) + rect(-w / 2 + 12, -32, w - 24, 24, '#fff', 4) + rect(-w / 2, -8, 8, 8, G3) + rect(w / 2 - 8, -8, 8, 8, G3)
export const windowFrame = (w = 100, h = 80, curtain = false) =>
  rect(-w / 2, -h, w, h, G1) + line(0, -h, 0, 0) + line(-w / 2, -h / 2, w / 2, -h / 2) + rect(-w / 2 - 6, 0, w + 12, 6, G2) +
  (curtain ? path(`M${-w / 2 - 6} ${-h - 4} l30 0 q-2 ${h / 2} -20 ${h / 2 + 6} q6 20 6 ${h / 2 - 6} l-16 0 Z`, '#fff') + path(`M${w / 2 + 6} ${-h - 4} l-30 0 q2 ${h / 2} 20 ${h / 2 + 6} q-6 20 -6 ${h / 2 - 6} l16 0 Z`, '#fff') + line(-w / 2 - 10, -h - 6, w / 2 + 10, -h - 6, { 'stroke-width': 4 }) : '')
export const door = (w = 64, h = 140) => rect(-w / 2, -h, w, h, G1) + rect(-w / 2 + 9, -h + 12, w - 18, h * 0.36, '#fff') + rect(-w / 2 + 9, -h * 0.46, w - 18, h * 0.36, '#fff') + circle(w / 2 - 13, -h / 2, 3.5, G3)
export const shelves = (w = 130, h = 150, items) => {
  let s = rect(-w / 2, -h, w, h, '#fff')
  const rows = 3
  for (let i = 0; i < rows; i++) {
    const y = -h + ((i + 1) * h) / rows
    s += line(-w / 2, y, w / 2, y)
    s += items ? items(i, y) : books(-w / 2 + 6, y, w - 12, h / rows - 10)
  }
  return s
}
export const books = (x, y, w, h) => {
  let s = ''
  let cx = x
  let i = 0
  while (cx < x + w - 8) {
    const bw = [9, 12, 8, 11][i % 4]
    const bh = h - [2, 9, 5, 0][i % 4]
    s += rect(cx, y - bh, Math.min(bw, x + w - cx), bh, [G1, '#fff', G2][i % 3])
    cx += bw
    i++
  }
  return s
}
export const clock = (r = 26) => circle(0, 0, r) + circle(0, 0, r - 5, 'none') + line(0, 0, 0, -r + 9, { 'stroke-width': 3 }) + line(0, 0, r - 12, 4, { 'stroke-width': 3 }) + dot(0, 0, 3)
export const board = (w, h, lines = [], fill = '#fff', size = 14) => {
  let s = rect(-w / 2, -h, w, h, fill, 3) + rect(-w / 2 + 5, -h + 5, w - 10, h - 10, 'none')
  lines.forEach((value, i) => (s += text(0, -h + (h / (lines.length + 1)) * (i + 1) + size / 3, value, size)))
  return s
}
export const rows = (w, h, title, n = 4) => {
  let s = rect(-w / 2, -h, w, h, '#fff', 3) + rect(-w / 2, -h, w, 22, G2, 3) + text(0, -h + 16, title, 12)
  for (let i = 0; i < n; i++) {
    const y = -h + 34 + (i * (h - 40)) / n
    s += line(-w / 2 + 8, y, -w / 2 + 30, y, { 'stroke-width': 3 }) + line(-w / 2 + 40, y, w / 2 - 10, y)
  }
  return s
}
export const posts = (h = 40) => line(-30, 0, -30, h, { 'stroke-width': 5 }) + line(30, 0, 30, h, { 'stroke-width': 5 })
export const pole = (h = 150) => rect(-4, -h, 8, h, G2)
export const fence = (w = 150, h = 50) => {
  let s = line(-w / 2, -h + 12, w / 2, -h + 12) + line(-w / 2, -16, w / 2, -16)
  for (let x = -w / 2; x <= w / 2 - 10; x += 18) s += path(`M${x} 0 L${x} ${-h} L${x + 5} ${-h - 7} L${x + 10} ${-h} L${x + 10} 0 Z`, '#fff')
  return s
}
export const stall = (w = 140, label = '') => rect(-w / 2 + 6, -58, 7, 58, G2) + rect(w / 2 - 13, -58, 7, 58, G2) + rect(-w / 2, -66, w, 10, G1) + (label ? rect(-w / 2 + 8, -54, w - 16, 26, '#fff') + text(0, -36, label, 14) : '')
export const awning = (w = 150) => {
  let s = ''
  const n = 6
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + (i * w) / n
    s += path(`M${x} 0 L${x + w / n} 0 L${x + w / n} 18 q${-w / n / 2} 14 ${-w / n} 0 Z`, i % 2 ? G2 : '#fff')
  }
  return s
}
export const banner = (w, label) => path(`M${-w / 2} -20 L${w / 2} -20 L${w / 2 - 10} 0 L${w / 2} 20 L${-w / 2} 20 L${-w / 2 + 10} 0 Z`, '#fff') + text(0, 6, label, 17) + line(-w / 2, -20, -w / 2 - 8, -38) + line(w / 2, -20, w / 2 + 8, -38)
export const tree = (h = 150) => path(`M-9 0 q4 ${-h * 0.35} 0 ${-h * 0.55} l18 0 q-4 ${h * 0.2} 0 ${h * 0.55} Z`, G2) + path(`M-34 ${-h * 0.55} q-30 -6 -18 -32 q-6 -30 24 -30 q10 -24 36 -10 q30 -10 32 18 q22 16 0 34 q2 26 -28 20 q-20 18 -46 0 Z`, G1)
export const cloud = () => path('M-30 0 q-16 -2 -10 -14 q4 -10 16 -6 q6 -16 22 -10 q16 -4 18 10 q16 -2 14 12 q-2 10 -14 8 Z', '#fff')
export const water = (w = 180, h = 34) => {
  let s = rect(-w / 2, -h, w, h, G1, 8)
  for (let x = -w / 2 + 14; x < w / 2 - 26; x += 40) s += path(`M${x} ${-h + 12} q6 -6 12 0 q6 6 12 0`) + path(`M${x + 14} ${-8} q6 -6 12 0`)
  return s
}
export const sink = () => rect(-42, -56, 84, 56, '#fff') + line(0, -48, 0, -6) + path('M-48 -66 L48 -66 L42 -50 L-42 -50 Z', G1) + path('M-8 -66 l0 -26 q0 -8 10 -8 l14 0 l0 9 l-12 0 l0 25 Z', G2) + circle(-26, -72, 6, G2)
export const drops = (x, y) => path(`M${x} ${y} q-4 7 0 8 q4 -1 0 -8 M${x + 8} ${y + 8} q-4 7 0 8 q4 -1 0 -8 M${x - 6} ${y + 14} q-4 7 0 8 q4 -1 0 -8`)

// ───────── 탈것 ─────────
const wheel = (x, y, r) => circle(x, y, r, 'none') + circle(x, y, r - 4, 'none') + dot(x, y, 3) + line(x - r + 4, y, x + r - 4, y) + line(x, y - r + 4, x, y + r - 4)
export const bicycle = () => wheel(-38, -24, 24) + wheel(38, -24, 24) + path('M-38 -24 L-14 -62 L24 -62 L2 -24 L-38 -24 M2 -24 L-18 -70 M24 -62 L38 -24 M24 -62 L20 -80 L32 -82', 'none', { 'stroke-width': 4 }) + rect(-28, -74, 20, 6, INK, 3) + circle(2, -24, 6, G2)
export const train = () => {
  let s = path('M-92 -20 L-92 -108 q0 -14 14 -14 L60 -122 q32 4 34 46 L94 -20 Z', '#fff')
  for (const x of [-80, -42, -4]) s += rect(x, -104, 30, 34, G1, 3)
  s += path('M46 -112 q28 2 32 40 l-32 0 Z', G1) + rect(-92, -54, 186, 12, G2)
  for (const x of [-66, -34, 30, 62]) s += circle(x, -18, 11, G3)
  return s + line(-96, -4, 96, -4, { 'stroke-width': 4 }) + line(-96, 4, 96, 4)
}
export const bus = () => {
  let s = rect(-92, -118, 184, 98, '#fff', 14)
  for (const x of [-80, -44, -8]) s += rect(x, -104, 30, 36, G1, 3)
  s += rect(32, -104, 24, 70, G1, 2) + line(44, -104, 44, -34) + rect(64, -104, 22, 44, G1, 4) + rect(-92, -52, 120, 10, G2) + text(2, -26, 'CITY BUS', 12)
  for (const x of [-56, 62]) s += circle(x, -18, 17, G3) + circle(x, -18, 6)
  return s
}
export const tractor = () => circle(34, -34, 32, G3) + circle(34, -34, 14, G1) + circle(-46, -18, 17, G3) + circle(-46, -18, 7, G1) + path('M-70 -34 L-70 -66 L-12 -66 L-12 -50 L14 -50 L14 -34 Z', G1) + rect(-52, -84, 6, 18, G2) + path('M-4 -52 L12 -78') + circle(14, -80, 8, 'none') + path('M44 -66 l22 -4 l0 -22', 'none', { 'stroke-width': 5 })
export const boat = () => path('M-52 -18 L52 -18 L36 6 L-36 6 Z', '#fff') + line(0, -18, 0, -86, { 'stroke-width': 3 }) + path('M4 -84 L44 -28 L4 -28 Z', G1) + path('M-4 -72 L-34 -28 L-4 -28 Z', '#fff')
export const cart = (load = '') => load + path('M-42 -66 L40 -66 L30 -24 L-32 -24 Z', 'none', { 'stroke-width': 3 }) + path('M40 -66 L52 -86 L64 -86', 'none', { 'stroke-width': 4 }) + line(-38, -52, 36, -52) + line(-35, -38, 33, -38) + circle(-24, -8, 8, G3) + circle(24, -8, 8, G3) + line(-28, -24, -24, -16) + line(28, -24, 24, -16)
export const stroller = () => path('M-34 -52 q0 38 34 38 l30 0 q8 -20 4 -38 Z', G2) + path('M-34 -52 q0 -36 34 -36 l0 36 Z', G1) + path('M34 -52 L50 -88 L60 -88', 'none', { 'stroke-width': 4 }) + circle(-18, -9, 9, G3) + circle(24, -9, 9, G3) + circle(12, -62, 10) + dot(9, -63) + dot(15, -63)

// ───────── 물건 ─────────
export const apple = (x, y) => path(`M${x} ${y - 6} q-10 -6 -10 5 q0 11 10 10 q10 1 10 -10 q0 -11 -10 -5 Z`, G2) + path(`M${x} ${y - 6} q0 -6 4 -7`)
export const tomato = (x, y) => circle(x, y, 9, G2) + path(`M${x - 6} ${y - 7} L${x} ${y - 4} L${x + 6} ${y - 7} M${x} ${y - 4} l0 -7`)
export const carrot = (x, y, a = 0) => at(x, y, path('M-18 0 L14 -7 L14 7 Z', G2) + path('M14 -3 l11 -7 M14 0 l13 0 M14 3 l11 7'), 1, a)
export const banana = (x, y) => path(`M${x - 18} ${y - 8} q8 18 36 6 l-2 -5 q-20 8 -30 -4 Z`, G1)
export const strawberry = (x, y) => path(`M${x - 8} ${y - 5} q8 -7 16 0 q-2 14 -8 17 q-6 -3 -8 -17 Z`, G2) + path(`M${x - 6} ${y - 7} l6 4 l6 -4`) + dot(x - 3, y, 0.8) + dot(x + 3, y + 3, 0.8)
export const watermelon = () => circle(0, 0, 22, G2) + path('M-8 -21 q-8 21 0 42 M8 -21 q8 21 0 42 M-18 -13 q-6 13 0 26 M18 -13 q6 13 0 26') + path('M0 -22 q2 -8 8 -8')
export const egg = (x, y) => ellipse(x, y, 6.5, 8.5)
export const eggBox = (x = 0, y = 0) => at(x, y, [-18, -4, 10].map((i) => egg(i + 4, -14)).join('') + path('M-26 -14 L26 -14 L21 0 L-21 0 Z', G2))
export const potato = (x, y) => ellipse(x, y, 11, 8, G1) + dot(x - 3, y - 2, 0.9) + dot(x + 4, y + 2, 0.9)
export const cheese = (x, y) => path(`M${x} ${y} L${x + 36} ${y} L${x + 36} ${y - 20} L${x} ${y - 8} Z`, G1) + circle(x + 12, y - 5, 2.6) + circle(x + 26, y - 11, 3.4) + circle(x + 28, y - 3, 1.8)
export const crate = (x, y, content = '') => content + rect(x - 22, y - 18, 44, 18, '#fff') + line(x - 22, y - 9, x + 22, y - 9)
export const basket = (content = '') => path('M-24 -22 q24 -30 48 0') + content + path('M-28 -22 L28 -22 L20 6 L-20 6 Z', G1) + path('M-25 -13 L25 -13 M-23 -4 L23 -4 M-13 -22 L-10 6 M0 -22 L0 6 M13 -22 L10 6')
export const bag = (label = '') => path('M-18 -34 L18 -34 L22 2 L-22 2 Z', G1) + path('M-9 -34 q0 -14 9 -14 q9 0 9 14') + (label ? text(0, -12, label, 8) : '')
export const sack = (label) => path('M-18 -36 q8 6 36 0 q10 20 6 38 q-24 6 -48 0 q-4 -20 6 -38 Z', G1) + path('M-14 -36 l-4 -9 l18 5 l18 -5 l-4 9') + text(0, -12, label, 9)
export const suitcase = (fill = G2) => rect(-22, -50, 44, 46, fill, 6) + path('M-9 -50 l0 -22 l18 0 l0 22', 'none', { 'stroke-width': 3 }) + line(-10, -44, -10, -10) + line(10, -44, 10, -10) + circle(-14, -2, 4, G3) + circle(14, -2, 4, G3)
export const backpack = () => path('M-22 0 q-4 -46 22 -46 q26 0 22 46 Z', G2) + rect(-13, -22, 26, 18, G1, 4) + path('M-7 -46 q0 -9 7 -9 q7 0 7 9')
export const balloon = (x, y, string = 40, fill = G2) => path(`M${x} ${y + 21} q-6 ${string / 2} 2 ${string}`) + ellipse(x, y, 17, 21, fill) + path(`M${x - 4} ${y + 24} l4 -4 l4 4 Z`, G3) + path(`M${x - 8} ${y - 6} q2 -8 8 -10`)
export const ball = (r = 13) => circle(0, 0, r) + path(`M0 ${-r / 2} l${r / 2} ${r / 3} l${-r / 5} ${r / 2} l${-r * 0.6} 0 l${-r / 5} ${-r / 2} Z`, G3) + path(`M0 ${-r / 2} L0 ${-r} M${r / 2} ${-r / 6} L${r * 0.95} ${-r / 3} M${-r / 2} ${-r / 6} L${-r * 0.95} ${-r / 3}`)
export const openBook = (w = 40) => path(`M0 -4 q${-w / 4} -8 ${-w / 2} -2 l0 ${w * 0.55} q${w / 4} -6 ${w / 2} 2 q${w / 4} -8 ${w / 2} -2 l0 ${-w * 0.55} q${-w / 4} -6 ${-w / 2} 2 Z`, '#fff') + path(`M0 -4 L0 ${w * 0.55 - 6} M${-w / 2 + 5} 3 l${w / 2 - 10} -2 M${-w / 2 + 5} 10 l${w / 2 - 10} -2 M5 1 l${w / 2 - 10} 2 M5 8 l${w / 2 - 10} 2`)
export const book = (label = '') => rect(-14, -18, 28, 36, G2, 2) + line(-9, -18, -9, 18) + (label ? text(2, 4, label, 7) : '')
export const bookPile = (n = 4) => Array.from({ length: n }, (_, i) => rect(-20 + (i % 2) * 4, -9 * (i + 1), 38, 9, [G1, G2, '#fff'][i % 3])).join('')
export const magazine = () => rect(-22, -28, 44, 56, '#fff', 2) + rect(-22, -28, 44, 14, G3) + text(0, -18, 'MAGAZINE', 7) + circle(0, 1, 10, G1) + path('M-14 22 q14 -22 28 0 Z', G2)
export const newspaper = () => path('M-36 -26 L0 -20 L36 -26 L36 24 L0 30 L-36 24 Z', '#fff') + line(0, -20, 0, 30) + text(-18, -12, 'NEWS', 9) + path('M-31 -4 l26 3 M-31 4 l26 3 M-31 12 l26 3 M5 -9 l26 -3 M5 -1 l26 -3 M5 7 l26 -3 M5 15 l26 -3') + rect(5, -18, 26, 5, G2)
export const newsStack = () => Array.from({ length: 5 }, (_, i) => rect(-24, -7 * (i + 1), 48, 7, i % 2 ? G1 : '#fff')).join('') + text(0, -29, 'NEWS', 6) + line(0, -35, 0, 0, { 'stroke-width': 2.5 })
export const paper = (x = 0, y = 0) => rect(x - 13, y - 17, 26, 34, '#fff') + path(`M${x - 8} ${y - 8} l16 0 M${x - 8} ${y} l16 0 M${x - 8} ${y + 8} l11 0`)
export const clipboard = () => rect(-18, -24, 36, 48, G2, 3) + rect(-14, -18, 28, 38, '#fff') + rect(-8, -29, 16, 9, G3, 2) + path('M-9 -9 l18 0 M-9 -1 l18 0 M-9 7 l18 0 M-9 14 l10 0')
export const tray = () => rect(-38, -3, 76, 10, G2, 3) + rect(-30, -17, 17, 15, "#fff", 3) + ellipse(10, -5, 15, 6) + path("M3 -9 q7 -12 15 0", G1) + path("M26 -4 l8 -9")
export const cup = (x = 0, y = 0) => path(`M${x - 8} ${y - 18} L${x + 8} ${y - 18} L${x + 6} ${y} L${x - 6} ${y} Z`, '#fff') + path(`M${x + 8} ${y - 15} q8 1 6 7 q-1 4 -7 3`)
export const glass = (x = 0, y = 0) => path(`M${x - 8} ${y - 20} L${x + 8} ${y - 20} L${x + 6} ${y} L${x - 6} ${y} Z`, '#fff') + path(`M${x - 7} ${y - 11} L${x + 7} ${y - 11} L${x + 6} ${y} L${x - 6} ${y} Z`, G2)
export const steam = (x, y) => path(`M${x - 8} ${y} q-6 -8 0 -15 M${x + 2} ${y} q-6 -8 0 -15 M${x + 12} ${y} q-6 -8 0 -15`)
export const pot = () => rect(-26, -34, 52, 34, G2, 6) + rect(-30, -39, 60, 7, G1, 3) + path('M-26 -26 l-9 0 l0 9 l9 0 M26 -26 l9 0 l0 9 l-9 0')
export const carton = (x, y) => rect(x - 9, y - 26, 18, 26, '#fff') + path(`M${x - 9} ${y - 26} l9 -9 l9 9`, G2) + text(x, y - 9, 'MILK', 6)
export const plate = (x = 0, y = 0) => ellipse(x, y, 18, 6) + ellipse(x, y, 10, 3, 'none')
export const bottle = (x = 0, y = 0) => path(`M${x - 7} ${y} L${x - 7} ${y - 22} q0 -6 4 -8 l0 -6 l6 0 l0 6 q4 2 4 8 L${x + 7} ${y} Z`, '#fff') + rect(x - 4, y - 41, 8, 5, G3) + path(`M${x - 7} ${y - 15} l14 0 M${x - 7} ${y - 8} l14 0`)
export const bin = (label) => path('M-30 -62 L30 -62 L24 0 L-24 0 Z', G2) + rect(-34, -70, 68, 9, G3, 3) + rect(-24, -44, 48, 18, '#fff') + text(0, -31, label, 10)
export const sandwich = () => path('M-18 8 L0 -16 L18 8 Z', '#fff') + path('M-18 8 L18 8 L16 13 L-16 13 Z', G3) + path('M-16 13 L16 13 L14 17 L-14 17 Z', G1)
export const iceCream = () => path('M-9 -4 L9 -4 L0 24 Z', G2) + path('M-5 3 l8 8 M5 3 l-8 8') + circle(0, -12, 11) + circle(0, -25, 8, G1)
export const cake = (candles) => {
  let s = ellipse(0, 0, 54, 8, G2) + rect(-44, -34, 88, 32, '#fff', 4) + path('M-44 -24 q8 10 15 0 q8 10 15 0 q8 10 14 0 q8 10 15 0 q8 10 15 0 q7 9 14 0', 'none') + rect(-44, -36, 88, 8, G1, 3)
  for (let i = 0; i < candles; i++) {
    const x = -34 + (i * 68) / Math.max(1, candles - 1)
    s += rect(x - 2.5, -56, 5, 20, G2) + path(`M${x} -68 q-5 8 0 11 q5 -3 0 -11 Z`, G1)
  }
  return s
}
export const gift = () => rect(-26, -36, 52, 36, G1) + rect(-30, -45, 60, 11, '#fff') + rect(-5, -45, 10, 45, G3) + path('M0 -45 q-22 -4 -17 -15 q9 -6 17 15 q8 -21 17 -15 q5 11 -17 15', G2)
export const bread = (x = 0, y = 0) => path(`M${x - 24} ${y} L${x - 24} ${y - 10} q2 -16 24 -16 q22 0 24 16 L${x + 24} ${y} Z`, G1) + path(`M${x - 12} ${y - 22} l6 8 M${x} ${y - 24} l6 8 M${x + 11} ${y - 21} l6 8`)
export const roll = (x, y) => ellipse(x, y, 11, 8, G1) + path(`M${x - 4} ${y - 4} q4 4 8 0`)
export const oven = (open = true) => rect(-46, -92, 92, 92, G1, 4) + circle(-26, -80, 5, G3) + circle(-6, -80, 5, G3) + circle(14, -80, 5, G3) + rect(-36, -66, 72, 46, INK) + (open ? path('M-36 -20 L36 -20 L48 -4 L-48 -4 Z', G2) : rect(-36, -66, 72, 46, G2))
export const flower = (x, y, type = 'rose', stem = 28) => {
  let s = path(`M${x} ${y} q-2 ${stem / 2} 0 ${stem}`) + path(`M${x} ${y + stem * 0.6} q9 -2 10 -9 q-9 0 -10 9 Z`, G2)
  if (type === 'sunflower') {
    for (let a = 0; a < 360; a += 36) s += at(x, y, ellipse(0, -11, 3.6, 7, '#fff'), 1, a)
    return s + circle(x, y, 7, G3)
  }
  if (type === 'tulip') return s + path(`M${x - 8} ${y - 10} l4 6 l4 -8 l4 8 l4 -6 q3 16 -8 17 q-11 -1 -8 -17 Z`, G2)
  return s + circle(x, y, 9, G2) + path(`M${x - 4} ${y} q4 -7 8 -1 q-2 6 -6 3 q-1 -3 2 -3`)
}
export const bunch = (type, n = 5, spread = 34) => Array.from({ length: n }, (_, i) => flower(-spread / 2 + (i * spread) / (n - 1), -18 - (i % 2 ? 0 : 12), type, 30 + (i % 2 ? 0 : 12))).join('')
export const vase = (type) => bunch(type, 3, 40) + at(0, 0, path('M-12 12 L12 12 q-4 8 4 18 q10 20 -6 28 l-20 0 q-16 -8 -6 -28 q8 -10 4 -18 Z', G1))
export const bucket = (content = '') => content + path('M-26 -40 L26 -40 L20 0 L-20 0 Z', G2) + ellipse(0, -40, 26, 5, 'none') + path('M-26 -40 q26 -30 52 0')
export const flowerPot = (content = '') => content + path('M-20 -30 L20 -30 L14 0 L-14 0 Z', G2) + rect(-23, -36, 46, 8, G1)
export const sprout = () => path('M0 -30 q-2 -14 0 -26') + path('M0 -46 q-18 -2 -20 -16 q18 -2 20 16 Z M0 -52 q18 -2 20 -16 q-18 -2 -20 16 Z', G2)
export const cactus = () => flowerPot(path('M-8 -34 L-8 -70 q0 -10 8 -10 q8 0 8 10 L8 -34 Z M-8 -50 q-14 0 -14 -16 l7 0 q0 8 7 8 Z M8 -46 q14 0 14 -18 l-7 0 q0 10 -7 10 Z', G2) + path('M0 -72 l0 4 M-3 -60 l-4 -2 M3 -52 l4 -2 M0 -44 l0 4'))
export const wateringCan = () => rect(-20, -26, 36, 28, G2, 4) + path('M16 -14 L40 -32 l7 6 L18 -2 Z', G1) + path('M-20 -22 q-16 2 -12 14 q3 8 12 6', 'none', { 'stroke-width': 4 }) + path('M-12 -26 q10 -14 20 0')
export const palette = () => path('M-24 0 q-4 -22 24 -20 q30 2 24 18 q-4 10 -16 6 q-10 -2 -8 8 q-22 6 -24 -12 Z', '#fff') + circle(-12, -6, 4, G3) + circle(0, -11, 4, G2) + circle(13, -6, 4, INK) + circle(-9, 5, 4, G1)
export const brush = (x, y, a = 0) => at(x, y, rect(-2, -22, 4, 28, G2) + path('M-4 -22 q4 -14 8 0 Z', INK), 1, a)
export const brushCup = () => brush(-9, -34, -16) + brush(0, -38) + brush(9, -34, 16) + path('M-16 -32 L16 -32 L13 0 L-13 0 Z', G1)
export const easel = (art) => line(-34, 0, -8, -150, { 'stroke-width': 4 }) + line(34, 0, 8, -150, { 'stroke-width': 4 }) + line(0, -60, 0, 0, { 'stroke-width': 3 }) + rect(-42, -132, 84, 68, '#fff') + at(0, -98, art) + rect(-46, -64, 92, 7, G2)
export const landscape = () => path('M-36 22 L-12 -14 L6 12 L18 -4 L36 22 Z', G2) + circle(22, -20, 7, G1) + line(-36, 22, 36, 22)
export const portrait = () => circle(0, -4, 16) + path('M-16 -8 q2 -18 18 -16 q16 2 14 18 q-14 -2 -18 -10 q-4 8 -14 8 Z', G3) + dot(-5, -3) + dot(6, -3) + path('M-5 5 q5 4 10 0') + path('M-20 28 q4 -16 20 -16 q16 0 20 16', G2)
export const picture = (w, h, art) => rect(-w / 2, -h, w, h, G2) + rect(-w / 2 + 7, -h + 7, w - 14, h - 14, '#fff') + at(0, -h / 2, art)
export const statue = () => rect(-22, -46, 44, 46, G1) + rect(-26, -52, 52, 8, G2) + path('M-18 -52 q0 -28 18 -28 q18 0 18 28 Z', G2) + circle(0, -94, 15, G1) + path('M-14 -98 q4 -14 22 -10 q8 4 6 12')
export const camera = () => rect(-17, -11, 34, 23, G2, 4) + rect(-8, -16, 16, 6, G3) + circle(0, 1, 8) + circle(0, 1, 4, G3)
export const phone = (x = 0, y = 0) => rect(x - 7, y - 13, 14, 26, G2, 3) + rect(x - 4.5, y - 9, 9, 17, '#fff')
export const laptop = () => rect(-26, -36, 52, 34, G2, 3) + rect(-21, -31, 42, 24, '#fff') + path('M-34 -2 L34 -2 L28 6 L-28 6 Z', G1)
export const computer = () => rect(-30, -56, 60, 42, G2, 3) + rect(-25, -51, 50, 32, '#fff') + rect(-4, -14, 8, 9, G3) + rect(-16, -6, 32, 6, G2) + rect(-28, 2, 44, 7, G1)
export const globe = () => circle(0, -36, 22, G1) + path('M-14 -48 q10 2 8 10 q-6 6 -12 2 Z M4 -34 q14 -4 14 6 q-6 12 -12 6 Z', G2) + path('M17 -56 q16 20 -6 40') + line(0, -14, 0, -5) + ellipse(0, -3, 15, 4, G2)
export const microscope = () => rect(-22, -7, 44, 7, G2, 2) + path('M10 -7 q22 -22 -2 -48', 'none', { 'stroke-width': 7 }) + at(-2, -52, rect(-6, -22, 12, 34, G1, 2) + rect(-8, -28, 16, 7, G3), 1, -28) + rect(-20, -28, 28, 5, G3) + circle(14, -30, 5)
export const beaker = (x = 0, y = 0) => path(`M${x - 15} ${y - 34} L${x - 15} ${y - 3} q0 3 3 3 L${x + 12} ${y} q3 0 3 -3 L${x + 15} ${y - 34}`, '#fff') + path(`M${x - 15} ${y - 17} L${x + 15} ${y - 17} L${x + 15} ${y - 3} q0 3 -3 3 L${x - 12} ${y} q-3 0 -3 -3 Z`, G2) + path(`M${x + 6} ${y - 28} l6 0 M${x + 6} ${y - 22} l6 0`)
export const testTube = (x, y, a = 0) => at(x, y, path('M-5 -26 L-5 8 q0 7 5 7 q5 0 5 -7 L5 -26', '#fff') + path('M-5 -4 L5 -4 L5 8 q0 7 -5 7 q-5 0 -5 -7 Z', G2) + rect(-7, -29, 14, 4, G1), 1, a)
export const volcano = () => path('M-46 0 L-14 -52 L14 -52 L46 0 Z', G2) + ellipse(0, -52, 14, 4, G3) + path('M-10 -54 q-10 -18 4 -22 q-2 -14 12 -10 q14 2 8 14 q10 6 -2 18 Z', '#fff') + path('M-8 -50 q-4 16 -10 24 M8 -50 q2 12 12 22') + rect(-52, 0, 104, 7, G1)
export const robot = () => rect(-18, -50, 36, 34, G1, 5) + rect(-15, -78, 30, 25, G2, 6) + circle(-6, -67, 4) + circle(7, -67, 4) + line(-6, -57, 6, -57) + line(0, -78, 0, -88) + circle(0, -90, 4, G3) + tube('M-18 -44 L-30 -28', 5, G2) + tube('M18 -44 L30 -28', 5, G2) + rect(-14, -16, 9, 16, G2) + rect(5, -16, 9, 16, G2) + circle(0, -34, 6)
export const trophy = () => path('M-17 -52 L17 -52 q-2 28 -17 30 q-15 -2 -17 -30 Z', G1) + path('M-17 -46 q-14 0 -4 16 l6 2 M17 -46 q14 0 4 16 l-6 2') + rect(-4, -22, 8, 12, G2) + rect(-15, -10, 30, 10, G2) + path('M0 -46 l3 7 l7 1 l-5 5 l1 7 l-6 -4 l-6 4 l1 -7 l-5 -5 l7 -1 Z', '#fff')
export const graph = () => path('M-34 22 L-34 -26 M-34 22 L36 22') + rect(-27, 2, 11, 20, G2) + rect(-11, -14, 11, 36, G3) + rect(5, -4, 11, 18 + 8, G1) + rect(21, -22, 11, 44, G2)
export const jar = () => rect(-26, -62, 52, 62, '#fff', 14) + rect(-18, -71, 36, 10, G2, 3) + path('M-26 -16 L26 -16 L26 -14 q0 14 -14 14 L-12 0 q-14 0 -14 -14 Z', G3) + path('M0 -16 L0 -38') + path('M0 -30 q-16 0 -18 -14 q16 -2 18 14 Z M0 -38 q16 0 18 -14 q-16 -2 -18 14 Z', G2)
export const magnifier = (x = 0, y = 0) => at(x, y, circle(0, 0, 14, G1) + path('M-8 -4 q3 -6 9 -5') + tube('M9 10 L21 24', 5, G2))
export const scale = (load = '') => rect(-28, -18, 56, 18, G2, 3) + circle(0, -9, 7) + line(0, -9, 4, -13) + rect(-3, -26, 6, 8, G3) + ellipse(0, -28, 34, 5) + at(0, -30, load)
export const floorScale = () => rect(-38, -12, 76, 12, G2, 2) + rect(30, -50, 8, 40, G3) + rect(20, -68, 30, 20, '#fff', 3) + text(35, -54, 'kg', 11)
export const guitar = () => at(0, 0, ellipse(-12, 10, 20, 17, G1) + ellipse(8, -2, 14, 13, G1) + circle(-2, 4, 6, G3) + rect(14, -9, 36, 7, G2) + rect(48, -12, 11, 13, G3) + path('M-20 12 L52 -6'), 1, -25)
export const violin = () => at(0, 0, ellipse(-8, 4, 14, 11, G2) + ellipse(8, -2, 10, 9, G2) + rect(14, -6, 24, 5, G3) + circle(40, -4, 4, G3) + path('M-14 6 L36 -4'), 1, -20)
export const piano = () => rect(-70, -86, 140, 86, G2, 3) + rect(-76, -94, 152, 10, G3) + rect(-66, -52, 132, 20, '#fff') + Array.from({ length: 12 }, (_, i) => line(-66 + 11 * (i + 1), -52, -66 + 11 * (i + 1), -32)).join('') + Array.from({ length: 11 }, (_, i) => (i % 7 === 2 || i % 7 === 6 ? '' : rect(-59 + 11 * i, -52, 7, 12, INK))).join('') + rect(-62, -30, 7, 30, G3) + rect(55, -30, 7, 30, G3)
export const note = (x, y) => ellipse(x, y, 5, 4, INK) + path(`M${x + 5} ${y} l0 -18 q8 2 8 8`)
export const mic = (x = 0, y = 0) => at(x, y, circle(0, -6, 8, G3) + path('M-5 -8 l10 0 M-5 -4 l10 0') + rect(-3, 1, 6, 16, G2), 1, -25)
export const kite = (x, y, tx, ty) => path(`M${x} ${y + 26} Q${(x + tx) / 2 + 14} ${(y + ty) / 2} ${tx} ${ty}`) + path(`M${x} ${y - 28} L${x + 22} ${y} L${x} ${y + 26} L${x - 22} ${y} Z`, G2) + path(`M${x} ${y - 28} L${x} ${y + 26} M${x - 22} ${y} L${x + 22} ${y}`) + path(`M${x - 6} ${y + 36} l12 6 l0 -6 l-12 6 Z`, G1)
export const skateboard = () => rect(-9, -40, 18, 80, G2, 9) + circle(-10, -22, 5, G3) + circle(10, -22, 5, G3) + circle(-10, 22, 5, G3) + circle(10, 22, 5, G3)
export const flag = (x, y, fill = G2) => line(x, y, x, y - 34, { 'stroke-width': 3 }) + path(`M${x} ${y - 34} l24 7 l-24 9 Z`, fill)
export const umbrellaHeld = (x, y, fill = G2) => line(x, y, x, y - 50, { 'stroke-width': 3 }) + path(`M${x} ${y + 2} q0 9 -8 8`) + path(`M${x - 46} ${y - 48} q4 -34 46 -34 q42 0 46 34 q-8 -7 -15 0 q-8 -7 -16 0 q-8 -7 -15 0 q-8 -7 -15 0 q-8 -7 -16 0 q-7 -7 -15 0 Z`, fill) + line(x, y - 82, x, y - 89)
export const parasol = (r = 80) => rect(-3, -6, 6, 100, G3) + path(`M${-r} 0 C${-r * 0.9} ${-r * 0.7} ${r * 0.9} ${-r * 0.7} ${r} 0 q${-r / 6} -13 ${-r / 3} 0 q${-r / 6} -13 ${-r / 3} 0 q${-r / 6} -13 ${-r / 3} 0 q${-r / 6} -13 ${-r / 3} 0 q${-r / 6} -13 ${-r / 3} 0 q${-r / 6} -13 ${-r / 3} 0 Z`, '#fff') + path(`M0 ${-r * 0.53} C${-r * 0.35} ${-r * 0.47} ${-r * 0.58} ${-r * 0.26} ${-r * 0.667} 0 q${r / 6} -13 ${r / 3} 0 C${-r * 0.29} ${-r * 0.25} ${-r * 0.17} ${-r * 0.46} 0 ${-r * 0.53} Z`, G2) + path(`M0 ${-r * 0.53} C${r * 0.17} ${-r * 0.46} ${r * 0.29} ${-r * 0.25} ${r * 0.333} 0 q${r / 6} -13 ${r / 3} 0 C${r * 0.58} ${-r * 0.26} ${r * 0.35} ${-r * 0.47} 0 ${-r * 0.53} Z`, G2) + circle(0, -r * 0.56, 4, G3)
export const tent = () => path('M-76 0 L-6 -100 L70 0 Z', G1) + path('M-6 -100 L-30 0 L18 0 Z', G3) + path('M-6 -100 L-18 0 L-30 0 Z', '#fff') + path('M70 0 L84 6 M-76 0 L-90 6 M-6 -100 L-6 -110')
export const campfire = () => path('M-16 -8 q-14 -22 6 -36 q-2 14 8 16 q-4 -22 10 -34 q-2 18 12 28 q12 18 -4 26 Z', G1) + path('M-5 -8 q-6 -12 6 -20 q8 10 4 20 Z', G2) + at(0, -4, rect(-28, -4, 56, 8, G3, 4), 1, 12) + at(0, -4, rect(-28, -4, 56, 8, G2, 4), 1, -12)
export const marshmallow = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { 'stroke-width': 3 }) + rect(x2 - 7, y2 - 7, 14, 13, '#fff', 4)
export const fishingRod = (x, y, tx, ty, fy) => line(x, y, tx, ty, { 'stroke-width': 3 }) + line(tx, ty, tx + 6, fy) + path(`M${tx + 6} ${fy} q4 6 -2 8`)
export const fish = (x, y, s = 1) => at(x, y, path('M-14 0 q12 -14 26 0 q-14 14 -26 0 Z', G2) + path('M-14 0 l-9 -8 l0 16 Z', G1) + dot(6, -2), s)
export const fishTank = () => {
  let s = rect(-56, -74, 112, 68, G1, 3) + path('M-56 -64 q14 -5 28 0 t28 0 t28 0 t28 0') + rect(-60, -6, 120, 8, G3) + rect(-60, -80, 120, 7, G2)
  s += fish(-24, -46) + fish(24, -52, 0.9) + fish(6, -26)
  return s + path('M40 -10 q-8 -12 0 -22 q8 -10 0 -18') + circle(-40, -22, 3) + circle(-36, -32, 2)
}
export const cage = (content = '') => path('M-34 -6 L-34 -62 q0 -34 34 -34 q34 0 34 34 L34 -6', '#fff') + content + [-22, -11, 0, 11, 22].map((x) => line(x, -88 + Math.abs(x) * 0.6, x, -6, { 'stroke-width': 1.2 })).join('') + rect(-40, -8, 80, 9, G2) + circle(0, -102, 6, 'none')
export const clothRag = (x, y) => path(`M${x - 16} ${y} q8 -12 18 -4 q8 -8 16 4 q-6 8 -16 4 q-10 8 -18 -4 Z`, G2)
export const broom = (x, y) => line(x, y, x + 24, -16, { 'stroke-width': 5 }) + path(`M${x + 14} -18 L${x + 34} -18 L${x + 44} 2 L${x + 8} 2 Z`, G2) + path(`M${x + 18} -12 L${x + 14} 2 M${x + 24} -12 L${x + 24} 2 M${x + 30} -12 L${x + 36} 2`)
export const mop = (x, y) => line(x, y, x + 26, -10, { 'stroke-width': 5 }) + path(`M${x + 12} -10 q14 -8 28 0 q4 10 -2 12 l-6 -5 l-5 5 l-6 -5 l-5 5 q-8 -2 -4 -12 Z`, G1)
export const scissors = (x, y) => at(x, y, circle(-9, 7, 5, 'none') + circle(-9, -7, 5, 'none') + path('M-5 5 L16 -7 M-5 -5 L16 7', 'none', { 'stroke-width': 3 }))
export const towel = (x, y) => path(`M${x - 22} ${y - 6} q22 -14 44 0 l-4 30 q-18 6 -36 0 Z`, '#fff') + path(`M${x - 18} ${y + 14} l36 0 M${x - 18} ${y + 19} l36 0`)
export const kickboard = () => path('M-18 26 L-18 -12 q0 -16 18 -16 q18 0 18 16 L18 26 Z', G2) + line(-10, 10, 10, 10)
export const passport = () => rect(-13, -17, 26, 34, G3, 3) + rect(-10, -14, 20, 28, '#fff', 2) + circle(0, -3, 6, 'none') + text(0, 11, 'PASS', 6)
export const card = () => rect(-13, -8, 26, 17, '#fff', 3) + rect(-13, -4, 26, 4, G3)
export const boots = (x = 0, y = 0) => path(`M${x - 22} ${y - 22} l12 0 l0 12 q12 2 12 10 l-24 0 Z M${x + 6} ${y - 22} l12 0 l0 12 q12 2 12 10 l-24 0 Z`, G2)
export const log = (x, y) => rect(x - 24, y - 9, 48, 18, G2, 8) + ellipse(x + 20, y, 5, 9, G1)
export const axe = (x, y, a = 0) => at(x, y, line(0, 18, 0, -26, { 'stroke-width': 5 }) + path('M-2 -28 q-20 -6 -22 8 q12 -2 22 4 Z', G3), 1, a)
export const shell = (x, y) => path(`M${x - 12} ${y} q2 -18 12 -18 q10 0 12 18 Z`, '#fff') + path(`M${x} ${y - 18} L${x} ${y} M${x} ${y - 18} L${x - 7} ${y} M${x} ${y - 18} L${x + 7} ${y}`)
export const sandcastle = () => path('M-50 0 L-50 -34 l8 0 l0 7 l8 0 l0 -7 l8 0 l0 14 l16 0 l0 -34 l8 0 l0 8 l8 0 l0 -8 l8 0 l0 34 l14 0 l0 -14 l8 0 l0 7 l8 0 l0 -7 l6 0 L50 0 Z', G1) + path('M-10 0 l0 -14 q10 -10 20 0 l0 14 Z', G3) + flag(2, -54)
export const surfboard = () => path('M-56 0 q56 -17 112 -2 q-56 20 -112 2 Z', '#fff') + line(-40, 1, 40, 0)
export const wave = () => path('M-95 0 q10 -38 40 -34 q22 4 14 20 q14 -26 46 -18 q18 6 14 18 q20 -22 46 -10 q18 10 30 24 Z', G1) + path('M-62 -28 q12 -2 14 8 M2 -24 q14 -4 18 6 M62 -16 q10 -2 14 6')
export const crab = () => ellipse(0, -18, 26, 15, G2) + circle(-8, -38, 4) + circle(8, -38, 4) + path('M-8 -34 l2 6 M8 -34 l-2 6') + path('M-24 -22 q-20 -6 -20 -22 q8 -2 8 8 q4 -8 10 -4 q4 12 8 16 M24 -22 q20 -6 20 -22 q-8 -2 -8 8 q-4 -8 -10 -4 q-4 12 -8 16', G1) + path('M-20 -8 l-12 8 M-10 -5 l-6 9 M20 -8 l12 8 M10 -5 l6 9')
export const swing = (rider) => path('M-76 0 L-56 -160 L56 -160 L76 0', 'none', { 'stroke-width': 6 }) + line(-24, -160, -24, -42) + line(24, -160, 24, -42) + at(0, -8, rider) + rect(-30, -46, 60, 7, G3)
export const monkeyBars = () => line(-70, 0, -70, -150, { 'stroke-width': 6 }) + line(70, 0, 70, -150, { 'stroke-width': 6 }) + line(-74, -150, 74, -150, { 'stroke-width': 5 }) + line(-74, -136, 74, -136, { 'stroke-width': 5 }) + [-48, -24, 0, 24, 48].map((x) => line(x, -150, x, -136)).join('')
export const seesaw = (rider) => path('M-14 0 L0 -26 L14 0 Z', G3) + at(0, -28, rect(-84, -4, 168, 8, G2, 3) + at(-56, 30, rider) + line(-34, -4, -34, -22, { 'stroke-width': 3 }) + line(60, -4, 60, -22, { 'stroke-width': 3 }), 1, 8)
export const fountain = () => ellipse(0, -10, 52, 11, G2) + path('M-52 -10 q4 14 52 14 q48 0 52 -14', G1) + rect(-7, -52, 14, 42, G2) + ellipse(0, -54, 28, 7, G1) + path('M0 -58 q-2 -26 -18 -20 M0 -58 q2 -26 18 -20 M0 -60 l0 -28')
export const hammock = (rider) => line(-92, 0, -86, -112, { 'stroke-width': 8 }) + line(92, 0, 86, -112, { 'stroke-width': 8 }) + path('M-86 -92 Q0 -24 86 -92') + rider + path('M-86 -92 Q0 14 86 -92 Q0 -24 -86 -92 Z', G2)
export const highChair = (rider) => path('M-34 0 L-18 -86 M34 0 L18 -86 M-28 -28 L28 -28 M-24 -56 L24 -56', 'none', { 'stroke-width': 4 }) + rider + rect(-28, -92, 56, 8, G2)
export const pool = (w = 190, h = 50) => rect(-w / 2 - 6, -h - 8, w + 12, 8, G2) + water(w, h)
export const poolHead = (kind, o = {}) => at(0, 100, path('M-20 -106 q20 -8 40 0 l0 4 l-40 0 Z', G2) + circle(0, -125, 19) + dot(-7, -126) + dot(7, -126) + path('M-5 -118 q5 5 10 0') + HAIR[kind]() + (o.goggles ? WEAR.goggles() : '') + (o.arm ? tube('M14 -106 q24 -10 20 -44', 6) + circle(34, -152, 5.5) : '')) + path('M-34 -2 q8 -7 17 0 q8 7 17 0 q8 -7 17 0 q8 7 17 0')
export const scarecrow = () => rect(-4, -70, 8, 70, G3) + line(-54, -92, 54, -92, { 'stroke-width': 7 }) + path('M-24 -100 L24 -100 L20 -52 L-20 -52 Z', G2) + path('M-24 -100 L-46 -96 L-46 -84 L-22 -84 Z M24 -100 L46 -96 L46 -84 L22 -84 Z', G2) + circle(0, -118, 18, G1) + path('M-7 -122 l5 5 m0 -5 l-5 5 M4 -122 l5 5 m0 -5 l-5 5 M-8 -108 l16 0') + path('M-18 -130 q18 -28 36 0 Z', G3) + line(-30, -130, 30, -130, { 'stroke-width': 4 }) + path('M-54 -92 l-9 -8 M-54 -92 l-11 2 M-54 -92 l-8 9 M54 -92 l9 -8 M54 -92 l11 2 M54 -92 l8 9')

// ───────── 동물 ─────────
export const sittingDog = (hat = false) =>
  path('M30 -8 q26 2 24 -26 q-4 14 -22 14 Z', G2) + path('M-6 -46 q40 4 40 36 q0 10 -10 10 l-30 0 Z', G2) + path('M-16 -42 L-18 -4 q-6 6 4 5 l8 -1 l2 -36 Z M0 -36 L-2 -4 q-5 6 5 5 l7 -1 l0 -36 Z', '#fff') + path('M8 -22 q20 0 18 22 l-18 0') + circle(-12, -54, 17) + path('M-22 -66 q-18 -2 -14 24 q10 2 14 -12 Z M0 -67 q18 0 12 26 q-10 0 -12 -15 Z', G3) + ellipse(-18, -47, 11, 8) + ellipse(-25, -49, 4, 3, INK) + dot(-17, -59, 2) + dot(-5, -59, 2) + path('M-24 -43 q6 5 12 0') + (hat ? path('M-24 -68 L-12 -102 L0 -68 Z', '#fff') + line(-20, -79, -5, -86) + circle(-12, -103, 4, G3) : '')
export const runningDog = () => path('M30 -42 q18 -6 18 -24', 'none', { 'stroke-width': 6 }) + ellipse(6, -34, 32, 17, G2) + tube('M-12 -24 L-34 -6', 6, G2) + tube('M-4 -22 L-12 -2', 6, G2) + tube('M24 -26 L36 -2', 6, G2) + tube('M32 -30 L52 -12', 6, G2) + circle(-30, -48, 16) + path('M-26 -62 q18 -6 18 18 q-10 0 -16 -8 Z', G3) + ellipse(-43, -44, 10, 7) + ellipse(-51, -46, 4, 3, INK) + dot(-34, -52, 2) + path('M-46 -39 q4 8 10 2', G2)
export const sleepingDog = () => ellipse(8, -20, 38, 20, G2) + path('M44 -16 q14 4 8 14 q-12 4 -30 0', G2) + circle(-28, -18, 17) + path('M-20 -32 q18 0 14 26 q-10 0 -14 -12 Z', G3) + ellipse(-40, -10, 11, 8) + ellipse(-48, -11, 3.5, 3, INK) + path('M-36 -22 q4 4 8 0')
export const sleepingCat = () => ellipse(6, -18, 32, 18, G2) + path('M34 -12 q16 8 -4 14 q-20 6 -44 -2', 'none', { 'stroke-width': 7 }) + circle(-22, -22, 15, G1) + path('M-35 -29 l-2 -16 l13 9 Z M-18 -36 l12 -9 l0 16 Z', G1) + path('M-31 -23 q4 4 8 0 M-19 -23 q4 4 8 0 M-24 -16 l3 3 l3 -3') + path('M-28 -14 l-14 1 M-28 -11 l-13 5 M-12 -14 l14 1')
export const zzz = (x, y) => text(x, y, 'z', 12) + text(x + 10, y - 10, 'z', 15) + text(x + 22, y - 22, 'Z', 19)
export const puppy = () => at(0, 0, sittingDog(), 0.75)
export const rabbit = () => ellipse(10, -20, 28, 20, G1) + circle(36, -16, 8) + circle(-18, -36, 16, G1) + path('M-26 -48 q-10 -32 2 -34 q10 4 6 32 Z M-12 -50 q2 -34 14 -30 q6 10 -8 32 Z', '#fff') + dot(-23, -40, 2) + dot(-12, -40, 2) + path('M-21 -32 l3 3 l3 -3') + path('M-4 -4 l-18 4 l14 3 M18 -2 l14 2', 'none')
export const hamster = () => ellipse(0, 0, 15, 12, G1) + circle(-9, -9, 4, G2) + circle(8, -9, 4, G2) + dot(-5, -2) + dot(4, -2) + path('M-3 3 l2.5 2 l2.5 -2')
export const stuffed = (type) => {
  let ears = type === 'rabbit' ? path('M-9 -22 q-9 -28 1 -30 q9 3 6 28 Z M9 -22 q9 -28 -1 -30 q-9 3 -6 28 Z', '#fff') : circle(-11, -24, 7, G2) + circle(11, -24, 7, G2)
  const fill = type === 'rabbit' ? '#fff' : G2
  return ears + ellipse(0, 9, 14, 16, fill) + circle(0, -12, 14, fill) + dot(-5, -14) + dot(5, -14) + ellipse(0, -7, 5, 4) + dot(0, -9, 2) + circle(-12, 4, 5, fill) + circle(12, 4, 5, fill) + circle(-8, 24, 6, fill) + circle(8, 24, 6, fill)
}
export const squirrel = () => path('M12 -10 q30 2 24 -30 q-6 -22 -22 -10 q16 0 14 16 q0 12 -18 12 Z', G2) + ellipse(0, -16, 15, 14, G1) + circle(-14, -32, 11, G1) + path('M-18 -41 l1 -10 l7 8 Z', G2) + dot(-18, -34) + dot(-24, -29, 2) + path('M-8 -3 l-14 3 M6 -3 l8 3')
export const parrot = () => path('M-10 -34 q-4 -30 14 -30 q18 4 14 30 q-4 18 -14 22 q-12 -4 -14 -22 Z', G2) + path('M-10 -52 q-14 0 -10 12 q8 4 10 -4 Z', G3) + dot(0, -53, 2.4) + path('M8 -44 q8 14 -2 26', 'none') + path('M0 -13 l-4 26 l10 0 l2 -26', G1)
export const bird = () => ellipse(2, -10, 15, 11, G2) + circle(-10, -20, 8, G1) + path('M-17 -21 l-9 -3 l9 -5', '#fff') + dot(-11, -22) + path('M14 -12 l14 -8 l-4 12 Z', G1) + path('M-2 0 l0 6 M8 0 l0 6')
export const pigeon = (x, y) => at(x, y, ellipse(2, -12, 15, 10, G3) + circle(-12, -22, 7, G2) + path('M-18 -23 l-7 2 l7 3 Z', G1) + dot(-13, -23) + path('M13 -12 l16 -4 l-8 10 Z', G2) + path('M-2 -2 l-1 5 M7 -3 l1 6'))
export const chicken = (x, y) => at(x, y, path('M-4 -8 q-18 -4 -14 -24 q10 8 20 4 q6 -2 8 -10 q16 -2 20 -22 q10 24 -4 40 q-12 18 -30 12 Z', '#fff') + circle(-12, -34, 9) + path('M-15 -42 q2 -8 5 -2 q3 -6 5 2 Z', G3) + path('M-20 -35 l-8 3 l8 3 Z', G2) + dot(-13, -36) + path('M-2 4 l-2 -10 M10 3 l0 -9 M-8 4 l9 0 M5 4 l9 0'))
export const cow = () => ellipse(14, -62, 56, 32, '#fff') + path('M-6 -88 q18 2 12 18 q-18 12 -24 -6 Z M42 -76 q20 4 14 24 q-18 4 -22 -10 Z', G3) + [-26, -6, 34, 54].map((x) => rect(x, -40, 11, 40, '#fff')).join('') + [-26, -6, 34, 54].map((x) => rect(x, -7, 11, 7, G3)).join('') + path('M30 -34 q6 18 18 2', G1) + path('M68 -72 q16 8 12 34') + circle(-48, -88, 22) + path('M-64 -100 q-18 -4 -14 8 q8 6 16 0 Z M-32 -100 q18 -4 14 8 q-8 6 -16 0 Z', G2) + path('M-58 -108 q-6 -12 2 -14 M-38 -108 q6 -12 -2 -14') + dot(-55, -93, 2.5) + dot(-41, -93, 2.5) + ellipse(-48, -76, 15, 10, G1) + dot(-53, -76, 2) + dot(-43, -76, 2)
export const sheep = (x, y) => at(x, y, [-12, 12].map((i) => rect(i - 3, -18, 6, 18, G3)).join('') + path('M-24 -20 q-12 -8 0 -18 q-2 -16 16 -12 q8 -12 20 -2 q18 -6 16 12 q14 8 0 20 q0 14 -18 8 q-10 10 -20 0 q-14 4 -14 -8 Z', '#fff') + ellipse(-26, -34, 10, 12, G2) + dot(-29, -37) + dot(-22, -37))
