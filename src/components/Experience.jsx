import { experience } from '../content/profile.ts'
import Pic from './Pic.jsx'
import { useLang } from '../i18n.jsx'

export default function Experience({ detailed = false, className = '' }) {
  const { t } = useLang()
  return (
    <dl className={className}>
      {experience.map((e) => (
        <div key={e.what.en} className="exp-row">
          <dt className="text-[15px] leading-7 text-[color:var(--mute)]">{t(e.when)}</dt>
          <dd className="leading-7">
            <Pic name={e.logo} alt="" className="exp-logo" />
            <span className="font-bold">{t(e.what)}</span><br />
            <span className="text-[15px] text-[color:var(--soft)]">{t(e.note)}</span>
            {detailed && <p className="mt-1 max-w-[40em] text-[15px]">{t(e.detail)}</p>}
          </dd>
        </div>
      ))}
    </dl>
  )
}
