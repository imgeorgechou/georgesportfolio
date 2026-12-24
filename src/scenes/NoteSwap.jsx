import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useTransform } from 'framer-motion'
import usePinnedStep from '../components/usePinnedStep.js'
import { useLang } from '../i18n.jsx'

// 偏見回收站的專屬動畫：舊便利貼揉成紙團掉進回收箱，黃色新便利貼貼上布告欄。
// 位置用 cqw / cqh（舞台寬高的百分比），桌機和手機各一組。
const wide = { ball: { x: -17.5, y: 46 }, note: { x: 25, y: 38, scale: 0.86 } }
const narrow = { ball: { x: -4, y: 58 }, note: { x: 1, y: 60, scale: 0.72 } }

export default function NoteSwap(props) {
  const reduced = useReducedMotion()
  return reduced ? <StaticSteps {...props} /> : <PinnedSwap {...props} />
}

function useNarrow() {
  const query = '(max-width: 1023px)'
  const [is, setIs] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setIs(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return is
}

function PinnedSwap({ steps, pair }) {
  const { t } = useLang()
  const to = useNarrow() ? narrow : wide
  const { ref, step, progress: p } = usePinnedStep(4)

  // 舊便利貼：揉成一團，換成紙團，再掉進回收箱
  const oldScale = useTransform(p, [0.74, 0.8], [1, 0.38])
  const oldTurn = useTransform(p, [0.74, 0.8], [-4, 150])
  const oldShow = useTransform(p, [0.785, 0.8], [1, 0])
  const ballShow = useTransform(p, [0.78, 0.795], [0, 1])
  const ballX = useTransform(p, [0.8, 0.9], ['0cqw', `${to.ball.x}cqw`])
  const ballY = useTransform(p, [0.8, 0.835, 0.9], ['0cqh', '-7cqh', `${to.ball.y}cqh`])
  const ballTurn = useTransform(p, [0.8, 0.9], [0, 260])
  // AI 分身：滑上來說話，寫新看法前離開
  const tabletY = useTransform(p, [0.2, 0.3, 0.66, 0.74], ['110cqh', '0cqh', '0cqh', '110cqh'])
  const sayScale = useTransform(p, [0.3, 0.35, 0.47, 0.5], [0, 1, 1, 0])
  // 新便利貼：寫好，再貼上布告欄
  const newScale = useTransform(p, [0.5, 0.56, 0.86, 0.96], [0, 1, 1, to.note.scale])
  const newX = useTransform(p, [0.86, 0.96], ['0cqw', `${to.note.x}cqw`])
  const newY = useTransform(p, [0.86, 0.96], ['0cqh', `${to.note.y}cqh`])
  const newTurn = useTransform(p, [0.5, 0.56, 0.86, 0.96], [14, 4, 4, -5])

  return (
    <div ref={ref} className="swap">
      <div className="swap-pin wrap">
        <ol className="swap-steps">
          {steps.items.map((s, i) => (
            <li key={s.title.en} className={i === step ? 'is-on' : ''}>
              <h3>{t(s.title)}</h3>
              <p>{t(s.body)}</p>
            </li>
          ))}
        </ol>
        <div className="swap-stage" aria-hidden="true">
          <motion.img className="swap-ball" src="/img/paper-ball.svg" alt="" style={{ opacity: ballShow, x: ballX, y: ballY, rotate: ballTurn }} />
          <img className="swap-bin" src="/img/bin.svg" alt="" />
          <div className="swap-board"><b>{t(steps.board)}</b><i /><i /><i /></div>
          <motion.div className="swap-tablet" style={{ y: tabletY }}><img src="/img/tablet.svg" alt="" /></motion.div>
          <motion.div className="swap-say" style={{ scale: sayScale }}>
            <p>{t(steps.say)}</p>
            <small>{t(steps.sayer)}</small>
          </motion.div>
          <motion.p className="sticky-note sticky-note--old" style={{ scale: oldScale, rotate: oldTurn, opacity: oldShow }}>{t(pair.old)}</motion.p>
          <motion.p className="sticky-note sticky-note--new" style={{ scale: newScale, x: newX, y: newY, rotate: newTurn }}>{t(pair.real)}</motion.p>
        </div>
      </div>
    </div>
  )
}

/** 減少動態效果時：四步直接排開 */
function StaticSteps({ steps, pair }) {
  const { t } = useLang()
  const pictures = [
    <p key="0" className="sticky-note sticky-note--old">{t(pair.old)}</p>,
    <figure key="1"><img src="/img/tablet.svg" alt="" className="h-[150px]" /><figcaption className="mt-2 text-[15px] leading-6">{t(steps.say)}</figcaption></figure>,
    <p key="2" className="sticky-note sticky-note--new">{t(pair.real)}</p>,
    <img key="3" src="/img/bin.svg" alt="" className="h-[200px]" />,
  ]
  return (
    <ol className="swap-static wrap">
      {steps.items.map((s, i) => (
        <li key={s.title.en}>
          <div className="swap-picture">{pictures[i]}</div>
          <h3 className="h3 mt-5">{t(s.title)}</h3>
          <p className="mt-1 leading-7">{t(s.body)}</p>
        </li>
      ))}
    </ol>
  )
}
