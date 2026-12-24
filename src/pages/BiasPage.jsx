import '../styles/bias.css'
import { Check, X } from '@phosphor-icons/react'
import CaseHero from '../components/CaseHero.jsx'
import DidList from '../components/DidList.jsx'
import LazyVideo from '../components/LazyVideo.jsx'
import Lines from '../components/Lines.jsx'
import NextProject from '../components/NextProject.jsx'
import Pic from '../components/Pic.jsx'
import NoteSwap from '../scenes/NoteSwap.jsx'
import { bias as c } from '../content/cases/bias.ts'
import { projects } from '../content/projects.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

const project = projects.find((p) => p.id === 'bias')

export default function BiasPage() {
  const { t } = useLang()
  return (
    <main id="main" tabIndex={-1} className="bias">
      <div className="bi-hero">
        <CaseHero project={project} bg="#a8d0e8" fg="#151515">
          <div className="case-visual bi-visual">
            <Pic name={project.photo.name} alt={project.photo.alt} className="bi-booth" eager />
            <img className="bi-note" src="/img/note-yellow.svg" alt="" />
            <img className="bi-ball" src="/img/paper-ball.svg" alt="" />
          </div>
        </CaseHero>
      </div>

      <section className="wrap section">
        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
          <div>
            <h2 className="h2"><Lines>{t(c.problem.title)}</Lines></h2>
            <p className="body mt-5">{t(c.problem.body)}</p>
          </div>
          <div className="bi-score">
            <strong>{c.problem.score}</strong>
            <p className="mt-3 leading-7">{t(c.problem.scoreNote)}</p>
          </div>
        </div>
        <ul className="bi-pairs">
          {c.problem.pairs.map((x) => (
            <li key={x.dept.en}>
              <h3 className="h3">{t(x.dept)}</h3>
              <p className="is-old"><X weight="bold" aria-hidden="true" />{t(x.old)}</p>
              <p className="is-real"><Check weight="bold" aria-hidden="true" />{t(x.real)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section !pt-0">
        <DidList title={c.did.title} items={c.did.items} credit={c.did.credit} layout="rows" />
      </section>

      <section className="bi-versions">
        <div className="wrap section">
          <h2 className="h2">{t(c.versions.title)}</h2>
          <ol>
            {c.versions.items.map((v) => (
              <li key={v.name.en}>
                <div className="bi-frame">{v.img ? <Pic name={v.img.name} alt={v.img.alt} /> : <img src={`/img/${v.svg}.svg`} alt="" />}</div>
                <h3 className="h3 mt-4">{t(v.date)}　{t(v.name)}</h3>
                <p className="mt-1 leading-7">{t(v.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <h2 className="h2 wrap pb-8 pt-20 md:pt-28"><Lines>{t(c.steps.title)}</Lines></h2>
        <NoteSwap steps={c.steps} pair={c.problem.pairs[0]} />
      </section>

      <section className="wrap section grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="h2"><Lines>{t(c.avatars.title)}</Lines></h2>
          <p className="body mb-7 mt-3">{t(c.avatars.note)}</p>
          <ul className="bi-avatars">{c.avatars.list.map((a) => <li key={a.who.en}><b>{t(a.who)}</b><span>{t(a.line)}</span></li>)}</ul>
        </div>
        <LazyVideo src="/video/bias-animation.mp4" poster="/video/bias-animation.webp" label={c.avatars.video} className="bi-line" />
      </section>

      <section className="wrap section !pt-0 grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Pic name={c.results.team.name} alt={c.results.team.alt} className="bi-line" />
        <div>
          <h2 className="h2"><Lines>{t(c.results.title)}</Lines></h2>
          <p className="body mt-5">{t(c.results.body)}</p>
          <div className="limits mt-8">
            <h3 className="h3">{t(ui.limits)}</h3>
            <p className="mt-2 leading-8">{t(c.results.limits)}</p>
          </div>
          {t(c.results.awardNote) && <p className="small mt-4">{t(c.results.awardNote)}</p>}
        </div>
      </section>

      <NextProject after="bias" />
    </main>
  )
}
