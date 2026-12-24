import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Pic from '../components/Pic.jsx'
import usePinnedStep from '../components/usePinnedStep.js'
import { useLang } from '../i18n.jsx'

// Feeleat 的專屬動畫：手機固定，往下滑切換紀錄畫面，旋鈕每步轉一格，最後掉出一顆扭蛋。
export default function CapsuleFlow({ steps }) {
  const reduced = useReducedMotion()
  return reduced ? <StaticFlow steps={steps} /> : <PinnedFlow steps={steps} />
}

function PinnedFlow({ steps }) {
  const { t } = useLang()
  const { ref, step } = usePinnedStep(steps.length)
  const done = step === steps.length - 1
  return (
    <div ref={ref} className="flow">
      <div className="flow-stage wrap">
        <ol className="flow-steps">
          {steps.map((s, i) => (
            <li key={s.img} className={i === step ? 'is-on' : ''}>
              <h3>{t(s.title)}</h3>
              <p>{t(s.body)}</p>
            </li>
          ))}
        </ol>
        <div className="flow-phone">
          {steps.map((s, i) => (
            <motion.div key={s.img} initial={false} animate={{ opacity: i === step ? 1 : 0 }} transition={{ duration: 0.2 }}>
              <Pic name={s.img} alt={s.title} eager />
            </motion.div>
          ))}
        </div>
        <div className="flow-machine" aria-hidden="true">
          <Knob turn={step} total={steps.length} />
          <span className="flow-chute" />
          <AnimatePresence>
            {done && (
              <motion.div className="flow-capsule" initial={{ y: -150, rotate: -120 }} animate={{ y: 0, rotate: 18 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ type: 'spring', stiffness: 150, damping: 11 }}>
                <Capsule />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function Knob({ turn, total }) {
  return (
    <div className="knob">
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i <= turn ? 'is-on' : ''} style={{ rotate: `${-72 + i * 36}deg` }} />
      ))}
      <motion.b initial={false} animate={{ rotate: -72 + turn * 36 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }} />
    </div>
  )
}

export function Capsule() {
  return (
    <svg viewBox="0 0 200 200">
      <path d="M8 100a92 92 0 0 1 184 0z" fill="#e6dcfb" />
      <path d="M8 100a92 92 0 0 0 184 0z" fill="#ffd35c" />
      <path d="M8 100h184" stroke="#5b3fb0" strokeWidth="7" />
      <path d="M38 78a66 66 0 0 1 40-40" stroke="#fff" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="100" cy="100" r="92" fill="none" stroke="#5b3fb0" strokeWidth="7" />
    </svg>
  )
}

/** 減少動態效果時：五個畫面直接排開，內容一樣 */
function StaticFlow({ steps }) {
  const { t } = useLang()
  return (
    <ol className="flow-static wrap">
      {steps.map((s) => (
        <li key={s.img}>
          <Pic name={s.img} alt={s.title} />
          <h3 className="h3 mt-4">{t(s.title)}</h3>
          <p className="small mt-1">{t(s.body)}</p>
        </li>
      ))}
    </ol>
  )
}
