import '@fontsource/ibm-plex-sans-tc/chinese-traditional-400.css'
import '@fontsource/ibm-plex-sans-tc/chinese-traditional-600.css'
import '@fontsource/ibm-plex-sans-tc/400.css'
import '@fontsource/ibm-plex-sans-tc/600.css'
import '@fontsource-variable/bricolage-grotesque'
import './home-a.css'
import HangingCards from './HangingCards.jsx'
import RopeGallery from './RopeGallery.jsx'
import { profile, experience, sideProjects, contact } from '../../content/profile.ts'

export default function HomeA() {
  return (
    <div className="home-a overflow-x-clip">
      <header className="mx-auto flex max-w-[1320px] items-center justify-between px-5 pt-6 md:px-10">
        <a href="#top" className="font-semibold">周致祥 <span className="a-latin">George Zhou</span></a>
        <nav aria-label="主選單" className="flex gap-5 text-[15px] md:gap-8">
          <a className="a-link" href="#work">作品</a>
          <a className="a-link" href="#about">關於我</a>
          <a className="a-link" href="#contact">聯絡</a>
        </nav>
      </header>

      <main id="top">
        <section className="relative">
          <div className="mx-auto grid max-w-[1320px] gap-5 px-5 pt-10 md:px-10 lg:grid-cols-[1fr_360px] lg:items-end lg:pt-9">
            <h1 className="text-[34px] font-semibold leading-[1.25] md:text-[56px] lg:text-[62px] lg:leading-[1.2]">
              <span className="nb">把使用者的需求，</span><br />
              <span className="nb">變成團隊做得出來</span><span className="nb">的產品。</span>
            </h1>
            <p className="max-w-[34em] text-[15px] leading-7 text-[#4a4e55] lg:pb-2">{profile.zh.intro}</p>
          </div>
          <HangingCards />
        </section>

        <RopeGallery />

        <section className="border-t border-[#dfe3e8]" aria-labelledby="a-side">
          <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-10 md:py-28">
            <h2 id="a-side" className="text-[28px] font-semibold md:text-[40px]">其他做過的東西</h2>
            <ul className="mt-10 flex flex-wrap gap-4">
              {sideProjects.map((p) => (
                <li key={p.id} className="a-tag">
                  <h3 className="text-[18px] font-semibold">{p.zh.name}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-[#4a4e55]">{p.zh.note}</p>
                  <p className="mt-3 text-[13px] text-[#6a6f77]">{p.zh.tag}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="bg-[#eef2f6]">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-20 md:grid-cols-[300px_1fr] md:gap-20 md:px-10 md:py-28">
            <div className="a-polaroid">
              <img src={profile.photo.src} width={profile.photo.w} height={profile.photo.h} loading="lazy" alt={profile.zh.photoAlt} />
              <p className="pt-3 font-semibold">周致祥</p>
            </div>
            <div>
              <h2 className="text-[28px] font-semibold md:text-[40px]"><span className="nb">先看人怎麼用，</span><span className="nb">再決定做什麼</span></h2>
              <p className="mt-6 max-w-[36em] text-[17px] leading-8">{profile.zh.intro}</p>
              <dl className="mt-10 max-w-[640px]">
                {experience.map((e) => (
                  <div key={e.zh.what} className="grid grid-cols-[104px_1fr] border-t border-[#cfd6de] py-4 md:grid-cols-[140px_1fr]">
                    <dt className="text-[15px] text-[#5a5f67]">{e.when}</dt>
                    <dd><span className="font-semibold">{e.zh.what}</span><br /><span className="text-[15px] text-[#4a4e55]">{e.zh.note}</span></dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <footer id="contact" className="mx-auto max-w-[1320px] px-5 py-20 md:px-10 md:py-28">
          <h2 className="text-[28px] font-semibold md:text-[40px]">想聊聊的話，寫信給我</h2>
          <a className="a-mail a-latin" href={`mailto:${contact.email}`}>{contact.email}</a>
          <p className="mt-8 flex gap-6">
            <a className="a-link" href={contact.linkedin}>LinkedIn</a>
            <a className="a-link" href={contact.github}>GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  )
}
