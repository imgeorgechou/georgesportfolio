import '../styles/cathay.css'
import CaseHero from '../components/CaseHero.jsx'
import Lines from '../components/Lines.jsx'
import NextProject from '../components/NextProject.jsx'
import Pic from '../components/Pic.jsx'
import Reveal from '../components/Reveal.jsx'
import { cathay as c } from '../content/cases/cathay.ts'
import { projects } from '../content/projects.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

const project = projects.find((p) => p.id === 'cathay')

// 實習經歷，保持簡短：沒有專屬動畫，只有輕微進場。
export default function CathayPage() {
  const { t } = useLang()
  return (
    <main id="main" tabIndex={-1}>
      <CaseHero project={project} bg="#eceef1">
        <div className="case-visual ca-visual"><Pic name={project.photo.name} alt={project.photo.alt} eager /></div>
      </CaseHero>

      <section className="wrap section">
        <h2 className="h2"><Lines>{t(c.problem.title)}</Lines></h2>
        <p className="body mt-5">{t(c.problem.body)}</p>
      </section>

      <section className="wrap section !pt-0">
        <h2 className="h2"><Lines>{t(c.did.title)}</Lines></h2>
        <ul className="ca-work">
          {c.did.items.map((it) => (
            <Reveal as="li" key={it.title.en}>
              {it.img && <Pic name={it.img.name} alt={it.img.alt} />}
              <div className={it.img ? 'mt-5' : 'contents'}>
                <h3 className="h3">{t(it.title)}</h3>
                <p className="mt-1 leading-7 text-[color:var(--soft)]">{t(it.body)}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="credit">{t(c.did.credit)}</p>
      </section>

      <section className="ca-result">
        <div className="wrap section">
          <h2 className="h2"><Lines>{t(c.results.title)}</Lines></h2>
          <p className="mt-8 max-w-[44em] leading-8"><b className="block">{t(ui.limits)}</b>{t(c.results.limits)}</p>
        </div>
      </section>

      <NextProject after="cathay" />
    </main>
  )
}
