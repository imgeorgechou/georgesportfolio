// 把 brief/ 裡挑好的原圖轉成網站用的 WebP。原始檔不會被改動。
// 執行：node scripts/images.mjs
import sharp from 'sharp'
import { execFileSync } from 'node:child_process'
import { copyFile, mkdir, readdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const picked = path.join(root, '../brief/picked')
const old = 'v1-old:public/projects' // 舊網站的圖不再公開，要用時從 git 標籤 v1-old 讀取
const read = (src) => (src.startsWith('v1-old:') ? execFileSync('git', ['show', src], { cwd: root, maxBuffer: 64e6 }) : src)
const svg = path.join(root, '../碩一上project/服務設計/偏見回收站_插圖/SVG向量')
const out = path.join(root, 'public/img')

// [來源, 輸出檔名, 寬度, 裁切（以原圖比例 0–1 表示：左、上、寬、高）]
const jobs = [
  [`${picked}/feeleat/ui-02-flavor-change.png`, 'feeleat-ui-flavor', 608],
  [`${picked}/feeleat/ui-05-capsule-saved.png`, 'feeleat-ui-saved', 608],
  [`${picked}/feeleat/ui-06-cabinet.png`, 'feeleat-ui-cabinet', 608],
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
  [`${picked}/old-portfolio/en-p6-06.jpg`, 'side-graduates', 1100],
  [`${old}/traffic-ml.jpg`, 'side-traffic', 900],
  [`${old}/taiwan-travel.jpg`, 'side-taiwan', 900],
  [`${old}/ncu-explore.png`, 'side-ccu', 900], // 檔名寫 ncu，內容是中正大學
  // Feeleat
  [`${picked}/feeleat/ui-01-name-photo.png`, 'feeleat-ui-name', 608],
  [`${picked}/feeleat/ui-03-feeling.png`, 'feeleat-ui-feeling', 608],
  [`${picked}/feeleat/ui-04-body.png`, 'feeleat-ui-body', 608],
  [`${picked}/old-portfolio/zh-p2-01.jpg`, 'feeleat-team', 1100],
  // 尋找回聲：六個場景的順序對照中文 PDF 第 3 頁的標籤
  ...['station', 'goose-street', 'pharmacy', 'market', 'temple-street', 'temple'].map((n, i) => [`${picked}/old-portfolio/zh-p3-${12 + i}.jpg`, `echoes-route-${n}`, 640]),
  [`${old}/seeking-echoes.png`, 'echoes-screens', 1600],
  [`${picked}/old-portfolio/zh-p3-03.png`, 'echoes-boy', 410],
  [`${picked}/old-portfolio/zh-p3-08.jpg`, 'echoes-temple-visit', 615],
  [`${picked}/old-portfolio/zh-p3-09.jpg`, 'echoes-players', 591],
  [`${picked}/old-portfolio/zh-p3-10.jpg`, 'echoes-ar-scan', 615],
  // 古峰窯：須知裁掉老師的電話和地址，流程圖裁掉頁尾地址
  [`${picked}/gufeng-kiln/05-booking-guide_has-phone.png`, 'kiln-booking', 1000, [0, 0, 1, 0.655]],
  [`${picked}/gufeng-kiln/04-process-guide.png`, 'kiln-process', 1000, [0, 0, 1, 0.915]],
  [`${picked}/gufeng-kiln/11-a1-poster.png`, 'kiln-poster', 1000],
  [`${picked}/gufeng-kiln/08-stickers.png`, 'kiln-stickers', 900],
  [`${picked}/gufeng-kiln/03-story-card-photo.jpg`, 'kiln-story-card', 1000],
  [`${picked}/gufeng-kiln/01-deliverables-photo.jpg`, 'kiln-deliverables', 1100, [0, 0.3, 1, 0.7]],
  [`${picked}/gufeng-kiln/10-teapot-cutout.png`, 'kiln-teapot', 582],
  // 偏見回收站
  [`${picked}/library/00b-team-with-award.jpg`, 'bias-team', 1200, [0, 0.12, 1, 0.82]],
  [`${picked}/library/08-commercial-poster.png`, 'bias-poster', 1100],
  [`${picked}/library/02-lego-station.jpg`, 'bias-lego', 1100],
  // 國泰
  [`${picked}/old-portfolio/zh-p4-02.jpg`, 'cathay-group', 1080],
  [`${picked}/old-portfolio/zh-p4-03.png`, 'cathay-courses', 710, [0.062, 0.07, 0.875, 0.84]],
  [`${picked}/old-portfolio/zh-p4-04.png`, 'cathay-stage', 1000, [0.045, 0.05, 0.905, 0.855]],
]
const svgs = { '04_空白便利貼_黃': 'note-yellow', '05_揉掉的紙團': 'paper-ball', '06_回收箱': 'bin', '07_平板AI分身': 'tablet', '11_耳機': 'headphones' }

await mkdir(out, { recursive: true })
await Promise.all(jobs.map(async ([src, name, width, crop]) => {
  let img = sharp(await sharp(read(src)).rotate().toBuffer())
  if (crop) {
    const { width: w, height: h } = await img.metadata()
    const [x, y, cw, ch] = crop
    img = img.extract({ left: Math.round(x * w), top: Math.round(y * h), width: Math.round(cw * w), height: Math.round(ch * h) })
  }
  const file = path.join(out, `${name}.webp`)
  const info = await img.resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(file)
  console.log(name, `${info.width}x${info.height}`, `${Math.round((await stat(file)).size / 1024)}KB`)
}))
// 學經歷的校徽：統一成網站的墨黑單色（清大校徽原本是紫色，紫色只留給 Feeleat）。
// logo-cathay.webp 是從舊作品集 PDF 第 4 頁去背取出的，這裡不會重做。
for (const [src, name] of [['v1-old:public/nthuLogo.png', 'logo-nthu'], ['v1-old:public/ccuLogo.png', 'logo-ccu']]) {
  const { data, info } = await sharp(read(src)).flatten({ background: '#fff' }).resize(176, 176, { fit: 'contain', background: '#fff' }).greyscale().normalise().raw().toBuffer({ resolveWithObject: true })
  const ink = Buffer.alloc(info.width * info.height * 4)
  for (let i = 0; i < info.width * info.height; i++) ink.set([17, 18, 20, 255 - data[i * info.channels]], i * 4)
  await sharp(ink, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 90 }).toFile(path.join(out, `${name}.webp`))
}
// 記下每張圖的尺寸，讓 <Pic> 先保留版位，載入時畫面不會跳
const sizes = {}
for (const f of (await readdir(out)).filter((f) => f.endsWith('.webp')).sort()) {
  const { width, height } = await sharp(path.join(out, f)).metadata()
  sizes[f.replace('.webp', '')] = [width, height]
}
await writeFile(path.join(root, 'src/content/image-sizes.json'), JSON.stringify(sizes, null, 1))
await Promise.all(Object.entries(svgs).map(([s, name]) => copyFile(`${svg}/${s}.svg`, `${out}/${name}.svg`)))
