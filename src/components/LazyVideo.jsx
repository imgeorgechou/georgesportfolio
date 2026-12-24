import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play } from '@phosphor-icons/react'
import { useLang } from '../i18n.jsx'

/** 無聲循環影片。快滑到時才下載，離開畫面就暫停；減少動態效果時不自動播。 */
export default function LazyVideo({ src, poster, label, className = '' }) {
  const ref = useRef(null)
  const stoppedByUser = useRef(false)
  const [near, setNear] = useState(false)
  const [playing, setPlaying] = useState(false)
  const reduced = useReducedMotion()
  const { lang, t } = useLang()

  useEffect(() => {
    const el = ref.current
    const load = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '400px' })
    const play = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.pause()
      else if (!reduced && !stoppedByUser.current) el.play().catch(() => {})
    }, { threshold: 0.4 })
    load.observe(el)
    play.observe(el)
    return () => { load.disconnect(); play.disconnect() }
  }, [reduced, near])

  const toggle = () => {
    const el = ref.current
    stoppedByUser.current = !el.paused
    if (el.paused) el.play()
    else el.pause()
  }

  return (
    <div className={`video ${className}`}>
      <video ref={ref} src={near ? src : undefined} poster={poster} muted loop playsInline preload="none" aria-label={t(label)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button onClick={toggle} aria-label={playing ? (lang === 'zh' ? '暫停影片' : 'Pause video') : lang === 'zh' ? '播放影片' : 'Play video'}>
        {playing ? <Pause weight="fill" /> : <Play weight="fill" />}
      </button>
    </div>
  )
}
