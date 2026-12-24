import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'
import ProjectArt from '../../components/shared/ProjectArt.jsx'
import { projects } from '../../content/projects.ts'

// 有機形狀。座標是 0–1，會跟著圖片大小縮放
const blobs = {
  feeleat: 'M0.16 0.06C0.36 -0.05 0.55 0.07 0.74 0.03C0.95 -0.01 1.03 0.2 0.98 0.42C0.94 0.6 1.02 0.78 0.9 0.92C0.76 1.06 0.56 0.95 0.38 0.98C0.17 1.02 0.02 0.93 0.02 0.72C0.02 0.55 0.1 0.48 0.05 0.32C0.02 0.2 0.05 0.11 0.16 0.06Z',
  echoes: 'M0.32 0.02C0.56 -0.04 0.9 0.02 0.97 0.22C1.04 0.42 0.86 0.5 0.92 0.7C0.98 0.92 0.78 1.01 0.55 0.98C0.36 0.95 0.24 1.03 0.1 0.93C-0.05 0.81 0.02 0.62 0.06 0.44C0.1 0.25 0.08 0.08 0.32 0.02Z',
  kiln: 'M0.5 0.01C0.72 0 0.8 0.13 0.92 0.27C1.04 0.42 0.99 0.65 0.93 0.8C0.86 0.97 0.68 0.99 0.5 0.98C0.3 0.98 0.12 0.98 0.05 0.8C-0.02 0.62 0.01 0.42 0.1 0.26C0.19 0.1 0.31 0.01 0.5 0.01Z',
  bias: 'M0.08 0.1C0.2 -0.03 0.42 0.05 0.6 0.02C0.8 -0.01 0.98 0.04 0.99 0.24C1 0.4 0.9 0.5 0.96 0.68C1.02 0.88 0.9 1 0.7 0.98C0.52 0.96 0.42 0.92 0.26 0.97C0.08 1.02 -0.01 0.88 0.02 0.68C0.04 0.52 0.1 0.44 0.04 0.3C0.01 0.22 0.01 0.17 0.08 0.1Z',
  cathay: 'M0.24 0.05C0.44 -0.04 0.7 0 0.86 0.1C1.02 0.21 1 0.4 0.97 0.58C0.94 0.78 0.98 0.93 0.78 0.97C0.6 1 0.46 0.97 0.28 0.98C0.08 1 0 0.86 0.01 0.66C0.02 0.48 -0.02 0.36 0.04 0.22C0.08 0.13 0.15 0.09 0.24 0.05Z',
}

export default function CardStack() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section id="work" className="c-wrap pt-20 md:pt-28" aria-labelledby="c-work">
      <h2 id="c-work" className="c-title"><span className="nb">先聽懂，</span><span className="nb">再動手做的五個專案</span></h2>
      <div ref={ref} className="c-stack">
        {projects.map((p, i) => <StackCard key={p.id} project={p} index={i} progress={scrollYProgress} />)}
      </div>
    </section>
  )
}

// 每張卡黏在畫面上方，下一張滑上來時，前一張縮小退到後面
function StackCard({ project, index, progress }) {
  const t = project.zh
  const reduced = useReducedMotion()
  const last = projects.length - 1
  const scale = useTransform(progress, [index / last, 1], [1, 1 - (last - index) * 0.035])
  return (
    <motion.article
      className={`c-card c-card--${project.id}`}
      style={{ '--i': index, '--c': project.color, '--on': project.onColor, scale: reduced || index === last ? 1 : scale }}
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id={`blob-${project.id}`} clipPathUnits="objectBoundingBox"><path d={blobs[project.id]} /></clipPath>
      </svg>
      <div className="c-card-text">
        <h3 className="text-[30px] font-extrabold leading-tight md:text-[46px]">{t.name}</h3>
        <p className="mt-1 text-[17px] font-semibold md:text-[19px]">{t.tagline}</p>
        <dl className="c-facts">
          <dt>問題</dt><dd>{t.problem}</dd>
          <dt>我做的</dt><dd>{t.did}</dd>
          <dt>結果</dt><dd>{t.result}</dd>
        </dl>
        <Link className="c-btn c-btn--card" to={`/soon/${project.id}`}>看專案 <ArrowUpRight size={18} weight="bold" aria-hidden="true" /></Link>
      </div>
      <div className="c-blob" style={{ clipPath: `url(#blob-${project.id})` }}>
        {project.id === 'feeleat' ? (
          <ProjectArt id="feeleat" />
        ) : (
          <img src={project.photo.src} width={project.photo.w} height={project.photo.h} loading="lazy" alt={t.photoAlt} />
        )}
      </div>
    </motion.article>
  )
}
