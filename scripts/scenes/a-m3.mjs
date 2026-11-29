// A코스 중3 듣기 4번 그림. 규칙은 a-m1.mjs와 같다.
import * as k from './kit.mjs'
import * as c from './common.mjs'
import * as a from './kit-a.mjs'

const { person: P, at, path, rect, circle, ellipse, line, text, tube, dot, G1, G2, G3, INK } = k

const yellowFlowers = (x) => at(x, -60, [[-12, -30], [2, -42], [14, -28]].map(([fx, fy]) => path(`M${fx} ${fy} L0 0`) + [0, 72, 144, 216, 288].map((r) => at(fx, fy, ellipse(0, -7, 4.5, 7, a.COLOR.YELLOW), 1, r)).join('') + circle(fx, fy, 4, G2)).join(''))

export default {
  'm3-01-04': [
    ['A', at(0, -60, k.windowFrame(150, 98)) + at(-44, 0, k.chair()) + at(44, 0, k.chair()), [44, -74]],
    ['B', k.sofa(160) + at(0, -96, k.picture(86, 66, k.at(0, 0, k.landscape(), 0.8))), [34, -140]],
    ['C', at(0, -80, a.wallShelf(a.plant())), [14, -122]],
    ['D', at(0, -112, a.squareClock()), [28, -130]],
    ['E', a.roundTable(120, 58) + at(0, -62, k.cup(0, 0), 1.7) + k.steam(0, -96), [14, -80]],
  ],
  'm3-02-04': [
    ['A', at(0, -76, a.wallShelf(k.at(0, 0, k.globe(), 1.1))), [20, -116]],
    ['D', a.pillow(-72, G1) + a.pillow(0, '#fff') + a.pillow(72, G2), [72, -26]],
    ['B', at(-24, 0, k.sofa(120)) + at(66, 0, a.floorLamp()), [66, -122]],
    ['C', k.door(68, 124) + at(0, -154, k.clock(26)), [20, -160]],
    ['E', at(0, -56, a.posterRocket(), 1.1), [38, -140]],
  ],
  'm3-03-04': [
    ['A', a.stove(at(-8, -73, a.fryingPan(), 1.2)), [0, -78]],
    ['D', k.table(150, 52) + ellipse(0, -62, 46, 8, 'none') + k.apple(-18, -76) + k.apple(2, -80) + k.apple(20, -74) + path('M-46 -66 L46 -66 q-8 18 -46 18 q-38 0 -46 -18 Z', G1), [24, -84]],
    ['B', at(0, -80, a.wallShelf(k.cup(-36, 0) + k.cup(0, 0) + k.cup(36, 0), 140)), [36, -96]],
    ['C', a.fridge(at(6, -62, a.calendar())), [22, -70]],
    ['E', at(-30, -62, k.windowFrame(104, 100)) + at(56, 0, a.plant(), 1.1), [58, -50]],
  ],
  'm3-04-04': [
    ['A', at(34, 0, k.door(64, 140)) + at(-38, 0, k.table(66, 44)) + at(-38, -45, k.globe(), 1.1), [-38, -92]],
    ['D', k.table(160, 58) + at(-20, -65, k.microscope(), 1.15) + text(34, -30, 'TEACHER', 11), [-14, -108]],
    ['B', k.table(120, 52) + rect(-48, -62, 96, 9, G2) + k.testTube(-28, -78) + k.testTube(0, -78) + k.testTube(28, -78) + rect(-48, -88, 96, 7, G1), [28, -94]],
    ['C', at(0, -62, a.periodic()), [52, -140]],
    ['E', k.sink() + at(0, -90, k.windowFrame(90, 66) + path('M45 -66 L68 -56 L68 12 L45 0 Z', '#fff') + path('M45 -33 L68 -22')) + path('M-62 -142 q12 4 22 -2 M-66 -120 q14 4 22 -2'), [56, -132]],
  ],
  'm3-05-04': [
    ['A', at(0, -42, k.windowFrame(180, 112)) + k.bread(-56, -46) + k.bread(0, -46) + k.bread(56, -46) + rect(-90, -46, 180, 7, G2), [56, -66]],
    ['B', k.door(66, 118) + at(0, -152, rect(-70, -18, 140, 34, '#fff', 4) + text(0, 4, 'Sun Bakery', 17)), [52, -150]],
    ['C', at(40, 0, k.door(62, 146)) + at(-36, 0, k.bicycle(), 0.9), [-36, -56]],
    ['D', a.roundTable(130, 58) + k.cup(-26, -62) + k.cup(26, -62), [26, -76]],
    ['E', at(-40, -52, k.windowFrame(100, 96)) + at(52, 0, k.tree(150), 0.8), [56, -90]],
  ],
  'm3-06-04': [
    ['A', line(-90, -184, 90, -184, { 'stroke-width': 4 }) + [-60, -20, 20, 60].map((x, i) => line(x, -142 + (i % 2) * 6, x, -130, { 'stroke-width': 1 }) + k.balloon(x, -162 + (i % 2) * 8, 34, [G2, '#fff', G1, G2][i])).join(''), [60, -156]],
    ['D', k.table(180, 52) + a.juiceBox(-34, -53) + a.juiceBox(0, -53) + a.juiceBox(34, -53), [34, -76]],
    ['B', k.table(150, 58) + at(-16, -71, k.camera(), 1.7) + text(30, -28, 'TEACHER', 11), [-16, -82]],
    ['C', k.broom(-60, -128) + at(14, 0, path('M-46 -140 L22 -128 L22 10 L-46 0 Z', G1) + circle(10, -62, 4, G3), 1), [-52, -108]],
    ['E', at(-34, -62, k.windowFrame(100, 96)) + at(54, 0, k.table(66, 46)) + at(54, -104, k.vase('tulip')), [70, -116]],
  ],
  'm3-07-04': [
    // 위에서 비스듬히 본 식탁: 쟁반(가운데), 왼쪽 밥, 오른쪽 주스, 그 옆 냅킨의 사과, 뒤 창가의 바나나
    ['D', path('M-132 -150 L432 -150 L446 2 L-146 2 Z', '#fff') + path('M-18 -124 L214 -124 L224 -28 L-28 -28 Z', G2) + at(46, -62, a.saladBowl(), 1.5) + at(150, -62, a.saladBowl(), 1.5), [150, -72], [190, -138]],
    ['D', at(268, -44, path('M-18 -52 L18 -52 L14 0 L-14 0 Z', '#fff') + path('M-17 -40 L17 -40 L14 0 L-14 0 Z', G1) + text(0, -16, 'JUICE', 9), 1.1), [268, -72], [262, -140]],
    ['D', at(-80, -50, a.riceBowl(), 1.8), [-80, -78], [-112, -128]],
    ['D', at(360, -52, a.napkin(), 1.3) + at(360, -62, k.apple(0, 0), 2), [362, -64], [400, -128]],
    ['B', at(0, -58, k.windowFrame(170, 108)) + rect(-92, -52, 184, 9, G2) + at(-40, -62, a.banana1()) + at(40, -62, a.banana1()), [36, -64]],
  ],
  'm3-08-04': [
    ['A', at(-14, 0, k.chair(), 1.4) + path('M6 -86 L28 -66') + a.priceTag(28, -66, '$5'), [-24, -90]],
    ['D', at(60, 0, a.garage()) + at(-60, 0, k.bicycle()), [-60, -66]],
    ['B', k.table(130, 52) + at(0, -54, path('M-36 -30 L36 -30 L36 0 L-36 0 Z', G1) + k.books(-32, -12, 64, 26) + path('M-36 -18 L36 -18 L36 0 L-36 0 Z', G1) + text(0, -5, 'BOOKS', 10)), [28, -80]],
    ['E', at(-22, -34, a.teddy()) + at(22, -34, a.teddy()) + at(0, -2, k.basket(), 1.7), [26, -64]],
    ['C', line(-80, 0, 80, 0) + at(0, 0, a.mirror(), 1.2), [34, -90]],
  ],
  'm3-09-04': [
    ['D', a.stage(at(0, -40, P('man', { l: [-2, -96], r: [20, -66] }) + at(4, -66, a.saxophone(), 1.1)), 180) + k.note(52, -156) + k.note(-56, -140), [28, -94]],
    ['A', at(0, -148, k.parasol(58)) + at(0, 0, P('girl', { pose: 'sit', r: [14, -92] })) + at(18, -90, k.iceCream()), [20, -92]],
    ['B', k.bench(160) + [-58, 58].map((x, i) => path(`M${x} -58 q${i ? 8 : -8} -30 ${i ? 4 : -4} -50`) + k.balloon(x + (i ? 4 : -4), -128, 0, [G2, '#fff'][i])).join(''), [62, -130]],
    ['E', at(0, 0, k.sittingDog(), 1.4) + at(-16, -52, path('M-22 -6 q22 14 42 0 l2 8 q-20 14 -46 2 Z M8 4 l6 24 l12 -4 l-8 -22 Z', a.COLOR.RED)) + a.tag(40, -30, 'RED'), [-16, -54]],
    ['C', at(40, 0, k.fountain()) + at(-52, 0, P('woman', { l: [18, -108], r: [42, -108] })) + at(-22, -114, k.camera(), 1.1) + path('M-2 -124 l12 -8 M0 -114 l16 0'), [-22, -114]],
  ],
  'm3-10-04': [
    ['A', at(0, 0, k.shelves(100, 140)) + at(0, -140, k.globe(), 0.9), [16, -170]],
    ['D', at(-62, -8, P('boy', { pose: 'sit' }), 0.86) + at(0, -22, P('girl', { pose: 'sit' }), 0.86) + at(62, -8, P('girl', { pose: 'sit' }), 0.86) + at(0, 0, a.roundTable(210, 52)), [62, -80]],
    ['B', at(0, 0, P('woman', { wear: ['glasses'], l: [-22, -66], r: [30, -86] })) + k.counter(136, 56) + at(-24, -67, k.openBook(36)) + at(30, -92, rect(-5, -14, 10, 16, G3, 3) + rect(-11, 2, 22, 9, INK, 2)), [30, -86]],
    ['C', at(0, -92, k.board(140, 66, ['QUIET', 'PLEASE'], '#fff', 17)), [56, -144]],
    ['E', at(-40, -62, k.windowFrame(104, 100)) + at(34, 0, k.table(110, 52)) + at(34, -60, k.laptop(), 1.15), [40, -86]],
  ],
  'm3-11-04': [
    ['A', k.table(130, 54) + a.paint(at(0, -62, k.basket(a.paint(k.apple(-14, -28) + k.apple(2, -32) + k.apple(16, -27), a.COLOR.RED)), 1.15), '#eeeeee', ['#eeeeee']) + a.tag(0, -32, 'RED'), [22, -92]],
    ['B', at(0, 0, P('woman', { wear: ['apron'], r: [30, -78] })) + k.counter(130, 54) + a.honeyJar(-40, -62) + a.honeyJar(38, -62), [10, -128]],
    ['D', at(-44, 0, P('boy', { l: [-8, -60], r: [8, -60] })) + at(56, 0, P('boy', { l: [-8, -60], r: [8, -60] })) + yellowFlowers(-44) + yellowFlowers(56) + a.tag(6, -34, 'YELLOW'), [58, -98]],
    ['E', k.table(170, 72) + at(0, -2, k.sleepingDog(), 0.8) + k.zzz(18, -36), [-20, -20]],
    ['C', at(0, -112, k.banner(150, 'FRESH TODAY')), [-62, -118]],
  ],
  'm3-12-04': [
    ['A', k.table(100, 52) + at(0, -59, k.microscope(), 1.15), [12, -100]],
    ['B', k.table(120, 52) + rect(-48, -62, 96, 9, G2) + k.testTube(-28, -78) + k.testTube(0, -78) + k.testTube(28, -78) + rect(-48, -88, 96, 7, G1), [28, -94]],
    ['C', P('boy', { wear: ['goggles', 'labCoat'] }), [20, -128]],
    ['D', k.door(80, 158) + at(0, -96, a.safetyPoster()), [24, -112]],
    ['E', at(-44, 0, k.sink()) + at(60, 0, k.counter(70, 56)) + at(60, -64, k.scale()), [60, -94]],
  ],
  'm3-13-04': [
    ['D', a.stage(at(0, -40, P('woman', { l: [-30, -100], r: [20, -90] }) + at(-24, -100, k.violin(), 1.15) + line(-40, -118, 26, -86, { 'stroke-width': 2.5 })), 190) + k.note(54, -150) + k.note(-76, -150), [-30, -140]],
    ['A', a.stage(at(0, -40, a.grandPiano(), 0.95), 190), [30, -100]],
    ['B', [-52, 0, 52].map((x, i) => at(x, 16, P(['man', 'woman', 'boy'][i], { l: [-6, -76], r: [6, -76] }), 0.92)).join('') + [-52, 0, 52].map((x) => path(`M${x - 18} -74 l-8 -6 M${x + 18} -74 l8 -6 M${x} -88 l0 -6`)).join('') + rect(-84, -22, 168, 26, G2) + text(0, -5, 'FRONT ROW', 11), [52, -62]],
    ['E', P('girl', { r: [34, -90] }) + at(40, -96, a.ticketStub(), 1.2), [42, -98]],
    ['C', line(-90, -186, 90, -186, { 'stroke-width': 4 }) + at(0, -164, a.spotlight()), [24, -152]],
  ],
  'm3-14-04': [
    ['A', a.paint(at(-34, -8, k.tent(), 0.78), a.COLOR.GREEN, ['#eeeeee']) + at(56, 0, a.lake(84, 34)) + a.tag(-34, -100, 'GREEN'), [-34, -60]],
    ['B', k.campfire().replace(/^/, '') + line(-34, 4, -20, -56, { 'stroke-width': 4 }) + line(34, 4, 20, -56, { 'stroke-width': 4 }) + line(-24, -54, 24, -54, { 'stroke-width': 4 }) + at(0, -54, k.pot(), 0.7), [18, -72]],
    ['D', at(-90, 0, a.campChair()) + at(-34, 0, a.campChair()) + at(66, 0, k.tent(), 0.9), [-34, -56]],
    ['E', a.grass(-60) + a.grass(60) + a.paint(at(0, 0, k.backpack(), 1.5), a.COLOR.BLUE) + a.tag(0, -84, 'BLUE'), [20, -52]],
    ['C', at(-52, -26, a.pine(150)) + at(2, -26, a.pine(168)) + at(56, -26, a.pine(146)) + a.lake(180, 34), [56, -140]],
  ],
  'm3-15-04': [
    ['A', at(0, 0, P('woman', { wear: ['strawHat'], r: [30, -80] })) + k.counter(150, 54) + a.hat(-46, -62) + a.hat(44, -62), [44, -72]],
    ['D', at(-52, 0, P('boy', { r: [50, -70] })) + at(40, 0, k.table(110, 52)) + a.coin(18, -61, '10') + a.coin(40, -61, '50') + a.coin(62, -61, '100') + a.coin(30, -74, '5') + at(-2, -72, a.coin(0, 0, '1')), [40, -64]],
    ['B', at(-14, 0, k.chair(), 1.4) + path('M6 -86 L28 -66') + a.priceTag(28, -66, '$8'), [-24, -90]],
    ['E', k.table(210, 78) + at(-44, 0, k.sittingDog(), 0.85) + at(52, 0, k.sittingDog(), 0.85), [48, -56]],
    ['C', c.guitarist(), [10, -64]],
  ],
  'm3-16-04': [
    ['A', at(40, 0, a.ticketMachine()) + at(-40, 0, P('woman', { r: [54, -76] })) + at(14, -80, k.card()), [14, -82]],
    ['D', c.timetable('boy', 'TRAINS'), [38, -128]],
    ['E', at(-30, 0, P('man', { r: [34, -64] })) + at(40, 0, k.suitcase(), 1.5), [40, -56]],
    ['B', at(0, -190, a.hungSign('PLATFORM 2', 130)) + at(0, -112, k.clock(32)), [26, -122]],
    ['C', at(-38, 0, P('man', { l: [-26, -52] })) + at(42, 0, k.sittingDog()), [40, -62]],
  ],
  'm3-17-04': [
    ['A', at(0, 0, P('man', { wear: ['apron'], l: [-30, -78], r: [12, -82] })) + k.counter(160, 56) + at(46, -64, rect(-26, -54, 52, 54, G2, 4) + rect(-18, -46, 36, 12, '#fff') + rect(-10, -28, 20, 6, G3) + k.cup(0, 0)) + at(16, -86, k.cup(0, 8), 1.1) + k.steam(16, -104), [46, -104]],
    ['D', at(-56, 0, P('woman', { pose: 'sit', r: [26, -64] })) + at(56, 0, P('woman', { pose: 'sit', l: [-26, -64] })) + a.roundTable(130, 54) + at(0, -58, k.cake(1), 0.6), [14, -76]],
    ['B', k.counter(150, 60) + at(0, -68, k.laptop(), 1.2), [22, -92]],
    ['C', at(0, -62, a.chalkMenu()), [50, -140]],
    ['E', at(-30, -62, k.windowFrame(104, 100)) + at(56, 0, a.plant(), 1.4), [58, -62]],
  ],
  'm3-18-04': [
    ['A', P('woman', { r: [28, -80] }) + k.umbrellaHeld(28, -80, a.COLOR.RED) + a.tag(62, -116, 'RED'), [50, -138]],
    ['D', at(-30, 0, P('boy')) + at(30, 0, P('boy')) + path('M-62 -104 q4 -66 62 -66 q58 0 62 66 l12 56 q-40 14 -74 2 q-34 12 -74 -2 Z M-48 -128 q0 -22 18 -22 q18 0 18 22 q-4 -8 -18 -8 q-14 0 -18 8 Z', 'none') + path('M-52 -102 q52 -20 104 0 l10 52 q-62 18 -124 0 Z', G1) + path('M0 -112 L0 -44') + at(-30, 0, text(0, 0, '', 8)), [44, -76]],
    ['B', a.shelter(k.bench(120)), [20, -40]],
    ['C', at(10, 0, a.truck(), 0.9), [30, -72]],
    ['E', a.signPost('BUS STOP', 100) + at(0, -150, a.sittingCat(), 0.55), [4, -166]],
  ],
  'm3-19-04': [
    ['A', P('girl', { r: [28, -80] }) + k.umbrellaHeld(28, -80), [54, -132]],
    ['B', c.mapReader('boy'), [30, -84]],
    ['D', a.shelter(k.bench(120)), [20, -40]],
    ['C', at(10, 0, k.bus(), 0.9) + path('M-92 -86 l-6 0 M-96 -60 l-10 0 M-92 -36 l-6 0'), [-20, -92]],
    ['E', at(-30, 0, P('man', { wear: ['cap'] })) + at(56, 0, k.bench(90)), [-20, -142]],
  ],
  'm3-20-04': [
    ['A', P('girl', { l: [-26, -62], r: [26, -62] }) + at(0, -62, a.booksFlat(5), 1.1), [26, -94]],
    ['D', c.laptopUser('boy'), [22, -76]],
    ['B', at(0, -118, k.clock(36)), [28, -130]],
    ['C', at(40, 0, k.door(60, 142)) + at(-40, -74, k.board(88, 60, ['QUIET'], '#fff', 18)), [-40, -128]],
    ['E', at(-30, -62, k.windowFrame(104, 100)) + at(56, 0, a.plant(), 1.4), [58, -62]],
  ],
  'm3-21-04': [
    ['A', c.ticketBooth('TICKETS'), [36, -128]],
    ['D', c.benchSit('boy', at(22, -94, k.sandwich(), 1.1) + circle(28, -84, 5.5), { w: 140, r: [30, -84], l: [-10, -46] }), [24, -96]],
    ['E', at(-30, 0, P('man', { r: [34, -64] })) + at(36, 0, k.suitcase(), 1.2), [36, -46]],
    ['B', at(0, -64, k.rows(130, 108, 'TIMETABLE', 5)), [48, -140]],
    ['C', k.train() + line(-96, 8, 96, 8, { 'stroke-width': 5 }), [40, -80]],
  ],
}
