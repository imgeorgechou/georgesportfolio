import '../styles/home.css'
import { Link } from 'react-router-dom'
import { ArrowRight } from '@phosphor-icons/react'
import HangingCards from '../home/HangingCards.jsx'
import RopeGallery from '../home/RopeGallery.jsx'
import SideCollage from '../home/SideCollage.jsx'
import ChatPhoto from '../home/ChatPhoto.jsx'
import Experience from '../components/Experience.jsx'
import Lines from '../components/Lines.jsx'
import { profile } from '../content/profile.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

export default function Home() {
  const { lang, t, to } = useLang()
  return (
    <main id="main" tabIndex={-1} className="home">
      <section className="relative">
        <div className="wrap grid gap-5 pt-6 lg:grid-cols-[1fr_370px] lg:items-end lg:gap-10 lg:pt-7">
          <h1 className="h1">{lang === 'zh' ? <HeadlineZh /> : <HeadlineEn />}</h1>
          <p className="max-w-[36em] text-[15px] leading-7 text-[color:var(--soft)] lg:pb-2">{t(profile.intro)}</p>
        </div>
        <HangingCards />
      </section>

      <RopeGallery />

      <section className="wrap pb-20 md:pb-28" aria-labelledby="side">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="side" className="h2">{t(ui.sideTitle)}</h2>
          <Link className="link inline-flex items-center gap-2 font-bold" to={to('/side-projects')}>{t(ui.sideAll)} <ArrowRight weight="bold" aria-hidden="true" /></Link>
        </div>
        <SideCollage />
      </section>

      <section className="about-home">
        <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <ChatPhoto />
          <div>
            <h2 className="h2"><Lines>{t(profile.aboutTitle)}</Lines></h2>
            <p className="body mt-5">{t(profile.intro)}</p>
            <Experience className="mt-8" />
            <Link className="btn mt-8" to={to('/about')}>{t(ui.moreAbout)} <ArrowRight size={18} weight="bold" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export const HeadlineZh = () => (
  <>
    <span className="nb">把<span className="pill">使用者的需求</span>，</span><br />
    <span className="nb">變成團隊<span className="pill pill--fill">做得出來</span></span><span className="nb">的產品。</span>
  </>
)

export const HeadlineEn = () => (
  <>
    I turn <span className="pill">what users need</span> into products teams <span className="pill pill--fill">can build</span>.
  </>
)
