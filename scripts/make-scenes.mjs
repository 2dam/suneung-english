// 듣기 4번 그림 문항: 번호 ①~⑤가 붙은 흑백 선화 한 장(SVG)을 만든다.
// 사용: node scripts/make-scenes.mjs   →  public/scenes/<문항 id>.svg
import { mkdirSync, writeFileSync } from 'node:fs'
import bm2 from './scenes/b-m2.mjs'
import bm3 from './scenes/b-m3.mjs'
import am1 from './scenes/a-m1.mjs'
import am2 from './scenes/a-m2.mjs'
import am3 from './scenes/a-m3.mjs'
import aNew from './scenes/a-new.mjs'
import bm1 from './scenes/b-m1.mjs'

const INK = '#222'
const G1 = '#eeeeee'
const G2 = '#cfcfcf'
const G3 = '#9a9a9a'

const attrs = (o) =>
  Object.entries(o)
    .map(([k, v]) => `${k}="${v}"`)
    .join(' ')
const path = (d, fill = 'none', extra = {}) => `<path d="${d}" ${attrs({ fill, ...extra })}/>`
const rect = (x, y, width, height, fill = '#fff', rx = 0) => `<rect ${attrs({ x, y, width, height, fill, rx })}/>`
const circle = (cx, cy, r, fill = '#fff') => `<circle ${attrs({ cx, cy, r, fill })}/>`
const ellipse = (cx, cy, rx, ry, fill = '#fff') => `<ellipse ${attrs({ cx, cy, rx, ry, fill })}/>`
const line = (x1, y1, x2, y2, extra = {}) => `<line ${attrs({ x1, y1, x2, y2, ...extra })}/>`
const text = (x, y, value, size = 14) =>
  `<text ${attrs({ x, y, 'text-anchor': 'middle', 'font-size': size, 'font-family': 'Arial, sans-serif', 'font-weight': 700, fill: INK, stroke: 'none' })}>${value}</text>`
