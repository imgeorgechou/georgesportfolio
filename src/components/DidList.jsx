import Lines from './Lines.jsx'
import Reveal from './Reveal.jsx'
import { useLang } from '../i18n.jsx'

/** George 做的事，一點講一個決定或產出。credit 寫清楚隊友做了什麼。 */
export default function DidList({ title, items, credit, layout = 'two' }) {
  const { t } = useLang()
  return (
    <>
      <h2 className="h2"><Lines>{t(title)}</Lines></h2>
      <ul className={`did did--${layout}`}>
        {items.map((it) => (
          <Reveal as="li" key={it.title.en}>
            <h3 className="h3">{t(it.title)}</h3>
            <p>{t(it.body)}</p>
          </Reveal>
        ))}
      </ul>
      {credit && <p className="credit">{t(credit)}</p>}
    </>
  )
}
