import '../styles/feeleat.css'
import CaseHero from '../components/CaseHero.jsx'
import DidList from '../components/DidList.jsx'
import IntroVideo from '../components/IntroVideo.jsx'
import LazyVideo from '../components/LazyVideo.jsx'
import Lines from '../components/Lines.jsx'
import NextProject from '../components/NextProject.jsx'
import Pic from '../components/Pic.jsx'
import ProjectArt from '../components/ProjectArt.jsx'
import CapsuleFlow from '../scenes/CapsuleFlow.jsx'
import { feeleat as c } from '../content/cases/feeleat.ts'
import { projects } from '../content/projects.ts'
import { voices } from '../content/profile.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

const project = projects.find((p) => p.id === 'feeleat')
const quote = voices.find((v) => v.id === 'feeleat')

export default function FeeleatPage() {
  const { t } = useLang()
  return (
    <main id="main" tabIndex={-1} className="feeleat">
      <CaseHero project={project} bg={project.color} fg="#fff">
        <div className="case-visual"><ProjectArt id="feeleat" /></div>
      </CaseHero>

      <section className="wrap section grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
        <div>
          <h2 className="h2"><Lines>{t(c.problem.title)}</Lines></h2>
          <p className="body mt-5">{t(c.problem.body)}</p>
          <p className="small mt-4">{t(c.problem.source)}</p>
        </div>
        <div className="self-center">
          <ul className="fe-thoughts">{c.problem.thoughts.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
          <p className="h3 mt-8">{t(c.problem.question)}</p>
        </div>
      </section>

      <section className="wrap section !pt-0">
        <DidList title={c.did.title} items={c.did.items} credit={c.did.credit} />
      </section>

      <section className="fe-band">
        <div className="wrap pt-20 md:pt-28">
          <h2 className="h2"><Lines>{t(c.flow.title)}</Lines></h2>
          <p className="mt-3 text-[color:var(--soft)]">{t(c.flow.note)}</p>
        </div>
        <CapsuleFlow steps={c.flow.steps} />
      </section>

      <section className="wrap section fe-product">
        <div>
          <h2 className="h2"><Lines>{t(c.product.title)}</Lines></h2>
          <p className="body mt-5">{t(c.product.body)}</p>
          <IntroVideo src="/video/feeleat-intro.mp4" poster="/video/feeleat-intro.webp" />
        </div>
        <LazyVideo src="/video/feeleat-demo.mp4" poster="/video/feeleat-demo.webp" label={c.product.demo} />
      </section>

      <section className="wrap section !pt-0">
        <h2 className="h2"><Lines>{t(c.results.title)}</Lines></h2>
        <p className="body mt-3">{t(c.results.body)}</p>
        <ul className="fe-stats">
          {c.results.items.map((r) => (
            <li key={r.value}>
              <strong>{r.value}</strong>
              <div>
                <h3 className="h3">{t(r.title)}</h3>
                <p className="mt-1 leading-7 text-[color:var(--soft)]">{t(r.body)}</p>
                {r.stat && <p className="small">{r.stat}</p>}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          <div className="grid content-start gap-8">
            <div className="limits">
              <h3 className="h3">{t(ui.limits)}</h3>
              <p className="mt-2 leading-8">{t(c.results.limits)}</p>
            </div>
            <blockquote className="fe-quote lg:ml-16">
              <p className="text-[20px] font-bold leading-[1.6]">{t(quote.text)}</p>
              <footer className="small mt-2">{t(quote.from)}</footer>
            </blockquote>
          </div>
          <Pic name={project.photo.name} alt={project.photo.alt} className="aspect-square w-full rounded-[14px] object-cover object-bottom" />
        </div>
      </section>

      <NextProject after="feeleat" />
    </main>
  )
}
