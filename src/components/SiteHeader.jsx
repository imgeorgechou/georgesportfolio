import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { useLang } from '../i18n.jsx'
import { ui } from '../content/ui.ts'

export default function SiteHeader() {
  const { lang, t, to, otherUrl } = useLang()
  return (
    <>
      <a className="skip" href="#main">{t(ui.skip)}</a>
      <header className="wrap flex items-center justify-between gap-3 py-5">
        <Link to={to('/')} className="logo-link" aria-label={t(ui.homeLink)}><Logo flip /></Link>
        <nav aria-label={t(ui.menu)} className="flex items-center gap-2.5 whitespace-nowrap text-[14px] min-[360px]:gap-4 min-[360px]:text-[15px] md:gap-8">
          <Link className="link" to={to('/#work')}>{t(ui.work)}</Link>
          <Link className="link" to={to('/about')}>{t(ui.about)}</Link>
          <a className="link" href="#contact">{t(ui.contact)}</a>
          <Link className="lang" to={otherUrl} state={{ keepScroll: true }} lang={lang === 'zh' ? 'en' : 'zh-Hant'} hrefLang={lang === 'zh' ? 'en' : 'zh-Hant'}>
            {lang === 'zh' ? 'English' : '中文'}
          </Link>
        </nav>
      </header>
    </>
  )
}
