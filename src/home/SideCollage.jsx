import Pic from '../components/Pic.jsx'
import PbaEstimate from '../components/PbaEstimate.jsx'
import { sideProjects } from '../content/side.ts'
import { useLang } from '../i18n.jsx'

export default function SideCollage() {
  const { t } = useLang()
  return (
    <ul className="collage">
      {sideProjects.filter((p) => p.home).map((p) => (
        <li key={p.id} className={`tile tile--${p.id}`}>
          {p.image ? <Pic name={p.image} /> : <div className="flex flex-1 items-center px-5 py-8 md:px-10"><PbaEstimate /></div>}
          <div className="tile-text">
            <h3 className="h3">{t(p.name)}</h3>
            <p className="mt-1 text-[15px] leading-7 text-[color:var(--soft)]">{t(p.note)}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
