// A코스 중1 듣기 4번 그림. items는 [칸, 그림, 지시선 끝점, 번호표 위치?] 순서이며 번호 ①~⑤와 같다.
// 정답 항목은 대본이 아니라 그림 설명(picture.items[].label)대로 그린다. 개수와 위치를 설명과 똑같이 맞춘다.
import * as k from './kit.mjs'
import * as c from './common.mjs'
import * as a from './kit-a.mjs'

const { person: P, at, path, rect, circle, ellipse, line, text, tube, dot, G1, G2, G3, INK } = k

export default {
  'm1-01-04': [
    ['A', at(0, -118, k.clock(34)), [26, -130]],
    ['D', at(-20, 0, k.table(180, 62)) + at(-70, -62, a.plant(), 0.9), [-68, -96]],
    ['D', at(16, -62, a.booksRow(3), 1.15), [20, -96], [132, -140]],
    ['E', a.bed(1) + at(40, -58, a.teddy()), [40, -66]],
    ['C', a.chairOver(a.paint(at(-2, -2, k.backpack(), 0.95), a.COLOR.BLUE)) + a.tag(68, -30, 'BLUE'), [0, -22]],
  ],
  'm1-02-04': [
    ['A', k.table(160, 52) + a.paint(at(0, -72, [-44, 0, 44].map((x) => at(x, 0, k.apple(0, 0), 1.7)).join('')), a.COLOR.RED) + a.tag(0, -104, 'RED'), [44, -72]],
    ['B', k.table(110, 52) + at(0, -56, a.bananaBunch(), 1.3), [14, -76]],
    ['C', k.table(130, 46) + at(0, -73, k.watermelon(), 1.25), [24, -80]],
    ['D', k.table(180, 52) + at(-42, -54, a.grapes(), 1.35) + at(42, -54, a.grapes(), 1.35), [-42, -86]],
    ['E', at(0, 0, [-39, -13, 13, 39].map((x) => circle(x, -46, 12.5, G1) + dot(x, -54, 1.5) + path(`M${x} -58 q4 -6 10 -4`)).join('') + path('M-58 -36 L58 -36 L46 4 L-46 4 Z', G2) + path('M-54 -23 L54 -23 M-50 -10 L50 -10 M-28 -36 L-23 4 M0 -36 L0 4 M28 -36 L23 4')), [40, -52]],
  ],
  'm1-03-04': [
    ['D', at(-50, 0, k.backpack(), 1.35) + at(46, 0, k.backpack(), 1.35) + path('M-120 6 L120 6'), [-50, -46]],
    ['A', at(0, -66, a.board(path('M-52 -26 q22 -14 40 -2 q4 14 -14 18 q-4 14 -18 6 q-16 -6 -8 -22 Z M8 -18 q30 -12 46 6 q0 18 -24 16 q-10 20 -20 6 q-12 -14 -2 -28 Z M-30 14 q14 -4 12 12 q-8 14 -14 2 Z', G2) + text(0, 40, 'MAP', 11))), [50, -104]],
    ['B', at(0, -66, a.board(a.drawing())), [52, -90]],
    ['C', k.door(68, 124) + at(0, -154, k.clock(26)), [20, -160]],
    ['E', at(0, -62, k.windowFrame(150, 100)) + at(0, 0, k.table(190, 56)) + at(-60, -57, a.plant()) + at(0, -57, a.plant()) + at(60, -57, a.plant()), [60, -100]],
  ],
  'm1-04-04': [
    ['A', at(-52, -18, k.tree(160), 0.9) + at(46, -18, k.tree(160), 0.9) + a.lake(180, 32), [46, -112]],
    ['B', at(-34, 0, P('boy', { r: [32, -94] })) + at(52, -138, path('M0 30 Q-30 60 -52 44', 'none') + path('M0 -30 L24 0 L0 28 L-24 0 Z', a.COLOR.RED) + path('M0 -30 L0 28 M-24 0 L24 0')) + line(-2, -94, 52, -110) + a.tag(54, -92, 'RED'), [52, -150]],
    ['D', a.benchOver(at(0, 0, k.sleepingDog(), 0.95)), [-30, -22]],
    ['E', at(30, -6, k.fence(200, 70)) + at(-20, 0, k.bicycle()), [-20, -66]],
    ['C', a.paint(a.cart(), a.COLOR.BLUE, ['#cfcfcf', '#eeeeee']) + a.tag(56, -88, 'BLUE'), [30, -50]],
  ],
  'm1-05-04': [
    ['A', k.table(120, 52) + at(0, -62, k.cake(5)), [30, -96]],
    ['B', [-46, 0, 46].map((x, i) => at(x, -122 + (i % 2) * 18, k.balloon(0, 0, 38, [G2, '#fff', G1][i])) + rect(x - 8, -147 + (i % 2) * 18, 16, 7, G3)).join(''), [46, -122]],
    ['D', k.table(170, 82) + at(0, 0, k.gift(), 0.95), [-14, -30]],
    ['E', at(-96, 0, k.chair()) + at(96, 0, at(0, 0, k.chair())) + at(-46, 0, k.chair()) + at(46, 0, k.chair()) + at(0, 0, k.table(130, 62)), [46, -76]],
    ['C', at(0, -88, a.wallShelf(at(0, -13, k.camera(), 1.5))), [18, -104]],
  ],
  'm1-06-04': [
    ['D', k.table(200, 56) + [-69, -23, 23, 69].map((x, i) => at(x, -57, rect(-12, -36, 24, 36, [G2, '#fff', G1, G3][i], 2) + line(-6, -36, -6, 0))).join(''), [24, -78]],
    ['A', at(-32, -62, k.windowFrame(96, 94)) + at(44, 0, k.chair()), [44, -74]],
    ['B', at(0, 0, k.shelves(120, 112)) + at(0, -146, k.clock(28)), [24, -154]],
    ['E', k.table(130, 58) + at(0, -59, a.lamp(), 1.15), [18, -118]],
    ['C', a.chairOver(at(0, -2, k.backpack(), 0.95)), [0, -22]],
  ],
  'm1-07-04': [
    ['A', k.chair() + at(0, -58, a.teddy()), [14, -66]],
    ['B', at(0, -92, a.wallShelf(a.booksRow(3))), [22, -112]],
    ['C', a.bed(0) + at(0, -142, k.clock(30)), [26, -150]],
    ['D', a.bed(2), [-52, -48]],
    ['E', at(-30, -62, k.windowFrame(104, 100)) + at(56, 0, a.plant(), 1.4), [58, -62]],
  ],
  'm1-08-04': [
    ['A', at(-20, -4, a.elephant(), 0.95) + at(52, 4, a.lake(80, 28)), [-4, -86]],
    ['B', at(-34, 0, a.giraffe()) + at(42, 0, a.giraffe(), 0.88) + at(0, 4, k.fence(184, 46)), [42, -104]],
    ['D', a.ice() + a.penguin(-46, -10) + a.penguin(0, -12) + a.penguin(46, -10), [46, -60]],
    ['E', at(-56, 0, k.tree(180)) + at(42, 0, a.lion()), [16, -62]],
    ['C', at(30, 0, a.gate(74, 128)) + at(-48, 0, P('man', { wear: ['cap', 'apron'], r: [30, -76] })) + k.balloon(-24, -150, 56) + k.balloon(-4, -128, 36, '#fff') + k.balloon(-42, -168, 64, G1), [-26, -66]],
  ],
  'm1-09-04': [
    ['A', a.benchOver(at(0, 0, k.sleepingDog(), 0.85)), [-26, -18]],
    ['D', at(0, -6, k.fence(250, 66)) + at(-62, 0, k.bicycle()) + at(62, 0, k.bicycle()), [62, -66]],
    ['B', a.grass(-44) + a.grass(40) + a.grass(4) + a.paint(at(0, -22, k.ball(24)), a.COLOR.BLUE, ['#fff']) + a.tag(54, -30, 'BLUE'), [18, -34]],
    ['C', at(36, 0, k.tree(184)) + at(-16, 0, a.slide(), 0.9), [58, -150]],
    ['E', at(-26, 0, P('girl', { r: [30, -88] })) + at(26, -148, path('M-2 24 q-6 20 2 38') + ellipse(0, 0, 22, 27, a.COLOR.RED) + path('M-4 30 l4 -4 l4 4 Z', G3)) + a.tag(60, -118, 'RED'), [24, -160]],
  ],
  'm1-10-04': [
    ['D', k.table(180, 54) + rect(-66, -66, 132, 10, G2, 3) + at(-24, -66, a.riceBowl(), 1.3), [-24, -84]],
    ['A', k.table(140, 54) + at(-28, -56, a.spoon(0, 0, -78), 1.3) + a.milkGlass(24, -55), [24, -82]],
    ['C', at(0, -58, k.windowFrame(110, 100)) + k.table(140, 52) + at(-24, -53, k.apple(0, -10), 1) + at(24, -53, k.apple(0, -10), 1), [24, -66]],
    ['E', at(0, 0, k.table(230, 54)) + at(0, -56, a.saladBowl(), 1.3) + at(-84, -56, a.plate(), 1) + at(84, -56, a.plate(), 1), [20, -82]],
    ['B', k.table(110, 52) + at(0, -54, a.cakeSlice(), 1.35), [20, -80]],
  ],
  'm1-11-04': [
    ['A', at(0, -118, k.clock(36)), [28, -130]],
    ['D', at(-34, 0, k.bench(140)) + at(66, 0, k.suitcase()) + at(112, 0, k.suitcase(G1)), [66, -42]],
    ['B', at(-36, 0, a.ticketMachine()) + at(46, 0, a.gate(50, 118)), [-36, -92]],
    ['C', at(0, -170, a.hungSign('PLATFORM 1', 130)) + at(0, 0, c.vending(), 0.9), [30, -104]],
    ['E', a.roof(at(20, -117, a.sittingCat(), 0.7)), [22, -142]],
  ],
  'm1-12-04': [
    ['A', P('girl', { r: [24, -90] }) + at(26, -98, k.iceCream(), 1.1) + text(54, -66, 'VANILLA', 10), [28, -118]],
    ['D', rect(-80, -100, 160, 66, '#fff', 6) + rect(-80, -34, 160, 34, G2) + at(0, -52, ellipse(0, 12, 44, 5, G1) + rect(-34, -14, 68, 26, '#fff', 4) + path('M-34 -4 q8 9 17 0 q8 9 17 0 q8 9 17 0 q8 9 17 0') + k.strawberry(-20, -22) + k.strawberry(0, -24) + k.strawberry(20, -22)), [24, -68]],
    ['B', P('boy', { wear: ['cap'] }) + path('M-19 -134 q0 -18 19 -18 q19 0 19 18 Z', a.COLOR.RED) + path('M12 -134 q18 -3 22 3 l-22 1 Z', a.COLOR.RED) + a.tag(42, -152, 'RED'), [10, -142]],
    ['E', at(60, 0, k.counter(90, 66)) + a.paint(at(-56, 0, k.stool(), 1.3) + at(-6, 0, k.stool(), 1.3), a.COLOR.GREEN, ['#eeeeee']) + a.tag(-58, -60, 'GREEN'), [-6, -42]],
    ['C', at(0, -64, a.menu()), [44, -140]],
  ],
  'm1-13-04': [
    ['A', P('girl', { r: [28, -80] }) + k.umbrellaHeld(28, -80, a.COLOR.YELLOW) + a.tag(62, -118, 'YELLOW'), [50, -138]],
    ['D', a.lilyPad() + a.frog(-26, -12) + a.frog(28, -14), [28, -40]],
    ['B', at(-24, 0, k.tree(184)) + at(18, 0, k.bicycle(), 0.95), [30, -56]],
    ['C', at(0, 0, a.hill()) + at(0, -62, a.rainbow(), 1.15), [44, -120]],
    ['E', k.bench(160) + at(0, -50, a.coat()), [14, -52]],
  ],
  'm1-14-04': [
    ['A', P('boy', { r: [30, -88] }) + k.balloon(52, -150, 44, a.COLOR.RED) + a.tag(54, -112, 'RED'), [52, -162]],
    ['D', a.stage(at(0, -40, P('girl', { open: true, r: [8, -98], l: [-34, -78] }) + at(10, -104, k.mic(0, 0))) , 190) + k.note(-52, -122) + k.note(44, -140), [-14, -82]],
    ['B', k.table(110, 52) + at(0, -53, a.popcorn(), 1.15), [20, -94]],
    ['C', at(-58, -80, k.picture(52, 66, k.at(0, 0, k.landscape(), 0.45))) + at(0, -80, k.picture(52, 66, at(0, 0, k.portrait(), 0.65))) + at(58, -80, k.picture(52, 66, at(0, 8, k.vase('tulip'), 0.35))), [58, -134]],
    ['E', P('boy', { l: [4, -108], r: [30, -106] }) + at(34, -112, a.trumpet(), 1.2) + k.note(88, -128) + k.note(-52, -130), [60, -112]],
  ],
  'm1-15-04': [
    ['D', at(-48, 0, P('boy', { r: [32, -94] })) + k.kite(70, -134, -16, -94), [70, -134]],
    ['A', at(0, -96, a.stripedParasol(76)), [36, -128]],
    ['B', a.seagull(-38, -138) + a.seagull(36, -98), [-38, -138]],
    ['C', k.water(190, 54) + at(4, -44, path('M-52 -18 L52 -18 L36 6 L-36 6 Z', a.COLOR.RED) + line(0, -18, 0, -86, { 'stroke-width': 3 }) + path('M4 -84 L44 -28 L4 -28 Z', G1) + path('M-4 -72 L-34 -28 L-4 -28 Z', '#fff')) + a.tag(70, -30, 'RED'), [20, -56]],
    ['E', at(-24, 0, P('girl', { r: [38, -78] })) + at(34, 0, a.surfStand()), [34, -108]],
  ],
  'm1-16-04': [
    ['A', at(-30, 0, k.tree(180)) + at(16, -92, a.monkey()), [18, -134]],
    ['D', at(-60, 0, P('boy', { r: [54, -70] })) + at(60, 0, a.deer()) + at(-2, -74, k.carrot(0, 0, 180)), [-2, -74]],
    ['B', a.ice() + a.penguin(-30, -10) + a.penguin(30, -10), [30, -62]],
    ['E', c.mapReader('girl'), [30, -84]],
    ['C', rect(-70, -128, 74, 128, a.COLOR.YELLOW) + rect(-62, -112, 58, 48, '#fff') + rect(-76, -146, 86, 20, a.COLOR.YELLOW) + text(-33, -131, 'TICKETS', 12) + rect(-62, -60, 58, 7, G3) + at(36, 0, P('woman', { l: [-52, -66] })) + at(-14, -68, rect(-12, -7, 24, 13, '#fff')) + a.tag(-33, -22, 'YELLOW'), [-34, -140]],
  ],
  'm1-17-04': [
    ['D', a.sofaCushions(2), [-42, -62]],
    ['A', k.table(110, 52) + at(0, -53, a.lamp(), 1.15), [18, -110]],
    ['B', a.carpet(at(0, -4, a.sittingCat())), [14, -48]],
    ['C', at(0, -118, k.clock(34)), [26, -130]],
    ['E', c.benchSit('boy', at(0, -66, k.openBook(46)), { w: 140, l: [-26, -62], r: [26, -62] }), [20, -64]],
  ],
  'm1-18-04': [
    ['D', c.reading('boy', rect(-30, -22, 60, 44, '#fff') + line(0, -22, 0, 22) + line(-30, -2, 0, -2) + circle(-15, -13, 5, G2) + rect(-24, 4, 18, 12, G1) + rect(5, -16, 20, 14, G2) + ellipse(15, 10, 10, 7, '#fff') + text(0, 34, 'COMICS', 10)), [26, -80]],
    ['A', at(0, 0, P('girl', { pose: 'sit', l: [-42, -60], r: [-20, -60] })) + k.table(130, 56) + at(-34, -64, k.computer()), [-34, -100]],
    ['B', k.cart(at(0, -64, k.books(-32, 0, 62, 34))), [20, -84]],
    ['C', k.door(68, 124) + at(0, -154, k.clock(26)), [20, -160]],
    ['E', at(0, 0, P('woman', { wear: ['glasses'], l: [-22, -66], r: [22, -66] })) + k.counter(150, 60, 'LIBRARIAN'), [14, -128]],
  ],
  'm1-19-04': [
    ['D', a.slide(at(30, -44, P('boy', { pose: 'sit', open: true, l: [-30, -112], r: [30, -112] }), 0.6, 28)), [34, -90]],
    ['A', k.swing(P('girl', { pose: 'sit', l: [-24, -80], r: [24, -80] })), [12, -128]],
    ['E', k.seesaw('') + at(-62, -20, P('boy', { pose: 'sit', l: [4, -52], r: [20, -52] }), 0.6) + at(60, -2, P('girl', { pose: 'sit', l: [-20, -52], r: [-4, -52] }), 0.6), [60, -56]],
    ['B', at(30, -6, k.fence(124, 66)) + at(-52, 0, k.sittingDog()), [-60, -60]],
    ['C', c.benchSit('woman', at(0, -66, k.openBook(46)), { w: 140, l: [-26, -62], r: [26, -62] }), [20, -64]],
  ],
  'm1-20-04': [
    ['A', a.stove(at(0, -68, k.pot()) + k.steam(0, -116)), [22, -92]],
    ['D', at(-10, 0, P('boy', { l: [-14, -66], r: [26, -72] })) + k.table(150, 54) + rect(-34, -60, 76, 7, G2, 2) + k.carrot(-16, -64, 0) + k.carrot(22, -64, 0) + at(28, -74, rect(-3, -16, 6, 18, G3) + rect(-4, 2, 24, 8, '#fff'), 1, -20), [16, -66]],
    ['B', at(-22, 0, P('girl', { r: [38, -106] })) + at(24, -112, rect(-9, -15, 18, 28, '#fff') + path('M-9 -15 l9 -9 l9 9', G2) + text(0, 3, 'MILK', 6), 1, -100) + at(34, 0, k.table(66, 52)) + at(36, -53, k.glass(0, 0)), [18, -114]],
    ['C', k.table(150, 52) + k.apple(-30, -62) + k.apple(0, -62) + k.apple(30, -62), [30, -74]],
    ['E', a.chairOver(at(0, -1, a.sittingCat(), 0.7)), [4, -30]],
  ],
  'm1-21-04': [
    ['D', k.bicycle() + at(-8, -22, P('boy', { pose: 'walk', l: [44, -76], r: [46, -72] }), 0.8), [-10, -112]],
    ['A', c.benchSit('girl', at(0, -66, k.openBook(46)), { w: 130, l: [-26, -62], r: [26, -62] }), [20, -64]],
    ['B', at(-30, 0, k.tree(184)) + at(36, 0, k.sittingDog()), [28, -66]],
    ['C', at(30, 0, a.cart(), 0.86) + at(-52, 0, P('man', { wear: ['cap', 'apron'], r: [32, -90] })) + at(-18, -98, k.iceCream()), [-18, -112]],
    ['E', k.bench(170) + k.pigeon(-40, -26) + k.pigeon(40, -26), [40, -46]],
  ],
}