const at = (x, y, body, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`

// 번호표와 지시선
const callout = (no, x, y, toX, toY) =>
  line(x, y, toX, toY, { 'stroke-width': 1.3 }) + circle(x, y, 12) + text(x, y + 5, no, 14)

// ───────── 사람 ─────────  원점은 두 발 사이 바닥
const face = (cx, cy) =>
  circle(cx - 6, cy, 1.8, INK) + circle(cx + 6, cy, 1.8, INK) + path(`M${cx - 5} ${cy + 8} q5 4 10 0`)
const legs = (fill) =>
  path('M-15 -52 L-18 -6 L-5 -6 L0 -44 L5 -6 L18 -6 L15 -52 Z', fill) +
  path('M-20 -6 q-4 7 4 7 l13 0 l0 -7 Z', G3) +
  path('M20 -6 q4 7 -4 7 l-13 0 l0 -7 Z', G3)

const farmer = () =>
  legs(G2) +
  path('M-22 -100 q22 -10 44 0 l-4 50 q-18 6 -36 0 Z', '#fff') +
  path('M-13 -84 l26 0 l3 34 q-16 5 -32 0 Z', G2) + // 앞치마
  path('M-13 -84 l-5 -17 M13 -84 l5 -17') +
  circle(0, -124, 20) +
  face(0, -126) +
  path('M-22 -136 q22 -28 44 0 Z', G1) + // 밀짚모자
  ellipse(0, -136, 34, 6, G1) +
  path('M-19 -142 q19 8 38 0')

const woman = () =>
  path('M-10 -40 L-11 -6 L-4 -6 L-3 -40 Z M10 -40 L11 -6 L4 -6 L3 -40 Z', '#fff') +
  path('M-15 -6 q-3 7 3 7 l10 0 l0 -7 Z', G3) +
  path('M15 -6 q3 7 -3 7 l-10 0 l0 -7 Z', G3) +
  path('M-16 -104 q16 -8 32 0 l14 66 q-30 10 -60 0 Z', G2) +
  path('M-26 -122 q-3 -38 26 -39 q29 1 26 39 q-3 12 -9 14 l-34 0 q-7 -3 -9 -14 Z', G3) +
  circle(0, -125, 19) +
  face(0, -126) +
  path('M-19 -128 q4 -20 25 -16 q10 2 13 13 q-16 2 -24 -8 q-3 8 -14 11 Z', G3)

const basket = () =>
  path('M-22 -18 q22 -30 44 0') +
  path('M-26 -18 L26 -18 L19 12 L-19 12 Z', G1) +
  path('M-24 -8 L24 -8 M-22 2 L22 2 M-12 -18 L-9 12 M0 -18 L0 12 M12 -18 L9 12') +
  path('M-18 -18 q4 -11 13 -3 M2 -18 q9 -14 17 0', '#fff')

// ───────── 가게와 물건 ─────────
const apple = (x, y) =>
  path(`M${x} ${y - 6} q-10 -6 -10 5 q0 11 10 10 q10 1 10 -10 q0 -11 -10 -5 Z`, G2) + path(`M${x} ${y - 6} q0 -6 4 -7`)

const appleStand = () => {
  let s = rect(6, 0, 7, 78, G2) + rect(147, 0, 7, 78, G2) // 다리
  s += rect(0, -4, 160, 12, G1)
  s += rect(8, 8, 144, 34, '#fff') + text(80, 31, 'APPLES', 17)
  for (const x of [12, 62, 112]) {
    s += apple(x + 10, -24) + apple(x + 28, -24) + apple(x + 19, -37)
    s += rect(x - 2, -20, 42, 16, '#fff') + line(x - 2, -12, x + 40, -12)
  }
  return s
}

const cheeseWedge = (x, y) =>
  path(`M${x} ${y} L${x + 36} ${y} L${x + 36} ${y - 20} L${x} ${y - 8} Z`, G1) +
  circle(x + 12, y - 5, 2.6) +
  circle(x + 26, y - 11, 3.4) +
  circle(x + 28, y - 3, 1.8)

const cheeseStand = () => {
  let s = rect(6, 0, 7, 70, G2) + rect(137, 0, 7, 70, G2)
  s += rect(0, -4, 150, 12, G1)
  s += rect(10, 8, 130, 32, '#fff') + text(75, 30, 'CHEESE', 17)
  s += cheeseWedge(10, -4) + cheeseWedge(54, -4) + cheeseWedge(102, -4)
  return s
}

// 파라솔: 둥근 지붕, 살, 물결 가장자리, 한 개의 기둥
const umbrella = () => {
  let s = rect(-3, -6, 6, 96, G3)
  s += path('M-96 0 C-88 -68 88 -68 96 0 q-16 -13 -32 0 q-16 -13 -32 0 q-16 -13 -32 0 q-16 -13 -32 0 q-16 -13 -32 0 q-16 -13 -32 0 Z', '#fff')
  s += path('M0 -51 C-34 -46 -56 -25 -64 0 C-48 -13 -48 -13 -32 0 C-28 -24 -16 -44 0 -51 Z', G2)
  s += path('M0 -51 C16 -44 28 -24 32 0 C48 -13 48 -13 64 0 C56 -25 34 -46 0 -51 Z', G2)
  s += path('M0 -51 C-4 -34 -2 -16 0 0') + circle(0, -55, 4, G3)
  return s
}

const scaleWithVegetables = () => {
  let s = rect(-26, -14, 52, 20, G2, 3) + circle(0, -4, 7) + line(0, -4, 4, -8)
  s += rect(-3, -22, 6, 8, G3)
  s += ellipse(0, -24, 34, 5, '#fff')
  // 양배추와 당근
  s += circle(-12, -38, 13, G1) + path('M-22 -42 q10 -2 10 12 M-3 -44 q-10 4 -9 14')
  s += path('M2 -28 L30 -36 L28 -44 Z', G2) + path('M30 -40 l9 -7 M30 -40 l11 0 M29 -41 l5 -11')
  return s
}

const table = (width) =>
  rect(0, 0, width, 9, G1) + rect(8, 9, 6, 52, G2) + rect(width - 14, 9, 6, 52, G2)

const bench = () => {
  let s = rect(8, -52, 6, 34, G2) + rect(136, -52, 6, 34, G2)
  s += rect(0, -58, 150, 11, G1, 3) + rect(0, -43, 150, 11, G1, 3)
  s += rect(-4, -20, 158, 11, '#fff', 3)
  s += rect(6, -9, 7, 33, G3) + rect(137, -9, 7, 33, G3)
  return s
}

// 앉아서 기다리는 개 (왼쪽을 봄). 원점은 바닥
const sittingDog = () =>
  path('M30 -8 q26 2 24 -26 q-4 14 -22 14 Z', G2) + // 꼬리
  path('M-6 -46 q40 4 40 36 q0 10 -10 10 l-30 0 Z', G2) + // 몸
  path('M-16 -42 L-18 -4 q-6 6 4 5 l8 -1 l2 -36 Z M0 -36 L-2 -4 q-5 6 5 5 l7 -1 l0 -36 Z', '#fff') +
  path('M8 -22 q20 0 18 22 l-18 0', 'none') +
  circle(-12, -54, 17) +
  path('M-22 -66 q-18 -2 -14 24 q10 2 14 -12 Z M0 -67 q18 0 12 26 q-10 0 -12 -15 Z', G3) +
  ellipse(-18, -47, 11, 8) +
  ellipse(-25, -49, 4, 3, INK) +
  circle(-17, -59, 2, INK) +
  circle(-5, -59, 2, INK) +
  path('M-24 -43 q6 5 12 0')

// ───────── 장면 ─────────
const SCENES = {
  'm2b-01-04': () => {
    let s = ''
    // 배경: 하늘의 만국기와 바닥선
    s += path('M4 26 Q150 62 300 32 Q450 62 596 26')
    for (const [x, y] of [[40, 33], [90, 40], [140, 43], [190, 42], [240, 37], [360, 40], [410, 44], [460, 43], [510, 39], [560, 32]]) {
      s += path(`M${x - 8} ${y} L${x + 8} ${y + 1} L${x} ${y + 17} Z`, G2)
    }
    s += line(4, 214, 596, 214, { stroke: G3 })

    s += at(28, 188, appleStand())
    s += at(298, 214, farmer())
    s += at(214, 190, table(112)) // 농부 앞 작업대
    s += at(260, 190, scaleWithVegetables())
    s += path('M278 128 q-10 22 -26 26', 'none', { 'stroke-width': 7, stroke: INK }) +
      path('M278 128 q-10 22 -26 26', 'none', { 'stroke-width': 4, stroke: '#fff' }) +
      circle(251, 155, 5)

    s += at(490, 122, umbrella())
    s += at(414, 188, cheeseStand())

    s += at(196, 368, woman())
    s += path('M210 270 q22 14 22 40', 'none', { 'stroke-width': 7 }) +
      path('M210 270 q22 14 22 40', 'none', { 'stroke-width': 4, stroke: '#fff' })
    s += path('M182 270 q-14 22 -12 42', 'none', { 'stroke-width': 7 }) +
      path('M182 270 q-14 22 -12 42', 'none', { 'stroke-width': 4, stroke: '#fff' })
    s += at(236, 328, basket())

    s += at(396, 350, bench())
    s += at(352, 374, sittingDog())

    s += callout('1', 36, 112, 64, 150)
    s += callout('2', 354, 104, 314, 120)
    s += callout('3', 140, 252, 180, 272)
    s += callout('4', 566, 58, 540, 90)
    s += callout('5', 330, 262, 340, 306)
    return s
  },
}

// 칸 배치 장면(scripts/scenes/*.mjs): 뒷줄 A·B·C, 앞줄 D·E 다섯 칸에 하나씩 놓는다.
//   cx 칸 가운데, floor 바닥 높이, half 번호표를 놓는 왼쪽 여백
const ZONES = {
  A: { cx: 100, floor: 196, half: 84 },
  B: { cx: 300, floor: 196, half: 84 },
  C: { cx: 500, floor: 196, half: 84 },
  D: { cx: 150, floor: 386, half: 130 },
  E: { cx: 450, floor: 386, half: 130 },
}

const layout = (items) => () => {
  let drawing = line(4, 198, 596, 198, { stroke: G3 })
  let labels = ''
  items.forEach(([zone, body, tip, pos], index) => {
    const { cx, floor, half } = ZONES[zone]
    drawing += at(cx, floor, body)
    // 번호표는 대상 왼쪽 여백에, 대상보다 조금 위에 둔다(지시선을 짧게).
    const [nx, ny] = pos || [-half + 4, Math.max(-174, Math.min(-22, tip[1] - 26))]
    const from = [cx + nx, floor + ny]
    const to = [cx + tip[0], floor + tip[1]]
    // 지시선은 대상 바로 앞에서 끝낸다.
    const end = [from[0] + (to[0] - from[0]) * 0.88, from[1] + (to[1] - from[1]) * 0.88]
    labels += callout(String(index + 1), from[0], from[1], end[0], end[1])
  })
  return drawing + labels
}

for (const [id, scene] of Object.entries({ ...am1, ...am2, ...am3, ...aNew, ...bm1, ...bm2, ...bm3 })) {
  const { items, bg } = Array.isArray(scene) ? { items: scene } : scene
  if (items.length !== 5) throw new Error(`${id}: 그림 항목이 5개가 아닙니다`)
  SCENES[id] = id === 'm3b-23-04' ? () => rain() + layout(items)() : bg ? () => bg() + layout(items)() : layout(items)
}

function rain() {
  let s = ''
  for (let y = 14; y < 190; y += 40) for (let x = 24; x < 590; x += 46) s += line(x + (y % 80) / 3, y, x + (y % 80) / 3 - 5, y + 12, { 'stroke-width': 1, stroke: G3 })
  return s
}

const W = 600
const H = 400
mkdirSync('public/scenes', { recursive: true })
for (const [id, draw] of Object.entries(SCENES)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="#fff"/>
<g stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">${draw()}</g>
<rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" fill="none" stroke="${INK}" stroke-width="2.5"/>
</svg>
`
  writeFileSync(`public/scenes/${id}.svg`, svg)
}
console.log(`${Object.keys(SCENES).length}장 → public/scenes/`)

