// B코스 중3 듣기 4번 그림. items는 [칸, 그림, 지시선 끝점] 순서이며 번호 ①~⑤와 같다.
// 정답 항목은 대본이 아니라 그림 설명(picture.items[].label)대로 그린다.
import * as k from './kit.mjs'
import * as c from './common.mjs'

const { person: P, at, flip, path, rect, circle, ellipse, line, text, tube, dot, G1, G2, G3, INK } = k

const watchArm = () => rect(-7, -4, 14, 8, INK, 2) + circle(0, 0, 6) + line(0, 0, 0, -4) + line(0, 0, 3, 1)
const milking = () =>
  at(28, 0, k.cow()) + at(-58, 0, k.stool()) + at(-58, 0, P('girl', { pose: 'sit', pants: true, l: [58, -40], r: [76, -34] }), 0.82) + at(18, 0, path('M-13 -22 L13 -22 L10 0 L-10 0 Z', G2) + ellipse(0, -22, 13, 3))
const tubeRack = () => rect(-24, -3, 48, 7, G2) + k.testTube(-14, -18) + k.testTube(0, -18) + k.testTube(14, -18)
const lookScope = (kind) =>
  at(-24, 0, P(kind, { r: [34, -62], l: [-24, -60] })) + at(24, 0, k.table(78, 46)) + at(13, -53, k.microscope(), 1.1) + at(-26, -127, circle(0, 0, 2, INK))
const iceCube = (x, y) =>
  path(`M${x - 10} ${y - 16} L${x + 6} ${y - 18} L${x + 12} ${y - 12} L${x + 12} ${y} L${x - 4} ${y + 2} L${x - 10} ${y - 4} Z`, '#fff') +
  path(`M${x - 10} ${y - 16} L${x - 4} ${y - 10} L${x + 12} ${y - 12} M${x - 4} ${y - 10} L${x - 4} ${y + 2}`) +
  path(`M${x + 2} ${y - 7} l5 -3`)
const rain = () => {
  let s = ''
  for (let y = 22; y < 190; y += 42) for (let x = 24; x < 590; x += 48) s += line(x + (y % 84) / 3, y, x + (y % 84) / 3 - 5, y + 13, { 'stroke-width': 1, stroke: G3 })
  return s
}
const lanes = () => k.pool(190, 54)
const swimmer = () => path('M-52 -42 q10 -16 26 -6 M-40 -38 q-4 -30 24 -34', 'none') + at(2, -36, circle(0, -6, 15) + path('M-15 -10 q0 -18 15 -17 q16 1 15 15 q-14 -6 -30 2 Z', G3) + rect(-12, -10, 24, 8, 'none', 4) + dot(-5, -2, 1.5) + dot(6, -2, 1.5)) + tube('M14 -34 q26 -34 50 -4', 6) + path('M-70 -34 q9 -8 18 0 t18 0 M24 -30 q9 -8 18 0 t18 0 t14 0')
const diver = () => at(0, -118, tube('M-30 -36 L8 -4', 11, G2) + tube('M-38 -26 L2 2', 11, G2) + circle(22, 14, 15) + path('M10 4 q18 -14 26 6 q-14 -4 -22 4 Z', G3) + dot(20, 18, 1.5) + dot(29, 15, 1.5) + tube('M12 8 L40 46', 6) + tube('M2 6 L26 50', 6) + tube('M-2 -10 L16 8', 17, G1), 1)
const standingDog = () => path('M30 -44 q16 -6 16 -22', 'none', { 'stroke-width': 6 }) + ellipse(8, -36, 30, 16, G2) + tube('M-10 -30 L-14 -2', 6, G2) + tube('M2 -26 L2 -2', 6, G2) + tube('M24 -28 L26 -2', 6, G2) + tube('M32 -32 L38 -2', 6, G2) + circle(-30, -50, 16) + path('M-24 -64 q18 -4 16 18 q-10 0 -14 -8 Z', G3) + ellipse(-43, -46, 10, 7) + ellipse(-51, -48, 4, 3, INK) + dot(-34, -54, 2)
const shoppingCart = () => path('M-34 -76 L36 -76 L26 -30 L-26 -30 Z', 'none', { 'stroke-width': 3 }) + line(-31, -61, 33, -61) + line(-28, -46, 30, -46) + path('M-18 -76 l4 46 M2 -76 l0 46 M20 -76 l-4 46') + path('M-34 -76 L-48 -90 L-60 -90', 'none', { 'stroke-width': 4 }) + path('M-26 -30 L-30 -12 L30 -12 M26 -30 L22 -12') + circle(-24, -7, 7, G3) + circle(24, -7, 7, G3)
const phoneHeld = (x, y) => k.phone(x, y)
const drops = k.drops
const speech = (x, y) => path(`M${x} ${y} l14 -8 M${x + 2} ${y + 8} l16 0 M${x} ${y + 16} l14 8`)

