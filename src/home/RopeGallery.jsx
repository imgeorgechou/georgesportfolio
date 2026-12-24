import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from '@phosphor-icons/react'
import ProjectArt from '../components/ProjectArt.jsx'
import Pic from '../components/Pic.jsx'
import { projects } from '../content/projects.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

// 往下滑時，紅繩跟著捲動往下放，把五張大照片一張張掛起來。
export default function RopeGallery() {
  const wrapRef = useRef(null)
  const printRefs = useRef([])
  const { t } = useLang()
  const [rope, setRope] = useState(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start 75%', 'end 85%'] })
  const drawn = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  // 還沒開始放繩時藏起來，不然圓形線頭會變成一個孤立的紅點
  const visible = useTransform(drawn, [0, 0.004], [0, 1])

  // 量出每張照片的掛點，再把繩子路徑連起來。視窗大小改變時重算。
  useLayoutEffect(() => {
    const measure = () => {
      const box = wrapRef.current.getBoundingClientRect()
      const pts = printRefs.current.map((el) => ({
        x: el.offsetLeft + el.offsetWidth / 2,
        y: el.offsetTop,
        h: el.offsetHeight,
      }))
      let d = `M${pts[0].x} -160 L${pts[0].x} ${pts[0].y}`
      pts.slice(1).forEach((p, i) => {
        const a = pts[i]
        const from = a.y + a.h
        const bend = Math.max(60, (p.y - from) * 0.75)
        d += ` L${a.x} ${from} C${a.x} ${from + bend} ${p.x} ${p.y - bend} ${p.x} ${p.y}`
      })
      setRope({ d, w: box.width, h: box.height })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(wrapRef.current)
    return () => ro.disconnect()
  }, [])

  return (
    <section id="work" className="a-gallery" aria-label={t(ui.work)}>
      <div ref={wrapRef} className="relative wrap">
        {rope && (
          <svg className="a-trail" width={rope.w} height={rope.h} aria-hidden="true">
            <motion.path d={rope.d} style={reduced ? undefined : { pathLength: drawn, opacity: visible }} />
          </svg>
        )}
        {projects.map((p, i) => (
          <GalleryRow key={p.id} project={p} flip={i % 2 === 1} printRef={(el) => (printRefs.current[i] = el)} />
        ))}
      </div>
    </section>
  )
}

function GalleryRow({ project, flip, printRef }) {
  const { t, to } = useLang()
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 55%'] })
  const swing = useTransform(scrollYProgress, [0, 0.55, 1], flip ? [6, -2.4, 1.2] : [-6, 2.4, -1.2])

  return (
    <article ref={ref} className={`a-row ${flip ? 'a-row--flip' : ''}`}>
      <div ref={printRef} className="a-print-slot">
        <motion.div className="a-print" style={{ rotate: reduced ? (flip ? 1.2 : -1.2) : swing }}>
          <span className="a-clip" aria-hidden="true" />
          <div className="a-print-img">
            {project.id === 'feeleat' ? (
              <ProjectArt id="feeleat" />
            ) : (
              <Pic name={project.photo.name} alt={project.photo.alt} />
            )}
          </div>
        </motion.div>
      </div>
      <div className="a-row-text">
        <h2 className="text-[30px] font-bold leading-tight md:text-[44px]">{t(project.name)}</h2>
        <p className="mt-2 text-[17px] text-[#4a4e55]">{t(project.tagline)}</p>
        <dl className="a-row-facts">
          <dt>{t(ui.problem)}</dt><dd>{t(project.problem)}</dd>
          <dt>{t(ui.did)}</dt><dd>{t(project.did)}</dd>
          <dt>{t(ui.result)}</dt><dd className="font-bold">{t(project.result)}</dd>
        </dl>
        <Link className="btn" to={to(`/work/${project.slug}`)}>{t(ui.seeProject)} <ArrowRight size={18} weight="bold" aria-hidden="true" /></Link>
      </div>
    </article>
  )
}