// 한눈에 검토하는 목록 페이지(저장소에는 넣지 않는다): node scripts/make-scenes.mjs --sheet <파일>
const sheetAt = process.argv.indexOf('--sheet')
if (sheetAt > 0) {
  const { readFileSync } = await import('node:fs')
  const cards = Object.keys(SCENES)
    .sort()
    .map((id) => {
      const [, grade, course, number] = id.match(/^(m[0-9])(b?)-([0-9][0-9])-04$/)
      const q = JSON.parse(readFileSync(`src/content/${course || 'a'}/${grade}/mock-${number}-listening.json`, 'utf8')).find((x) => x.no === 4)
      const list = q.picture.items.map((i) => `<li${i.no === q.answer + 1 ? ' class="a"' : ''}>${i.label}</li>`).join('')
      return `<section id="${id}"><h3>${id}</h3><img src="/scenes/${id}.svg"><ol>${list}</ol></section>`
    })
    .join('')
  writeFileSync(process.argv[sheetAt + 1], `<!doctype html><meta charset="utf-8"><style>body{margin:0;font:11px sans-serif;display:grid;grid-template-columns:repeat(2,390px);gap:4px}h3{margin:0;font-size:11px}img{width:390px;display:block}ol{margin:0;padding-left:18px;columns:2}.a{font-weight:700;text-decoration:underline}</style>${cards}`)
}
