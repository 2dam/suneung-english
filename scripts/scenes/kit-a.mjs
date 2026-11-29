// A코스 그림에 필요한 추가 부품
import * as k from './kit.mjs'

const { person: P, at, flip, path, rect, circle, ellipse, line, text, tube, dot, G1, G2, G3, INK } = k

// 색깔이 정답을 가르는 문항: 사물을 칠하고 색 이름을 함께 적어 흑백 인쇄에서도 풀 수 있게 한다.
export const COLOR = { RED: '#e0574b', YELLOW: '#ffd84a', BLUE: '#6fa0e0', GREEN: '#7fc58f', ORANGE: '#f2953c' }
// 부품의 회색·흰색 면을 지정한 색으로 바꿔 칠한다.
export const paint = (svg, color, from = ['#cfcfcf']) => from.reduce((s, f) => s.split(`fill="${f}"`).join(`fill="${color}"`), svg)
export const tag = (x, y, word) => rect(x - 25, y - 11, 50, 17, '#fff', 4) + text(x, y + 2, word, 11)

// ───────── 방 ─────────
export const bed = (pillows = 0, extra = '') => {
  let s = rect(-100, -78, 12, 78, G2, 3) + rect(88, -50, 12, 50, G2, 3) + rect(-88, -34, 176, 22, G1) + path('M-30 -36 L88 -36 L88 -14 L-30 -14 Z', G2)
  for (let i = 0; i < pillows; i++) s += rect(-86 + i * 34, -52 - (pillows > 2 && i === 2 ? 0 : 0), 30, 18, '#fff', 8)
  return s + extra
}
export const teddy = () => k.stuffed('bear')
export const plant = () => k.flowerPot(path('M0 -34 q-18 -4 -18 -20 q16 0 18 20 Z M0 -34 q18 -4 18 -20 q-16 0 -18 20 Z M0 -34 q-10 -14 0 -30 q10 16 0 30 Z', G2))
export const booksRow = (n) => Array.from({ length: n }, (_, i) => rect(-(n * 16) / 2 + i * 16, -34 - (i % 2) * 4, 13, 34 + (i % 2) * 4, [G2, '#fff', G1, G3, G2][i % 5]) + line(-(n * 16) / 2 + i * 16, -24, -(n * 16) / 2 + i * 16 + 13, -24)).join('')
export const booksFlat = (n) => Array.from({ length: n }, (_, i) => rect(-24 + (i % 2) * 6, -10 * (i + 1), 44, 9, [G1, '#fff', G2][i % 3]) + line(-18 + (i % 2) * 6, -10 * (i + 1), -18 + (i % 2) * 6, -10 * (i + 1) + 9)).join('')
export const wallShelf = (content, w = 120) => rect(-w / 2, 0, w, 8, G2) + path(`M${-w / 2 + 12} 8 l0 18 l16 -18 M${w / 2 - 12} 8 l0 18 l-16 -18`) + content
export const lamp = () => path('M-14 0 L14 0 L10 -6 L-10 -6 Z', G3) + line(0, -6, 0, -34, { 'stroke-width': 4 }) + path('M-22 -32 L22 -32 L12 -60 L-12 -60 Z', G1)
export const floorLamp = () => ellipse(0, -3, 22, 5, G3) + line(0, -3, 0, -108, { 'stroke-width': 5 }) + path('M-26 -104 L26 -104 L15 -140 L-15 -140 Z', G1)
export const roundTable = (w = 96, h = 56) => ellipse(0, -h, w / 2, 11, G1) + rect(-5, -h + 10, 10, h - 14, G2) + path(`M-26 0 q26 -14 52 0`, 'none', { 'stroke-width': 4 })
export const squareClock = () => rect(-30, -30, 60, 60, G2, 4) + rect(-23, -23, 46, 46, '#fff') + line(0, 0, 0, -15, { 'stroke-width': 3 }) + line(0, 0, 11, 6, { 'stroke-width': 3 }) + dot(0, 0, 3)
export const clockAt = (hour) => {
  const a = ((hour % 12) / 12) * Math.PI * 2
  let s = circle(0, 0, 38)
  for (let i = 1; i <= 12; i++) s += text(29 * Math.sin((i * Math.PI) / 6), -29 * Math.cos((i * Math.PI) / 6) + 3.5, i, 9)
  return s + line(0, 0, 0, -22, { 'stroke-width': 2 }) + line(0, 0, 16 * Math.sin(a), -16 * Math.cos(a), { 'stroke-width': 4 }) + dot(0, 0, 3)
}
export const sofaCushions = (n) => k.sofa(170) + Array.from({ length: n }, (_, i) => at(n === 1 ? 0 : -42 + i * (84 / (n - 1)), -46, rect(-18, -18, 36, 30, '#fff', 9) + path('M-12 -12 q12 10 24 0'))).join('')
export const cushions = (n) => Array.from({ length: n }, (_, i) => at(-62 + i * 62, -14, path('M-26 -10 q26 -10 52 0 q8 12 0 22 q-26 8 -52 0 q-8 -10 0 -22 Z', [G1, G2, '#fff'][i % 3]) + dot(0, 1, 2.5))).join('')
export const carpet = (content = '') => path('M-80 -16 L80 -16 L96 4 L-96 4 Z', G1) + path('M-68 -11 L68 -11 L80 -1 L-80 -1 Z') + content
export const sittingCat = () => path('M14 -4 q30 4 26 -24', 'none', { 'stroke-width': 7 }) + path('M-18 0 q-6 -34 18 -40 q24 6 18 40 Z', G2) + circle(0, -48, 15, G1) + path('M-13 -56 l-3 -17 l13 10 Z M13 -56 l3 -17 l-13 10 Z', G1) + dot(-5, -50) + dot(5, -50) + path('M-3 -43 l3 3 l3 -3') + path('M-9 -42 l-14 -1 M-9 -39 l-13 4 M9 -42 l14 -1 M9 -39 l13 4')
export const fridge = (content = '') => rect(-34, -150, 68, 150, '#fff', 6) + line(-34, -98, 34, -98) + rect(-27, -128, 5, 22, G3) + rect(-27, -88, 5, 34, G3) + content
export const calendar = () => rect(-18, -22, 36, 42, '#fff') + rect(-18, -22, 36, 11, G3) + [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => dot(-12 + c * 8, -4 + r * 8, 1.4)).join('')).join('') + path('M-9 -26 l0 7 M9 -26 l0 7')
export const stove = (content = '') => rect(-46, -62, 92, 62, '#fff') + rect(-50, -68, 100, 7, G3) + circle(-26, -46, 5, G2) + circle(0, -46, 5, G2) + circle(26, -46, 5, G2) + rect(-30, -34, 60, 26, G1) + content
export const fryingPan = () => path('M-30 -10 L26 -10 L20 4 L-24 4 Z', G3) + rect(24, -9, 30, 7, INK, 3)
export const timer = () => circle(0, -20, 20) + circle(0, -20, 14, 'none') + line(0, -20, 8, -28, { 'stroke-width': 3 }) + rect(-6, -46, 12, 8, G3, 2) + path('M-14 0 L14 0 L10 -3 L-10 -3 Z', G3)
export const cuttingBoard = (content = '') => rect(-40, -10, 80, 12, G2, 3) + content
export const spoon = (x, y, a = -18) => at(x, y, ellipse(-18, 0, 12, 8, '#fff') + rect(-7, -3, 36, 6, G1, 3), 1, a)
export const mirror = () => circle(0, -52, 40, G2) + circle(0, -52, 32, '#fff') + path('M-20 -62 q8 -14 24 -14 M-22 -48 q2 -6 6 -9') + path('M-16 0 L0 -12 L16 0 Z', G3)
export const board = (art = '') => rect(-76, -52, 152, 104, G3, 3) + rect(-68, -44, 136, 88, '#fff') + art + rect(-76, 52, 152, 6, G2)
export const drawing = () => circle(-34, -16, 13, G1) + path('M-34 -36 l0 -4 M-56 -16 l-5 0 M-48 -32 l-4 -4 M-20 -32 l4 -4') + path('M2 34 L2 0 L24 -20 L48 0 L48 34 Z', '#fff') + rect(18, 12, 14, 22, G2) + path('M-62 34 q16 -26 32 0 M-60 34 l120 0')
export const calendarDoor = () => k.door(64, 128)
export const posterRocket = () => rect(-44, -106, 88, 106, '#fff') + path('M0 -92 q22 22 14 54 l-28 0 q-8 -32 14 -54 Z', G1) + circle(0, -66, 7, G2) + path('M-14 -48 l-14 22 l16 -8 M14 -48 l14 22 l-16 -8', G3) + path('M-8 -36 l8 24 l8 -24 Z', G2) + dot(-32, -90, 2) + dot(30, -78, 2) + dot(-28, -22, 2)
export const solar = () => rect(-58, -96, 116, 96, '#fff') + circle(-34, -48, 14, G3) + [28, 48, 68].map((r) => path(`M-34 ${-48 - r * 0.55} q${r} 0 ${r} ${r * 0.55} q0 ${r * 0.55} ${-r} ${r * 0.55}`)).join('') + circle(-6, -48, 5) + circle(10, -66, 7, G2) + circle(30, -34, 8, G1) + text(2, -84, 'SOLAR SYSTEM', 9)
export const periodic = () => {
  let s = rect(-66, -96, 132, 96, '#fff') + text(0, -82, 'PERIODIC TABLE', 10)
  for (let r = 0; r < 5; r++) for (let c = 0; c < 10; c++) if (!(r < 1 && c > 0 && c < 9) && !(r < 3 && r > 0 && c > 1 && c < 6)) s += rect(-56 + c * 11.2, -74 + r * 13, 10, 11, [G1, '#fff', G2][(r + c) % 3])
  return s
}
export const bodyPoster = () => rect(-40, -110, 80, 110, '#fff') + circle(0, -88, 12) + path('M-18 -72 L18 -72 L12 -30 L-12 -30 Z M-9 -30 l-4 24 M9 -30 l4 24 M-18 -68 l-12 28 M18 -68 l12 28') + path('M-4 -60 q-8 4 -4 14 q8 4 12 -4 q0 -12 -8 -10 Z', G2)
export const safetyPoster = () => rect(-26, -34, 52, 66, '#fff') + path('M0 -28 L20 8 L-20 8 Z', G1) + line(0, -16, 0, -4, { 'stroke-width': 4 }) + dot(0, 2, 2.5) + text(0, 24, 'SAFETY', 10)
export const menu = (title = 'MENU') => rect(-62, -92, 124, 92, '#fff', 3) + text(0, -74, title, 15) + path('M-46 -56 l60 0 M-46 -40 l60 0 M-46 -24 l60 0') + text(36, -52, '$3', 11) + text(36, -36, '$2', 11) + text(36, -20, '$4', 11)
export const chalkMenu = () => rect(-64, -96, 128, 96, G3, 3) + rect(-57, -89, 114, 82, '#555') + text(0, -70, '', 12) + path('M-30 -72 q8 -10 14 0 q8 8 14 -2 q6 -8 14 2 q8 8 18 -4', 'none', { stroke: '#fff' }) + [-52, -38, -24].map((y) => path(`M-44 ${y} q10 -3 20 0 t20 0 t16 0`, 'none', { stroke: '#fff' }) + path(`M28 ${y} l14 0`, 'none', { stroke: '#fff' })).join('')

