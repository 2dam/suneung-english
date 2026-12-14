// 문제 데이터 검사: 빌드 전에 실행되어 잘못된 데이터가 배포되는 것을 막는다.
//   node scripts/check-content.mjs          (npm run check:content)
// 오류(ERROR)가 하나라도 있으면 종료 코드 1, 경고(WARN)는 표시만 한다.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { TYPES } from '../src/data/types.js'
import { LEVELS } from '../src/data/levels.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = path.join(root, 'src', 'content')

const errors = []
const warns = []
const err = (id, msg) => errors.push(`${id}: ${msg}`)
const warn = (id, msg) => warns.push(`${id}: ${msg}`)

function listJson(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return listJson(full)
    return entry.name.endsWith('.json') ? [full] : []
  })
}

const questions = []
for (const file of listJson(contentDir)) {
  let data
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch (e) {
    err(path.relative(root, file), `JSON 문법 오류: ${e.message}`)
    continue
  }
  if (!Array.isArray(data)) {
    err(path.relative(root, file), '최상위가 배열이 아닙니다')
    continue
  }
  // 경로: src/content/<코스>/<학년>/*.json
  const course = path.relative(contentDir, file).split(path.sep)[0]
  data.forEach((q) => questions.push({ ...q, course, __file: path.relative(root, file) }))
}

const levelIds = new Set(LEVELS.map((level) => level.id))
const seenIds = new Set()
const textOwner = new Map() // 지문/대본 -> group 값 (같은 group은 지문 공유 허용)
const CIRCLED_RE = /^[①②③④⑤]$/

