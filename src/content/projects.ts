// 五個主要專案。數字、日期、圖片只寫在這裡一次，中英文共用。
// 第一階段先寫中文；第二階段在每個專案補上 en。

export type ProjectId = 'feeleat' | 'echoes' | 'kiln' | 'bias' | 'cathay'

type ProjectText = {
  name: string
  tagline: string
  role: string
  /** 三件事：問題、我做了什麼、結果 */
  problem: string
  did: string
  result: string
  /** 小卡片空間有限時用的短版結果 */
  shortResult: string
  period?: string
  photoAlt: string
}

export type Project = {
  id: ProjectId
  nameEn: string
  /** 專案主色，和放在主色上的文字顏色 */
  color: string
  onColor: string
  photo: { src: string; w: number; h: number; position?: string }
  zh: ProjectText
}

export const projects: Project[] = [
  {
    id: 'feeleat',
    nameEn: 'Feeleat',
    color: '#7858d0',
    onColor: '#ffffff',
    photo: { src: '/img/feeleat-ui-cabinet.webp', w: 608, h: 1153 },
    zh: {
      name: 'Feeleat',
      tagline: '不打分數的飲食紀錄 App',
      role: 'PM・Tech Lead・UX Researcher',
      problem: '寫飲食紀錄能看見情緒和進食的關聯，也常帶來罪惡感，讓人漏記或放棄。',
      did: '讀文獻、參與訪談、寫規格並拆成 26 個 issue，帶 3 人開發小組做出手機網頁 App。',
      result: '21 人參與 14 天實地研究，期間自我批判分數逐日下降。研究沒有對照組，還不能說是 App 造成的。',
      shortResult: '21 人、14 天實地研究',
      period: '2026 秋',
      photoAlt: 'Feeleat 的扭蛋櫃畫面，用月曆回顧每一餐',
    },
  },
  {
    id: 'echoes',
    nameEn: 'Seeking the Echoes',
    color: '#8f2a1f',
    onColor: '#ffffff',
    photo: { src: '/img/echoes-street-test.webp', w: 1400, h: 1050 },
    zh: {
      name: '尋找回聲',
      tagline: '走進嘉義民雄的 AR 解謎遊戲',
      role: '組長・PM・主要開發',
      problem: '地方文化多半是單向導覽，很難吸引年輕人。',
      did: '向文史組織提案合作，把地方故事變成關卡；決定做成手機網頁，不用安裝就能玩。',
      result: '2026 教育遊戲設計大賞金獎。50+ 人測試，86% 表示更認識民雄。',
      shortResult: '2026 教育遊戲設計大賞金獎',
      photoAlt: '團隊在民雄街頭帶玩家試玩尋找回聲',
    },
  },
  {
    id: 'kiln',
    nameEn: 'Gufong Kiln',
    color: '#9fd0b4',
    onColor: '#10231d',
    photo: { src: '/img/kiln-teacher.webp', w: 1286, h: 1363 },
    zh: {
      name: '竹塹古峰窯',
      tagline: '一人手拉坯工坊的服務改善',
      role: '組長・服務設計',
      problem: '老師一個人經營，每位客人都要從頭說明怎麼預約、怎麼進門、有哪些步驟。',
      did: '帶 6 人團隊走完整段顧客旅程，並完成預約須知、體驗流程圖和 A1 海報。',
      result: '六項介入在 2026/12/18 放進工坊，使用成效還在觀察。',
      shortResult: '六項介入，已放進工坊',
      period: '2026/09–12',
      photoAlt: '葉佐燁老師在工坊示範手拉坯',
    },
  },
  {
    id: 'bias',
    nameEn: 'Bias Recycling Station',
    color: '#a8d0e8',
    onColor: '#151515',
    photo: { src: '/img/bias-booth.webp', w: 1400, h: 1269 },
    zh: {
      name: '偏見回收站',
      tagline: '等人的 3 分鐘，換掉一個刻板印象',
      role: '影片・問卷・簡報',
      problem: '清大人對外系的認識，常常只來自一句玩笑。',
      did: '主責問卷、AI 分身影片與簡報，和團隊把概念改了兩次，才定案成清大系所版。',
      result: '在圖書館現場展出，獲服務設計課程期末成果展「最佳轉型價值獎」。',
      shortResult: '課程成果展最佳轉型價值獎',
      period: '2026/10–12',
      photoAlt: '偏見回收站在清大圖書館的展攤，有平板、回收箱和布告欄',
    },
  },
  {
    id: 'cathay',
    nameEn: 'Cathay Financial Holdings',
    color: '#d5d9de',
    onColor: '#111214',
    photo: { src: '/img/cathay-launch.webp', w: 1500, h: 1000 },
    zh: {
      name: '國泰金控',
      tagline: '讓 13,000 名員工用起 AI 工具',
      role: 'AI 賦能 PM 實習生',
      problem: '公司導入 Copilot 和 ChatGPT，要讓 13,000 名員工真的用進每天的工作。',
      did: '管理 700+ 個 Copilot 授權，規劃並主持每月 Office Hour，製作發表會 Demo 影片。',
      result: 'Office Hour 共 4 次，滿意度 99%。',
      shortResult: 'Office Hour 滿意度 99%',
      period: '2026/02–06',
      photoAlt: '國泰 2026 ChatGPT Enterprise 發表會，三位同事在舞台背板前合照',
    },
  },
]
