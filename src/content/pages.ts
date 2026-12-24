// 每一頁的網址、標題和描述。瀏覽器分頁、搜尋結果、分享預覽都用這份（見 vite.config.js）。
import { projects } from './projects.ts'
import { ui } from './ui.ts'
import type { T } from './types'

export type Page = { path: string; title: T; description: T }

export const pages: Page[] = [
  { path: '/', title: ui.siteTitle, description: ui.siteDescription },
  ...projects.map((p) => ({
    path: `/work/${p.slug}`,
    title: { zh: `${p.name.zh}｜周致祥`, en: `${p.name.en} | George Zhou` },
    description: { zh: `${p.tagline.zh}。${p.did.zh}`, en: `${p.tagline.en}. ${p.did.en}` },
  })),
  {
    path: '/side-projects',
    title: { zh: 'Side Projects｜周致祥', en: 'Side projects | George Zhou' },
    description: { zh: '紐約塞車費分析、客語影像辨識、社群經營、SEO 和幾個網站。', en: 'A congestion-toll study, a Hakka learning app, social media, SEO and a few websites.' },
  },
  {
    path: '/about',
    title: { zh: '關於我｜周致祥', en: 'About | George Zhou' },
    description: { zh: '清華服科所碩士生，大學念資管，曾在國泰金控擔任 AI 賦能 PM 實習生。', en: 'Service Science master’s student at NTHU. Former AI Enablement PM intern at Cathay Financial Holdings.' },
  },
]
