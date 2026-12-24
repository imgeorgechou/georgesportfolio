import '@fontsource-variable/chiron-goround-tc'
import './home-c.css'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import ChatPhoto from './ChatPhoto.jsx'
import CardStack from './CardStack.jsx'
import { profile, experience, sideProjects, contact } from '../../content/profile.ts'

export default function HomeC() {
  return (
    <div className="home-c">
      <main id="top">
        <section className="c-hero">
          <ChatPhoto />
          <div className="c-intro">
            <header className="flex items-center justify-between gap-4">
              <a href="#top" className="text-[17px] font-extrabold">周致祥</a>
              <nav aria-label="主選單" className="flex gap-4 text-[15px] font-semibold md:gap-6">
                <a className="c-link" href="#work">作品</a>
                <a className="c-link" href="#about">關於我</a>
                <a className="c-link" href="#contact">聯絡</a>
              </nav>
            </header>
            <h1 className="c-headline">
              <span className="nb">把<span className="c-pill">使用者</span></span>
              <span className="nb">的<span className="c-pill c-pill--fill">需求</span>，</span><br />
              <span className="nb">變成<span className="c-pill">團隊</span></span>
              <span className="nb">做得出來</span><br />
              <span className="nb">的<span className="c-pill">產品</span>。</span>
            </h1>
            <div>
              <p className="max-w-[34em] text-[16px] leading-8">{profile.zh.intro}</p>
              <p className="mt-7 flex flex-wrap items-center gap-3">
                <a className="c-btn" href="#work">看作品 <ArrowDown size={18} weight="bold" aria-hidden="true" /></a>
                <a className="c-btn c-btn--line" href={`mailto:${contact.email}`}>寫信給我</a>
              </p>
            </div>
          </div>
        </section>

        <CardStack />

        <section className="c-wrap py-20 md:py-28" aria-labelledby="c-side">
          <h2 id="c-side" className="c-title">還做過這些</h2>
          <ul className="c-collage">
            {sideProjects.map((p) => (
              <li key={p.id} className={`c-tile c-tile--${p.id}`}>
                {p.image && <img src={p.image} alt="" loading="lazy" />}
                <div className="c-tile-text">
                  <h3 className="text-[19px] font-extrabold">{p.zh.name}</h3>
                  <p className="mt-1 text-[15px] leading-7">{p.zh.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="c-about" aria-labelledby="c-about-title">
          <h2 id="c-about-title" className="c-title">關於我</h2>
          <ol className="c-chat">
            {experience.map((e, i) => (
              <motion.li
                key={e.zh.what}
                className={i % 2 ? 'c-say c-say--right' : 'c-say'}
                initial={{ y: 20 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
              >
                <span className="text-[14px]">{e.when}</span>
                <strong className="block text-[20px] font-extrabold">{e.zh.what}</strong>
                <span className="text-[15px]">{e.zh.note}</span>
              </motion.li>
            ))}
          </ol>
        </section>

        <footer id="contact" className="c-wrap py-20 md:py-28">
          <h2 className="c-title">換你跟我說</h2>
          <a className="c-mail" href={`mailto:${contact.email}`}>
            <span>{contact.email}</span>
            <span className="c-round" aria-hidden="true"><ArrowUpRight size={30} weight="bold" /></span>
          </a>
          <p className="mt-6 flex gap-3">
            <a className="c-btn c-btn--line" href={contact.linkedin}>LinkedIn</a>
            <a className="c-btn c-btn--line" href={contact.github}>GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  )
}
