import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Pic from '../components/Pic.jsx'
import { useLang } from '../i18n.jsx'

// 尋找回聲的專屬動畫：畫面固定，往下滑時沿著路線從車站走到大士爺廟。
export default function RouteWalk({ stops }) {
  const reduced = useReducedMotion()
  return reduced ? <StaticRoute stops={stops} /> : <WalkingRoute stops={stops} />
}

function WalkingRoute({ stops }) {
  const ref = useRef(null)
  const track = useRef(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // 前後各留一點停頓，第一站和最後一站才看得清楚
  const x = useTransform(scrollYProgress, [0.04, 0.94], [0, -distance])
  const boy = useTransform(scrollYProgress, [0.04, 0.94], ['0%', '100%'])

  useLayoutEffect(() => {
    const measure = () => setDistance(track.current.scrollWidth - track.current.parentElement.clientWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={ref} className="route">
      <div className="route-stage">
        <motion.ol ref={track} className="route-track" style={{ x }}>
          {stops.map((s, i) => <Stop key={s.img} stop={s} i={i} />)}
        </motion.ol>
        <div className="route-path wrap" aria-hidden="true">
          <motion.div className="route-boy" style={{ x: boy }}><img src="/img/echoes-boy.webp" width="410" height="410" alt="" /></motion.div>
          <motion.span className="route-walked" style={{ scaleX: scrollYProgress }} />
          <span className="route-dots">{stops.map((s) => <i key={s.img} />)}</span>
        </div>
      </div>
    </div>
  )
}

function Stop({ stop, i }) {
  const { t } = useLang()
  return (
    <li className="stop">
      <Pic name={stop.img} eager={i < 2} />
      <h3>{t(stop.name)}</h3>
    </li>
  )
}

/** 減少動態效果時：六站依序排開 */
function StaticRoute({ stops }) {
  return <ol className="route-static wrap">{stops.map((s, i) => <Stop key={s.img} stop={s} i={i} />)}</ol>
}
