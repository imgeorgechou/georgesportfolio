import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowsClockwise, X } from '@phosphor-icons/react'
import ProjectArt from '../components/ProjectArt.jsx'
import { projects } from '../content/projects.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

// 每張卡靜止時的角度，和掛繩長度（px）
const rest = [-3, 2, -1.2, 2.6, -2.2]
const strap = [34, 22, 40, 18, 36]
// 卡片掛點在繩子上的位置（0–1）。繩子是一條拋物線，掛點高度由 ropeY 算出
const at = [0.115, 0.3075, 0.5, 0.6925, 0.885]
const ropeY = (t) => 8 + 4 * 74 * t * (1 - t)

export default function HangingCards() {
  const [open, setOpen] = useState(null)
  const { t } = useLang()
  return (
    <div className="a-rope-scene" role="group" aria-label={t(ui.cardsLabel)}>
      <svg className="a-rope" viewBox="0 0 1000 170" preserveAspectRatio="none" aria-hidden="true">
        <path d={`M-10 6 Q500 ${8 + 2 * 74} 1010 6`} />
      </svg>
      <div className="a-cards">
        {projects.map((p, i) => (
          <HangingCard
            key={p.id}
            project={p}
            index={i}
            open={open === p.id}
            onToggle={() => setOpen(open === p.id ? null : p.id)}
          />
        ))}
      </div>
    </div>
  )
}

function HangingCard({ project, index, open, onToggle }) {
  const controls = useAnimationControls()
  const reduced = useReducedMotion()
  const frontRef = useRef(null)
  const backRef = useRef(null)
  const angle = rest[index]
  const { t, to } = useLang()

  // 進場：從上面掉下來，掛住之後晃一次
  useEffect(() => {
    if (reduced) {
      controls.set({ y: 0, rotate: angle })
      return
    }
    const delay = 0.15 + index * 0.09
    controls.start({
      y: 0,
      rotate: angle,
      transition: {
        y: { type: 'spring', stiffness: 130, damping: 15, delay },
        rotate: { type: 'spring', stiffness: 46, damping: 4.5, delay: delay + 0.1 },
      },
    })
  }, [controls, reduced, angle, index])

  const swing = () => {
    if (reduced || open) return
    controls.start({ rotate: [angle, angle + 4, angle - 2.5, angle + 1, angle], transition: { duration: 1.1, ease: 'easeInOut' } })
  }

  const toggle = () => {
    onToggle()
    // 翻面後把鍵盤焦點移到另一面的按鈕
    setTimeout(() => (open ? frontRef : backRef).current?.focus({ preventScroll: true }), 60)
  }

  return (
    <motion.div
      className={`a-hang ${open ? 'is-open' : ''}`}
      style={{ '--x': `${at[index] * 100}%`, '--y': `${ropeY(at[index])}px`, '--strap': `${strap[index]}px` }}
      initial={reduced ? false : { y: -620, rotate: angle + (index % 2 ? -13 : 13) }}
      animate={controls}
      onHoverStart={swing}
      onKeyDown={(e) => e.key === 'Escape' && open && toggle()}
    >
      <span className="a-strap" aria-hidden="true" />
      <span className="a-clip" aria-hidden="true" />
      <div className="a-flip">
        <button ref={frontRef} className="a-face a-front" onClick={toggle} inert={open ? '' : undefined}>
          <span className="a-slot" aria-hidden="true" />
          <span className="a-photo"><ProjectArt id={project.id} /></span>
          <span className="mt-3 block text-[21px] font-bold leading-7">{t(project.name)}</span>
          <span className="mt-1 block text-[14px] leading-[1.55] text-[#4a4e55]">{t(project.tagline)}</span>
          <span className="a-front-foot">{t(ui.flip)} <ArrowsClockwise size={17} weight="bold" aria-hidden="true" /></span>
        </button>
        <div className="a-face a-back" inert={open ? undefined : ''}>
          <span className="a-slot" aria-hidden="true" />
          <button ref={backRef} className="a-close" onClick={toggle} aria-label={`${t(ui.flipBack)}：${t(project.name)}`}><X size={16} weight="bold" /></button>
          <p className="text-[18px] font-bold">{t(project.name)}</p>
          <dl className="a-facts">
            <dt>{t(ui.problem)}</dt><dd>{t(project.problem)}</dd>
            <dt>{t(ui.myRole)}</dt><dd>{t(project.role)}</dd>
            <dt>{t(ui.result)}</dt><dd>{t(project.shortResult)}</dd>
          </dl>
          <Link className="btn !min-h-10 !px-[14px] text-[14px]" to={to(`/work/${project.slug}`)}>{t(ui.seeProject)} <ArrowRight size={16} weight="bold" aria-hidden="true" /></Link>
        </div>
      </div>
    </motion.div>
  )
}
