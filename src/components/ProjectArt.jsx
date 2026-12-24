// 每個專案的代表畫面，用專案自己的素材拼成。
// 尺寸跟著外框走（container query 單位），所以小卡和大圖共用同一份。
import '../styles/project-art.css'

const scenes = {
  feeleat: (
    <>
      <span className="art-capsule" />
      <img className="art-phone art-phone--back" src="/img/feeleat-ui-flavor.webp" alt="" />
      <img className="art-phone art-phone--front" src="/img/feeleat-ui-cabinet.webp" alt="" />
    </>
  ),
  echoes: (
    <>
      <img className="art-cover" src="/img/echoes-scene-fire.webp" alt="" />
      <img className="art-echo-phone" src="/img/echoes-phone.webp" alt="" />
    </>
  ),
  kiln: (
    <>
      <span className="art-sun" />
      <img className="art-jar" src="/img/kiln-jar.webp" alt="" />
    </>
  ),
  bias: (
    <>
      <span className="art-grass" />
      <img className="art-note" src="/img/note-yellow.svg" alt="" />
      <img className="art-ball" src="/img/paper-ball.svg" alt="" />
      <img className="art-bin" src="/img/bin.svg" alt="" />
    </>
  ),
  cathay: <img className="art-cover art-cover--george" src="/img/cathay-george.webp" alt="" />,
}

export default function ProjectArt({ id, className = '' }) {
  return (
    <div className={`art art--${id} ${className}`} aria-hidden="true">
      {scenes[id]}
    </div>
  )
}
