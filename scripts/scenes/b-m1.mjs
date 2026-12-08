// B코스 중1 듣기 4번 그림. items는 [칸, 그림, 지시선 끝점] 순서이며 번호 ①~⑤와 같다.
// 정답 항목은 대본이 아니라 그림 설명(picture.items[].label)대로 그린다.
import * as k from './kit.mjs'
import * as c from './common.mjs'
import * as a from './kit-a.mjs'

const { person: P, at, flip, path, rect, circle, ellipse, line, text, tube, dot, G1, G2, G3, INK } = k

const domeTent = () =>
  path('M-72 0 C-72 -104 72 -104 72 0 Z', G1) + path('M-24 0 C-24 -52 24 -52 24 0 Z', G3) + path('M-72 0 C-30 -104 30 -104 72 0') + path('M0 -78 L0 -92') + path('M-72 0 L-86 5 M72 0 L86 5')

const lifeguardChair = () =>
  path('M-34 0 L-20 -86 M34 0 L20 -86 M-30 -24 L30 -24 M-25 -54 L25 -54', 'none', { 'stroke-width': 4 }) +
  rect(-30, -92, 60, 8, G2) +
  at(0, -64, P('man', { pose: 'sit', wear: ['cap', 'whistle'], l: [-16, -62], r: [16, -62] }), 0.82)

const duckRing = () =>
  ellipse(0, -60, 36, 13, G1) + ellipse(0, -63, 15, 5, '#fff') + circle(30, -80, 11, G1) + path('M39 -82 l12 3 l-11 5 Z', G3) + dot(32, -83, 2)

const lyingCow = () =>
  ellipse(16, -30, 58, 28, '#fff') +
  path('M-4 -56 q20 2 12 20 q-18 12 -24 -6 Z M44 -46 q20 4 12 24 q-18 4 -22 -10 Z', G3) +
  path('M72 -34 q18 12 4 30') +
  path('M-22 -8 q-18 2 -26 8 l30 0 q16 -2 30 -8 Z', '#fff') + rect(-50, -7, 10, 7, G3) +
  path('M30 -8 q10 10 34 8 l0 -8 Z', '#fff') + rect(60, -8, 10, 8, G3) +
  circle(-46, -56, 22) +
  path('M-62 -68 q-18 -4 -14 8 q8 6 16 0 Z M-30 -68 q18 -4 14 8 q-8 6 -16 0 Z', G2) +
  path('M-56 -76 q-6 -12 2 -14 M-36 -76 q6 -12 -2 -14') +
  dot(-53, -61, 2.5) + dot(-39, -61, 2.5) +
  ellipse(-46, -44, 15, 10, G1) + dot(-51, -44, 2) + dot(-41, -44, 2) +
  line(-84, 0, 92, 0)

