import { motion } from 'framer-motion'
import Pic from '../components/Pic.jsx'
import { profile, voices } from '../content/profile.ts'
import { ui } from '../content/ui.ts'
import { useLang } from '../i18n.jsx'

// 照片加上三則真實的使用者回饋，滑到時像訊息一樣一則一則跳出來。
export default function ChatPhoto() {
  const { t } = useLang()
  return (
    <div className="chat">
      <Pic name={profile.photo.name} alt={profile.photo.alt} />
      <ul aria-label={t(ui.voicesLabel)}>
        {voices.map((v, i) => (
          <motion.li
            key={v.id}
            className="bubble"
            initial={{ y: 22, scale: 0.92 }}
            whileInView={{ y: 0, scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: i * 0.18 }}
          >
            <p className="text-[16px] font-bold leading-[1.6]">{t(v.text)}</p>
            <p className="mt-1 text-[13px] leading-5 text-[color:var(--mute)]">{t(v.from)}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