export default {
  'm3b-01-04': [
    ['D', at(50, 0, k.bin('PLASTIC')) + at(-28, 0, P('boy', { r: [58, -96], l: [-26, -62] })) + at(34, -106, k.bottle(0, 0)) + at(-62, -46, k.bottle(0, 0)), [32, -118]],
    ['A', P('woman', { l: [-20, -66], r: [20, -66] }) + at(0, -50, k.newsStack()), [18, -76]],
    ['C', c.notice('SCHEDULE'), [48, -130]],
    ['E', at(10, -6, k.fence(220, 70)) + at(0, 0, k.bicycle()), [38, -28]],
    ['B', P('man', { wear: ['helmet', 'gloves', 'apron'], l: [-34, -62], r: [34, -62] }), [26, -140]],
  ],
  'm3b-02-04': [
    ['D', at(52, 0, k.floorScale()) + at(-48, 0, P('man', { r: [60, -62], l: [48, -50] })) + at(30, -22, k.suitcase()), [34, -56]],
    ['A', at(0, 0, P('woman', { l: [-20, -64], r: [20, -64] })) + k.counter(130, 58) + at(0, -66, k.computer(), 0.8), [24, -84]],
    ['B', at(0, -78, c.worldMap()), [70, -132]],
    ['C', P('boy', { l: [-12, -66], r: [30, -66] }) + at(34, -66, k.stuffed('rabbit')), [34, -90]],
    ['E', k.bench(150) + P('woman', { pose: 'sit', pants: true, l: [-8, -46], r: [8, -46] }) + at(56, -24, k.backpack()), [56, -52]],
  ],
  'm3b-03-04': [
    ['A', at(36, 0, k.table(96, 52)) + at(36, -58, k.volcano()) + at(-44, 0, P('girl', { r: [50, -94], l: [-26, -60] })), [36, -96]],
    ['B', P('boy', { wear: ['goggles'] }), [20, -128]],
    ['C', at(0, -160, k.banner(150, 'SCIENCE FAIR')) + at(0, 0, k.door(72, 118)), [66, -152]],
    ['D', c.teacherNotes('woman'), [2, -72]],
    ['E', at(60, -62, k.windowFrame(80, 76)) + at(-26, 0, k.table(170, 56)) + at(-76, -61, k.microscope()) + at(-24, -61, k.microscope()) + at(28, -61, k.microscope()), [-24, -100]],
  ],
  'm3b-04-04': [
    ['A', at(-44, -66, k.windowFrame(74, 84)) + at(36, 0, c.reading('boy', k.openBook(46) + k.text(0, 30, 'COMICS', 9))), [36, -84]],
    ['D', at(0, 0, P('woman', { wear: ['glasses'], l: [-22, -66], r: [30, -86] })) + k.counter(136, 56) + at(-24, -67, k.openBook(36)) + at(30, -92, rect(-5, -14, 10, 16, G3, 3) + rect(-11, 2, 22, 9, INK, 2)), [30, -86]],
    ['B', c.laptopUser('girl'), [22, -76]],
    ['C', at(34, 0, k.shelves(100, 184)) + at(-40, 0, P('boy', { r: [48, -166], l: [-26, -60] })) + at(14, -170, k.book()), [14, -170]],
    ['E', k.table(110, 58) + at(0, -58, k.globe(), 1.2), [16, -112]],
  ],
  'm3b-05-04': [
    ['A', c.weighing('man', c.tomatoes3()), [24, -96]],
    ['B', P('woman', { l: [-24, -64], r: [30, -64] }) + at(30, -52, k.basket(k.egg(-12, -28) + k.egg(2, -30) + k.egg(15, -27))), [34, -78]],
    ['D', P('girl', { r: [14, -104] }) + at(18, -112, k.iceCream()), [20, -132]],
    ['C', at(0, -142, k.banner(150, 'FRESH TODAY')) + at(0, 0, k.stall(150)) + at(-30, -74, c.apples3()) + at(34, -74, c.tomatoes3()), [60, -132]],
    ['E', at(70, 0, k.door(62, 140)) + at(-24, 0, P('man', { l: [-14, -92], r: [44, -88] })) + at(-14, -94, k.violin()) + line(-34, -108, 22, -78) + k.note(-66, -118) + k.note(18, -140), [-10, -92]],
  ],
  'm3b-06-04': [
    ['A', at(-52, -128, k.clock(28)) + at(26, 0, P('man', { l: [8, -88] })) + at(32, -92, watchArm()), [34, -92]],
    ['B', at(-18, 0, P('girl', { r: [34, -66] })) + at(24, 0, k.suitcase()), [24, -34]],
    ['D', at(40, 0, c.vending()) + at(-40, 0, P('woman', { r: [50, -78] })) + at(8, -82, k.bottle(0, 12)), [4, -86]],
    ['C', P('man', { wear: ['cap', 'tie'], r: [36, -82] }) + k.flag(36, -82), [48, -108]],
    ['E', c.benchSit('boy', '', { w: 140, wear: ['headphones'], l: [-8, -46], r: [8, -46] }) + k.note(34, -128) + k.note(-48, -118), [20, -108]],
  ],
  'm3b-07-04': [
    ['A', at(22, 0, k.tent()) + at(-62, 0, P('man', { r: [34, -66], l: [20, -44] }), 0.95) + line(-30, -62, -8, -84, { 'stroke-width': 4 }), [20, -60]],
    ['B', c.roaster('girl'), [28, -56]],
    ['C', c.fisher('boy'), [-62, -128]],
    ['D', k.hammock(at(-8, -30, circle(-36, -34, 17) + path('M-53 -40 q4 -20 24 -16 q16 4 12 18 q-14 -2 -20 -10 q-4 8 -16 8 Z', G2) + dot(-40, -32) + dot(-29, -32) + path('M-38 -24 q4 3 8 0') + tube('M-24 -20 L0 -34', 6) + at(8, -42, k.openBook(34)))), [-40, -66]],
    ['E', at(-30, 0, k.sleepingDog()) + k.zzz(-62, -46) + at(52, 0, k.backpack(), 1.2), [-30, -30]],
  ],
  'm3b-08-04': [
    ['A', at(-34, 0, P('man', { wear: ['strawHat'], r: [36, -72], l: [-24, -60] })) + at(-30, -60, k.sack('FEED'), 0.7) + at(40, -2, k.chicken(0, 0)) + at(76, -2, k.chicken(0, 0), 0.8) + dot(8, -52) + dot(14, -40) + dot(20, -24) + dot(12, -12), [40, -30]],
    ['B', k.tractor() + at(-38, -44, P('boy', { l: [30, -66], r: [48, -62] }), 0.62), [-36, -124]],
    ['D', milking(), [-58, -100]],
    ['E', at(-68, 0, standingDog()) + at(28, -2, k.sheep(0, 0)) + at(88, -2, k.sheep(0, 0), 0.9), [-76, -54]],
    ['C', k.scarecrow() + path('M-92 0 q8 -22 16 0 q8 -26 18 0 M42 0 q8 -24 16 0 q8 -20 18 0'), [20, -128]],
  ],
  'm3b-09-04': [
    ['A', lookScope('girl'), [14, -106]],
    ['B', P('boy', { l: [-20, -64], r: [20, -64] }) + at(0, -34, k.robot(), 0.72), [10, -66]],
    ['D', k.table(110, 52) + at(0, -53, k.jar()), [22, -96]],
    ['E', P('woman', { wear: ['glasses'], l: [-30, -80], r: [30, -80] }) + k.testTube(-30, -86, -10) + k.testTube(30, -86, 10), [32, -88]],
    ['C', at(0, -62, rect(-66, -106, 132, 106, '#fff') + at(0, -48, k.graph(), 1.25) + dot(-58, -98, 3) + dot(58, -98, 3)), [46, -150]],
  ],
  'm3b-10-04': [
    ['A', at(-44, -66, k.windowFrame(74, 84)) + at(34, 0, P('girl', { l: [-24, -70], r: [24, -70] })) + at(34, -68, rect(-30, -22, 60, 26, G3, 3) + rect(-26, -26, 52, 24, '#fff') + line(0, -26, 0, -2) + path('M-20 -18 l14 0 M-20 -10 l14 0 M6 -18 l14 0 M6 -10 l14 0')), [34, -80]],
    ['B', c.laptopUser('boy'), [22, -76]],
    ['D', k.sofa(190) + at(-46, -44, circle(0, -10, 18) + path('M-16 -18 q2 -18 22 -16 q16 4 12 18 q-16 -2 -22 -10 q-2 8 -12 8 Z', G3) + path('M-10 -10 q4 4 8 0 M3 -10 q4 4 8 0') + path('M-2 -2 q3 2 6 0')) + path('M-34 -52 q50 -26 112 4 l0 18 l-112 0 Z', '#fff') + k.zzz(-24, -84), [-46, -62]],
    ['C', at(0, -64, rect(-60, -108, 120, 108, '#fff') + text(0, -84, 'BOOK', 18) + text(0, -62, 'FESTIVAL', 18) + at(0, -28, k.openBook(50))), [46, -140]],
    ['E', k.cart(at(0, -64, k.books(-32, 0, 62, 34))) + text(0, -112, 'RETURNS', 12), [26, -76]],
  ],
  'm3b-11-04': [
    ['A', at(-40, 0, P('woman', { r: [44, -80] })) + at(26, 0, k.stall(100)) + at(26, -66, k.crate(-24, 0, k.apple(-32, -18) + k.apple(-16, -18)) + k.crate(24, 0, k.apple(16, -18) + k.apple(32, -18) + k.apple(24, -30))) + at(4, -82, k.apple(0, 0)), [4, -82]],
    ['B', c.weighing('man', c.carrots()), [24, -94]],
    ['D', at(44, 0, k.table(100, 56)) + at(44, -57, k.eggBox() + at(0, -22, k.eggBox(), 0.8)) + at(-40, 0, P('boy', { r: [50, -82] })), [44, -78]],
    ['C', c.cheeseStall(), [50, -100]],
    ['E', P('girl', { l: [-14, -70], r: [14, -70] }) + at(2, -60, k.bunch('sunflower', 4, 52)), [24, -92]],
  ],
  'm3b-12-04': [
    ['A', lookScope('boy'), [14, -106]],
    ['D', k.table(150, 54) + at(30, -55, k.beaker()) + at(-42, 0, P('boy', { l: [-18, -66], r: [50, -98] })) + at(24, -102, k.testTube(0, 0, 122)) + k.drops(30, -96), [30, -72]],
    ['B', P('girl', { wear: ['goggles'] }), [20, -128]],
    ['C', c.teacherNotes('woman'), [2, -72]],
    ['E', k.table(130, 54) + at(0, -56, rect(-54, -6, 108, 10, G2, 3) + iceCube(-32, -8) + iceCube(0, -8) + iceCube(32, -8) + iceCube(-16, -26) + iceCube(16, -26)), [30, -76]],
  ],
  'm3b-13-04': [
    ['D', c.paintEasel(k.landscape()), [30, -98]],
    ['A', at(0, 0, P('boy', { l: [-24, -72], r: [18, -76] })) + k.table(120, 52) + k.paper(-30, -76) + k.scissors(8, -78), [10, -80]],
    ['B', k.table(100, 56) + at(0, -57, k.brushCup()), [14, -90]],
    ['C', at(30, -58, k.windowFrame(90, 94, true)) + at(-62, 0, k.shelves(48, 150)), [30, -112]],
    ['E', c.helping(), [36, -128]],
  ],
  'm3b-14-04': [
    ['D', k.bus() + at(112, -4, line(0, 0, 0, -130, { 'stroke-width': 5 }) + rect(-22, -152, 44, 26, '#fff', 4) + text(0, -134, 'STOP', 11)) + path('M-100 -90 l-24 0 M-102 -64 l-30 0 M-100 -38 l-22 0'), [-40, -112]],
    ['A', P('man', { r: [28, -80] }) + k.umbrellaHeld(28, -80), [54, -132]],
    ['B', at(22, -34, k.backpack(), 1.9) + at(-10, 8, P('boy', { l: [8, -80], r: [12, -66], closed: true })) + path('M-22 -92 q10 24 2 40', 'none', { 'stroke-width': 6, stroke: G3 }) + drops(-40, -140), [36, -76]],
    ['C', P('girl', { l: [-4, -78], r: [14, -74] }) + phoneHeld(6, -84) + at(58, 0, line(0, 0, 0, -100, { 'stroke-width': 5 })) + at(58, -96, k.rows(40, 56, 'BUS', 3)), [8, -84]],
    ['E', c.benchSit('oldman', '', { w: 140, wear: ['glasses'], l: [-10, -46], r: [10, -46] }) + at(50, -24, line(0, -44, 6, 24, { 'stroke-width': 4 })), [12, -90]],
  ],
  'm3b-15-04': [
    ['A', k.table(100, 56) + at(0, -63, k.microscope(), 1.2), [10, -104]],
    ['B', k.table(150, 52) + at(-44, -53, k.flowerPot(k.sprout())) + at(4, -53, k.flowerPot(k.sprout())) + at(52, -53, k.flowerPot(k.sprout())), [52, -92]],
    ['C', at(0, -62, rect(-62, -106, 124, 106, '#fff') + text(0, -86, 'SOLAR SYSTEM', 11) + circle(0, -42, 12, G2) + ellipse(0, -42, 30, 18, 'none') + ellipse(0, -42, 50, 32, 'none') + circle(28, -48, 5, G3) + circle(-46, -30, 6, G1) + dot(-56, -98, 3) + dot(56, -98, 3)), [46, -150]],
    ['D', P('girl', { r: [30, -86], l: [-26, -60] }) + at(32, -98, k.testTube(0, 0), 1.3), [34, -98]],
    ['E', c.teacherNotes('man'), [2, -72]],
  ],
  'm3b-16-04': [
    ['A', at(-50, 0, k.tree(176)) + at(22, 0, k.tent(), 0.86), [24, -54]],
    ['B', k.campfire() + ellipse(-26, -2, 9, 5, G2) + ellipse(26, -2, 9, 5, G2) + ellipse(0, 1, 10, 5, G2), [12, -40]],
    ['C', c.fisher('boy'), [-62, -128]],
    ['D', c.mapReader('girl'), [30, -84]],
    ['E', at(-48, 0, k.backpack(), 1.25) + at(30, -12, k.backpack(), 1.25, 78) + at(82, 0, k.backpack()), [-48, -44]],
  ],
  'm3b-17-04': [
    ['A', c.weighing('man', c.apples3()), [24, -90]],
    ['B', k.table(120, 52) + at(0, -62, k.basket(k.carrot(-8, -22, -62) + k.carrot(4, -26, -90) + k.carrot(14, -22, -118)), 1.25), [10, -92]],
    ['D', at(-34, 0, P('woman', { r: [16, -104] })) + at(-12, -108, k.cheese(-10, 6), 0.8) + at(46, 0, k.table(80, 50)) + at(24, -51, k.cheese(0, 0) + k.cheese(22, -22)), [-8, -106]],
    ['E', P('boy', { l: [-8, -66], r: [26, -66] }) + at(26, -40, k.bag()), [30, -56]],
    ['C', at(0, -112, k.parasol(86)) + at(0, 0, k.stall(150)) + at(-36, -74, c.apples3()) + at(36, -74, c.tomatoes3()), [58, -134]],
  ],
  'm3b-18-04': [
    ['D', at(30, 0, k.counter(96, 62)) + at(-48, 0, P('man', { r: [48, -86] })) + at(10, -90, k.passport()), [10, -90]],
    ['A', at(-18, 0, P('girl', { r: [34, -66] })) + at(24, 0, k.suitcase()), [24, -34]],
    ['B', at(0, -70, k.rows(150, 104, 'DEPARTURES', 5)) + line(-50, -174, -50, -190) + line(50, -174, 50, -190), [62, -144]],
    ['E', at(-50, 0, k.chair()) + at(50, 0, k.chair()) + at(-50, 0, P('girl', { pose: 'sit', closed: true, l: [-8, -44], r: [8, -44] }), 0.86) + at(50, 0, P('boy', { pose: 'sit', closed: true, l: [-8, -44], r: [8, -44] }), 0.86) + k.zzz(-30, -118) + k.zzz(72, -118), [-50, -88]],
    ['C', at(34, 0, k.counter(80, 56, 'COFFEE')) + at(-42, 0, P('woman', { r: [46, -76] })) + at(8, -76, k.cup(0, 8)) + k.steam(8, -90), [8, -76]],
  ],
  'm3b-19-04': [
    ['A', at(34, 0, k.counter(100, 60, 'RETURN')) + at(-44, 0, P('boy', { r: [52, -78], l: [-4, -66] })) + at(14, -84, k.book()) + at(-48, -72, k.bookPile(2)), [14, -86]],
    ['B', at(-6, 0, P('girl', { pose: 'sit', l: [-16, -62], r: [16, -62] })) + k.table(130, 56) + at(-6, -66, k.openBook(42)) + at(46, -56, rect(-12, -5, 24, 6, G3) + path('M0 -4 q4 -40 -18 -56', 'none', { 'stroke-width': 4 }) + path('M-34 -52 q2 -20 24 -14 l6 8 Z', G1)), [-6, -66]],
    ['D', at(30, 0, P('oldman', { pose: 'sit', wear: ['glasses'], l: [-42, -62], r: [-20, -62] })) + k.table(140, 56) + at(-12, -64, k.computer()), [-12, -102]],
    ['E', at(38, 0, k.cart(at(0, -62, k.books(-34, 0, 66, 32)))) + at(-44, 0, P('woman', { wear: ['glasses'], l: [96, -86], r: [96, -86] })), [38, -76]],
    ['C', at(34, 0, k.door(62, 150)) + at(-48, -68, k.board(84, 76, ['NOTICE', '• • •', '• • •'], '#fff', 12)), [-48, -116]],
  ],
  'm3b-20-04': [
    ['A', k.train() + line(-96, 8, 96, 8, { 'stroke-width': 5 }), [40, -80]],
    ['B', c.timetable('man', 'TRAINS'), [38, -128]],
    ['C', P('girl', { wear: ['headphones'] }) + k.note(36, -146) + k.note(-52, -132), [24, -126]],
    ['D', c.benchSit('oldwoman', '', { w: 140, wear: ['glasses'], l: [-8, -46], r: [8, -46] }), [14, -90]],
    ['E', at(46, 0, c.vending()) + at(-40, 0, P('boy', { r: [56, -76] })) + at(14, -80, circle(0, 0, 5, G1)), [16, -80]],
  ],
  'm3b-21-04': [
    ['A', lookScope('girl'), [14, -106]],
    ['B', P('boy', { l: [-32, -60], r: [32, -60] }) + at(0, -58, k.volcano(), 0.7), [14, -80]],
    ['C', c.teacherNotes('woman'), [2, -72]],
    ['D', k.table(110, 52) + at(0, -53, k.robot()), [14, -120]],
    ['E', at(60, 0, k.door(64, 154)) + at(-40, -92, rect(-48, 0, 96, 8, G2) + line(-34, 8, -34, 26) + line(34, 8, 34, 26)) + at(-40, -92, k.trophy()), [-40, -126]],
  ],
  'm3b-22-04': [
    ['A', c.weighing('man', c.apples3()), [24, -90]],
    ['B', at(-34, 0, P('girl', { r: [16, -104] })) + at(-12, -108, k.cheese(-10, 6), 0.8) + at(46, 0, k.table(78, 50)) + at(24, -51, k.cheese(0, 0) + k.cheese(20, -22)), [-8, -106]],
    ['D', at(-52, 0, P('woman', { r: [50, -78] })) + at(40, 0, P('man', { wear: ['apron'], l: [-38, -74] })) + at(18, 0, rect(-18, -62, 62, 62, '#fff') + rect(-22, -70, 70, 9, G2)) + at(-2, -80, k.card()) + at(14, -76, rect(-9, -14, 18, 20, G3, 3) + rect(-6, -11, 12, 7, '#fff')), [-2, -82]],
    ['E', P('boy', { r: [30, -88] }) + k.balloon(52, -150, 44), [52, -162]],
    ['C', at(-34, 0, P('woman', { wear: ['apron'], r: [52, -94] })) + at(38, 0, k.table(84, 52)) + at(38, -110, k.vase('tulip')) + at(18, -96, k.flower(0, -10, 'rose', 30)), [38, -128]],
  ],
  'm3b-23-04': [
    ['A', P('girl', { r: [28, -80] }) + k.umbrellaHeld(28, -80, G1), [54, -132]],
    ['B', P('man', { l: [8, -88] }) + at(14, -92, watchArm()), [18, -94]],
    ['D', P('boy', { wear: ['raincoat'] }) + ellipse(34, 0, 22, 4, G1) + ellipse(-38, 2, 18, 3, G1), [14, -70]],
    ['E', c.benchSit('oldwoman', '', { w: 120, wear: ['glasses'], r: [36, -66], l: [-8, -46] }) + dot(56, -54) + dot(62, -40) + dot(70, -24) + k.pigeon(66, -2) + k.pigeon(104, -2) + k.pigeon(-92, -2), [66, -14]],
    ['C', at(8, 0, k.bus(), 0.94) + path('M-94 -80 l-6 0 M100 -76 l-4 0'), [40, -108]],
  ],
  'm3b-24-04': [
    ['A', c.paintEasel(k.landscape()), [30, -98]],
    ['B', at(0, 0, P('boy', { l: [-24, -72], r: [18, -76] })) + k.table(120, 52) + k.paper(-30, -76) + k.scissors(8, -78), [10, -80]],
    ['D', c.helping(), [36, -128]],
    ['E', k.table(110, 56) + at(0, -57, k.brushCup()), [14, -90]],
    ['C', at(0, -62, rect(-56, -108, 112, 108, '#fff') + text(0, -88, 'ART SHOW', 13) + at(0, -44, k.vase('sunflower'), 0.5) + dot(-48, -100, 3) + dot(48, -100, 3)), [42, -148]],
  ],
  'm3b-25-04': [
    ['A', P('boy', { pose: 'walk', l: [-34, -66], r: [38, -86] }) + at(40, -90, rect(-4, -16, 9, 36, G2, 4), 1, 40) + path('M-48 -92 l-18 0 M-46 -70 l-22 0 M-48 -48 l-18 0'), [42, -92]],
    ['D', at(-46, 0, P('girl', { pants: true, l: [10, -66], r: [30, -64] }), 0.95, -10) + at(14, 0, P('girl', { pants: true, l: [2, -66], r: [24, -64] }), 0.95, -10) + line(-100, -66, 136, -58, { 'stroke-width': 5, stroke: G3 }) + path('M62 -62 l0 -20 l14 6 l-14 6 Z', G2), [96, -60]],
    ['B', P('woman', { wear: ['cap', 'whistle'], r: [12, -108] }) + at(14, -112, rect(-8, -6, 18, 11, G3, 4) + rect(8, -5, 7, 6, G2)), [16, -112]],
    ['C', at(-50, 0, P('boy', { open: true, r: [26, -120] }), 0.86) + at(34, 0, P('girl', { open: true, l: [-26, -120] }), 0.86) + k.flag(-28, -104) + k.flag(12, -104, '#fff'), [44, -108]],
    ['E', at(0, -20, P('girl', { l: [-34, -66], r: [34, -66] })) + path('M-34 -86 C-76 -236 76 -236 34 -86') + path('M-34 -86 C-56 16 56 16 34 -86') + path('M-24 -12 l-8 6 M24 -12 l8 6 M0 -14 l0 8'), [34, -140]],
  ],
  'm3b-26-04': [
    ['D', c.cartPusher('man', at(-4, -68, rect(-30, -26, 40, 26, G2, 4) + rect(12, -34, 24, 34, G1, 4) + rect(-24, -48, 36, 22, '#fff', 4))), [34, -84]],
    ['A', P('girl', { wear: ['backpack'] }), [28, -62]],
    ['B', at(-32, 0, P('woman', { wear: ['glasses'], l: [-8, -72], r: [26, -76] })) + at(-32, 0, k.counter(88, 58)) + at(-8, -80, k.passport()) + at(52, 0, P('man', { l: [-40, -78] })), [-8, -80]],
    ['C', at(-34, -70, k.rows(104, 96, 'DEPARTURES', 5)) + at(54, 0, P('boy', { l: [-46, -108] })), [54, -128]],
    ['E', at(-46, 0, P('man', { wear: ['pilotCap', 'tie'], shirt: '#fff', r: [38, -132] })) + path('M0 -146 q6 6 4 14 M8 -154 q8 8 6 20') + at(46, 0, P('boy', { l: [-24, -110] }), 0.72) + at(90, 0, P('girl', { l: [-22, -108] }), 0.72), [-46, -128]],
  ],
  'm3b-27-04': [
    ['A', diver() + rect(-92, -150, 60, 9, G2) + line(-84, -141, -84, 0, { 'stroke-width': 6 }) + at(22, 0, k.water(130, 34)), [18, -100]],
    ['D', at(-18, 0, P('boy', { wear: ['goggles'], l: [4, -62], r: [44, -62] })) + at(30, -58, k.kickboard()), [32, -62]],
    ['B', k.highChair(at(0, -78, P('man', { pose: 'sit', wear: ['whistle', 'cap'], l: [-18, -48], r: [18, -48] }), 0.7)), [10, -150]],
    ['E', lanes() + at(-56, -26, k.poolHead('boy', { arm: true }), 0.78) + at(40, -26, k.poolHead('girl'), 0.78) + at(2, -2, circle(0, -30, 15, '#fff') + path('M-12 -34 l24 0 M-13 -26 l26 0')), [-56, -70]],
    ['C', k.water(190, 62) + at(0, -16, swimmer()), [2, -56]],
  ],
  'm3b-28-04': [
    ['A', at(-34, 0, k.tree(182)) + at(26, 0, k.tent(), 0.82), [28, -56]],
    ['B', c.roaster('boy'), [28, -56]],
    ['C', c.mapReader('girl'), [30, -84]],
    ['D', c.fisher('man'), [-62, -128]],
    ['E', at(0, 0, k.stool()) + P('woman', { pose: 'sit', pants: true, l: [-12, -26], r: [12, -26] }) + path('M-30 -26 l18 0 l0 16 q14 2 14 12 l-32 0 Z M4 -26 l18 0 l0 16 q14 2 14 12 l-32 0 Z', G2) + path('M-30 -2 l32 0 M4 -2 l32 0') + path('M12 -22 q-14 -12 -12 -2 q2 8 12 2 q14 -12 12 -2 q-2 8 -12 2 l-8 12 M12 -22 l8 12') + circle(-3, -27, 5.5) + circle(27, -27, 5.5) + at(-60, 0, k.log(0, -8)), [14, -22]],
  ],
  'm3b-29-04': [
    ['A', c.weighing('woman', c.tomatoes3()), [24, -96]],
    ['B', P('boy', { open: true, r: [12, -106] }) + at(14, -108, path('M-11 -4 q11 18 22 0 Z', '#fff') + path('M-11 -4 L11 -4', 'none', { 'stroke-width': 3 }) + dot(-2, 2, 1) + dot(4, 1, 1)) + at(46, 0, k.apple(0, -4)), [16, -108]],
    ['C', at(-38, 0, P('man', { wear: ['apron'], r: [44, -72] })) + at(34, 0, k.table(98, 52)) + at(34, -56, k.carrot(-18, -2, 0) + k.carrot(18, -2, 0) + k.carrot(0, -14, 0)) + at(8, -76, k.carrot(0, 0, -20)), [34, -62]],
    ['D', at(42, 0, shoppingCart()) + at(-46, 0, P('girl', { l: [28, -90], r: [30, -88] })), [42, -72]],
    ['E', P('man', { wear: ['strawHat', 'apron'], l: [-24, -62], r: [28, -62] }) + at(28, -50, k.basket(k.egg(-12, -28) + k.egg(2, -30) + k.egg(15, -27))), [32, -78]],
  ],
  'm3b-30-04': [
    ['A', at(40, 0, k.counter(84, 54) + at(0, -62, rect(-30, -5, 60, 8, G2, 2) + rect(-30, -11, 60, 6, G1, 2))) + at(-34, 0, P('girl', { r: [54, -64], l: [-24, -62] })) + at(22, -66, rect(-24, -3, 48, 8, G3, 3)), [20, -66]],
    ['B', at(-30, 0, P('boy', { r: [36, -100] })) + k.table(130, 54) + at(10, -108, at(0, 0, rect(-9, -15, 18, 28, '#fff') + path('M-9 -15 l9 -9 l9 9', G2) + text(0, 3, 'MILK', 6), 1, 112)) + path('M24 -104 q8 8 6 28', 'none', { 'stroke-width': 3 }) + at(30, -54, k.cup(0, 0)), [30, -64]],
    ['D', c.sitAtTable('girl', 'boy', at(-34, -60, k.plate()) + at(34, -60, k.plate())), [-34, -108]],
    ['C', c.cook(), [30, -70]],
    ['E', c.wiping('girl'), [27, -60]],
  ],
}
