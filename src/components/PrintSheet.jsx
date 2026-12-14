import { Fragment, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { getLevel } from '../data/levels'
import { TYPES, typeLabel } from '../data/types'
import Passage, { CIRCLED } from './Passage'
import { listenUrl } from '../data/site'
import QrCode from './QrCode'
import Visual from './Visual'
import QuestionSheets from './QuestionSheets'

/**
 * 인쇄용 문서. 화면에서는 숨겨져 있고(@media print에서만 보임), 마운트되면 인쇄 창을 연다.
 * mode: 'questions'(문제지) | 'answers'(정답·해설) | 'both'(문제+해설)
 */
export default function PrintSheet({ job, onDone }) {
  const { title, questions, mode } = job

  useEffect(() => {
    document.body.classList.add('printing')
    // PDF 내보내기용: 인쇄 창을 열지 않고 문서만 그린다(scripts/export-pdf.mjs).
    if (job.static) {
      return () => document.body.classList.remove('printing')
    }
    const finish = () => {
      document.body.classList.remove('printing')
      onDone()
    }
    window.addEventListener('afterprint', finish, { once: true })
    // 렌더가 끝나고 그림까지 불러온 뒤에 인쇄 창을 연다.
    let cancelled = false
    const timer = setTimeout(async () => {
      const images = [...document.querySelectorAll('.print-root img')]
      await Promise.all(images.map((img) => img.decode().catch(() => {})))
      if (!cancelled) window.print()
    }, 150)
    return () => {
      cancelled = true
      clearTimeout(timer)
      window.removeEventListener('afterprint', finish)
      document.body.classList.remove('printing')
    }
  }, [onDone, job.static])

  const showQuestions = mode === 'questions' || mode === 'both'
  const showAnswers = mode === 'answers' || mode === 'both'
  const levelName = (question) => getLevel(question.level)?.name || ''
  // 듣기 QR은 문서에 하나만: 이 문서의 듣기 문항 전체를 담아 첫 듣기 문항 앞에 둔다.
  const listening = questions.filter((question) => TYPES[question.type]?.section === 'listening')
  const listenNumbers = listening.map((question) => question.no ?? questions.indexOf(question) + 1)

  // 문제지는 2단·쪽당 4문항 배치로 그린다. 해설이 들어가는 문서는 1단 그대로.
  if (mode === 'questions') {
    return createPortal(<QuestionSheets title={title} questions={questions} preview={job.onScreen} />, document.body)
  }

  return createPortal(
    <div className={job.onScreen ? 'print-root on-screen' : 'print-root'}>
      <h1>
        {title} — {mode === 'questions' ? '문제지' : mode === 'answers' ? '정답 및 해설' : '문제와 해설'}
      </h1>
      <p className="print-meta">수능영어 유형 연습 · 직접 만든 연습 문제</p>

      {mode === 'answers' && (
        <table className="answer-table">
          <tbody>
            <tr>
              {questions.map((question, i) => (
                <th key={question.id}>{question.no ?? i + 1}</th>
              ))}
            </tr>
            <tr>
              {questions.map((question) => (
                <td key={question.id}>{CIRCLED[question.answer]}</td>
              ))}
            </tr>
          </tbody>
        </table>
      )}

      {questions.map((question, i) => {
        const number = question.no ?? i + 1
        const isListening = TYPES[question.type]?.section === 'listening'
        const numbersOnly = question.options.every((option, optionIndex) => option === CIRCLED[optionIndex])
        return (
          <Fragment key={question.id}>
          {showQuestions && question === listening[0] && (
            <figure className="print-listen">
              <QrCode value={listenUrl(listening.map((item) => item.id))} size={128} />
              <figcaption>
                <b>
                  듣기 전체 QR ({listening.length === 1 ? `${listenNumbers[0]}번` : `${listening.length}문항`})
                </b>
                <br />
                한 번만 스캔하면 듣기 문항이 차례로 재생됩니다. 대본은 정답 및 해설에 있습니다.
              </figcaption>
            </figure>
          )}
          <article className="print-q">
            <h2>
              {number}. {question.stem}
              <small>
                {' '}
                [{levelName(question)} · {typeLabel(question.type)}]
              </small>
            </h2>

            {showQuestions && !isListening && <Passage text={question.passage} />}
            {showQuestions && <Visual question={question} />}

            {showQuestions && !numbersOnly && (
              <ol className="print-options">
                {question.options.map((option, optionIndex) => (
                  <li key={optionIndex}>
                    {CIRCLED[optionIndex]} {option}
                  </li>
                ))}
              </ol>
            )}
            {showQuestions && numbersOnly && <p className="print-note">① ② ③ ④ ⑤ 중에서 고르시오.</p>}

            {showAnswers && (
              <div className="print-answer">
                <p>
                  <b>정답 {CIRCLED[question.answer]}</b> — {question.why}
                </p>
                {isListening && (
                  <p className="print-script">
                    {question.script.map((line, lineIndex) => (
                      <span key={lineIndex}>
                        <b>{line.speaker}:</b> {line.text}{' '}
                      </span>
                    ))}
                  </p>
                )}
                {question.translation && <p className="print-note">해석: {question.translation}</p>}
                <ul>
                  {question.optionNotes.map((note, noteIndex) => (
                    <li key={noteIndex}>
                      {CIRCLED[noteIndex]} {note}
                    </li>
                  ))}
                </ul>
                {question.trap && <p>🧠 함정: {question.trap}</p>}
                {question.tip && <p>💡 전략: {question.tip}</p>}
              </div>
            )}
          </article>
          </Fragment>
        )
      })}
    </div>,
    document.body,
  )
}
