import sizes from '../content/image-sizes.json'
import { useLang } from '../i18n.jsx'

/** 圖片。name 是 public/img 裡的檔名；alt 有中英文，裝飾用的圖不用給。 */
export default function Pic({ name, alt, eager = false, ...rest }) {
  const { t } = useLang()
  const [w, h] = sizes[name]
  return <img src={`/img/${name}.webp`} width={w} height={h} alt={alt ? t(alt) : ''} loading={eager ? 'eager' : 'lazy'} decoding="async" {...rest} />
}
