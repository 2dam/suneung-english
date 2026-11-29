// A코스 중2 듣기 4번 그림. 규칙은 a-m1.mjs와 같다.
import * as k from './kit.mjs'
import * as c from './common.mjs'
import * as a from './kit-a.mjs'

const { person: P, at, path, rect, circle, ellipse, line, text, tube, dot, G1, G2, G3, INK } = k

const roomWalls = () => path('M4 4 L78 34 L78 198 L4 232 Z', G1) + path('M596 4 L522 34 L522 198 L596 232 Z', G1) + line(78, 34, 522, 34, { stroke: G3 })

export default {
  'm2-01-04': [
    ['D', a.blanket(), [-40, -12]],
    ['A', at(-30, -52, k.sandwich(), 1.5) + at(32, -52, k.sandwich(), 1.5) + path('M-66 -30 L66 -30 L52 4 L-52 4 Z', G1) + path('M-62 -18 L62 -18 M-56 -6 L56 -6 M-30 -30 L-24 4 M0 -30 L0 4 M30 -30 L24 4'), [32, -56]],
    ['B', at(-34, 0, P('boy', { r: [32, -94] })) + k.kite(54, -142, 0, -94), [54, -142]],
    ['C', P('girl', { wear: ['strawHat'] }) + path('M-22 -136 q22 -28 44 0 Z', a.COLOR.YELLOW) + ellipse(0, -136, 34, 6, a.COLOR.YELLOW) + a.tag(52, -156, 'YELLOW'), [22, -146]],
    ['E', at(0, 0, path('M-62 -40 L62 -40 L54 6 L-54 6 Z', G1)) + path('M-30 -40 q0 -30 30 -30 q30 0 30 30') + a.juiceBottle(-30, -26) + a.juiceBottle(0, -26) + a.juiceBottle(30, -26), [30, -56]],
  ],
  'm2-02-04': [
    ['A', k.swing(P('boy', { pose: 'sit', l: [-24, -80], r: [24, -80] })), [12, -128]],
    ['D', k.seesaw('') + at(-62, -20, P('girl', { pose: 'sit', l: [4, -52], r: [20, -52] }), 0.6) + at(60, -2, P('girl', { pose: 'sit', l: [-20, -52], r: [-4, -52] }), 0.6), [60, -56]],
    ['B', at(-40, 0, k.tree(184)) + at(34, 0, k.sleepingDog()) + k.zzz(2, -46), [20, -28]],
    ['C', at(26, 0, a.cart(), 0.88) + at(-52, 0, P('man', { wear: ['cap', 'apron'], r: [32, -90] })) + at(-18, -98, k.iceCream()), [-18, -112]],
    ['E', P('boy', { r: [30, -88] }) + k.balloon(52, -150, 44, a.COLOR.RED) + a.tag(54, -112, 'RED'), [52, -162]],
  ],
  'm2-03-04': [
    ['A', k.table(130, 54) + at(0, -62, k.basket(k.apple(-14, -28) + k.apple(2, -32) + k.apple(16, -27)), 1.15), [22, -92]],
    ['B', k.table(130, 54) + at(0, -56, a.starCap()), [16, -84]],
    ['C', k.table(110, 54) + a.candle(-22, -55) + a.candle(22, -55), [22, -84]],
    ['D', at(0, 0, a.scarfShown(), 1.1), [20, -62]],
    ['E', P('man', { l: [-2, -96], r: [20, -66] }) + at(4, -66, a.saxophone(), 1.15) + k.note(52, -124) + k.note(-56, -108), [30, -52]],
  ],
  'm2-04-04': [
    ['D', at(0, 0, k.bench(180)) + at(-46, -26, k.backpack()) + at(46, -26, k.backpack()), [46, -58]],
    ['E', at(-10, 0, line(0, 0, 0, -150, { 'stroke-width': 6 }) + rect(-34, -176, 68, 28, '#fff', 4) + text(0, -157, 'BUS STOP', 11)) + path('M24 -150 q10 0 10 8 l0 16') + at(24, -126, path('M0 0 q-16 26 -10 74 l20 0 q6 -48 -10 -74 Z', G2) + path('M0 0 L0 74 M0 74 l0 9')), [30, -90]],
    ['A', at(18, 0, k.bus(), 0.76) + path('M-58 -72 l-22 0 M-60 -50 l-26 0 M-58 -28 l-22 0'), [-10, -84]],
    ['B', at(0, -118, a.clockAt(7)), [30, -134]],
    ['C', a.shelter(at(0, -2, a.sittingCat(), 0.8)), [8, -46]],
  ],
  'm2-05-04': [
    ['A', a.stove(at(-8, -73, a.fryingPan(), 1.2)), [0, -78]],
    ['D', k.table(150, 52) + at(0, -66, ellipse(0, -2, 46, 6, 'none') + k.apple(-27, -10) + k.apple(-9, -12) + k.apple(9, -12) + k.apple(27, -10)) + path('M-52 -68 L52 -68 q-8 18 -52 18 q-44 0 -52 -18 Z', G1), [26, -82]],
    ['B', at(-34, 0, k.sink()) + at(52, 0, k.counter(52, 58)) + at(52, -66, a.timer()), [52, -92]],
    ['C', k.table(130, 54) + a.milkGlass(-28, -55) + a.milkGlass(28, -55), [28, -80]],
    ['E', k.table(150, 52) + at(0, -56, a.cuttingBoard(a.spoon(0, -12, -8)), 1.35), [16, -76]],
  ],
  'm2-06-04': [
    ['A', at(-44, -90, k.parasol(46)) + at(46, -90, k.parasol(46)), [46, -118]],
    ['D', at(-24, 0, P('boy', { r: [38, -78] })) + at(34, 0, a.surfStand()), [34, -108]],
    ['B', at(0, -48, k.water(180, 30)) + at(-52, -8, k.shell(0, 0), 1.9) + at(0, -8, k.shell(0, 0), 1.9) + at(52, -8, k.shell(0, 0), 1.9), [52, -34]],
    ['E', path('M-70 -16 L56 -16 L76 6 L-50 6 Z', G1) + path('M-58 -10 L58 -10 M-50 0 L66 0') + at(0, -32, k.watermelon(), 1.1), [18, -44]],
    ['C', at(8, 0, k.runningDog()) + at(0, 8, path('M-92 -6 q10 -6 20 0 t20 0 M30 -2 q10 -6 20 0 t20 0')), [22, -44]],
  ],
  'm2-07-04': [
    ['A', at(0, -4, k.basket(k.apple(-19, -26) + k.apple(-7, -36) + k.apple(8, -36) + k.apple(20, -26) + k.apple(0, -24)), 1.5), [26, -62]],
    ['D', k.table(180, 54) + at(40, -55, k.scale()) + a.paint(at(-40, -56, k.carrot(-6, -6, -6) + k.carrot(6, -16, 8) + k.carrot(-2, -26, -2), 1.2), a.COLOR.ORANGE) + a.tag(-40, -102, 'ORANGE'), [-40, -76]],
    ['B', k.table(140, 50) + at(0, -50, path('M-60 -14 L60 -14 L52 2 L-52 2 Z', '#fff') + [-40, -18, 6, 30, 46].map((x) => rect(x - 8, -24, 14, 12, G1, 3)).join('')) + k.fish(0, -84, 2.2), [24, -90]],
    ['E', k.table(170, 72) + at(0, -4, k.basket(), 1.1), [18, -20]],
    ['C', P('man', { wear: ['cap', 'apron'] }) + path('M-19 -134 q0 -18 19 -18 q19 0 19 18 Z', a.COLOR.RED) + path('M12 -134 q18 -3 22 3 l-22 1 Z', a.COLOR.RED) + a.tag(44, -154, 'RED') + k.counter(110, 52), [10, -142]],
  ],
  'm2-08-04': [
    ['A', at(46, 0, k.tree(182)) + at(-28, 0, a.slide(), 0.9), [-30, -80]],
    ['D', k.swing('') + at(-34, -8, P('boy', { pose: 'sit', l: [-18, -76], r: [18, -76] }), 0.62) + at(34, -8, P('girl', { pose: 'sit', l: [-18, -76], r: [18, -76] }), 0.62), [34, -70]],
    ['B', a.benchOver(at(0, -22, k.ball(21))), [14, -24]],
    ['C', P('boy', { pose: 'walk', shirt: a.COLOR.YELLOW, l: [-34, -78], r: [32, -66] }) + path('M-48 -92 l-18 0 M-46 -70 l-22 0 M-48 -48 l-18 0') + a.tag(48, -96, 'YELLOW'), [12, -76]],
    ['E', at(-56, 0, P('woman', { r: [30, -62] })) + at(52, 0, k.sittingDog()) + path('M-26 -62 Q6 -20 40 -40'), [44, -62]],
  ],
  'm2-09-04': {
    bg: roomWalls,
    items: [
      ['B', k.door(68, 124) + at(0, -154, k.clock(26)), [20, -160]],
      ['D', k.table(150, 58) + at(36, -59, a.plant()) + rect(-52, -66, 40, 8, '#fff') + text(0, -30, "TEACHER", 13), [36, -94]],
      ['A', path('M-90 -164 L-30 -146 L-30 -62 L-90 -42 Z', '#fff') + path('M-84 -144 q16 -4 20 10 q-4 14 -14 8 Z M-70 -108 q20 4 12 26 q-10 14 -16 -4 Z M-52 -134 q16 4 14 18 q-12 6 -14 -6 Z M-50 -96 q12 0 12 12 q-8 8 -14 0 Z', G2) + text(-58, -62, 'MAP', 14), [-56, -112], [4, -150]],
      ['C', at(0, -92, a.wallShelf(a.booksRow(3))), [22, -112]],
      ['E', a.chairOver(at(0, -2, k.backpack(), 0.95)), [0, -22]],
    ],
  },
  'm2-10-04': [
    ['A', at(0, -54, k.picture(164, 118, at(0, 0, k.landscape(), 1.5))), [52, -130]],
    ['B', at(36, 0, k.door(70, 150)) + at(36, -164, text(0, 0, 'ENTRANCE', 12)) + at(-46, 0, k.statue()), [-46, -98]],
    ['D', at(-24, 0, P('girl', { l: [-20, -66], r: [26, -70] })) + at(36, 0, P('boy', { l: [-26, -70], r: [20, -66] })) + at(6, -70, path('M-38 -20 L-14 -26 L12 -18 L38 -24 L38 18 L12 24 L-14 16 L-38 22 Z', '#fff') + path('M-14 -26 L-14 16 M12 -18 L12 24') + text(0, 4, 'MAP', 9)), [30, -84]],
    ['E', P('man', { wear: ['headphones'] }) + path('M-22 -118 q-8 30 4 50') + at(-18, -62, rect(-8, -10, 16, 22, G2, 3)), [26, -128]],
    ['C', at(-30, -66, k.windowFrame(100, 92)) + at(24, 0, k.bench(130)), [60, -38]],
  ],
  'm2-11-04': [
    ['A', at(-30, 0, a.pine(184)) + at(18, 0, k.tent(), 0.82), [20, -50]],
    ['D', at(-90, 0, a.campChair()) + at(0, 0, k.campfire()) + at(90, 0, a.campChair()), [90, -56]],
    ['B', k.table(110, 52) + at(0, -53, a.lantern(), 1.3), [14, -96]],
    ['C', c.fisher('boy'), [-62, -128]],
    ['E', a.grass(-60) + a.grass(60) + at(0, 0, k.backpack(), 1.5), [20, -52]],
  ],
  'm2-12-04': [
    ['A', at(0, 0, a.gate(96, 104, 'ENTRANCE')) + [-48, -16, 16, 48].map((x, i) => k.balloon(x, -162 + (i % 2) * 6, 8, [G2, '#fff', G1, G2][i])).join(''), [48, -158]],
    ['D', k.table(180, 52) + rect(-72, -62, 144, 10, G2, 3) + a.cupcake(-48, -62) + a.cupcake(0, -62) + a.cupcake(48, -62), [48, -82]],
    ['E', a.booth('FACE PAINTING', at(-30, 0, P('girl', { r: [48, -112] }), 0.84) + at(34, 0, P('boy'), 0.76) + at(16, -94, k.brush(0, 0, 100))), [-60, -150]],
    ['B', P('boy', { wear: ['apron'] }), [14, -70]],
    ['C', k.table(130, 52) + at(0, -62, k.board(96, 76, ['PRICES', 'Cake $2', 'Juice $1'], '#fff', 12)), [40, -128]],
  ],
  'm2-13-04': [
    ['A', a.baguette(-24, -16) + a.baguette(0, 0) + a.baguette(24, 16) + at(0, -6, k.basket(), 1.5), [26, -90]],
    ['D', k.table(190, 52) + ellipse(0, -58, 86, 10, '#fff') + [-62, -31, 0, 31, 62].map((x) => a.donut(x, -64)).join(''), [62, -70]],
    ['B', P('man', { shirt: '#fff', wear: ['chefHat', 'apron'], l: [-34, -78], r: [34, -78] }) + at(0, -80, rect(-46, -3, 92, 7, G3) + k.bread(-22, -3) + k.roll(14, -10) + k.roll(34, -10)), [40, -82]],
    ['E', k.table(150, 52) + at(0, -62, path('M-44 -34 L44 -34 L44 -2 L-44 -2 Z', G3, {}) + path('M-44 -24 q8 10 15 0 q8 10 15 0 q8 10 14 0 q8 10 15 0 q8 10 15 0 q7 9 14 0', 'none', { stroke: '#fff' }) + ellipse(0, 0, 54, 8, G2) + [-28, -9, 9, 28].map((x) => rect(x - 2.5, -56, 5, 22, '#fff') + path(`M${x} -68 q-5 8 0 11 q5 -3 0 -11 Z`, G1)).join('')) + text(0, -76 + 52, 'CHOCOLATE', 11), [40, -90]],
    ['C', k.counter(130, 58) + at(0, -66, a.register()), [28, -108]],
  ],
  'm2-14-04': [
    ['A', at(0, -118, k.clock(36)), [28, -130]],
    ['D', k.table(160, 52) + at(-19, -86, ellipse(0, 0, 15, 20)) + at(19, -86, ellipse(0, 0, 15, 20)) + path('M-52 -80 L52 -80 q-8 28 -52 28 q-44 0 -52 -28 Z', G2), [19, -92]],
    ['B', k.table(140, 66) + at(0, -2, k.sleepingCat(), 0.9) + k.zzz(26, -34), [-18, -22]],
    ['C', a.stove(at(0, -68, k.pot()) + k.steam(0, -116)), [22, -92]],
    ['E', k.table(130, 52) + at(0, -110, k.vase('rose')), [24, -128]],
  ],
  'm2-15-04': [
    ['A', k.table(110, 58) + at(0, -58, k.globe(), 1.2), [16, -112]],
    ['B', at(0, -62, a.solar()), [48, -140]],
    ['D', at(-58, 0, P('girl', { pose: 'sit', l: [-22, -62], r: [22, -62] })) + at(58, 0, P('boy', { pose: 'sit', l: [-22, -62], r: [22, -62] })) + k.table(200, 54) + at(-58, -72, k.openBook(44)) + at(58, -72, k.openBook(44)), [58, -70]],
    ['C', at(0, -112, a.clockAt(3)), [34, -130]],
    ['E', at(-30, -62, k.windowFrame(104, 100)) + at(56, 0, a.plant(), 1.4), [58, -62]],
  ],
  'm2-16-04': [
    ['D', P('girl', { pose: 'walk', pants: true, l: [-34, -66], r: [38, -86] }) + at(40, -90, rect(-4, -16, 9, 36, G2, 4), 1, 40) + path('M-48 -92 l-18 0 M-46 -70 l-22 0 M-48 -48 l-18 0'), [42, -92]],
    ['A', at(18, 0, a.finishLine()) + at(-56, 0, P('boy'), 0.92), [-56, -116]],
    ['B', at(0, -112, a.starBanner()), [-36, -128]],
    ['E', at(-90, 0, P('man', { r: [34, -66] })) + at(90, 0, P('woman', { l: [-34, -66] })) + line(-56, -66, 56, -66, { 'stroke-width': 6, stroke: G3 }) + path('M-4 -66 l0 22 l16 -7 l-16 -7', G2), [24, -68]],
    ['C', at(-38, 0, P('boy', { r: [26, -122] })) + at(2, -138, k.bottle(0, 0), 1.1, -118) + at(46, 0, P('girl', { l: [-6, -80], r: [30, -122] })) + at(86, -138, k.bottle(0, 0), 1.1, -118) + k.drops(-16, -108) + k.drops(60, -108), [20, -132]],
  ],
  'm2-17-04': [
    ['A', at(-6, 0, P('boy', { pose: 'sit', r: [36, -20], l: [-14, -40] })) + a.leavesPile(38) + a.leavesPile(-46) + at(36, -24, path('M0 -7 q9 3 0 14 q-9 -11 0 -14 Z', G2)), [38, -22]],
    ['D', c.benchSit('oldman', '', { w: 150, wear: ['glasses'], l: [-10, -46], r: [10, -46] }), [14, -90]],
    ['B', at(0, 0, k.tree(186)) + at(-40, -112, k.squirrel()) + at(42, -128, k.squirrel()), [42, -148]],
    ['E', k.bicycle() + at(-8, -22, P('girl', { pose: 'walk', pants: true, l: [44, -76], r: [46, -72] }), 0.8), [-10, -112]],
    ['C', k.fountain() + a.leavesPile(-68) + a.leavesPile(68), [14, -72]],
  ],
  'm2-18-04': [
    ['A', k.table(100, 52) + at(0, -59, k.microscope(), 1.15), [12, -100]],
    ['D', k.table(150, 52) + rect(-50, -62, 100, 9, G2) + k.testTube(-30, -78) + k.testTube(0, -78) + k.testTube(30, -78) + rect(-50, -88, 100, 7, G1), [30, -94]],
    ['B', P('boy', { wear: ['goggles'] }), [20, -128]],
    ['C', at(0, -62, a.periodic()), [52, -140]],
    ['E', P('girl', { wear: ['gloves'], l: [-36, -92], r: [36, -92] }), [36, -94]],
  ],
  'm2-19-04': [
    ['A', at(0, 0, k.bucket(a.paint(at(0, -52, k.bunch('rose', 5, 44)), a.COLOR.RED)), 1.2) + a.tag(0, -22, 'RED'), [28, -76]],
    ['D', P('girl', { closed: true, r: [14, -100] }) + at(20, -112, k.flower(0, 0, 'tulip', 30), 1.2), [22, -116]],
    ['B', at(0, -74, k.board(116, 78, ['PRICES', 'Rose $2', 'Tulip $1'], '#fff', 13)), [44, -130]],
    ['E', P('man', { l: [-8, -66], r: [16, -66] }) + at(6, -62, a.bouquet(), 1.05), [24, -108]],
    ['C', k.counter(150, 60) + at(0, -76, k.sleepingCat(), 0.85) + k.zzz(24, -100), [-18, -92]],
  ],
  'm2-20-04': [
    ['A', c.guitarist('boy'), [10, -64]],
    ['D', at(20, 0, P('girl', { l: [-24, -68], r: [24, -68] })) + at(20, 0, k.counter(150, 58, 'COOKIES')) + at(20, -68, [-44, -16, 14, 42].map((x) => circle(x, -2, 9, G2) + dot(x - 3, -4, 1.4) + dot(x + 3, 0, 1.4)).join('')), [62, -72]],
    ['B', at(0, -118, k.banner(150, 'FESTIVAL')), [-60, -122]],
    ['C', at(30, 0, k.door(66, 146)) + [-52, -24].map((x, i) => line(x, -8, x, -88 - i * 22, { 'stroke-width': 1.5 }) + k.balloon(x, -112 - i * 22, 2, [G2, '#fff'][i])).join('') + rect(-62, -8, 48, 8, G3), [-24, -134]],
    ['E', at(-44, 0, P('boy') + a.bigMask()) + at(44, 0, P('girl') + a.bigMask()), [44, -128]],
  ],
  'm2-21-04': [
    ['A', at(-18, -48, k.board(132, 104, [], G3)) + at(-18, -48, text(-6, -74, 'A B C', 18)) + at(60, 0, P('woman', { wear: ['glasses'], l: [-52, -100] })) + at(6, -102, rect(-6, -3, 14, 6, '#fff')), [60, -128]],
    ['D', at(0, 0, P('boy', { pose: 'sit', r: [30, -164], l: [-14, -60] })) + k.table(100, 56), [30, -162]],
    ['B', k.table(110, 58) + at(0, -58, k.globe(), 1.2), [16, -112]],
    ['E', P('girl', { wear: ['glasses'] }), [12, -126]],
    ['C', k.door(68, 124) + at(0, -154, k.clock(26)), [20, -160]],
  ],
}