// ───────── 음식 ─────────
export const grapes = () => [[-10, -30], [0, -30], [10, -30], [-5, -21], [5, -21], [0, -12]].map(([x, y]) => circle(x, y, 6, G2)).join('') + path('M0 -35 q0 -8 8 -9')
export const orange = (x, y) => circle(x, y, 10, G1) + dot(x, y - 7, 1.4) + path(`M${x} ${y - 10} q4 -6 9 -4`)
export const bananaBunch = () => path('M-6 -30 q-24 6 -22 30 q10 -2 14 -12 q2 -10 8 -18 M-2 -30 q-12 14 -4 32 q10 -6 8 -16 q-2 -8 -4 -16 M2 -30 q6 16 22 26 q4 -10 -6 -16 q-8 -4 -16 -10', G1) + rect(-7, -36, 11, 8, G3)
export const riceBowl = () => path('M-18 -16 q18 -20 36 0 Z', '#fff') + path('M-22 -16 L22 -16 q-2 16 -22 16 q-20 0 -22 -16 Z', G2) + dot(-6, -22, 1) + dot(4, -24, 1) + dot(9, -20, 1)
export const saladBowl = () => path('M-26 -18 q4 -22 18 -10 q8 -18 18 -2 q16 -10 16 12 Z', G1) + path('M-10 -22 q6 4 4 -8 M8 -24 q4 8 12 2') + path('M-30 -18 L30 -18 q-4 20 -30 20 q-26 0 -30 -20 Z', '#fff')
export const cakeSlice = () => plate() + path('M-16 -4 L-16 -22 L18 -14 L18 -4 Z', '#fff') + path('M-16 -22 L-2 -30 L18 -14 Z', G2) + line(-16, -13, 18, -9) + circle(-2, -33, 4, G3)
export const plate = (w = 48) => ellipse(0, -2, w / 2, 6)
export const donut = (x, y) => ellipse(x, y, 11, 8, G2) + ellipse(x, y - 1, 3.5, 2.5)
export const cupcake = (x, y) => path(`M${x - 9} ${y - 10} L${x + 9} ${y - 10} L${x + 6} ${y} L${x - 6} ${y} Z`, G2) + path(`M${x - 11} ${y - 10} q-1 -12 11 -12 q12 0 11 12 Z`, '#fff') + circle(x, y - 24, 3, G3) + path(`M${x - 3} ${y - 8} l1 7 M${x + 3} ${y - 8} l-1 7`)
export const baguette = (x, a) => at(x, -44, rect(-6, -34, 12, 60, G1, 6) + path('M-3 -22 l6 5 M-3 -10 l6 5 M-3 2 l6 5'), 1, a)
export const loaf = (x, y) => path(`M${x - 19} ${y} L${x - 19} ${y - 12} q-4 -12 10 -12 q9 -8 18 0 q14 0 10 12 L${x + 19} ${y} Z`, G1) + path(`M${x - 8} ${y - 18} l4 7 M${x + 3} ${y - 19} l4 7`)
export const register = () => rect(-30, -24, 60, 24, G2, 3) + path('M-24 -24 L-20 -46 L20 -46 L24 -24 Z', G1) + rect(-14, -60, 28, 14, '#fff') + text(0, -49, '$ 5', 9) + [-14, -4, 6, 16].map((x) => rect(x - 3, -40, 6, 5, '#fff') + rect(x - 3, -32, 6, 5, '#fff')).join('')
export const popcorn = () => [[-10, -42], [0, -48], [10, -42], [-4, -38], [6, -37], [-14, -36], [14, -35]].map(([x, y]) => circle(x, y, 7)).join('') + path('M-20 -34 L20 -34 L14 0 L-14 0 Z', '#fff') + path('M-9 -34 L-6 0 M3 -34 L2 0 M13 -34 L9 0', 'none', { 'stroke-width': 4, stroke: G3 })
export const juiceBox = (x, y) => rect(x - 11, y - 28, 22, 28, G1) + path(`M${x + 4} ${y - 28} l5 -12 l7 0`) + text(x, y - 10, 'JUICE', 6)
export const juiceBottle = (x, y) => k.bottle(x, y) + rect(x - 7, y - 20, 14, 12, G2) + text(x, y - 11, 'J', 8)
export const napkin = (content = '') => path('M-34 -2 L0 -14 L34 -2 L0 8 Z', '#fff') + content
export const honeyJar = (x, y) => rect(x - 13, y - 26, 26, 26, G2, 6) + rect(x - 11, y - 33, 22, 8, G3, 2) + rect(x - 13, y - 18, 26, 12, '#fff') + text(x, y - 9, 'HONEY', 6)
export const pear = () => ''

