import { useState } from 'react'
import { Play } from '@phosphor-icons/react'
import { useLang } from '../i18n.jsx'
import { ui } from '../content/ui.ts'

/** 有聲音的完整介紹影片：按了才下載和播放 */
export default function IntroVideo({ src, poster }) {
  const [open, setOpen] = useState(false)
  const { t } = useLang()
  if (open) return <video className="mt-6 aspect-video w-full rounded-[14px] bg-black" src={src} poster={poster} controls autoPlay playsInline />
  return <button className="btn mt-6" onClick={() => setOpen(true)}>{t(ui.playIntro)} <Play size={18} weight="fill" aria-hidden="true" /></button>
}
