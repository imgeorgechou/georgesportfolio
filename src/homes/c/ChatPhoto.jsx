import { motion, useReducedMotion } from 'framer-motion'
import { profile, voices } from '../../content/profile.ts'

const bubbles = [voices.kiln, voices.bias, voices.feeleat]

// 首屏左側：照片加上三則真實的使用者回饋，像訊息一樣一則一則跳出來。
export default function ChatPhoto() {
  const reduced = useReducedMotion()
  return (
    <div className="c-photo">
      <img src={profile.photo.src} width={profile.photo.w} height={profile.photo.h} alt={profile.zh.photoAlt} />
      <ul className="c-bubbles" aria-label="使用者和合作對象說的話">
        {bubbles.map((b, i) => (
          <motion.li
            key={b.zh.from}
            className={`c-bubble c-bubble--${i + 1}`}
            initial={reduced ? false : { scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.35 + i * 0.45 }}
          >
            <p className="text-[16px] font-bold leading-7">{b.zh.text}</p>
            <p className="text-[13px] leading-5 text-[#41584f]">{b.zh.from}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