// ───────── 야외 ─────────
export const lake = (w = 180, h = 30) => ellipse(0, -h / 2, w / 2, h / 2, G1) + path(`M${-w / 4} ${-h / 2} q6 -5 12 0 t12 0 M${w / 8} ${-h / 2 + 6} q6 -5 12 0 t12 0`)
export const pine = (h = 130) => rect(-5, -18, 10, 18, G3) + path(`M0 ${-h} L${-h * 0.2} ${-h * 0.62} L${-h * 0.1} ${-h * 0.64} L${-h * 0.27} ${-h * 0.36} L${-h * 0.15} ${-h * 0.38} L${-h * 0.33} -14 L${h * 0.33} -14 L${h * 0.15} ${-h * 0.38} L${h * 0.27} ${-h * 0.36} L${h * 0.1} ${-h * 0.64} L${h * 0.2} ${-h * 0.62} Z`, G2)
export const grass = (x = 0) => path(`M${x - 16} 0 q4 -14 8 0 q4 -18 8 0 q4 -14 8 0`)
export const hill = () => path('M-92 0 q52 -86 104 -40 q40 -20 80 40 Z', G1)
export const rainbow = () => [62, 52, 42, 32].map((r, i) => path(`M${-r} 0 A${r} ${r} 0 0 1 ${r} 0`, 'none', { 'stroke-width': 9, stroke: [G3, G2, G1, '#fff'][i] }) + path(`M${-r - 4.5} 0 A${r + 4.5} ${r + 4.5} 0 0 1 ${r + 4.5} 0`)).join('') + path('M-27.5 0 A27.5 27.5 0 0 1 27.5 0')
export const slide = (rider = '') => line(-62, 0, -44, -104, { 'stroke-width': 5 }) + line(-34, 0, -20, -104, { 'stroke-width': 5 }) + [-20, -40, -60, -80].map((y) => line(-62 - y * 0.17, y, -34 - y * 0.135, y, { 'stroke-width': 3 })).join('') + rect(-46, -110, 32, 8, G2) + line(-44, -106, -44, -134, { 'stroke-width': 3 }) + path('M-16 -108 q38 12 52 60 q8 34 46 36 l0 14 q-48 2 -62 -34 q-16 -44 -40 -58 Z', G1) + line(36, -34, 36, 0, { 'stroke-width': 4 }) + rider
export const fountainBig = () => k.fountain()
export const blanket = () => {
  let s = path('M-92 -20 L72 -20 L100 6 L-68 6 Z', '#fff')
  for (let x = -78; x < 66; x += 26) s += path(`M${x} -20 L${x + 12} -20 L${x + 40} 6 L${x + 28} 6 Z`, G2)
  return s
}
export const lantern = () => rect(-13, -6, 26, 6, G3, 2) + rect(-10, -30, 20, 24, '#fff', 4) + path('M-4 -12 q-3 -8 4 -13 q7 5 4 13 Z', G2) + rect(-13, -36, 26, 7, G3, 2) + path('M-10 -36 q10 -22 20 0') + line(-4, -30, -4, -6, { 'stroke-width': 1 }) + line(4, -30, 4, -6, { 'stroke-width': 1 })
export const campChair = () => path('M-20 -28 L20 -28 M-18 -28 L14 0 M18 -28 L-14 0', 'none', { 'stroke-width': 4 }) + rect(-22, -34, 44, 9, G2) + rect(-20, -64, 40, 24, G1, 4) + line(-18, -64, -18, -28, { 'stroke-width': 3 }) + line(18, -64, 18, -28, { 'stroke-width': 3 })
export const shells3 = () => k.shell(-40, 0) + k.shell(0, -8) + k.shell(40, 0)
export const stripedParasol = (r = 70) => {
  let s = rect(-3, -6, 6, 100, G3) + path(`M${-r} 0 C${-r * 0.9} ${-r * 0.72} ${r * 0.9} ${-r * 0.72} ${r} 0 Z`, '#fff')
  for (const [a, b] of [[-1, -0.66], [-0.33, 0], [0.33, 0.66]]) s += path(`M0 ${-r * 0.54} Q${a * r * 0.8} ${-r * 0.4} ${a * r} 0 L${b * r} 0 Q${b * r * 0.7} ${-r * 0.4} 0 ${-r * 0.54} Z`, G3)
  return s + circle(0, -r * 0.57, 4, G3)
}
export const seagull = (x, y) => path(`M${x - 30} ${y - 6} q16 -16 30 4 q14 -20 30 -4 q-16 -4 -24 12 q-6 8 -12 0 q-8 -16 -24 -12 Z`, '#fff') + dot(x - 2, y + 1, 1.3) + path(`M${x - 6} ${y + 6} l6 6 l4 -6`, G2)
export const surfStand = () => path('M-16 0 q-10 -60 0 -108 q6 -26 16 -30 q10 4 16 30 q10 48 0 108 Z', G1) + line(0, -128, 0, -6)
export const leavesPile = (x = 0) => [[-22, -4], [-8, -8], [8, -3], [20, -9], [0, -15], [-14, -14], [14, -17]].map(([dx, dy], i) => at(x + dx, dy, path('M0 -7 q9 3 0 14 q-9 -11 0 -14 Z M0 -7 l0 16', [G1, G2, '#fff'][i % 3]), 1, i * 47)).join('')
export const frog = (x, y) => at(x, y, ellipse(0, -9, 16, 11, G2) + circle(-8, -21, 6, G1) + circle(8, -21, 6, G1) + dot(-8, -21, 2.4) + dot(8, -21, 2.4) + path('M-7 -9 q7 5 14 0') + path('M-13 -3 q-12 2 -6 7 l10 -1 M13 -3 q12 2 6 7 l-10 -1'))
export const lilyPad = () => path('M-62 -8 q0 -18 62 -18 q62 0 62 18 q0 14 -62 14 q-62 0 -62 -14 Z M0 -10 L58 -20', G1)
export const coat = () => path('M-24 -24 q10 -10 24 -4 q14 -6 24 4 l14 30 l-14 6 l-6 -14 l2 30 l-40 0 l2 -30 l-6 14 l-14 -6 Z', G2) + path('M0 -28 L0 28 M-8 -26 l8 12 l8 -12') + dot(4, -4, 2) + dot(4, 8, 2)
export const stage = (content = '', w = 170) => rect(-w / 2, -34, w, 34, G2) + rect(-w / 2 - 5, -40, w + 10, 8, G1) + path(`M${-w / 2 + 16} -34 L${-w / 2 + 16} 0 M${w / 2 - 16} -34 L${w / 2 - 16} 0`) + content
export const cart = () => rect(-52, -66, 104, 46, '#fff', 5) + rect(-52, -66, 104, 12, G2) + text(6, -34, 'ICE CREAM', 11) + circle(-30, -13, 13, G3) + circle(30, -13, 13, G3) + circle(-30, -13, 4) + circle(30, -13, 4) + path('M52 -52 l16 -14', 'none', { 'stroke-width': 4 }) + line(-34, -66, -34, -116, { 'stroke-width': 3 }) + at(-34, -116, path('M-34 0 q4 -28 34 -28 q30 0 34 28 q-8 -7 -17 0 q-8 -7 -17 0 q-8 -7 -17 0 q-8 -7 -17 0 Z', G1)) + at(-38, -78, k.iceCream(), 0.6)
export const gate = (w = 90, h = 130, label = 'GATE') => rect(-w / 2 - 10, -h, 14, h, G2) + rect(w / 2 - 4, -h, 14, h, G2) + rect(-w / 2 - 14, -h - 16, w + 28, 18, G1, 4) + text(0, -h - 2, label, 13)
export const ticketMachine = () => rect(-30, -112, 60, 112, G2, 6) + rect(-22, -102, 44, 30, '#fff') + text(0, -83, 'TICKET', 9) + [-12, 0, 12].map((x) => circle(x, -58, 4)).join('') + rect(-18, -44, 36, 7, INK) + rect(-14, -40, 28, 14, '#fff') + rect(-14, -18, 28, 9, G3)
export const signPost = (label, w = 90) => line(0, 0, 0, -118, { 'stroke-width': 6 }) + rect(-w / 2, -150, w, 34, '#fff', 4) + text(0, -128, label, 13)
export const hungSign = (label, w = 120) => line(-w / 3, -34, -w / 3, -18) + line(w / 3, -34, w / 3, -18) + rect(-w / 2, -18, w, 36, '#fff', 4) + text(0, 5, label, 14)
export const roof = (content = '') => rect(-66, -84, 132, 84, '#fff') + rect(-50, -60, 30, 28, G1) + rect(14, -52, 28, 52, G2) + path('M-84 -82 L0 -128 L84 -82 Z', G3) + content
export const truck = () => rect(-92, -96, 118, 74, '#fff', 4) + text(-33, -54, 'DELIVERY', 15) + path('M30 -74 L62 -74 q22 4 24 30 l0 22 L30 -22 Z', G2) + path('M38 -66 L60 -66 q12 4 14 20 l-36 0 Z', '#fff') + circle(-58, -18, 15, G3) + circle(52, -18, 15, G3) + circle(-58, -18, 5) + circle(52, -18, 5) + path('M-100 -76 l-22 0 M-100 -52 l-30 0 M-100 -30 l-20 0')
export const shelter = (content = '') => line(-80, 0, -80, -140, { 'stroke-width': 6 }) + line(80, 0, 80, -140, { 'stroke-width': 6 }) + path('M-96 -136 q96 -32 192 0 l0 10 q-96 -30 -192 0 Z', G2) + content
export const finishLine = () => line(-60, 0, -60, -110, { 'stroke-width': 5 }) + line(60, 0, 60, -110, { 'stroke-width': 5 }) + rect(-60, -110, 120, 28, '#fff') + text(0, -91, 'FINISH', 15) + path('M-70 4 L70 4', 'none', { 'stroke-width': 4 })
export const hurdle = () => line(-24, 0, -24, -38, { 'stroke-width': 4 }) + line(24, 0, 24, -38, { 'stroke-width': 4 }) + rect(-30, -46, 60, 10, G2)
export const starBanner = () => rect(-70, -28, 140, 56, '#fff', 4) + path('M0 -19 l6 12 l13 2 l-10 9 l3 13 l-12 -6 l-12 6 l3 -13 l-10 -9 l13 -2 Z', '#4a7fd6') + line(-70, -28, -80, -44) + line(70, -28, 80, -44) + tag(46, 16, 'BLUE')
export const booth = (label, content = '') => rect(-70, -62, 140, 62, '#fff') + rect(-76, -70, 152, 10, G2) + line(-66, -70, -66, -150, { 'stroke-width': 5 }) + line(66, -70, 66, -150, { 'stroke-width': 5 }) + rect(-78, -176, 156, 28, G1, 4) + text(0, -157, label, 13) + content
export const garage = () => rect(-52, -136, 104, 136, G1) + [-112, -84, -56, -28].map((y) => line(-52, y, 52, y)).join('') + rect(-12, -20, 24, 6, G3) + path('M-62 -136 L0 -166 L62 -136 Z', G2)
export const priceTag = (x, y, price) => path(`M${x} ${y} l12 -12 l30 0 l0 24 l-30 0 Z`, '#fff') + circle(x + 11, y, 2.4, 'none') + text(x + 28, y + 5, price, 12)
export const coin = (x, y, label = '1') => circle(x, y, 9, G1) + circle(x, y, 6, 'none') + text(x, y + 3.5, label, 8)
export const hat = (x, y) => path(`M${x - 15} ${y} q0 -22 15 -22 q15 0 15 22 Z`, G2) + ellipse(x, y, 25, 5, G1) + line(x - 14, y - 6, x + 14, y - 6)
export const starCap = () => path('M-34 -6 q0 -42 34 -42 q34 0 34 42 Z', G1) + path('M14 -6 q34 -4 42 8 l-48 0 Z', G2) + path('M0 -38 l4 9 l10 1 l-8 7 l3 10 l-9 -5 l-9 5 l3 -10 l-8 -7 l10 -1 Z', G3)
export const candle = (x, y) => rect(x - 6, y - 4, 12, 5, G3) + rect(x - 4, y - 30, 8, 27, '#fff') + path(`M${x} ${y - 44} q-6 9 0 13 q6 -4 0 -13 Z`, G2)
export const scarf = (striped = true) => {
  let s = path('M-34 -10 q34 14 68 0 l4 12 q-38 18 -76 0 Z', '#fff') + path('M8 0 L26 -3 L36 62 L18 65 Z', '#fff')
  if (striped) {
    for (const x of [-20, 0, 18]) s += line(x - 4, -6, x + 2, 9, { 'stroke-width': 5, stroke: G3 })
    for (let y = 14; y < 62; y += 14) s += line(13 + y * 0.14, y + 1, 29 + y * 0.14, y - 2, { 'stroke-width': 5, stroke: G3 })
  }
  return s + path('M20 65 l-1 9 M26 64 l0 9 M33 62 l2 9')
}
export const hanger = (content) => line(-40, 0, -40, -110, { 'stroke-width': 5 }) + line(40, 0, 40, -110, { 'stroke-width': 5 }) + line(-44, -108, 44, -108, { 'stroke-width': 5 }) + content
export const saxophone = () => path('M-4 -40 q10 -2 12 8 l4 34 q2 22 20 20 q14 -4 12 -24 l-4 -2 q-2 14 -10 14 q-8 0 -9 -14 l-5 -34 q-4 -14 -20 -12 Z', G1) + ellipse(38, -3, 10, 5, G2) + dot(12, -22, 2.2) + dot(14, -12, 2.2) + dot(16, -2, 2.2) + path('M-4 -40 l-9 3', 'none', { 'stroke-width': 4 })
export const trumpet = () => rect(-20, -3, 40, 7, G1) + path('M18 -4 L38 -15 L38 15 L18 4 Z', G2) + path('M-12 4 q0 12 14 12 q14 0 14 -12') + [-8, 0, 8].map((x) => rect(x - 2.5, -13, 5, 10, G3)).join('') + rect(-27, -3, 8, 7, G3)
export const cello = () => line(0, 2, 0, -12, { 'stroke-width': 4 }) + path('M0 -12 q-28 0 -26 -24 q2 -12 10 -14 q-10 -8 -6 -20 q6 -14 22 -12 q16 -2 22 12 q4 12 -6 20 q8 2 10 14 q2 24 -26 24 Z', G2) + rect(-4, -128, 8, 50, G3) + circle(0, -132, 6, G3) + line(0, -124, 0, -22) + path('M-10 -40 l0 -12 M10 -40 l0 -12')
export const spotlight = () => line(0, -20, 0, -4, { 'stroke-width': 4 }) + path('M-18 -4 L18 -4 L26 20 L-26 20 Z', G3) + ellipse(0, 20, 26, 7, '#fff') + path('M-24 24 L-62 150 M24 24 L62 150 M-6 28 L-16 120 M6 28 L16 120', 'none', { 'stroke-dasharray': '7 5' })
export const grandPiano = () => path('M-80 -68 L40 -68 q46 0 44 30 q-30 6 -34 4 L-80 -34 Z', G3) + path('M-66 -68 L30 -104 L40 -68 Z', G2) + rect(-84, -46, 60, 14, '#fff') + [-76, -68, -60, -52, -44, -36].map((x) => line(x, -46, x, -32) + rect(x - 2, -46, 4, 8, INK)).join('') + line(-74, -32, -74, 0, { 'stroke-width': 6 }) + line(36, -34, 36, 0, { 'stroke-width': 6 }) + line(74, -36, 74, 0, { 'stroke-width': 6 })
export const ticketStub = () => rect(-20, -11, 40, 22, '#fff', 2) + path('M8 -11 L8 11', 'none', { 'stroke-dasharray': '3 2' }) + text(-6, 4, 'TICKET', 7)
export const bouquet = () => k.flower(-14, -34, 'rose', 34) + k.flower(0, -44, 'tulip', 40) + k.flower(14, -34, 'rose', 34) + path('M-22 -18 L22 -18 L4 20 L-4 20 Z', '#fff') + path('M-4 2 l-8 10 M-4 2 l8 12', 'none', { 'stroke-width': 3 })
export const mask = () => path('M-20 -134 q20 -8 40 0 q2 18 -10 18 q-6 0 -10 -8 q-4 8 -10 8 q-12 0 -10 -18 Z', G3) + ellipse(-9, -128, 6, 4) + ellipse(9, -128, 6, 4) + dot(-9, -128) + dot(9, -128)
export const sunglasses = () => rect(-16, -132, 13, 10, INK, 4) + rect(3, -132, 13, 10, INK, 4) + line(-3, -128, 3, -128) + line(-20, -128, -16, -128) + line(16, -128, 20, -128)
export const rollerSkates = () => [-14, 14].map((x) => rect(x - 11, -12, 22, 9, G1, 3) + circle(x - 7, 0, 4, G3) + circle(x + 1, 0, 4, G3) + circle(x + 9, 0, 4, G3)).join('')

