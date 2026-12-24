import Logo from '../components/Logo.jsx'
import ProjectArt from '../components/ProjectArt.jsx'
import { projects } from '../content/projects.ts'
import { useLang } from '../i18n.jsx'
import { HeadlineEn, HeadlineZh } from '../pages/Home.jsx'
import './print.css'

/** 分享預覽圖 1200×630，由 scripts/exports.mjs 截圖 */
export default function ShareCard() {
  const { lang } = useLang()
  return (
    <div className="share home">
      <div className="share-name"><Logo /></div>
      <h1 className="share-title">{lang === 'zh' ? <HeadlineZh /> : <HeadlineEn />}</h1>
      <svg viewBox="0 0 1200 90" className="share-rope"><path d="M-10 10Q600 110 1210 10" fill="none" stroke="#e0242c" strokeWidth="6" /></svg>
      <div className="share-cards">
        {projects.map((p, i) => <div key={p.id} style={{ rotate: `${[-3, 2, -1.2, 2.6, -2.2][i]}deg`, marginTop: [0, 22, 32, 22, 0][i] }}><span className="a-clip" /><ProjectArt id={p.id} /></div>)}
      </div>
    </div>
  )
}
