import ProjectArt from '../components/ProjectArt.jsx'
import PbaEstimate from '../components/PbaEstimate.jsx'
import Lines from '../components/Lines.jsx'
import Pic from '../components/Pic.jsx'
import { projects } from '../content/projects.ts'
import { alsoAbout, contact, experience, profile } from '../content/profile.ts'
import { pbaStudy, sideProjects } from '../content/side.ts'
import { siteUrl, ui } from '../content/ui.ts'
import { feeleat } from '../content/cases/feeleat.ts'
import { echoes } from '../content/cases/echoes.ts'
import { kiln } from '../content/cases/kiln.ts'
import { bias } from '../content/cases/bias.ts'
import { cathay } from '../content/cases/cathay.ts'
import { useLang } from '../i18n.jsx'
import { HeadlineEn, HeadlineZh } from '../pages/Home.jsx'
import './print.css'

const cases = { feeleat, echoes, kiln, bias, cathay }
// 每個專案放一張證明做出來了的圖
const proof = { feeleat: 'feeleat-team', echoes: 'echoes-street-test', kiln: 'kiln-deliverables', bias: 'bias-booth', cathay: 'cathay-stage' }

/** 精簡 PDF 作品集：和網站讀同一份內容，1280×720 一頁，共 8 頁。 */
export default function PrintPage() {
  const { lang, t, to } = useLang()
  const show = (path) => siteUrl + (to(path) === '/' ? '' : to(path))
  return (
    <div className="print">
      <section className="sheet sheet-cover home">
        <p className="text-[20px] font-bold">{lang === 'zh' ? '周致祥 George Zhou' : 'George Zhou'}</p>
        <h1>{lang === 'zh' ? <HeadlineZh /> : <HeadlineEn />}</h1>
        <p className="cover-intro">{t(profile.intro)}</p>
        <div className="cover-cards">{projects.map((p) => <a key={p.id} href={show(`/work/${p.slug}`)}><ProjectArt id={p.id} /><b>{t(p.name)}</b></a>)}</div>
        <p className="cover-links"><a href={show('/')}>{show('/').replace('https://', '')}</a><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
      </section>

      {projects.map((p) => <ProjectSheet key={p.id} project={p} url={show(`/work/${p.slug}`)} />)}

      <section className="sheet sheet-side">
        <h2>{t(ui.sideTitle)}</h2>
        <div className="side-pba">
          <div><h3>{t(pbaStudy.name)}</h3><p>{t(pbaStudy.body)}</p><p className="side-small">{t(pbaStudy.did)}</p></div>
          <PbaEstimate />
        </div>
        <ul>{sideProjects.filter((s) => s.image).slice(0, 5).map((s) => <li key={s.id}><Pic name={s.image} eager /><h3>{t(s.name)}</h3><p>{t(s.note)}</p></li>)}</ul>
      </section>

      <section className="sheet sheet-about">
        <Pic name={profile.photo.name} alt={profile.photo.alt} eager />
        <div>
          <h2><Lines>{t(profile.aboutTitle)}</Lines></h2>
          <dl>{experience.map((e) => <div key={e.what.en}><dt>{t(e.when)}</dt><Pic name={e.logo} alt="" eager /><dd><b>{t(e.what)}</b> {t(e.note)}<p>{t(e.detail)}</p></dd></div>)}</dl>
          <p className="about-also">{alsoAbout.map((a) => t(a.title)).join(lang === 'zh' ? '・' : ' / ')}</p>
          <p className="cover-links"><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={contact.linkedin}>LinkedIn</a><a href={contact.github}>GitHub</a><a href={show('/')}>{show('/').replace('https://', '')}</a></p>
        </div>
      </section>
    </div>
  )
}

function ProjectSheet({ project: p, url }) {
  const { t } = useLang()
  const c = cases[p.id]
  return (
    <section className="sheet sheet-project" style={{ '--c': p.color, '--on': p.onColor }}>
      <div className="ps-side">
        <h2>{t(p.name)}</h2>
        <p className="ps-tag">{t(p.tagline)}</p>
        <div className="ps-art"><ProjectArt id={p.id} /></div>
        <dl>{[['role', p.role], ['team', p.team], ['period', p.period]].filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{t(ui[k])}</dt><dd>{t(v)}</dd></div>)}</dl>
      </div>
      <div className="ps-main">
        <div className="ps-top">
          <dl>
            <dt>{t(ui.problem)}</dt><dd>{t(p.problem)}</dd>
            <dt>{t(ui.result)}</dt><dd><b>{t(p.result)}</b></dd>
          </dl>
          <Pic name={proof[p.id]} eager />
        </div>
        <h3>{t(ui.did)}</h3>
        <ul>{c.did.items.map((it) => <li key={it.title.en}><h4>{t(it.title)}</h4><p>{t(it.body)}</p></li>)}</ul>
        <p className="ps-foot"><span>{t(c.did.credit)}</span><a href={url}>{url.replace('https://', '')}</a></p>
      </div>
    </section>
  )
}
