import { getLevel } from '../data/levels'
import { QUESTION_MAP } from '../data/questions'
import { TYPES, typeLabel } from '../data/types'
import { decodeListen } from '../lib/listenCode'
import ListeningPlayer from './ListeningPlayer'
import ListenPlaylist from './ListenPlaylist'

const isPlayable = (question) => question && TYPES[question.type]?.section === 'listening' && Array.isArray(question.script)

const mockNumber = (question) => Number(question.set?.replace('mock-', ''))

/**
 * 듣기 화면. 문제지의 듣기 QR을 스캔하면 열린다: 듣기만 재생한다(문제는 종이에 있다).
 * 문제지의 QR 하나에는 그 문제지의 듣기 문항 전체가 담겨 있다. 문항 하나만 담긴 주소(예전 QR)도 열린다.
 * 녹음 음원이 없는 회차는 브라우저 음성으로 읽어 준다.
 */
export default function ListenView({ code }) {
  const questions = decodeListen(code)
    .map((id) => QUESTION_MAP[id])
    .filter(isPlayable)

  if (questions.length === 0) {
    return (
      <main className="shell">
        <section className="panel empty">
          <h2>듣기 문항을 찾을 수 없어요</h2>
          <p className="muted">QR이 오래되었거나 주소가 잘못되었을 수 있습니다.</p>
        </section>
      </main>
    )
  }

  const first = questions[0]
  const level = getLevel(first.level)
  const oneSet = questions.every((item) => item.level === first.level && item.set === first.set)
  const where = oneSet ? `${level?.name} · 모의고사 ${mockNumber(first)}회` : '여러 회차의 듣기'

  if (questions.length === 1) {
    return (
      <main className="shell">
        <section className="panel">
          <h2>
            {first.no}번 · {typeLabel(first.type)}
          </h2>
          <p className="muted small">{where}</p>
          <p>문제지를 보며 듣고 답을 고르세요.</p>
          <ListeningPlayer key={first.id} question={first} rate={level?.speechRate ?? 0.95} showScript={false} />
        </section>
      </main>
    )
  }

  return (
    <main className="shell">
      <section className="panel">
        <h2>듣기 {questions.length}문항</h2>
        <p className="muted small">{where}</p>
        <p>문제지를 보며 듣고 답을 고르세요.</p>
        <ListenPlaylist questions={questions} />
      </section>
    </main>
  )
}
