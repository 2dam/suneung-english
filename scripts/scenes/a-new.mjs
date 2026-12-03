// 추가 회차의 듣기 4번 그림: 기존 A코스 그림의 칸을 골라 새로 조합한다.
// a-new.json 형식: { "새 문항 id": [["원본 문항 id", 항목 순번(0~4), "놓을 칸"], ... 5개] }
// 뒷줄 칸(A·B·C)과 앞줄 칸(D·E)은 크기가 달라 같은 줄 안에서만 옮긴다.
import { readFileSync } from 'node:fs'
import am1 from './a-m1.mjs'
import am2 from './a-m2.mjs'
import am3 from './a-m3.mjs'

const source = { ...am1, ...am2, ...am3 }
const spec = JSON.parse(readFileSync(new URL('./a-new.json', import.meta.url), 'utf8'))
const row = (zone) => ('ABC'.includes(zone) ? 'back' : 'front')

export default Object.fromEntries(
  Object.entries(spec).map(([id, tiles]) => {
    const used = new Set()
    const items = tiles.map(([from, index, zone]) => {
      const scene = source[from]
      const [home, ...rest] = (Array.isArray(scene) ? scene : scene.items)[index]
      if (row(home) !== row(zone)) throw new Error(`${id}: ${from}의 ${index}번 항목은 ${zone} 칸에 놓을 수 없습니다`)
      if (used.has(zone)) throw new Error(`${id}: ${zone} 칸이 겹칩니다`)
      used.add(zone)
      return [zone, ...rest]
    })
    return [id, items]
  }),
)
