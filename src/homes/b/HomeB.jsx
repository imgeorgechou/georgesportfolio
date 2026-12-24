import '@fontsource-variable/noto-sans-tc'
import '@fontsource-variable/archivo/wdth.css'
import './home-b.css'
import ProjectIndex from './ProjectIndex.jsx'
import { profile, experience, sideProjects, contact } from '../../content/profile.ts'

export default function HomeB() {
  return (
    <div className="home-b">
      <header className="b-wrap flex items-baseline justify-between pt-6">
        <a href="#top" className="text-[17px] font-black">周致祥</a>
        <nav aria-label="主選單" className="flex gap-5 text-[15px] font-bold md:gap-9">
          <a className="b-link" href="#work">作品</a>
          <a className="b-link" href="#about">關於我</a>
          <a className="b-link" href="#contact">聯絡</a>
        </nav>
      </header>

      <main id="top">
        <section className="b-wrap b-hero">
          <h1 className="b-giant">
            <span className="block">把使用者的需求，</span>
            <span className="block">變成團隊</span>
            <span className="block">做得出來的產品。</span>
          </h1>
          <div className="b-slab">
            <img src={profile.photo.src} width={profile.photo.w} height={profile.photo.h} alt={profile.zh.photoAlt} />
            <p>{profile.zh.intro}</p>
          </div>
        </section>

        <ProjectIndex />

        <section className="b-wrap py-20 md:py-32" aria-labelledby="b-side">
          <h2 id="b-side" className="b-title">其他作品</h2>
          <ul className="mt-8 md:mt-12">
            {sideProjects.map((p) => (
              <li key={p.id} className="b-side-row">
                <h3 className="text-[20px] font-black md:text-[26px]">{p.zh.name}</h3>
                <p className="leading-7">{p.zh.note}</p>
                <p className="text-[14px] text-[#565a61] md:text-right">{p.zh.tag}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="b-about">
          <div className="b-wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
            <h2 className="text-[38px] font-black leading-[1.2] md:text-[68px]">
              <span className="nb">念過資管，</span><br /><span className="nb">現在念服務科學</span>
            </h2>
            <dl>
              {experience.map((e) => (
                <div key={e.zh.what} className="b-exp">
                  <dt>{e.when}</dt>
                  <dd><strong>{e.zh.what}</strong><span>{e.zh.note}</span></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <footer id="contact" className="b-wrap py-20 md:py-28">
          <h2 className="b-title">聯絡</h2>
          <a className="b-mail" href={`mailto:${contact.email}`}>{contact.email}</a>
          <p className="mt-10 flex gap-8 font-bold">
            <a className="b-link" href={contact.linkedin}>LinkedIn</a>
            <a className="b-link" href={contact.github}>GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  )
}
