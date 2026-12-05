// B코스 중1 듣기 4번 그림. items는 [칸, 그림, 지시선 끝점] 순서이며 번호 ①~⑤와 같다.
// 정답 항목은 대본이 아니라 그림 설명(picture.items[].label)대로 그린다.
import * as k from './kit.mjs'
import * as c from './common.mjs'

const { person: P, at, flip, path, rect, circle, ellipse, line, text, tube, dot, G1, G2, G3, INK } = k

const domeTent = () =>
  path('M-72 0 C-72 -104 72 -104 72 0 Z', G1) + path('M-24 0 C-24 -52 24 -52 24 0 Z', G3) + path('M-72 0 C-30 -104 30 -104 72 0') + path('M0 -78 L0 -92') + path('M-72 0 L-86 5 M72 0 L86 5')

export default {
  'm1b-01-04': [
    ['A', at(34, 0, k.tree(168)) + at(-14, 0, domeTent()), [-44, -50]],
    ['B', at(-18, 0, k.campfire()) + at(34, 0, k.pot()), [34, -34]],
    ['C', c.guitarist('man'), [10, -64]],
    ['D', c.fisher('boy'), [-62, -90]],
    ['E', at(-42, 0, k.bench(96)) + at(62, 0, k.sleepingDog()), [62, -26]],
  ],
}
