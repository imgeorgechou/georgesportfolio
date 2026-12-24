import { Link } from 'react-router-dom'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

export default function NotFound() {
  const { t, to } = useLang()
  return (
    <main id="main" tabIndex={-1} className="wrap min-h-[50vh] py-20">
      <h1 className="h1">{t(ui.notFound)}</h1>
      <p className="body mt-4">{t(ui.notFoundBody)}</p>
      <Link className="btn mt-8" to={to('/')}>{t(ui.home)}</Link>
    </main>
  )
}
