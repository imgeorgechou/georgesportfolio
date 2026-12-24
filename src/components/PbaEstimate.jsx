import { pbaStudy } from '../content/side.ts'
import { useLang } from '../i18n.jsx'

const pct = (n) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}%`
const x = (n) => 30 + ((n + 6) / 12) * 540 // 圖的範圍是 −6% 到 +6%

/** 估計值和信賴區間：看得出橫線跨過 0 */
export default function PbaEstimate() {
  const { t } = useLang()
  const { low, high, estimate } = pbaStudy
  return (
    <figure className="w-full">
      <figcaption className="font-bold">{t(pbaStudy.chartLabel)}</figcaption>
      <svg viewBox="0 0 600 170" className="mt-3 w-full" role="img" aria-label={`${t(pbaStudy.chartLabel)}：${pct(estimate)}（95% CI ${pct(low)} – ${pct(high)}）`}>
        {[-6, -4, -2, 0, 2, 4, 6].map((n) => (
          <g key={n}>
            <line x1={x(n)} x2={x(n)} y1="46" y2="128" stroke={n === 0 ? '#111214' : '#b9c9da'} strokeWidth={n === 0 ? 3 : 1.5} strokeDasharray={n === 0 ? '' : '3 6'} />
            <text x={x(n)} y="158" textAnchor="middle" fontSize="18" fill="#4a4e55">{pct(n)}</text>
          </g>
        ))}
        <line x1={x(low)} x2={x(high)} y1="88" y2="88" stroke="#1f5fa8" strokeWidth="10" strokeLinecap="round" />
        <circle cx={x(estimate)} cy="88" r="15" fill="#1f5fa8" stroke="#fff" strokeWidth="4" />
        <text x={x(estimate)} y="56" textAnchor="middle" fontSize="30" fontWeight="700" fill="#1f5fa8" stroke="#e4eef8" strokeWidth="8" paintOrder="stroke">{pct(estimate)}</text>
      </svg>
      <p className="small mt-1">{t(pbaStudy.chartNote)}</p>
    </figure>
  )
}
