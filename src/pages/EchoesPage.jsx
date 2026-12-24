import '../styles/echoes.css'
import CaseHero from '../components/CaseHero.jsx'
import DidList from '../components/DidList.jsx'
import Lines from '../components/Lines.jsx'
import NextProject from '../components/NextProject.jsx'
import Pic from '../components/Pic.jsx'
import RouteWalk from '../scenes/RouteWalk.jsx'
import { echoes as c } from '../content/cases/echoes.ts'
import { projects } from '../content/projects.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

const project = projects.find((p) => p.id === 'echoes')

export default function EchoesPage() {
  const { t } = useLang()
  return (
    <main id="main" tabIndex={-1} className="echoes">
      <CaseHero project={project} bg="#4a1710" fg="#fff">
        <div className="case-visual ec-visual">
          <Pic name="echoes-scene-fire" className="ec-fire" eager />
          <Pic name="echoes-phone" className="ec-phone" eager />
          <Pic name="echoes-boy" className="ec-boy" eager />
        </div>
      </CaseHero>

      <section className="wrap section grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="h2"><Lines>{t(c.problem.title)}</Lines></h2>
          <p className="body mt-5">{t(c.problem.body)}</p>
        </div>
        <Pic name={project.photo.name} alt={project.photo.alt} className="rounded-[14px]" />
      </section>

      <section className="wrap section !pt-0">
        <DidList title={c.did.title} items={c.did.items} credit={c.did.credit} layout="rows" />
      </section>

      <section>
        <div className="wrap pb-10">
          <h2 className="h2"><Lines>{t(c.route.title)}</Lines></h2>
          <p className="body mt-3">{t(c.route.body)} <span className="text-[color:var(--mute)]">{t(c.route.note)}</span></p>
        </div>
        <RouteWalk stops={c.route.stops} />
      </section>

      <section className="wrap section">
        <h2 className="h2"><Lines>{t(c.product.title)}</Lines></h2>
        <Pic name={c.product.screens.name} alt={c.product.screens.alt} className="mt-8 w-full rounded-[18px]" />
        <ul className="ec-systems">
          {c.product.items.map((s) => (
            <li key={s.title.en}>
              <h3 className="h3">{t(s.title)}</h3>
              <p className="mt-1 leading-7 text-[color:var(--soft)]">{t(s.body)}</p>
            </li>
          ))}
        </ul>
        <div className="ec-photos">
          {c.product.photos.map((p) => <Pic key={p.name} name={p.name} alt={p.alt} />)}
        </div>
      </section>

      <section className="ec-result">
        <div className="wrap section grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="h2"><Lines>{t(c.results.title)}</Lines></h2>
            <p className="body mt-5">{t(c.results.also)}</p>
          </div>
          <div>
            <ul className="ec-numbers">
              {c.results.items.map((r) => <li key={r.value}><strong>{r.value}</strong><span className="text-[18px] leading-8">{t(r.body)}</span></li>)}
            </ul>
            <p className="mt-9 border-t-2 border-[#8f2a1f] pt-4 leading-7"><b className="block">{t(ui.limits)}</b>{t(c.results.limits)}</p>
          </div>
        </div>
      </section>

      <NextProject after="echoes" />
    </main>
  )
}
