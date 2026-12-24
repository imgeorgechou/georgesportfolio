/** 一段有中英文的文字。元件用 t() 取出目前語言的版本。
 *  標題裡的「|」是換行提示：中文會優先在那裡換行，不會把詞切開。 */
export type T = { zh: string; en: string }
/** name 是 public/img/ 裡的檔名（不含 .webp），尺寸由 image-sizes.json 查 */
export type Img = { name: string; alt: T }
