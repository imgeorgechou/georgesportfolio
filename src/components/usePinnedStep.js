import { useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'

/** 固定畫面的段落用：把捲動進度換成第幾步（0 到 count-1）。
 *  外層高度最多 300vh，捲動速度完全由使用者決定。 */
export default function usePinnedStep(count) {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(Math.min(count - 1, Math.max(0, Math.floor(v * count)))))
  return { ref, step, progress: scrollYProgress }
}
