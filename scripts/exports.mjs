// 產生中英文 PDF 作品集和分享預覽圖。內容和網站是同一份。
// 先開 npm run dev，再執行：npm run exports（會用到電腦上的 Chrome）
import { chromium } from 'playwright-core'
import { stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const out = path.resolve(import.meta.dirname, '../public')
const site = process.env.SITE ?? 'http://localhost:5173'
const browser = await chromium.launch({ channel: 'chrome' })

// Chrome 會把 WebP 用無損格式存進 PDF，檔案會變成兩倍大。
// 所以匯出 PDF 時先縮到夠印的大小；沒有透明背景的照片再轉成 JPEG。
async function smallImages(page) {
  await page.route('**/img/*.webp', async (route) => {
    const file = path.join(out, new URL(route.request().url()).pathname)
    const image = sharp(file)
    const { isOpaque } = await image.stats()
    const small = image.resize({ width: 1000, height: 1100, fit: 'inside', withoutEnlargement: true })
    if (isOpaque) return route.fulfill({ contentType: 'image/jpeg', body: await small.jpeg({ quality: 82 }).toBuffer() })
    return route.fulfill({ contentType: 'image/png', body: await sharp(file).resize({ width: 520, height: 900, fit: 'inside', withoutEnlargement: true }).png({ palette: true }).toBuffer() })
  })
}

await Promise.all(['zh', 'en'].flatMap((lang) => {
  const base = `${site}${lang === 'en' ? '/en' : ''}`
  const open = async (url, viewport, prepare) => {
    const page = await (await browser.newContext({ viewport, reducedMotion: 'reduce' })).newPage()
    await prepare?.(page)
    await page.goto(url, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    return page
  }
  return [
    (async () => {
      const page = await open(`${base}/print`, { width: 1280, height: 720 }, smallImages)
      const overflow = await page.$$eval('.sheet, .ps-main, .sheet-about > div', (els) => els.filter((e) => e.scrollHeight > e.clientHeight + 1).map((e) => `${e.className} 超出 ${e.scrollHeight - e.clientHeight}px`))
      if (overflow.length) console.warn(lang, 'PDF 有內容放不下', overflow)
      const file = path.join(out, `George-Zhou-portfolio-${lang}.pdf`)
      await page.pdf({ path: file, width: '1280px', height: '720px', printBackground: true, tagged: true })
      console.log(file, `${((await stat(file)).size / 1048576).toFixed(1)}MB`)
    })(),
    (async () => {
      const page = await open(`${base}/share`, { width: 1200, height: 630 })
      await page.screenshot({ path: path.join(out, `share-${lang}.jpg`), type: 'jpeg', quality: 86 })
    })(),
  ]
}))
await browser.close()
