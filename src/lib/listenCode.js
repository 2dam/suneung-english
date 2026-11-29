// 듣기 QR 주소에 문항 id 여러 개를 짧게 담는다.
//   ['m1-01-01', … 'm1-01-17']            → 'm1-01.1-17'
//   ['m2-03-04', 'm2-03-09', 'm2-05-01']  → 'm2-03.4_9,m2-05.1'
// 문항 id 하나만 적힌 주소(?listen=m1-01-01, 예전에 인쇄한 문항별 QR)도 그대로 읽는다.
const ID = /^([a-z0-9]+-\d{2})-(\d{2})$/
const MAX_ITEMS = 300

/** 문항 id 배열 → 주소에 넣을 문자열. 순서는 그대로 둔다. */
export function encodeListen(ids) {
  const groups = []
  for (const id of ids) {
    const match = ID.exec(id)
    if (!match) continue
    const [, prefix, number] = match
    let group = groups[groups.length - 1]
    if (!group || group.prefix !== prefix) groups.push((group = { prefix, ranges: [] }))
    const n = Number(number)
    const last = group.ranges[group.ranges.length - 1]
    if (last && n === last[1] + 1) last[1] = n
    else group.ranges.push([n, n])
  }
  return groups
    .map(({ prefix, ranges }) => `${prefix}.${ranges.map(([a, b]) => (a === b ? `${a}` : `${a}-${b}`)).join('_')}`)
    .join(',')
}

/** 주소의 문자열 → 문항 id 배열. 알아볼 수 없는 부분은 버린다. */
export function decodeListen(code) {
  if (!code) return []
  if (ID.test(code)) return [code]
  const ids = []
  for (const group of code.split(',')) {
    const [prefix, parts] = group.split('.')
    if (!parts || !/^[a-z0-9]+-\d{2}$/.test(prefix)) continue
    for (const part of parts.split('_')) {
      const match = /^(\d{1,2})(?:-(\d{1,2}))?$/.exec(part)
      if (!match) continue
      const from = Number(match[1])
      const to = Number(match[2] ?? match[1])
      for (let n = from; n <= to && ids.length < MAX_ITEMS; n++) ids.push(`${prefix}-${String(n).padStart(2, '0')}`)
    }
  }
  return ids
}
