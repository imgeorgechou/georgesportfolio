import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import Pic from '../components/Pic.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLang } from '../i18n.jsx'

// 古峰窯的專屬動畫：一條路隨捲動畫出來，串起四個階段和六項介入。
// 路的樣子和流程圖成品上的那條路一樣，寬底加中線。
export default function JourneyPath({ stages, mine }) {
  const { t } = useLang()
  const box = useRef(null)
  const dots = useRef([])
  const [road, setRoad] = useState(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 70%', 'end 75%'] })
  const drawn = useSpring(scrollYProgress, { stiffness: 160, damping: 32 })

  // 量出每一站的位置，用曲線連起來；視窗大小改變時重算
  useLayoutEffect(() => {
    const measure = () => {
      const b = box.current.getBoundingClientRect()
      const pts = dots.current.map((d) => {
        const r = d.getBoundingClientRect()
        return [r.left - b.left + r.width / 2, r.top - b.top + r.height / 2]
      })
      pts.push([pts[0][0], b.height - 20])
      const d = pts.slice(1).reduce((path, [x, y], i) => {
        const [px, py] = pts[i]
        const mid = (y - py) / 2
        return `${path} C${px} ${py + mid} ${x} ${y - mid} ${x} ${y}`
      }, `M${pts[0][0]} ${pts[0][1]}`)
      setRoad({ d, w: b.width, h: b.height })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  return (
    <ol ref={box} className="journey">
      {road && (
        <svg className="journey-road" width={road.w} height={road.h} aria-hidden="true">
          <path className="journey-base" d={road.d} />
          <motion.path className="journey-line" d={road.d} style={reduced ? undefined : { pathLength: drawn }} />
        </svg>
      )}
      {stages.map((s, i) => (
        <li key={s.name.en} className="stage">
          <span ref={(el) => (dots.current[i] = el)} className="stage-dot" aria-hidden="true" />
          <Reveal className="stage-img"><Pic name={s.img.name} alt={s.img.alt} /></Reveal>
          <div className="stage-text">
            <h3 className="text-[24px] font-bold leading-snug md:text-[30px]">{t(s.name)}</h3>
            {s.items.map((it) => (
              <div key={it.title.en} className="stage-item">
                <h4 className="font-bold">{t(it.title)} {it.mine && <span className="stage-mine">{t(mine)}</span>}</h4>
                <p className="mt-1 leading-7 text-[color:var(--soft)]">{t(it.body)}</p>
              </div>
            ))}
          </div>
        </li>
      ))}
    </ol>
  )
}
