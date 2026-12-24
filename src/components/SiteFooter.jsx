import { ArrowUpRight, DownloadSimple } from '@phosphor-icons/react'
import { useLang } from '../i18n.jsx'
import { contact } from '../content/profile.ts'
import { pdf, ui } from '../content/ui.ts'

export default function SiteFooter() {
  const { t } = useLang()
  return (
    <footer id="contact" className="wrap pb-16 pt-20 md:pb-24 md:pt-28">
      <h2 className="h2">{t(ui.contactTitle)}</h2>
      <a className="mail" href={`mailto:${contact.email}`}>
        <span>{contact.email}</span>
        <span className="mail-arrow" aria-hidden="true"><ArrowUpRight weight="bold" /></span>
      </a>
      <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <a className="btn" href={t(pdf)} download>{t(ui.download)} <DownloadSimple size={18} weight="bold" aria-hidden="true" /></a>
        <span className="flex gap-8">
          <a className="link" href={contact.linkedin}>LinkedIn</a>
          <a className="link" href={contact.github}>GitHub</a>
        </span>
      </p>
    </footer>
  )
}
