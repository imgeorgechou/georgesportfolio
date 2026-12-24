// 把 brief/ 裡挑好的原圖轉成網站用的 WebP。原始檔不會被改動。
// 執行：node scripts/images.mjs
import sharp from 'sharp'
import { copyFile, mkdir, stat } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const picked = path.join(root, '../brief/picked')
const old = path.join(root, 'public/projects')
const svg = path.join(root, '../碩一上project/服務設計/偏見回收站_插圖/SVG向量')
const out = path.join(root, 'public/img')

// [來源, 輸出檔名, 寬度, 裁切（以原圖比例 0–1 表示：左、上、寬、高）]
const jobs = [
  [`${picked}/feeleat/ui-02-flavor-change.png`, 'feeleat-ui-flavor', 608],
  [`${picked}/feeleat/ui-05-capsule-saved.png`, 'feeleat-ui-saved', 608],
  [`${picked}/feeleat/ui-06-cabinet.png`, 'feeleat-ui-cabinet', 608],
  [`${picked}/feeleat/logo-white.png`, 'feeleat-logo-white', 900],
  [`${picked}/old-portfolio/zh-p3-01.jpg`, 'echoes-street-test', 1400],
  [`${picked}/old-portfolio/zh-p3-04.png`, 'echoes-phone', 576],
  [`${picked}/old-portfolio/zh-p3-17.jpg`, 'echoes-scene-fire', 900],
  [`${picked}/gufeng-kiln/09-glaze-jar-cutout.png`, 'kiln-jar', 900],
  [`${picked}/gufeng-kiln/02-teacher-throwing.jpg`, 'kiln-teacher', 1286],
  [`${picked}/library/00-exhibition-booth.jpg`, 'bias-booth', 1400, [0, 0.1, 1, 0.68]],
  [`${old}/cathay-copilot.jpg`, 'cathay-george', 1200, [0.13, 0.25, 0.72, 0.52]],
  [`${picked}/old-portfolio/zh-p4-01.jpg`, 'cathay-launch', 1500],
  [`${picked}/old-portfolio/zh-p1-02.jpg`, 'george', 807, [0, 0.2, 1, 0.68]],
  [`${old}/hakka-web.jpg`, 'side-hakka', 900],
  [`${old}/fuji.png`, 'side-fuji', 900],
  [`${old}/salama-seo.png`, 'side-salama', 900],
  [`${old}/3c-dw.png`, 'side-3c', 900],
]
const svgs = { '04_空白便利貼_黃': 'note-yellow', '05_揉掉的紙團': 'paper-ball', '06_回收箱': 'bin', '22_學生群像': 'students' }

await mkdir(out, { recursive: true })
await Promise.all(jobs.map(async ([src, name, width, crop]) => {
  let img = sharp(await sharp(src).rotate().toBuffer())
  if (crop) {
    const { width: w, height: h } = await img.metadata()
    const [x, y, cw, ch] = crop
    img = img.extract({ left: Math.round(x * w), top: Math.round(y * h), width: Math.round(cw * w), height: Math.round(ch * h) })
  }
  const file = path.join(out, `${name}.webp`)
  const info = await img.resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(file)
  console.log(name, `${info.width}x${info.height}`, `${Math.round((await stat(file)).size / 1024)}KB`)
}))
await Promise.all(Object.entries(svgs).map(([s, name]) => copyFile(`${svg}/${s}.svg`, `${out}/${name}.svg`)))
