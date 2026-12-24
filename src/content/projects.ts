// 五個主要專案的摘要。首頁卡片、專案頁首屏、PDF 都讀這一份。
// 數字、日期、圖片只寫一次；文字才分 zh / en。
import type { Img, T } from './types'

export type ProjectId = 'feeleat' | 'echoes' | 'kiln' | 'bias' | 'cathay'

export type Project = {
  id: ProjectId
  slug: string
  /** 專案主色、放在主色上的文字色、淡色底 */
  color: string
  onColor: string
  tint: string
  photo: Img
  name: T
  tagline: T
  role: T
  team: T
  period?: T
  /** 開頭先回答的三件事 */
  problem: T
  did: T
  result: T
  /** 小卡片用的短版結果 */
  shortResult: T
}

export const projects: Project[] = [
  {
    id: 'feeleat',
    slug: 'feeleat',
    color: '#7858d0',
    onColor: '#ffffff',
    tint: '#f1edfb',
    photo: { name: 'feeleat-team', alt: { zh: 'Feeleat 團隊在貼滿便利貼的白板前', en: 'The Feeleat team in front of a whiteboard covered in sticky notes' } },
    name: { zh: 'Feeleat', en: 'Feeleat' },
    tagline: { zh: '不打分數的飲食紀錄 App', en: 'A food journal that never scores your meals' },
    role: { zh: 'PM・Tech Lead・UX Researcher', en: 'PM, Tech Lead, UX Researcher' },
    team: { zh: '5 人', en: '5 people' },
    period: { zh: '2026 秋', en: 'Fall 2026' },
    problem: {
      zh: '寫飲食紀錄能看見情緒和進食的關聯，也常帶來罪惡感，讓人漏記或放棄。',
      en: 'Food journals help people see how mood and eating connect. They also bring guilt, so people skip entries or quit.',
    },
    did: {
      zh: '讀文獻、參與訪談、寫規格並拆成 26 個 issue，帶 3 人開發小組做出手機網頁 App。',
      en: 'I read the research, joined interviews, split the spec into 26 issues, and led a 3-person dev team to ship a mobile web app.',
    },
    result: {
      zh: '21 人參與 14 天實地研究，期間自我批判分數逐日下降。研究沒有對照組，還不能說是 App 造成的。',
      en: '21 people joined a 14-day field study. Self-criticism scores fell over that period. With no control group, we cannot say the app caused it.',
    },
    shortResult: { zh: '21 人、14 天實地研究', en: '14-day field study with 21 people' },
  },
  {
    id: 'echoes',
    slug: 'seeking-the-echoes',
    color: '#8f2a1f',
    onColor: '#ffffff',
    tint: '#fbeee9',
    photo: { name: 'echoes-street-test', alt: { zh: '團隊在民雄街頭帶玩家試玩尋找回聲', en: 'The team guiding players through the game on a street in Minxiong' } },
    name: { zh: '尋找回聲', en: 'Seeking the Echoes' },
    tagline: { zh: '走進嘉義民雄的 AR 解謎遊戲', en: 'An AR puzzle game set in the streets of Minxiong' },
    role: { zh: '組長・PM・主要開發', en: 'Team lead, PM, main developer' },
    team: { zh: '4 人', en: '4 people' },
    problem: {
      zh: '地方文化多半是單向導覽，很難吸引年輕人。',
      en: 'Local culture is mostly taught through one-way tours, which rarely reach young people.',
    },
    did: {
      zh: '向文史組織提案合作，把地方故事變成關卡；決定做成手機網頁，不用安裝就能玩。',
      en: 'I pitched local history groups, turned their stories into levels, and chose a phone browser so nobody has to install an app.',
    },
    result: {
      zh: '2026 教育遊戲設計大賞金獎。50+ 人測試，86% 表示更認識民雄。',
      en: 'Gold Award, 2026 Educational Game Design Awards. 50+ people tested it, and 86% said they knew Minxiong better.',
    },
    shortResult: { zh: '2026 教育遊戲設計大賞金獎', en: 'Gold, 2026 Educational Game Design Awards' },
  },
  {
    id: 'kiln',
    slug: 'gufong-kiln',
    color: '#9fd0b4',
    onColor: '#10231d',
    tint: '#eaf6f0',
    photo: { name: 'kiln-teacher', alt: { zh: '葉佐燁老師在工坊示範手拉坯', en: 'Mr. Yeh throwing a pot in his studio' } },
    name: { zh: '竹塹古峰窯', en: 'Gufong Kiln' },
    tagline: { zh: '一人手拉坯工坊的服務改善', en: 'Service design for a one-person pottery studio' },
    role: { zh: '組長・服務設計', en: 'Team lead, service design' },
    team: { zh: '6 人', en: '6 people' },
    period: { zh: '2026/09–12', en: 'Sep–Dec 2026' },
    problem: {
      zh: '老師一個人經營，每位客人都要從頭說明怎麼預約、怎麼進門、有哪些步驟。',
      en: 'The owner works alone and has to explain booking, finding the door and every step to each visitor from scratch.',
    },
    did: {
      zh: '帶 6 人團隊走完整段顧客旅程，並完成預約須知、體驗流程圖和 A1 海報。',
      en: 'I led a team of 6 across the whole customer journey, and made the booking guide, the process chart and the A1 poster myself.',
    },
    result: {
      zh: '六項介入在 2026/12/18 放進工坊，使用成效還在觀察。',
      en: 'Six changes went into the studio on Dec 18, 2026. We do not have usage results yet.',
    },
    shortResult: { zh: '六項介入，已放進工坊', en: 'Six changes, now in the studio' },
  },
  {
    id: 'bias',
    slug: 'bias-recycling-station',
    color: '#a8d0e8',
    onColor: '#151515',
    tint: '#edf6fb',
    photo: { name: 'bias-booth', alt: { zh: '偏見回收站在清大圖書館的展攤，有平板、回收箱和布告欄', en: 'The Bias Recycling Station booth in the NTHU library, with a tablet, a recycling bin and a board' } },
    name: { zh: '偏見回收站', en: 'Bias Recycling Station' },
    tagline: { zh: '等人的 3 分鐘，換掉一個刻板印象', en: 'Swap one stereotype while you wait for a friend' },
    role: { zh: '影片・問卷・簡報', en: 'Videos, survey, presentation' },
    team: { zh: '3 人', en: '3 people' },
    period: { zh: '2026/10–12', en: 'Oct–Dec 2026' },
    problem: {
      zh: '清大人對外系的認識，常常只來自一句玩笑。',
      en: 'At NTHU, what students know about other departments often comes from a single joke.',
    },
    did: {
      zh: '主責問卷、AI 分身影片與簡報，和團隊把概念改了兩次，才定案成清大系所版。',
      en: 'I led the survey, the AI avatar videos and the presentation. As a team we changed the concept twice before settling on departments.',
    },
    result: {
      zh: '在圖書館現場展出，獲服務設計課程期末成果展「最佳轉型價值獎」。',
      en: 'Shown live in the library. Won Best Transformation Value at our service design course’s final exhibition.',
    },
    shortResult: { zh: '課程成果展最佳轉型價值獎', en: 'Best Transformation Value, course exhibition' },
  },
  {
    id: 'cathay',
    slug: 'cathay',
    color: '#d5d9de',
    onColor: '#111214',
    tint: '#f3f4f6',
    photo: { name: 'cathay-launch', alt: { zh: '國泰 2026 ChatGPT Enterprise 發表會，三位同事在舞台背板前合照', en: 'Three colleagues at the Cathay 2026 ChatGPT Enterprise launch ceremony' } },
    name: { zh: '國泰金控', en: 'Cathay Financial Holdings' },
    tagline: { zh: '讓 13,000 名員工用起 AI 工具', en: 'Getting 13,000 employees to use AI tools' },
    role: { zh: 'AI 賦能 PM 實習生', en: 'AI Enablement PM Intern' },
    team: { zh: 'Copilot 2 人、ChatGPT 4 人', en: 'Copilot team of 2, ChatGPT team of 4' },
    period: { zh: '2026/02–06', en: 'Feb–Jun 2026' },
    problem: {
      zh: '公司導入 Copilot 和 ChatGPT，要讓 13,000 名員工真的用進每天的工作。',
      en: 'Cathay brought in Copilot and ChatGPT. The hard part was getting 13,000 employees to use them in daily work.',
    },
    did: {
      zh: '管理 700+ 個 Copilot 授權，規劃並主持每月 Office Hour，製作發表會 Demo 影片。',
      en: 'I managed 700+ Copilot licenses, planned and hosted monthly Office Hours, and made the demo video for the launch event.',
    },
    result: { zh: 'Office Hour 共 4 次，滿意度 99%。', en: '4 Office Hours, with 99% satisfaction.' },
    shortResult: { zh: 'Office Hour 滿意度 99%', en: '99% Office Hour satisfaction' },
  },
]

export const findProject = (slug: string) => projects.find((p) => p.slug === slug)
