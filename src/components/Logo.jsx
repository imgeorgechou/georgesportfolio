import '../styles/logo.css'
import { useLang } from '../i18n.jsx'

// 名字圖檔的寬度（高度都是 64），由 scripts/logo.mjs 從 brand/ 產生
const nameWidth = { zh: 340, en: 224 }

/** 標誌：識別證加名字。大小由 CSS 變數 --logo-h 決定。
 *  flip 給頁首用：滑鼠移上去或鍵盤選到時，識別證翻成笑臉。
 *  圖片都是裝飾，可讀的名稱寫在外層連結。 */
export default function Logo({ flip = false }) {
  const { lang } = useLang()
  return (
    <span className={`logo ${flip ? 'logo--flip' : ''}`}>
      <span className="logo-badge">
        <img src="/img/badge-zhou.svg" width="48" height="58" alt="" className="logo-front" />
        {flip && <img src="/img/badge-smile.svg" width="48" height="58" alt="" className="logo-back" />}
      </span>
      <img src={`/img/name-${lang}.svg`} width={nameWidth[lang]} height="64" alt="" className="logo-name" />
    </span>
  )
}