export default {
  'm1b-14-04': [
    ['A', circle(0, -92, 44, G2) + circle(0, -92, 36, '#fff') + path('M-22 -104 q8 -14 22 -16 M-24 -88 q2 -6 4 -9', 'none', { 'stroke-width': 2 }), [34, -108]],
    ['B', P('woman', { wear: ['apron'], l: [-24, -62], r: [30, -88] }) + circle(31, -92, 5, 'none') + circle(41, -86, 5, 'none') + path('M35 -94 L58 -108 M44 -90 L58 -108', 'none', { 'stroke-width': 3 }), [54, -102]],
    ['C', path('M0 -142 L12 -108 L48 -106 L20 -84 L30 -50 L0 -70 L-30 -50 L-20 -84 L-48 -106 L-12 -108 Z', G1) + circle(0, -92, 16, '#fff') + line(0, -92, 0, -104) + line(0, -92, 9, -88) + dot(0, -92, 2.5), [16, -100]],
    ['D', rect(-50, -42, 100, 8, G2) + rect(-42, -34, 7, 34, G2) + rect(35, -34, 7, 34, G2) + rect(-38, -100, 76, 58, '#fff') + rect(-38, -90, 76, 48, G1) + rect(-40, -104, 80, 6, G3) + path('M-20 -72 q12 -11 24 0 q-12 11 -24 0 Z M-20 -72 l-9 -8 l0 16 Z', G3) + path('M8 -58 q9 -8 18 0 q-9 8 -18 0 Z M26 -58 l8 -6 l0 12 Z', G2) + circle(18, -82, 3, 'none') + circle(24, -90, 2, 'none'), [26, -88]],
    ['E', [0, 1, 2, 3, 4].map((i) => rect(-44 + (i % 2) * 9, -14 - i * 13, 84, 12, i % 2 ? '#fff' : G1, 2) + line(-34 + (i % 2) * 9, -8 - i * 13, -4 + (i % 2) * 9, -8 - i * 13, { 'stroke-width': 1.5 })).join(''), [34, -50]],
  ],
  'm1b-13-04': [
    ['A', path('M-86 -16 L-86 -62 Q-86 -92 -56 -92 L-36 -92 L-36 -72 L82 -72 L82 -16 Z', G2) + rect(-76, -82, 30, 26, '#fff', 3) + rect(-24, -60, 44, 32, G1) + rect(28, -60, 44, 32, G1) + rect(-30, -104, 118, 6, G1) + rect(-30, -88, 118, 6, G1) + [-18, 0, 18, 36, 54, 72].map((x) => line(x, -104, x, -82)).join('') + line(-20, -82, -20, -72) + line(76, -82, 76, -72) + rect(-66, -100, 16, 8, G3, 2) + circle(-58, -14, 15, G3) + circle(-58, -14, 5, '#fff') + circle(48, -14, 15, G3) + circle(48, -14, 5, '#fff'), [20, -106]],
    ['B', rect(-44, -142, 88, 80, G1) + line(-20, -126, 20, -126, { 'stroke-width': 5 }) + line(0, -126, 0, -116) + path('M-18 -90 q2 -26 18 -26 q16 0 18 26 q4 6 8 6 l-52 0 q4 0 8 -6 Z', '#fff') + circle(0, -79, 5, G3) + line(0, -74, 0, -66) + circle(0, -64, 3, G3), [16, -100]],
    ['C', P('woman', { wear: ['cap'], l: [-4, -70], r: [26, -78] }) + path('M-4 -70 Q10 -66 26 -78 L44 -82', 'none', { 'stroke-width': 7, stroke: G3 }) + path('M44 -88 L60 -86 L60 -76 L44 -76 Z', G2) + path('M-4 -70 Q-44 -50 -34 -12 Q-24 6 -56 -2', 'none', { 'stroke-width': 7, stroke: G3 }), [56, -82]],
    ['D', at(-22, 0, k.door(56, 126)) + at(30, 0, a.sittingCat(), 1.05), [40, -62]],
    ['E', rect(-70, -82, 140, 9, G2) + path('M-50 -73 l0 16 l16 -16 M50 -73 l0 16 l-16 -16') + [-33, 33].map((x) => path(`M${x - 24} -90 q0 -36 24 -36 q24 0 24 36 Z`, G1) + rect(x - 30, -90, 60, 8, G2, 3) + path(`M${x - 7} -112 l14 0 l-2 14 l-5 5 l-5 -5 Z`, '#fff') + line(x, -126, x, -112)).join(''), [48, -112]],
  ],
  'm1b-12-04': [
    ['A', at(0, 0, k.piano(), 0.82), [40, -64]],
    ['B', at(-46, 0, k.door(58, 118)) + at(34, 0, ellipse(0, -36, 30, 9, '#fff') + rect(-30, -36, 60, 36, G1) + path('M-30 0 q30 10 60 0', 'none') + path('M-30 -36 q30 10 60 0', 'none') + path('M-22 -36 L-12 0 M0 -28 L0 0 M22 -36 L12 0 M-8 -34 L-16 0')), [34, -44]],
    ['C', P('girl', { l: [-26, -88], r: [12, -80] }) + at(-26, -86, k.violin(), 1.0, -20), [-30, -92]],
    ['D', rect(-70, -140, 140, 150, G1) + line(-70, 0, 70, 0) + at(0, -66, k.guitar(), 1.15) + circle(0, -122, 3, G3), [4, -98]],
    ['E', line(0, 0, 0, -86, { 'stroke-width': 4 }) + path('M-26 0 L0 -20 L26 0', 'none', { 'stroke-width': 4 }) + rect(-36, -128, 72, 46, '#fff', 3) + [-114, -104, -94].map((y) => line(-28, y, 28, y, { 'stroke-width': 1.5 })).join('') + [-14, 0, 14].map((x) => dot(x, -104, 3)).join(''), [28, -118]],
  ],
  'm1b-11-04': [
    ['A', k.windowFrame(74, 96) + at(0, -50, ellipse(0, 0, 26, 6.5, '#fff') + path('M-6 0 L-20 -17 L-10 -17 L8 0 Z', G2) + path('M-24 -3 L-31 -14 L-25 -14 L-17 -3 Z', G2) + path('M22 -2 l8 2 l-8 3 Z', G3) + [-12, -4, 4, 12].map((x) => dot(x, -1, 1.3)).join('')), [-16, -78]],
    ['B', at(-30, 0, k.bench(110)) + at(50, 0, k.suitcase()), [50, -44]],
    ['C', P('boy', { r: [32, -98] }) + at(36, -106, a.ticketStub(), 1.15, -18), [38, -116]],
    ['D', k.door(70, 118) + at(0, -148, k.clock(26)), [22, -154]],
    ['E', k.cart(at(-16, -66, k.suitcase(), 0.8) + at(20, -66, k.backpack(), 0.9) + at(2, -100, k.suitcase(G1), 0.55)), [22, -96]],
  ],
  'm1b-10-04': [
    ['A', rect(-74, -150, 38, 150, G2) + line(-6, 0, -34, -124, { 'stroke-width': 4 }) + line(20, 0, -8, -124, { 'stroke-width': 4 }) + [0.18, 0.38, 0.58, 0.78, 0.96].map((t) => line(-6 - 28 * t, -124 * t, 20 - 28 * t, -124 * t, { 'stroke-width': 3 })).join(''), [-10, -90]],
    ['B', k.windowFrame(70, 92) + at(-6, 0, path('M0 -50 L-16 0 M0 -50 L16 0 M0 -50 L0 0', 'none', { 'stroke-width': 3 }) + at(0, -54, rect(-10, -9, 62, 17, G2, 4) + rect(48, -11, 8, 21, G3, 2) + rect(-18, -7, 8, 13, G3, 2), 1, -28)), [-16, -70]],
    ['C', rect(-46, -34, 92, 50, G1) + path('M-58 -34 L0 -86 L58 -34 Z', G2) + rect(-12, -22, 24, 38, '#fff') + k.flag(0, -86), [28, -100]],
    ['D', rect(-64, 0, 128, 10, G2) + at(0, -22, a.teddy(), 1.1), [24, -52]],
    ['E', rect(-52, -176, 104, 12, G3) + line(0, -164, 0, -118, { 'stroke-width': 2 }) + at(0, -76, a.lantern(), 1.7), [16, -92]],
  ],
  'm1b-09-04': [
    ['A', k.table(100, 52) + at(0, -59, k.microscope(), 1.15), [12, -100]],
    ['B', P('girl', { wear: ['labCoat'] }), [20, -128]],
    ['C', at(0, 0, k.robot()), [0, -92]],
    ['D', k.table(110, 58) + at(0, -58, k.globe(), 1.2), [16, -112]],
    ['E', k.table(120, 52) + rect(-48, -62, 96, 9, G2) + k.testTube(-28, -78) + k.testTube(0, -78) + k.testTube(28, -78) + rect(-48, -88, 96, 7, G1), [28, -94]],
  ],
  'm1b-08-04': [
    ['A', k.fountain(), [0, -62]],
    ['B', k.swing(P('girl', { pose: 'sit', l: [-24, -80], r: [24, -80] })), [12, -128]],
    ['C', at(8, 0, k.runningDog()), [22, -44]],
    ['D', P('boy', { r: [30, -88] }) + k.balloon(52, -150, 44), [52, -162]],
    ['E', c.benchSit('woman', at(0, -66, k.openBook(46)), { w: 140, l: [-26, -62], r: [26, -62] }), [20, -64]],
  ],
  'm1b-07-04': [
    ['A', at(0, 0, k.sandcastle()), [10, -50]],
    ['B', at(0, -58, k.surfboard(), 1, -84) + path('M-34 0 q34 -16 68 0 Z', G1), [-4, -80]],
    ['C', at(0, 0, k.crab()), [0, -22]],
    ['D', P('boy', { l: [-30, -62], r: [30, -62] }) + duckRing(), [30, -78]],
    ['E', P('girl', { r: [30, -64] }) + at(30, -70, circle(0, -10, 13, '#fff') + path('M-2 -10 a3 3 0 1 1 5 2 a6 6 0 1 1 -9 -5 a10 10 0 1 1 15 8') + path('M10 -6 l12 8 l-14 2 Z', G1)), [34, -78]],
  ],
  'm1b-06-04': [
    ['A', k.scarecrow(), [24, -110]],
    ['B', lyingCow(), [20, -34]],
    ['C', k.tractor(), [10, -70]],
    ['D', k.chicken(-30, -4) + k.chicken(34, -4), [34, -30]],
    ['E', P('boy', { r: [28, -62] }) + at(30, -52, k.bucket()), [32, -40]],
  ],
  'm1b-05-04': [
    ['A', c.cook(), [-30, -120]],
    ['B', at(0, -70, k.windowFrame(104, 86, true)), [20, -130]],
    ['C', k.counter(110, 58) + k.eggBox(0, -66), [8, -78]],
    ['D', k.table(120, 56) + at(0, -63, k.basket(at(0, -22, c.apples3()))), [14, -80]],
    ['E', k.table(130, 56) + at(0, -64, k.cake(3)), [26, -84]],
  ],
  'm1b-04-04': [
    ['A', c.benchSit('boy', at(0, -74, k.openBook(48)), { l: [-24, -64], r: [24, -64] }), [14, -90]],
    ['B', c.signOnPosts(['POST', 'OFFICE']), [40, -90]],
    ['C', P('woman', { r: [30, -96] }) + k.umbrellaHeld(30, -96), [46, -168]],
    ['D', k.bicycle(), [30, -60]],
    ['E', at(0, 0, k.sittingDog(), 1.1), [20, -60]],
  ],
  'm1b-03-04': [
    ['A', c.wallClock(), [-30, -140]],
    ['B', c.paintEasel(k.landscape()), [-46, -110]],
    ['C', k.stool() + at(0, -34, k.statue(), 0.8), [14, -100]],
    ['D', k.table(120, 56) + at(0, -114, k.vase('tulip')), [-14, -150]],
    ['E', at(0, 0, k.sleepingCat(), 1.3), [20, -26]],
  ],
  'm1b-02-04': [
    ['A', k.pool(160, 54) + k.poolHead('boy', { goggles: true, arm: true }), [0, -34]],
    ['B', lifeguardChair(), [12, -122]],
    ['C', at(0, -100, k.parasol(72)) + k.bench(104), [46, -112]],
    ['D', P('girl', { l: [-30, -62], r: [30, -62] }) + duckRing(), [30, -78]],
    ['E', k.pole(112) + at(0, -134, k.clock(30)), [20, -140]],
  ],
  'm1b-01-04': [
    ['A', at(34, 0, k.tree(168)) + at(-14, 0, domeTent()), [-44, -50]],
    ['B', at(-18, 0, k.campfire()) + at(34, 0, k.pot()), [34, -34]],
    ['C', c.guitarist('man'), [10, -64]],
    ['D', c.fisher('boy'), [-62, -90]],
    ['E', at(-42, 0, k.bench(96)) + at(62, 0, k.sleepingDog()), [62, -26]],
  ],
}
