// 自我介紹、經歷、聯絡方式、真實引言
import type { Img, T } from './types'

export const profile = {
  name: { zh: '周致祥', en: 'George Zhou' },
  photo: { name: 'george', alt: { zh: '周致祥穿學士服、拿著向日葵的畢業照', en: 'George Zhou in a graduation gown holding sunflowers' } } as Img,
  intro: {
    zh: '我是周致祥，清華服科所碩士生，大學念資管。我會到現場觀察、和使用者聊，也會寫規格、開 issue，和工程師一起把東西做出來。',
    en: 'I’m George Zhou, a Service Science master’s student at NTHU with a background in information management. I watch and talk to users, write the specs, and work with developers to get things built.',
  },
  aboutTitle: { zh: '先看人怎麼用，|再決定做什麼', en: 'Watch people first, then decide what to build' },
}

export const experience: { logo: string; when: T; what: T; note: T; detail: T }[] = [
  {
    logo: 'logo-nthu',
    when: { zh: '2026–', en: '2026–' },
    what: { zh: '清華大學 服務科學研究所', en: 'National Tsing Hua University' },
    note: { zh: '碩士生', en: 'Master’s student, Institute of Service Science' },
    detail: { zh: 'Feeleat、古峰窯、偏見回收站和紐約塞車費分析，都是這學期的專題。', en: 'Feeleat, Gufong Kiln, Bias Recycling Station and the congestion-toll study are all from this semester.' },
  },
  {
    logo: 'logo-cathay',
    when: { zh: '2026/02–06', en: 'Feb–Jun 2026' },
    what: { zh: '國泰金控', en: 'Cathay Financial Holdings' },
    note: { zh: 'AI 賦能 PM 實習生', en: 'AI Enablement PM Intern' },
    detail: { zh: '管理 700+ 個 Copilot 授權、每月主持 Office Hour，協助 ChatGPT 上線。', en: 'Managed 700+ Copilot licenses, hosted monthly Office Hours and helped launch ChatGPT.' },
  },
  {
    logo: 'logo-cathay',
    when: { zh: '2025 夏', en: 'Summer 2025' },
    what: { zh: '國泰世華銀行', en: 'Cathay United Bank' },
    note: { zh: 'IT 實習生', en: 'IT Intern' },
    detail: { zh: '外幣交易系統的需求訪談、介面開發，以及 SQL／COBOL 維運支援。', en: 'Gathered requirements for the FX trading system, and supported interface work and SQL/COBOL maintenance.' },
  },
  {
    logo: 'logo-ccu',
    when: { zh: '大學', en: 'Undergraduate' },
    what: { zh: '中正大學 資訊管理學系', en: 'National Chung Cheng University' },
    note: { zh: 'GPA 4.11 / 4.3，提早畢業', en: 'Information Management, GPA 4.11 / 4.3, graduated early' },
    detail: { zh: '畢業專題是尋找回聲，拿下教育遊戲設計大賞金獎。', en: 'My capstone was Seeking the Echoes, which won gold at the Educational Game Design Awards.' },
  },
]

export const alsoAbout: { title: T; body: T }[] = [
  { title: { zh: '教過 100+ 名學員寫程式', en: 'Taught 100+ children to code' }, body: { zh: '在猿創力當兒童程式講師，教 Python、Scratch 和 Roblox。', en: 'Python, Scratch and Roblox, as an instructor at Coding Ape School.' } },
  { title: { zh: '在京都念了一個月日文', en: 'Studied Japanese in Kyoto' }, body: { zh: 'ISI 日本語學校，同學來自世界各地。', en: 'One month at ISI Japanese Language School, with classmates from around the world.' } },
  { title: { zh: 'TOEIC 870', en: 'TOEIC 870' }, body: { zh: '在國泰和 OpenAI 團隊對接課程內容與翻譯。', en: 'At Cathay I checked course content and translations with the OpenAI team.' } },
]

// 真實引言，出處都在各專案的期末簡報裡。不標受試者代號。
export const voices: { id: string; text: T; from: T }[] = [
  { id: 'kiln', text: { zh: '作品要被使用才有意義。', en: 'A piece only means something when it is used.' }, from: { zh: '葉佐燁老師，古峰窯', en: 'Mr. Yeh, Gufong Kiln (translated)' } },
  { id: 'bias', text: { zh: '希望服科所可以讓更多人認識，不再只有做服務的標籤。', en: 'I hope more people get to know Service Science, beyond the “you serve people” label.' }, from: { zh: '偏見回收站問卷回覆', en: 'Bias Recycling Station survey (translated)' } },
  { id: 'feeleat', text: { zh: '寫下來之後，我才發現這件事這麼常發生。', en: 'Once I wrote it down, I realized how often it happened.' }, from: { zh: 'Feeleat 參與者，中譯', en: 'Feeleat participant' } },
]

export const contact = {
  email: 'onion0208@gmail.com',
  linkedin: 'https://www.linkedin.com/in/zhi-siang-zhou',
  github: 'https://github.com/imgeorgechou',
}
