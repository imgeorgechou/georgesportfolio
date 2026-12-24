import { Link } from 'react-router-dom'
import { ArrowRight } from '@phosphor-icons/react'
import ProjectArt from './ProjectArt.jsx'
import { projects } from '../content/projects.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

/** 專案頁最後的大連結。最後一個專案之後接 Side Projects。 */
export default function NextProject({ after }) {
  const { t, to } = useLang()
  const next = projects[projects.findIndex((p) => p.id === after) + 1]
  const style = next ? { '--next': next.color, '--next-fg': next.onColor } : { '--next': '#e4eef8', '--next-fg': '#111214' }
  return (
    <Link className={`next ${next ? '' : 'next--side'}`} to={to(next ? `/work/${next.slug}` : '/side-projects')} style={style}>
      <span className="next-text">
        <span className="text-[15px]">{t(next ? ui.next : ui.nextSide)}</span>
        <span className="next-name">{t(next ? next.name : ui.sideTitle)} <ArrowRight weight="bold" aria-hidden="true" /></span>
        <span className="mt-2">{t(next ? next.tagline : ui.sideNote)}</span>
      </span>
      {next && <span className="next-art"><ProjectArt id={next.id} /></span>}
    </Link>
  )
}
