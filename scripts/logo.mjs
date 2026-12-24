// 從 brand/ 的正式標誌拆出頁首要用的四個檔：識別證正面（周）、背面（笑臉）、中英文名字。
// 拆開才能只翻識別證、名字不動。brand/ 換了新標誌再執行一次：npm run logo
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const read = (name) => readFile(path.join(root, '../brand/logo', name), 'utf8')
const save = (name, viewBox, body) => writeFile(path.join(root, 'public/img', name), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>\n`)

// 卡片在標誌裡的位置是 x 8、y 3、寬 48、高 58。傾斜 6 度由 CSS 處理，這裡存的是正的
const card = '8 3 48 58'
const front = (await read('mark.svg')).match(/<g transform="rotate\(-6 32 32\)">(.*?)<\/g>/s)[1]
await save('badge-zhou.svg', card, front)

// 笑臉照 favicon.svg 的眼睛和嘴巴等比放大，卡片和掛孔用「周」那面的尺寸，翻面時才對得起來
const [base, hole] = front.match(/<rect[^>]*\/>/g)
const face = `<g transform="translate(32 32) scale(3.43) translate(-8 -8)"><g fill="#ffffff"><rect x="4" y="5" width="2" height="3" rx="1"/><rect x="10" y="5" width="2" height="3" rx="1"/></g><path d="M4 10Q8 14.6 12 10" fill="none" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/></g>`
await save('badge-smile.svg', card, base + hole + face)

for (const lang of ['zh', 'en']) {
  const svg = await read(`logo-${lang}.svg`)
  const width = Number(svg.match(/viewBox="0 0 (\d+) 64"/)[1])
  const name = svg.slice(svg.indexOf('</g>') + 4).match(/<path[^>]*\/>/g).join('')
  await save(`name-${lang}.svg`, `64 0 ${width - 64} 64`, name)
}
