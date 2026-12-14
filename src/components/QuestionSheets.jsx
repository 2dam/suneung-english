import { useLayoutEffect, useRef } from 'react'
import { TYPES, typeLabel } from '../data/types'
import { listenUrl } from '../data/site'
import Passage, { CIRCLED } from './Passage'
import QrCode from './QrCode'
import Visual, { isChoiceTable } from './Visual'

/**
 * 문제지 배치: A4 한 쪽을 2단으로 나누고, 단마다 2문항씩 모두 4문항을 싣는다.
 * 지문 하나를 여러 문항이 함께 쓰는 긴 지문(41~42, 43~45)은 한 쪽을 통째로 쓰고 지문은 한 번만 싣는다.
 */
const MAX_PT = 10.5
const MIN_PT = 7.5

// 안내문은 빈 줄을 없애고 소제목을 첫 항목과 한 줄로 합쳐 높이를 줄인다.
function compactNotice(text) {
  if (!text.includes('\n• ')) return text
  const lines = text.split('\n').filter((line) => line.trim())
  const out = []
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    const next = lines[i + 1]
    if (!line.startsWith('• ') && line.length <= 24 && next?.startsWith('• ')) {
      out.push(`▷ ${line}: ${next.slice(2)}`)
      i += 1
    } else {
      out.push(line)
    }
  }
  return out.join('\n')
}

function toPages(questions) {
  const units = []
  questions.forEach((question, i) => {
    const item = { question, number: question.no ?? i + 1 }
    const prev = units[units.length - 1]
    if (question.passage && prev?.passage === question.passage) {
      prev.items.push(item)
    } else {
      units.push({ passage: question.passage, items: [item] })
    }
  })

  const pages = []
  let slots = []
  const flush = () => {
    if (slots.length > 0) pages.push({ wide: false, items: slots })
    slots = []
  }
  for (const unit of units) {
    const isLong = unit.passage && (unit.items.length > 1 || unit.items[0].question.type === 'long')
    if (isLong) {
      flush()
      pages.push({ wide: true, passage: unit.passage, items: unit.items })
      continue
    }
    for (const item of unit.items) {
      slots.push(item)
      if (slots.length === 4) flush()
    }
  }
  flush()
  return pages
}

function Question({ item, withPassage }) {
  const { question, number } = item
  const isListening = TYPES[question.type]?.section === 'listening'
  // 표의 각 줄에 ①~⑤가 붙으므로 같은 내용을 선택지로 또 싣지 않는다.
  const numbersOnly = isChoiceTable(question.chart) || question.options.every((option, i) => option === CIRCLED[i])
  return (
    <article className="sq">
      <h2>
        <b>{number}.</b> {question.stem} <small>[{typeLabel(question.type)}]</small>
      </h2>
      {withPassage && !isListening && question.passage && <Passage text={compactNotice(question.passage)} />}
      <Visual question={question} />
      {numbersOnly ? (
        <p className="sq-note">① ② ③ ④ ⑤ 중에서 고르시오.</p>
      ) : (
        <ol className="sq-options">
          {question.options.map((option, i) => (
            <li key={i}>
              <span>{CIRCLED[i]}</span>
              {option}
            </li>
          ))}
        </ol>
      )}
    </article>
  )
}

// 넘치는 쪽만 글자를 조금씩 줄여 한 쪽에 들어가게 한다.
function fitPages(root) {
  for (const body of root.querySelectorAll('.sheet-body')) {
    const overflows = () =>
      body.classList.contains('wide')
        ? body.scrollWidth > body.clientWidth + 1
        : [...body.children].some((column) => column.scrollHeight > column.clientHeight + 1)
    let size = MAX_PT
    body.style.fontSize = `${size}pt`
    while (size > MIN_PT && overflows()) {
      size -= 0.25
      body.style.fontSize = `${size}pt`
    }
  }
}

export default function QuestionSheets({ title, questions, preview }) {
  const ref = useRef(null)
  const pages = toPages(questions)
  const listening = questions.filter((question) => TYPES[question.type]?.section === 'listening')

  useLayoutEffect(() => {
    const root = ref.current
    // 좁은 화면의 미리보기는 종이 모양 그대로 축소해서 보여 준다.
    const scale = () => {
      if (preview) root.style.zoom = String(Math.min(1, (document.documentElement.clientWidth - 8) / root.offsetWidth || 1))
    }
    const layout = () => {
      root.style.zoom = '1'
      fitPages(root)
      scale()
    }
    layout()
    let cancelled = false
    const images = [...root.querySelectorAll('img')]
    Promise.all([document.fonts?.ready, ...images.map((img) => img.decode().catch(() => {}))]).then(() => {
      if (!cancelled) layout()
    })
    window.addEventListener('resize', layout)
    return () => {
      cancelled = true
      window.removeEventListener('resize', layout)
    }
  }, [questions, preview])

  return (
    <div ref={ref} className={preview ? 'print-root sheets preview' : 'print-root sheets'}>
      {pages.map((page, pageIndex) => {
        const hasQr = page.items.some((item) => item.question === listening[0])
        return (
          <section className="sheet" key={page.items[0].question.id}>
            {pageIndex === 0 || hasQr ? (
              <header className="sheet-head">
                <div>
                  <h1>
                    {pageIndex === 0 && 'I&Chapters '}
                    {title} — 문제지
                  </h1>
                  <p className="sheet-name">
                    학년·반 <i /> 이름 <i />
                  </p>
                  {hasQr && (
                    <p className="sheet-qr-help">
                      ▶ 듣기 {listening.length}문항: 오른쪽 QR을 휴대폰으로 한 번 스캔하면 차례로 재생됩니다.
                    </p>
                  )}
                </div>
                {hasQr && <QrCode value={listenUrl(listening.map((item) => item.id))} size={128} />}
              </header>
            ) : (
              <header className="sheet-head small">
                <span>{title}</span>
              </header>
            )}

            {page.wide ? (
              <div className={page.items.length < 3 ? 'sheet-body wide split' : 'sheet-body wide'}>
                <Passage text={page.passage} />
                {page.items.map((item) => (
                  <Question key={item.question.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="sheet-body">
                {[page.items.slice(0, 2), page.items.slice(2, 4)].map((column, columnIndex) => (
                  <div className="sheet-col" key={columnIndex}>
                    {column.map((item) => (
                      <Question key={item.question.id} item={item} withPassage />
                    ))}
                  </div>
                ))}
              </div>
            )}

            <footer className="sheet-foot">
              {pageIndex + 1} / {pages.length}
            </footer>
          </section>
        )
      })}
    </div>
  )
}