for (const q of questions) {
  const id = q.id || `(id 없음, ${q.__file})`
  if (!q.id) err(id, 'id가 없습니다')
  else if (seenIds.has(q.id)) err(id, 'id가 중복됩니다')
  seenIds.add(q.id)

  if (!levelIds.has(q.level)) err(id, `level이 잘못됨: ${q.level}`)
  const info = TYPES[q.type]
  if (!info) {
    err(id, `알 수 없는 type: ${q.type}`)
    continue
  }
  // A코스 id: m1-01-05, B코스 id: m1b-01-05
  const prefix = q.course === 'a' ? `${q.level}-` : `${q.level}${q.course}-`
  if (q.id && !q.id.startsWith(prefix)) warn(id, `id가 "${prefix}"로 시작하지 않습니다`)
  if (!q.stem) err(id, 'stem(발문)이 없습니다')

  if (!Array.isArray(q.options) || q.options.length !== 5) err(id, 'options는 정확히 5개여야 합니다')
  else {
    if (q.options.some((o) => typeof o !== 'string' || o.trim() === '')) err(id, '빈 보기가 있습니다')
    if (new Set(q.options).size !== 5) err(id, '같은 보기가 있습니다')
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 4) err(id, 'answer는 0~4 정수여야 합니다')
  if (!Array.isArray(q.optionNotes) || q.optionNotes.length !== 5) err(id, 'optionNotes는 정확히 5개여야 합니다')
  else if (q.optionNotes.some((n) => typeof n !== 'string' || n.trim() === '')) err(id, '빈 보기 해설이 있습니다')
  // 정답 해설은 반드시 정답 위치에 있어야 한다("정답"이 들어간 보기 해설이 answer 위치 하나뿐)
  if (Array.isArray(q.optionNotes) && q.optionNotes.length === 5 && Number.isInteger(q.answer)) {
    const marked = q.optionNotes.map((n, i) => (typeof n === 'string' && n.includes('정답') ? i : -1)).filter((i) => i >= 0)
    if (marked.length !== 1 || marked[0] !== q.answer) {
      err(id, `정답 해설 위치가 answer(${q.answer + 1}번)와 다릅니다 (정답 표시: ${marked.map((i) => i + 1).join(',') || '없음'})`)
    }
  }
  if (!q.why) err(id, 'why(정답 근거)가 없습니다')
  if (!q.translation) warn(id, 'translation(해석)이 없습니다')
  if (!q.tip) warn(id, 'tip(전략)이 없습니다')

  if (info.section === 'listening') {
    if (!Array.isArray(q.script) || q.script.length === 0) err(id, '듣기 문항에 script가 없습니다')
    else {
      q.script.forEach((line, i) => {
        if (!['W', 'M', 'N'].includes(line.speaker)) err(id, `script[${i}].speaker는 W/M/N 중 하나여야 합니다`)
        if (!line.text || !line.text.trim()) err(id, `script[${i}].text가 비었습니다`)
      })
    }
  } else {
    if (!q.passage || !q.passage.trim()) err(id, '읽기 문항에 passage가 없습니다')
  }

  // 문제 유형별 구조 검사
  // 번호 밑줄 {1|..}~{5|..}: 어법·어휘는 반드시, 다른 유형도 하나라도 쓰면 다섯 개가 모두 있어야 한다
  if (q.passage) {
    const hasNumbered = /\{[1-5]\|/.test(q.passage)
    const mustHave = q.type === 'grammar' || q.type === 'vocab'
    if (mustHave || hasNumbered) {
      for (let n = 1; n <= 5; n++) {
        const count = (q.passage.match(new RegExp(`\\{${n}\\|`, 'g')) || []).length
        if (count !== 1) err(id, `지문에 {${n}|...} 표기가 ${count}개입니다(1개여야 함)`)
      }
    }
    if ((q.type === 'grammar' || q.type === 'vocab') && Array.isArray(q.options)) {
      if (!q.options.every((o) => CIRCLED_RE.test(o))) err(id, `${q.type} 문제의 보기는 ①~⑤ 번호여야 합니다`)
    }
  }
  // 그림·도표 자료
  if (q.type === 'l-picture') {
    const items = q.picture?.items
    if (!Array.isArray(items) || items.length !== 5) err(id, 'l-picture 문항에는 picture.items 5개가 필요합니다')
    else if (items.some((item, i) => item.no !== i + 1 || !item.emoji || !item.label)) {
      err(id, 'picture.items는 no 1~5, emoji, label을 모두 가져야 합니다')
    }
    const image = q.picture?.image
    if (image && !fs.existsSync(path.join(root, 'public', image))) err(id, `그림 파일이 없습니다: public/${image}`)
  }
  if (q.type === 'l-chart' || q.type === 'chart') {
    const c = q.chart
    if (!c || !Array.isArray(c.labels) || !Array.isArray(c.series) || c.series.length === 0) {
      err(id, `${q.type} 문항에는 chart(labels, series)가 필요합니다`)
    } else if (c.series.some((s) => !Array.isArray(s.values) || s.values.length !== c.labels.length)) {
      err(id, 'chart.series의 values 길이가 labels와 같아야 합니다')
    }
  }
  // 도표 형식: series는 [{ name, values: [숫자] }] 이어야 막대가 그려진다.
  if (q.chart?.series?.some((s) => typeof s.name !== 'string' || !s.values?.every((v) => typeof v === 'number'))) {
    err(id, 'chart.series는 이름(문자)과 숫자 values로 써야 합니다')
  }
  if (q.type === 'blank' && q.passage && !/_{5,}/.test(q.passage)) err(id, '빈칸 문제에 ____ 표기가 없습니다')
  // 개정판 44번(지칭): 밑줄은 모두 대명사여야 하고, 정답만 성별이 달라 바로 풀리면 안 된다.
  if (q.rev === 2 && q.no === 44 && q.passage) {
    const marks = [...q.passage.matchAll(/\{([1-5])\|([^}]+)\}/g)].sort((a, b) => a[1] - b[1])
    const genders = marks.map((m) => (/^(he|him|his|himself)$/i.test(m[2]) ? 'm' : /^(she|her|hers|herself)$/i.test(m[2]) ? 'f' : null))
    if (marks.length !== 5 || genders.includes(null)) err(id, '44번 밑줄 5개는 모두 대명사(he/she 계열)여야 합니다')
    else if (genders.filter((g) => g === genders[q.answer]).length === 1) err(id, '44번 정답 밑줄만 성별이 달라 읽지 않고도 풀립니다')
  }
  // 줄바꿈이 두 번 이스케이프되면 화면에 \n 글자가 그대로 보인다.
  if (/\\\\[n"]/.test(JSON.stringify(q))) err(id, '문자열에 이스케이프 기호(\\n, \\")가 글자 그대로 들어 있습니다')

  // 학년별 난이도 기준(읽기 지문 길이, 문장 길이, 듣기 대본 길이)
  const spec = LEVELS.find((level) => level.id === q.level)?.spec?.[q.rev === 2 ? `${q.course}2` : q.course]
  if (spec) {
    const raw = info.section === 'listening' ? (q.script || []).map((l) => l.text).join(' ') : q.passage || ''
    const cleaned = raw
      .replace(/\{[1-5u]\|([^}]+)\}/g, '$1')
      .replace(/\[(주어진 문장|글)\]/g, ' ')
      .replace(/\([A-D]\)/g, ' ')
      .replace(/[①②③④⑤▶]/g, ' ')
    // 문장 경계: 마침표·물음표·느낌표(뒤에 따옴표가 붙어도) 또는 줄바꿈(안내문 항목)
    const sentences = cleaned.split(/[.!?]+["”']?(?:\s|$)|\n/).map((s) => s.trim()).filter(Boolean)
    const counts = sentences.map((s) => (s.match(/[A-Za-z][A-Za-z'’-]*/g) || []).length)
    const total = counts.reduce((a, b) => a + b, 0)
    const longest = Math.max(0, ...counts)
    const avg = counts.length ? total / counts.length : 0
    const isSet = q.type === 'long' || q.type === 'l-set'
    const factor = isSet ? 1.7 : 1
    if (info.section === 'reading' && q.passage && spec.longWords && q.type === 'long') {
      // 개정판 장문: 41~42번(g41)과 43~45번(g43)은 각자의 범위로 검사한다.
      const [lo2, hi2] = spec.longWords[String(q.group || '').endsWith('-g41') ? 'g41' : 'g43']
      if (total < lo2 || total > hi2) warn(id, `장문 지문 길이가 범위를 벗어났습니다(${total}단어, 기준 ${lo2}~${hi2})`)
    } else if (info.section === 'reading' && q.passage) {
      const [lo0, hi] = spec.readingWords
      const lo = spec.minByType?.[q.type] ?? lo0
      const shortOk = (q.rev === 2 ? ['notice', 'chart'] : ['notice', 'implied', 'grammar', 'vocab', 'chart', 'insert', 'irrelevant']).includes(q.type) // 구조상 짧은 유형(개정판은 안내문·도표만)
      if (!isSet && !shortOk && total < lo) warn(id, `지문이 짧습니다(${total}단어, 기준 ${lo}~${hi})`)
      if (total > hi * factor) warn(id, `지문이 깁니다(${total}단어, 기준 ${lo}~${Math.round(hi * factor)})`)
    }
    if (info.section === 'listening' && total > spec.scriptWords * factor) {
      warn(id, `듣기 대본이 깁니다(${total}단어, 기준 ${Math.round(spec.scriptWords * factor)} 이하)`)
    }
    if (avg > spec.avgSentence) warn(id, `문장 평균 길이가 깁니다(${avg.toFixed(1)}단어, 기준 ${spec.avgSentence} 이하)`)
    if (longest > spec.maxSentence) warn(id, `가장 긴 문장이 깁니다(${longest}단어, 기준 ${spec.maxSentence} 이하)`)
  }
  if (q.type === 'order' && q.passage) {
    for (const mark of ['(A)', '(B)', '(C)']) {
      if (!q.passage.includes(mark)) err(id, `글의 순서 지문에 ${mark}가 없습니다`)
    }
  }

  // 단락 표시는 (A)(B)(C) 순으로 인쇄해야 한다. 앱은 줄 순서대로 보여 주므로, 뒤섞어 쓰면 인쇄 순서가 정답이 된다
  if (q.passage) {
    const labels = [...q.passage.matchAll(/^\s*\(([A-D])\)/gm)].map((m) => m[1]).join('')
    if (labels.length >= 3 && labels !== 'ABCD'.slice(0, labels.length)) {
      err(id, `단락이 (A)부터 차례로 인쇄되지 않았습니다(${labels})`)
    }
  }

  // 밑줄 번호는 인쇄된 순서대로 ①→⑤. 사건 순서로 매기면 번호만 따라가도 43번(순서) 답이 나온다
  const marks = [...(q.passage || '').matchAll(/\{(\d)\|/g)].map((m) => m[1]).join('')
  if (marks && marks !== '12345'.slice(0, marks.length)) err(id, `밑줄 번호가 인쇄 순서가 아닙니다(${marks})`)

  // 작성 도구의 치환 문자가 화면에 그대로 남지 않았는지
  if (/\{A\}|\{W\d\}/.test(JSON.stringify(q))) err(id, '치환되지 않은 표시({A}/{W})가 남아 있습니다')

  // 지문/대본 중복 (같은 group이면 공유 허용)
  const text = info.section === 'listening' ? (q.script || []).map((l) => l.text).join(' ') : q.passage || ''
  if (text) {
    const key = text.replace(/\s+/g, ' ').trim().toLowerCase()
    if (textOwner.has(key) && (!q.group || textOwner.get(key) !== q.group)) {
      err(id, '다른 문항과 지문(대본)이 똑같습니다')
    }
    textOwner.set(key, q.group || null)
  }

  // 모의고사 문항 번호
  if (typeof q.set === 'string' && q.set.startsWith('mock-')) {
    if (!Number.isInteger(q.no) || q.no < 1 || q.no > 45) err(id, '모의고사 문항은 no(1~45)가 필요합니다')
    else if (info.section === 'listening' && q.no > 17) err(id, '듣기 문항은 1~17번이어야 합니다')
    else if (info.section === 'reading' && q.no < 18) err(id, '읽기 문항은 18~45번이어야 합니다')
  }
}

// 모의고사 회차별 검사: 번호 중복, 완성도
const mockGroups = new Map()
for (const q of questions) {
  if (typeof q.set === 'string' && q.set.startsWith('mock-')) {
    const key = `${q.course}/${q.level}/${q.set}`
    if (!mockGroups.has(key)) mockGroups.set(key, [])
    mockGroups.get(key).push(q)
  }
}
for (const [key, group] of mockGroups) {
  const nos = group.map((q) => q.no)
  const dup = nos.filter((n, i) => nos.indexOf(n) !== i)
  if (dup.length) err(key, `문항 번호가 중복됩니다: ${[...new Set(dup)].join(', ')}`)
  if (group.length !== 45) warn(key, `45문항 중 ${group.length}문항만 작성됨(작성 중)`)
}

// 정답 보기가 가장 긴 문항 비율: 길이만으로 정답을 짐작할 수 없게 한다 (우연 기대치 약 20%)
for (const [key, group] of mockGroups) {
  const texts = group.filter(
    (q) => Array.isArray(q.options) && !q.options.every((o) => CIRCLED_RE.test(o)) && !/^\([A-D]\)/.test(q.options[0]),
  )
  if (texts.length < 20) continue
  const longest = texts.filter((q) => {
    const lens = q.options.map((o) => o.length)
    const max = Math.max(...lens)
    return lens[q.answer] === max && lens.filter((l) => l === max).length === 1
  }).length
  if (longest / texts.length > 0.3) {
    warn(key, `정답이 가장 긴 보기인 문항이 ${Math.round((100 * longest) / texts.length)}%입니다(${longest}/${texts.length})`)
  }
}

// 정답 위치 분포: 한쪽으로 쏠리면 정답을 찍기 쉬워진다
function distribution(label, list) {
  if (list.length < 10) return
  const counts = [0, 0, 0, 0, 0]
  list.forEach((q) => Number.isInteger(q.answer) && counts[q.answer]++)
  const max = Math.max(...counts)
  if (max / list.length > 0.3) {
    warn(label, `정답 위치가 한쪽으로 쏠림 (①~⑤: ${counts.join('/')}, n=${list.length})`)
  }
}
for (const level of LEVELS) distribution(level.id, questions.filter((q) => q.level === level.id))
for (const [key, group] of mockGroups) distribution(key, group)

// 요약
console.log(`문항 ${questions.length}개, 파일 ${new Set(questions.map((q) => q.__file)).size}개`)
for (const course of ['a', 'b']) {
  for (const level of LEVELS) {
    const list = questions.filter((q) => q.course === course && q.level === level.id)
    if (list.length === 0 && course !== 'a') continue
    const listening = list.filter((q) => TYPES[q.type]?.section === 'listening').length
    const mocks = new Set(list.filter((q) => q.set?.startsWith('mock-')).map((q) => q.set)).size
    console.log(`  ${course.toUpperCase()}코스 ${level.name}(${level.id}): ${list.length}문항, 모의고사 ${mocks}회 (듣기 ${listening} / 읽기 ${list.length - listening})`)
  }
}
if (warns.length) {
  console.log(`\n경고 ${warns.length}건`)
  warns.slice(0, 40).forEach((w) => console.log('  WARN ' + w))
  if (warns.length > 40) console.log(`  ... 외 ${warns.length - 40}건`)
}
if (errors.length) {
  console.log(`\n오류 ${errors.length}건`)
  errors.forEach((e) => console.log('  ERROR ' + e))
  process.exit(1)
}
console.log('\n검사 통과')
