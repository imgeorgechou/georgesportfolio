import '../styles/kiln.css'
import CaseHero from '../components/CaseHero.jsx'
import DidList from '../components/DidList.jsx'
import LazyVideo from '../components/LazyVideo.jsx'
import Lines from '../components/Lines.jsx'
import NextProject from '../components/NextProject.jsx'
import Pic from '../components/Pic.jsx'
import JourneyPath from '../scenes/JourneyPath.jsx'
import { kiln as c } from '../content/cases/kiln.ts'
import { projects } from '../content/projects.ts'
import { voices } from '../content/profile.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

const project = projects.find((p) => p.id === 'kiln')
const quote = voices.find((v) => v.id === 'kiln')

export default function KilnPage() {
  const { t } = useLang()
  return (
    <main id="main" tabIndex={-1} className="kiln">
      <CaseHero project={project} bg="linear-gradient(135deg, #cfe8b9, #8fc6c2)" fg="#10231d">
        <div className="case-visual ki-visual">
          <span className="ki-sun" />
          <Pic name="kiln-jar" className="ki-jar" eager />
          <Pic name="kiln-teapot" className="ki-teapot" eager />
        </div>
      </CaseHero>

      <section className="wrap section grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <h2 className="h2"><Lines>{t(c.problem.title)}</Lines></h2>
          <p className="body mt-5">{t(c.problem.body)}</p>
          <ul className="ki-gaps mt-9">
            {c.problem.gaps.map((g) => (
              <li key={g.title.en}>
                <h3 className="h3">{t(g.title)}</h3>
                <p className="mt-1 leading-7 text-[color:var(--soft)]">{t(g.body)}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Pic name={project.photo.name} alt={project.photo.alt} className="w-full rounded-[14px]" />
          <p className="mt-5 leading-8">{t(c.problem.keep)}</p>
        </div>
      </section>

      <section className="wrap section ki-did !pt-0">
        <div><DidList title={c.did.title} items={c.did.items} credit={c.did.credit} layout="one" /></div>
        <Pic name={c.did.poster.name} alt={c.did.poster.alt} />
      </section>

      <section className="ki-journey">
        <div className="wrap section">
          <h2 className="h2">{t(c.journey.title)}</h2>
          <p className="body mt-3">{t(c.journey.body)}</p>
          <JourneyPath stages={c.journey.stages} mine={c.journey.mine} />
        </div>
      </section>

      <section className="wrap section">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 className="h2"><Lines>{t(c.results.title)}</Lines></h2>
            <p className="body mt-4">{t(c.results.body)}</p>
            <blockquote className="mt-8">
              <p className="text-[24px] font-bold leading-[1.55]">{t(quote.text)}</p>
              <footer className="small mt-1">{t(quote.from)}</footer>
            </blockquote>
          </div>
          <LazyVideo src="/video/kiln-studio.mp4" poster="/video/kiln-studio.webp" label={c.results.video} />
        </div>
        <div className="limits mt-14 !max-w-none">
          <h3 className="h3">{t(ui.limits)}</h3>
          <p className="mt-2 leading-8">{t(c.results.limits)}</p>
          <ul className="ki-watch">{c.results.watch.map((w) => <li key={w.en}>{t(w)}</li>)}</ul>
        </div>
      </section>

      <NextProject after="kiln" />
    </main>
  )
}
