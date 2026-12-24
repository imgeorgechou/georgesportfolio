import '../styles/side.css'
import PbaEstimate from '../components/PbaEstimate.jsx'
import Pic from '../components/Pic.jsx'
import Reveal from '../components/Reveal.jsx'
import { pbaStudy, sideProjects } from '../content/side.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

export default function SideProjectsPage() {
  const { t } = useLang()
  return (
    <main id="main" tabIndex={-1} className="wrap">
      <h1 className="h1 pb-9 pt-10 md:pt-14">{t(ui.sideTitle)}</h1>

      <section className="pba">
        <div>
          <h2 className="h2">{t(pbaStudy.name)}</h2>
          <p className="body mt-4">{t(pbaStudy.body)}</p>
          <p className="mt-4 leading-7">{t(pbaStudy.did)}</p>
          <p className="small mt-3">{t(pbaStudy.facts)}</p>
        </div>
        <PbaEstimate />
      </section>

      <ul className="side-list">
        {sideProjects.filter((p) => p.image).map((p) => (
          <Reveal as="li" key={p.id} className={`side side--${p.id}`}>
            <Pic name={p.image} />
            <h2 className="h3 mt-4">{t(p.name)}</h2>
            <p className="mt-1 leading-7">{t(p.note)}</p>
            <p className="small mt-1">{t(p.tools)}</p>
          </Reveal>
        ))}
      </ul>
    </main>
  )
}
