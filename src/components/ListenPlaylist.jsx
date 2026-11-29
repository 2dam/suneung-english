import { useCallback, useEffect, useRef, useState } from 'react'
import { getLevel } from '../data/levels'
import { typeLabel } from '../data/types'
import { loadManifest } from '../lib/audio'
import { spokenAfter, spokenBefore } from '../lib/prompt'
import { playScript, speechSupported, stopSpeech } from '../lib/speech'

// 문항 사이에 답을 고를 시간(초). 16·17번은 같은 담화를 이어서 두 번 들으므로 짧게 쉰다.
const GAP = 10
const SHORT_GAP = 3

/** 쉼도 소리 없는 음원으로 재생한다. 타이머와 달리 화면이 뒤로 가도 다음 문항으로 넘어간다. */
function silentWav(seconds) {
  const rate = 8000
  const length = rate * seconds
  const view = new DataView(new ArrayBuffer(44 + length))
  const text = (offset, value) => [...value].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)))
  text(0, 'RIFF')
  view.setUint32(4, 36 + length, true)
  text(8, 'WAVE')
  text(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true) // PCM
  view.setUint16(22, 1, true) // mono
  view.setUint32(24, rate, true)
  view.setUint32(28, rate, true)
  view.setUint16(32, 1, true)
  view.setUint16(34, 8, true)
  text(36, 'data')
  view.setUint32(40, length, true)
  for (let i = 0; i < length; i++) view.setUint8(44 + i, 128)
  return URL.createObjectURL(new Blob([view], { type: 'audio/wav' }))
}

const gapAfter = (question, next) => (next && question.no === 16 && next.no === 17 ? SHORT_GAP : GAP)

/** 듣기 문항 여러 개를 시험 방송처럼 차례로 재생한다. */
export default function ListenPlaylist({ questions }) {
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState('idle') // idle | question | gap | done
  const [paused, setPaused] = useState(false)
  const [left, setLeft] = useState(0)
  const [manifest, setManifest] = useState(null)
  const audioRef = useRef(null)
  const silentRef = useRef({})
  const stopTtsRef = useRef(null)
  const stateRef = useRef({ index: 0, phase: 'idle' })

  useEffect(() => {
    let alive = true
    loadManifest().then((value) => alive && setManifest(value))
    const urls = silentRef.current
    const audio = audioRef.current
    return () => {
      alive = false
      audio?.pause()
      stopTtsRef.current?.()
      stopSpeech()
      Object.values(urls).forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  const setStep = (nextIndex, nextPhase) => {
    stateRef.current = { index: nextIndex, phase: nextPhase }
    setIndex(nextIndex)
    setPhase(nextPhase)
  }

  const stopAll = () => {
    stopTtsRef.current?.()
    stopTtsRef.current = null
    audioRef.current?.pause()
  }

  const playElement = (url) => {
    const audio = audioRef.current
    audio.src = url
    audio.play().catch(() => setPaused(true))
  }

  const startQuestion = (i) => {
    stopAll()
    setPaused(false)
    setStep(i, 'question')
    const question = questions[i]
    const url = manifest?.[question.id]
    if (url) {
      playElement(url)
      return
    }
    // 녹음 음원이 없는 회차는 브라우저 음성으로 읽는다.
    stopTtsRef.current = playScript(question.script, {
      rate: getLevel(question.level)?.speechRate ?? 0.95,
      intro: spokenBefore(question),
      outro: spokenAfter(question),
      onEnd: () => advance(),
    })
  }

  const startGap = (i) => {
    stopAll()
    setStep(i, 'gap')
    const seconds = gapAfter(questions[i], questions[i + 1])
    setLeft(seconds)
    silentRef.current[seconds] ||= silentWav(seconds)
    playElement(silentRef.current[seconds])
  }

  const advance = useCallback(() => {
    const { index: i, phase: current } = stateRef.current
    if (current === 'question') {
      if (i >= questions.length - 1) setStep(i, 'done')
      else startGap(i)
    } else if (current === 'gap') {
      startQuestion(i + 1)
    }
    // startQuestion·startGap은 ref와 최신 manifest만 읽는다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, manifest])

  const pause = () => {
    stopAll()
    setPaused(true)
  }

  const resume = () => {
    // 브라우저 음성은 중간부터 이어 읽을 수 없어 그 문항을 처음부터 읽는다.
    if (phase === 'question' && !manifest?.[questions[index].id]) {
      startQuestion(index)
      return
    }
    setPaused(false)
    audioRef.current.play().catch(() => setPaused(true))
  }

  const onTime = () => {
    const audio = audioRef.current
    if (stateRef.current.phase === 'gap' && audio.duration) setLeft(Math.max(1, Math.ceil(audio.duration - audio.currentTime)))
  }

  const question = questions[index]
  const running = (phase === 'question' || phase === 'gap') && !paused
  const hasAudio = manifest && questions.every((item) => manifest[item.id])

  let mainLabel = '▶ 전체 듣기 시작'
  if (!manifest) mainLabel = '불러오는 중…'
  else if (running) mainLabel = '❚❚ 잠시 멈춤'
  else if (paused) mainLabel = '▶ 이어 듣기'
  else if (phase === 'done') mainLabel = '↻ 처음부터 다시'

  const main = () => {
    if (running) pause()
    else if (paused) resume()
    else startQuestion(0)
  }

  let status = `모두 ${questions.length}문항이 차례로 재생됩니다.`
  if (phase === 'question') status = `${question.no}번 · ${typeLabel(question.type)} ${paused ? '(멈춤)' : '듣는 중'}`
  if (phase === 'gap') status = `${question.no}번의 답을 고르세요. 다음 문항까지 ${left}초`
  if (phase === 'done') status = '듣기가 끝났습니다.'

  return (
    <div className="listening playlist">
      <audio ref={audioRef} preload="auto" onEnded={advance} onTimeUpdate={onTime} />
      <p className="playlist-status" aria-live="polite">
        {status}
      </p>
      <div className="listening-bar">
        <button type="button" className="btn primary" disabled={!manifest || (!hasAudio && !speechSupported)} onClick={main}>
          {mainLabel}
        </button>
        {phase === 'gap' && (
          <button type="button" className="btn" onClick={() => startQuestion(index + 1)}>
            바로 다음 ▶
          </button>
        )}
      </div>
      <p className="muted small">번호를 누르면 그 문항부터 들을 수 있어요. 듣는 동안에는 화면을 켜 두세요.</p>
      <div className="navigator" role="group" aria-label="듣기 문항 번호">
        {questions.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`nav-no ${phase !== 'idle' && i === index ? 'current' : ''}`}
            disabled={!manifest}
            onClick={() => startQuestion(i)}
          >
            {item.no ?? i + 1}
          </button>
        ))}
      </div>
      {manifest && !hasAudio && <p className="muted small">녹음 음원이 없는 문항은 브라우저 음성(임시)으로 읽어 줍니다.</p>}
    </div>
  )
}
