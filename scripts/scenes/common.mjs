// 여러 문항에서 되풀이되는 장면 조각
import * as k from './kit.mjs'

const { person: P, at, g, path, rect, circle, ellipse, line, text, tube, dot, G1, G2, G3 } = k

export const tray = (kind) => P(kind, { l: [-28, -64], r: [28, -64] }) + at(0, -68, k.tray())

export const cook = () =>
  at(-18, 0, P('man', { shirt: '#fff', wear: ['chefHat', 'apron'], r: [46, -86] })) +
  k.counter(120, 58) +
  at(30, -65, k.pot()) +
  k.steam(30, -112) +
  line(28, -86, 36, -102, { 'stroke-width': 3 }) +
  ellipse(26, -84, 8, 4, G3)

export const timetable = (kind, title = 'BUS TIME') =>
  at(-32, 0, k.posts(0)) +
  line(-32, 0, -32, -60, { 'stroke-width': 6 }) +
  at(-32, -58, k.rows(74, 96, title, 5)) +
  at(38, 0, P(kind, { l: [-38, -92] }))

export const benchSit = (kind, held = '', opts = {}) =>
  k.bench(opts.w || 120) + P(kind, { pose: 'sit', ...opts }) + held

export const readingPaper = () => benchSit('oldman', at(0, -62, k.newspaper()), { l: [-34, -62], r: [34, -62], wear: ['glasses'] })

export const sitAtTable = (a, b, extra = '') =>
  at(-34, 0, P(a, { pose: 'sit', l: [-14, -60], r: [14, -60] })) + at(34, 0, P(b, { pose: 'sit', l: [-14, -60], r: [14, -60] })) + k.table(150, 56) + extra

export const wiping = (kind) =>
  at(-14, 0, P(kind, { r: [40, -62] })) + k.table(110, 56) + k.clothRag(27, -59) + path('M-6 -64 q8 -6 14 0 M44 -68 q8 -4 12 2')

export const helping = () =>
  at(-26, 0, P('girl', { pose: 'sit', l: [-12, -60], r: [14, -60] })) +
  at(36, 0, P('woman', { wear: ['glasses'], l: [-42, -66] })) +
  k.table(140, 56) +
  at(-20, -60, rect(-18, -6, 36, 12, '#fff'))

export const paintEasel = (art, kind = 'girl') =>
  at(30, 0, k.easel(art)) + at(-42, 0, P(kind, { r: [48, -96] })) + k.brush(12, -100, 55)

export const weighing = (kind, load) =>
  at(-26, 0, P(kind, { wear: ['apron'], r: [34, -90] })) + k.table(130, 56) + at(24, -56, k.scale(load))

export const apples3 = () => k.apple(-12, -8) + k.apple(10, -8) + k.apple(-1, -22)
export const tomatoes3 = () => k.tomato(-11, -9) + k.tomato(11, -9) + k.tomato(0, -24)
export const bananas = () => k.banana(0, 0) + k.banana(2, -9) + k.banana(-2, -17)
export const carrots = () => k.carrot(-2, -6, -8) + k.carrot(4, -15, 6) + k.carrot(-4, -23, -4)

export const vending = () => {
  let s = rect(-36, -140, 72, 140, G2, 5) + rect(-29, -132, 42, 84, '#fff')
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) s += rect(-25 + col * 13, -126 + row * 27, 8, 19, [G1, G3, G2][(row + col) % 3], 3)
    s += line(-29, -104 + row * 27, 13, -104 + row * 27)
  }
  return s + rect(18, -122, 12, 30, '#fff') + circle(24, -80, 4) + rect(-24, -34, 40, 16, k.INK, 2) + text(0, -134, '', 8)
}

export const balloonsHang = (top = -190) =>
  [-46, 0, 46].map((x, i) => line(x, top, x, -118 + (i % 2) * 18, { 'stroke-width': 1.5 }) + k.balloon(x, -96 + (i % 2) * 18, 34, [G2, '#fff', G1][i])).join('')

export const guitarist = (kind = 'man') => P(kind, { l: [-20, -62], r: [26, -84] }) + at(-4, -66, k.guitar()) + k.note(38, -128) + k.note(-48, -108)

export const catUnderTable = () => k.table(140, 70) + at(0, -2, k.sleepingCat()) + k.zzz(22, -42)