// ───────── 동물 ─────────
export const elephant = () => ellipse(16, -58, 52, 36, G2) + [-20, 0, 32, 52].map((x) => rect(x, -34, 16, 34, G2)).join('') + path('M66 -66 q16 8 10 28') + circle(-34, -76, 28, G2) + path('M-24 -98 q32 -6 28 26 q-2 24 -24 20 Z', G1) + path('M-56 -72 q-16 14 -14 40 q0 24 -16 22 q-6 -2 -4 -10 l6 2 q8 -2 4 -20 q-2 -30 8 -46 Z', G2) + dot(-46, -82, 2.8) + path('M-50 -62 q-12 4 -16 -4', 'none', { 'stroke-width': 3 })
export const giraffe = () => [-18, -4, 14, 26].map((x) => rect(x, -56, 8, 56, G1)).join('') + ellipse(6, -66, 30, 19, G1) + path('M-16 -72 L-30 -138 L-14 -140 L2 -80 Z', G1) + path('M-36 -140 q-18 4 -20 14 q8 8 22 0 l18 -4 q8 -12 -4 -16 Z', G1) + line(-24, -152, -26, -164, { 'stroke-width': 3 }) + line(-16, -152, -14, -164, { 'stroke-width': 3 }) + circle(-26, -166, 3, G3) + circle(-14, -166, 3, G3) + dot(-28, -145, 2.4) + [[-18, -122], [-12, -100], [-4, -70], [14, -62], [24, -72], [0, -58], [-22, -134]].map(([x, y]) => circle(x, y, 4.5, G3)).join('') + path('M34 -68 q12 6 10 26')
export const penguin = (x, y) => at(x, y, ellipse(0, -30, 17, 30, G3) + ellipse(0, -24, 11, 22) + circle(0, -52, 12, G3) + ellipse(0, -49, 9, 8) + dot(-4, -53, 1.8) + dot(4, -53, 1.8) + path('M-5 -48 l5 7 l5 -7 Z', G2) + path('M-16 -40 q-10 14 -6 24 M16 -40 q10 14 6 24', 'none', { 'stroke-width': 4 }) + path('M-12 -1 l-6 3 l14 0 Z M12 -1 l6 3 l-14 0 Z', G2))
export const ice = () => path('M-88 -14 L-60 -22 L60 -22 L90 -14 L80 4 L-80 4 Z', '#fff') + path('M-50 -8 l16 6 M30 -10 l-12 8 M52 -4 l14 -4')
export const lion = () => path('M30 -30 q30 4 26 -30', 'none', { 'stroke-width': 5 }) + circle(58, -62, 6, G3) + ellipse(10, -28, 34, 22, G1) + [-18, 2, 28].map((x) => rect(x, -16, 11, 16, G1)).join('') + Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return circle(-26 + 25 * Math.cos(a), -52 + 25 * Math.sin(a), 8, G3) }).join('') + circle(-26, -52, 22, G1) + dot(-33, -57, 2.6) + dot(-19, -57, 2.6) + path('M-31 -48 l5 5 l5 -5 Z', G3) + path('M-26 -43 l0 5 q-5 5 -9 1 M-26 -38 q5 5 9 1')
export const monkey = () => path('M12 -10 q30 8 24 36 q-4 12 -12 6', 'none', { 'stroke-width': 4 }) + ellipse(0, -6, 17, 20, G2) + circle(0, -36, 17, G2) + circle(-18, -38, 7, G1) + circle(18, -38, 7, G1) + ellipse(0, -32, 11, 11, G1) + dot(-5, -37, 2) + dot(5, -37, 2) + path('M-5 -27 q5 4 10 0') + tube('M-12 -14 q-18 -8 -16 -34', 5, G2) + tube('M10 8 q4 14 -6 18', 5, G2) + tube('M-10 8 q-4 14 6 18', 5, G2)
export const deer = () => [-20, -6, 22, 34].map((x) => rect(x, -42, 7, 42, G2)).join('') + ellipse(10, -50, 34, 18, G2) + path('M-18 -56 L-34 -88 L-18 -92 L-4 -62 Z', G2) + path('M-34 -98 q-22 8 -20 18 q10 6 22 -2 q14 -2 14 -12 q-4 -10 -16 -4 Z', G2) + dot(-35, -91, 2.4) + dot(-52, -81, 2.8) + path('M-24 -98 q-4 -18 -14 -22 M-28 -110 l-8 2 M-18 -98 q8 -18 20 -20 M-10 -110 l8 4', 'none', { 'stroke-width': 3 }) + path('M-16 -96 q12 -10 12 2 Z', G1) + dot(6, -54, 2) + dot(18, -46, 2) + path('M42 -56 q10 -4 8 -14')

