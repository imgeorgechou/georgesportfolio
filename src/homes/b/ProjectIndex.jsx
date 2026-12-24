import { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from '@phosphor-icons/react'
import ProjectArt from '../../components/shared/ProjectArt.jsx'
import { projects } from '../../content/projects.ts'

const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches

// 編號目錄。桌機：固定在畫面中，捲動時一格一格升起來；手機：直向排列，捲到哪格就亮哪格。
export default function ProjectIndex() {
  const [desktop, setDesktop] = useState(isDesktop)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setDesktop(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return desktop ? <IndexColumns /> : <IndexList />
}

function IndexColumns() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (reduced) return
    setActive(Math.min(projects.length - 1, Math.floor(p * projects.length)))
  })

  return (
    <section id="work" ref={ref} className={`b-pin ${reduced ? 'b-pin--static' : ''}`} aria-labelledby="b-work">
      <div className="b-stage">
        <div className="b-wrap w-full">
          <h2 id="b-work" className="b-title">作品</h2>
          <ol className="b-columns">
            {projects.map((p, i) => (
              <li
                key={p.id}
                className={`b-col ${i === active ? 'is-active' : ''}`}
                style={{ '--i': i, '--after': i > active ? 1 : 0, '--c': p.color, '--on': p.onColor }}
                onMouseEnter={() => setActive(i)}
              >
                <button className="b-tab" onClick={() => setActive(i)} onFocus={() => setActive(i)} aria-expanded={i === active}>
                  <span className="b-num">{i + 1}</span>
                  <span className="mt-6 block text-[21px] font-black leading-7">{p.zh.name}</span>
                  <span className="mt-2 block text-[14px] leading-6 text-[#565a61]">{p.zh.tagline}</span>
                </button>
                <Panel project={p} number={i + 1} hidden={i !== active} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Panel({ project, number, hidden }) {
  const t = project.zh
  return (
    <div className="b-panel" inert={hidden ? '' : undefined}>
      <div className="b-panel-text">
        <span className="b-num" aria-hidden="true">{number}</span>
        <h3 className="mt-5 text-[34px] font-black leading-[1.15]">{t.name}</h3>
        <p className="mt-2 text-[16px] font-bold leading-6">{t.tagline}</p>
        <p className="mt-5 text-[15px] leading-7">{t.problem}</p>
        <p className="mt-3 text-[15px] font-bold leading-7">{t.role}</p>
        <p className="text-[15px] font-bold leading-7">{t.shortResult}</p>
        <Link className="b-go" to={`/soon/${project.id}`}>看專案 <ArrowRight size={18} weight="bold" aria-hidden="true" /></Link>
      </div>
      <div className="b-panel-art"><ProjectArt id={project.id} /></div>
    </div>
  )
}

function IndexList() {
  return (
    <section id="work" className="b-wrap pt-16" aria-labelledby="b-work-m">
      <h2 id="b-work-m" className="b-title">作品</h2>
      <ol className="mt-8">
        {projects.map((p, i) => <IndexRow key={p.id} project={p} number={i + 1} />)}
      </ol>
    </section>
  )
}

function IndexRow({ project, number }) {
  const ref = useRef(null)
  const lit = useInView(ref, { margin: '-38% 0px -38% 0px' })
  const reduced = useReducedMotion()
  const t = project.zh
  return (
    <li ref={ref} className={`b-row ${lit || reduced ? 'is-lit' : ''}`} style={{ '--c': project.color, '--on': project.onColor }}>
      <div className="b-row-head">
        <span className="b-num" aria-hidden="true">{number}</span>
        <div>
          <h3 className="text-[26px] font-black leading-tight">{t.name}</h3>
          <p className="mt-1 font-bold leading-6">{t.tagline}</p>
        </div>
      </div>
      <div className="b-row-art"><ProjectArt id={project.id} /></div>
      <p className="mt-4 text-[15px] leading-7">{t.problem}</p>
      <p className="mt-2 text-[15px] font-bold leading-7">{t.role}<br />{t.shortResult}</p>
      <Link className="b-go" to={`/soon/${project.id}`}>看專案 <ArrowRight size={18} weight="bold" aria-hidden="true" /></Link>
    </li>
  )
}