export const signOnPosts = (lines, w = 130, h = 74) => at(0, 0, line(-w / 4, 0, -w / 4, -70, { 'stroke-width': 6 }) + line(w / 4, 0, w / 4, -70, { 'stroke-width': 6 })) + at(0, -62, k.board(w, h, lines, '#fff', 15))

export const wallClock = () => at(0, -128, k.clock(34))

export const ticketBooth = (label, kind = 'woman') =>
  rect(-70, -128, 74, 128, G1) + rect(-62, -112, 58, 48, '#fff') + rect(-76, -146, 86, 20, G2) + text(-33, -131, label, 12) + rect(-62, -60, 58, 7, G3) +
  at(36, 0, P(kind, { l: [-52, -66] })) + at(-14, -68, rect(-12, -7, 24, 13, '#fff'))

export const mapReader = (kind) =>
  P(kind, { l: [-32, -68], r: [32, -68] }) +
  at(0, -68, path('M-34 -20 L-12 -26 L12 -18 L34 -24 L34 20 L12 26 L-12 18 L-34 24 Z', '#fff') + path('M-12 -26 L-12 18 M12 -18 L12 26') + path('M-28 12 q8 -20 20 -8 t22 -6 t16 -12', 'none', { 'stroke-dasharray': '4 3' }) + dot(24, -14, 3) + text(-22, -8, 'MAP', 7))

export const worldMap = () =>
  rect(-86, -76, 172, 96, '#fff', 3) +
  path('M-72 -58 q18 -12 36 -2 q4 12 -12 14 q-4 10 -12 2 q-14 0 -12 -14 Z M-48 -30 q16 -2 14 12 q-4 18 -14 26 q-10 -22 0 -38 Z M-4 -56 q10 -10 20 -2 q-2 10 -12 8 q-8 6 -8 -6 Z M0 -42 q22 -6 22 14 q-6 22 -14 28 q-14 -22 -8 -42 Z M22 -62 q30 -10 48 8 q6 18 -18 16 q-8 12 -14 -4 q-22 -2 -16 -20 Z M52 -12 q18 -8 22 8 q-10 12 -22 2 Z', G2) +
  text(0, 14, 'WORLD MAP', 9)

export const reading = (kind, held, opts = {}) => P(kind, { l: [-28, -70], r: [28, -70], ...opts }) + at(0, -76, held)

export const desk = (w = 110) => k.table(w, 56)

export const shelfBags = () =>
  k.shelves(140, 150, (i, y) => [-46, -6, 34].map((x) => at(x, y - 3, k.sack(i % 2 ? 'DOG' : 'CAT'), 0.9)).join(''))

export const teacherNotes = (kind = 'woman') => P(kind, { wear: ['glasses'], l: [-18, -70], r: [10, -72] }) + at(-10, -74, k.clipboard()) + line(12, -74, -2, -84, { 'stroke-width': 3 })

export const cheeseStall = () => k.stall(150, 'CHEESE') + at(0, -66, k.cheese(-60, 0) + k.cheese(-18, 0) + k.cheese(26, 0)) + at(0, -126, k.awning(160)) + line(-72, -120, -72, -66) + line(72, -120, 72, -66)

export const notice = (title, w = 128, h = 100) => line(-40, 0, -40, -70, { 'stroke-width': 6 }) + line(40, 0, 40, -70, { 'stroke-width': 6 }) + at(0, -52, k.rows(w, h, title, 5))

export const laptopUser = (kind) => at(0, 0, P(kind, { pose: 'sit', l: [-16, -62], r: [16, -62] })) + k.table(112, 56) + at(0, -60, k.laptop())

export const fisher = (kind = 'boy') =>
  at(30, 0, k.water(130, 36)) + at(-62, 0, P(kind, { l: [14, -70], r: [30, -78], s: 1 })) + k.fishingRod(-48, -70, 38, -128, -24) + k.fish(70, -14, 0.8)

export const roaster = (kind) => at(34, 0, k.campfire()) + at(-40, 0, P(kind, { r: [34, -70] })) + k.marshmallow(-8, -70, 28, -56)

export const cartPusher = (kind, load) => at(34, 0, k.cart(load)) + at(-40, 0, P(kind, { l: [92, -86], r: [92, -86] }))

export { G1, G2, G3, tube }
