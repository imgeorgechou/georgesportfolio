import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { pages } from '../content/pages.ts'
import { ui } from '../content/ui.ts'

// 換頁時要做的事：更新標題和語言、捲到正確位置、把鍵盤焦點帶到新頁面。
export default function PageEffects() {
  const { pathname, hash, state } = useLocation()
  const action = useNavigationType()
  const { lang, base, t } = useLang()

  useEffect(() => {
    const page = pages.find((p) => p.path === base.replace(/\/$/, '')) ?? (base === '/' ? pages[0] : null)
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant'
    document.title = page ? t(page.title) : t(ui.notFound)
    document.querySelector('meta[name="description"]')?.setAttribute('content', page ? t(page.description) : t(ui.notFoundBody))
  }, [base, lang, t])

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    if (action !== 'PUSH' || state?.keepScroll) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.querySelector('main')?.focus({ preventScroll: true })
  }, [pathname, hash, action, state])

  return null
}
