import { Link } from 'react-router-dom'
import { ArrowRight } from '@phosphor-icons/react'
import ProjectArt from './ProjectArt.jsx'
import { projects } from '../content/projects.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

export default function NextProject({ after }) {
  const { t, to } = useLang()
  const next = projects[(projects.findIndex((p) => p.id === after) + 1) % projects.length]
  return (
    <Link className="next" to={to(`/work/${next.slug}`)} style={{ '--next': next.color, '--next-fg': next.onColor }}>
      <span className="next-text">
        <span className="text-[15px]">{t(ui.next)}</span>
        <span className="next-name">{t(next.name)} <ArrowRight weight="bold" aria-hidden="true" /></span>
        <span className="mt-2">{t(next.tagline)}</span>
      </span>
      <span className="next-art"><ProjectArt id={next.id} /></span>
    </Link>
  )
}
