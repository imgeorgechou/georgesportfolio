import { motion } from 'framer-motion'

/** 輕微進場：往上 20px、0.4 秒、只播一次。不碰透明度，所以動畫沒跑也看得到字。 */
export default function Reveal({ as = 'div', delay = 0, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ y: 20 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.4, ease: [0.2, 0, 0, 1], delay }}
      {...rest}
    />
  )
}
