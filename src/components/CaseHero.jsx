import { useLang } from '../i18n.jsx'
import { ui } from '../content/ui.ts'

/** 專案頁首屏：名稱、角色、問題／我做的／結果，加上這個專案自己的主視覺（children）。 */
export default function CaseHero({ project, bg, fg, children }) {
  const { t } = useLang()
  const meta = [['role', project.role], ['team', project.team], ['period', project.period]].filter(([, v]) => v)
  return (
    <section className="case-hero" style={{ '--bg': bg, '--fg': fg }}>
      <div className="wrap case-hero-grid">
        <div>
          <h1 className="case-title">{t(project.name)}</h1>
          <p className="case-tagline">{t(project.tagline)}</p>
          <dl className="case-meta">
            {meta.map(([k, v]) => <div key={k}><dt>{t(ui[k])}</dt><dd>{t(v)}</dd></div>)}
          </dl>
          <dl className="case-facts">
            <div><dt>{t(ui.problem)}</dt><dd>{t(project.problem)}</dd></div>
            <div><dt>{t(ui.did)}</dt><dd>{t(project.did)}</dd></div>
            <div className="is-result"><dt>{t(ui.result)}</dt><dd>{t(project.result)}</dd></div>
          </dl>
        </div>
        {children}
      </div>
    </section>
  )
}
