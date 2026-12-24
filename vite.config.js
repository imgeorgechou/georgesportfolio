import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { pages } from './src/content/pages.ts'
import { siteUrl } from './src/content/ui.ts'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// 打包後替每一頁、每種語言各存一份 HTML，標題、描述和分享圖都寫在裡面。
// LinkedIn、LINE 抓預覽時不會跑 JavaScript，只看得到這些。
function pageHeads() {
  let outDir
  return {
    name: 'page-heads',
    apply: 'build',
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir) },
    closeBundle() {
      const template = readFileSync(path.join(outDir, 'index.html'), 'utf8')
      for (const page of pages) {
        for (const lang of ['zh', 'en']) {
          const url = (l) => siteUrl + (l === 'en' ? `/en${page.path === '/' ? '' : page.path}` : page.path)
          const title = esc(page.title[lang])
          const description = esc(page.description[lang])
          const head = [
            `<link rel="canonical" href="${url(lang)}" />`,
            `<link rel="alternate" hreflang="zh-Hant" href="${url('zh')}" />`,
            `<link rel="alternate" hreflang="en" href="${url('en')}" />`,
            `<meta property="og:type" content="website" />`,
            `<meta property="og:title" content="${title}" />`,
            `<meta property="og:description" content="${description}" />`,
            `<meta property="og:url" content="${url(lang)}" />`,
            `<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'zh_TW'}" />`,
            `<meta property="og:image" content="${siteUrl}/share-${lang}.jpg" />`,
            `<meta property="og:image:width" content="1200" />`,
            `<meta property="og:image:height" content="630" />`,
            `<meta name="twitter:card" content="summary_large_image" />`,
          ].join('\n    ')
          const html = template
            .replace('<html lang="zh-Hant">', `<html lang="${lang === 'en' ? 'en' : 'zh-Hant'}">`)
            .replace(/<title>.*<\/title>/, `<title>${title}</title>`)
            .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
            .replace('<!--head-->', head)
          const dir = path.join(outDir, lang === 'en' ? 'en' : '', page.path)
          mkdirSync(dir, { recursive: true })
          writeFileSync(path.join(dir, 'index.html'), html)
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), pageHeads()],
  server: { port: 5173, open: false },
})
