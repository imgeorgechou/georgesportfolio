import { createContext, useContext, useMemo } from 'react'
import { useLocation } from 'react-router-dom'

// 語言由網址決定：/en 開頭是英文，其他是中文。不存在瀏覽器裡，所以連結給誰看都一樣。
const LangContext = createContext(null)

export function LangProvider({ children }) {
  const { pathname } = useLocation()
  const lang = /^\/en(\/|$)/.test(pathname) ? 'en' : 'zh'
  const value = useMemo(() => {
    const base = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
    const inEnglish = (p) => (p.startsWith('/#') ? `/en${p.slice(1)}` : p === '/' ? '/en' : `/en${p}`)
    return {
      lang,
      /** 取出目前語言的文字 */
      t: (text) => (typeof text === 'string' ? text : text[lang]),
      /** 站內連結：英文版自動加上 /en */
      to: (p) => (lang === 'en' ? inEnglish(p) : p),
      /** 同一頁的另一種語言 */
      otherUrl: lang === 'en' ? base : inEnglish(base),
      base,
    }
  }, [pathname, lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
