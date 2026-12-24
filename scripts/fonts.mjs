// 把 sugar 字體（獅尾四季春加糖）縮成只含網站用到的字，輸出到 src/fonts/。
// 完整字體一個檔 17MB 以上，不會放進網站。改了中文文案後要重跑：npm run fonts
import subsetFont from 'subset-font'
import { readFile, readdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const source = path.join(root, '../CJK TC')
const weights = { Regular: 400, Bold: 700 }

const files = (await readdir(path.join(root, 'src'), { recursive: true })).filter((f) => /\.(ts|jsx|css)$/.test(f))
const text = (await Promise.all(files.map((f) => readFile(path.join(root, 'src', f), 'utf8')))).join('')
// 只留中文字和全形標點；英數字由 Bricolage Grotesque 負責
const chars = [...new Set(text)].filter((c) => c.codePointAt(0) >= 0x2e80 || '「」・…'.includes(c)).sort().join('')

for (const [name, weight] of Object.entries(weights)) {
  const font = await readFile(path.join(source, `SweiSpringSugarCJKtc-${name}.ttf`))
  const out = path.join(root, `src/fonts/sugar-${weight}.woff2`)
  await writeFile(out, await subsetFont(font, chars, { targetFormat: 'woff2' }))
  console.log(name, `${chars.length} 字`, `${Math.round((await stat(out)).size / 1024)}KB`)
}
await writeFile(path.join(root, 'src/fonts/sugar-chars.txt'), chars)