// 밑에 물건이 놓이는 큰 의자와 벤치
export const chairOver = (under = '') => under + rect(-44, -66, 88, 11, G1, 3) + rect(-40, -55, 8, 55, G2) + rect(32, -55, 8, 55, G2) + rect(-42, -124, 8, 58, G2) + rect(34, -124, 8, 58, G2) + rect(-42, -124, 84, 24, G1, 5)
export const benchOver = (under = '') => under + rect(-84, -66, 168, 11, G1, 3) + rect(-84, -108, 168, 12, G1, 3) + rect(-84, -88, 168, 12, G1, 3) + rect(-72, -108, 7, 44, G2) + rect(65, -108, 7, 44, G2) + rect(-76, -55, 9, 55, G2) + rect(67, -55, 9, 55, G2)
export const milkGlass = (x, y) => path(`M${x - 17} ${y - 46} L${x + 17} ${y - 46} L${x + 13} ${y} L${x - 13} ${y} Z`, '#fff') + path(`M${x - 16} ${y - 38} L${x + 16} ${y - 38}`) + text(x, y - 15, 'MILK', 10)
export const scarfShown = () => {
  let s = circle(0, -128, 17, '#fff') + path('M-44 -40 q4 -62 44 -64 q40 2 44 64 Z', '#fff') + rect(-30, -40, 60, 8, G2) + rect(-4, -32, 8, 32, G2) + ellipse(0, -2, 26, 5, G2)
  s += path('M-24 -106 q24 18 48 0 l8 14 q-32 24 -64 0 Z', '#fff') + path('M4 -86 L26 -92 L38 -22 L14 -18 Z', '#fff')
  for (const x of [-16, 0, 16]) s += line(x - 3, -101 + (x === 0 ? 5 : 0), x + 3, -84 + (x === 0 ? 5 : 0), { 'stroke-width': 7, stroke: G3 })
  for (const y of [-72, -52, -34]) s += line(9 + (y + 86) * 0.15, y, 29 + (y + 86) * 0.17, y - 5, { 'stroke-width': 8, stroke: G3 })
  return s + path('M17 -18 l-2 11 M24 -19 l0 11 M31 -20 l1 11 M37 -21 l3 10')
}
export const bigMask = () => path('M-27 -141 q10 4 27 0 q17 4 27 0 q1 22 -9 26 q-11 3 -18 -8 q-7 11 -18 8 q-10 -4 -9 -26 Z', '#444') + ellipse(-10, -129, 5, 3.5) + ellipse(10, -129, 5, 3.5) + dot(-10, -129) + dot(10, -129) + path('M-27 -138 q-14 4 -12 24 M27 -138 q14 4 12 24') + path('M-4 -144 q4 -22 16 -18 q-8 6 -8 18 Z', G2)
export const pillow = (x, fill) => at(x, -2, path('M-27 -36 q27 -9 54 0 q9 18 0 36 q-27 9 -54 0 q-9 -18 0 -36 Z', fill) + path('M-20 -30 q20 -6 40 0 q6 12 0 24 q-20 6 -40 0 q-6 -12 0 -24 Z', 'none') + dot(0, -18, 3))
export const banana1 = () => path('M-30 -14 q8 22 34 20 q22 -2 30 -22 l-6 -4 q-8 16 -26 16 q-16 0 -26 -16 Z', '#fff') + path('M-30 -14 l-2 -10 l8 2 l0 6', G3) + path('M28 -20 l4 -5 l4 4 l-2 5', G3) + path('M-22 -6 q18 18 44 -4')
