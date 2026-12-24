import { experience } from '../content/profile.ts'
import { useLang } from '../i18n.jsx'

export default function Experience({ detailed = false, className = '' }) {
  const { t } = useLang()
  return (
    <dl className={className}>
      {experience.map((e) => (
        <div key={e.what.en} className="grid grid-cols-[104px_1fr] gap-x-3 border-t border-[#cfd6de] py-4 md:grid-cols-[150px_1fr]">
          <dt className="text-[15px] leading-7 text-[color:var(--mute)]">{t(e.when)}</dt>
          <dd className="leading-7">
            <span className="font-bold">{t(e.what)}</span><br />
            <span className="text-[15px] text-[color:var(--soft)]">{t(e.note)}</span>
            {detailed && <p className="mt-1 max-w-[40em] text-[15px]">{t(e.detail)}</p>}
          </dd>
        </div>
      ))}
    </dl>
  )
}
