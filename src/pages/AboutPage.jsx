import '../styles/home.css'
import ChatPhoto from '../home/ChatPhoto.jsx'
import Experience from '../components/Experience.jsx'
import Lines from '../components/Lines.jsx'
import { alsoAbout, profile } from '../content/profile.ts'
import { useLang } from '../i18n.jsx'

export default function AboutPage() {
  const { t } = useLang()
  return (
    <main id="main" tabIndex={-1}>
      <section className="wrap grid items-center gap-10 pb-16 pt-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:pb-24">
        <div>
          <h1 className="h1"><Lines>{t(profile.aboutTitle)}</Lines></h1>
          <p className="body mt-6">{t(profile.intro)}</p>
        </div>
        <ChatPhoto />
      </section>
      <section className="about-home">
        <div className="wrap section grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
          <Experience detailed />
          <ul className="grid content-start gap-8">
            {alsoAbout.map((a) => (
              <li key={a.title.en}>
                <h2 className="h3">{t(a.title)}</h2>
                <p className="mt-1 leading-7 text-[color:var(--soft)]">{t(a.body)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
