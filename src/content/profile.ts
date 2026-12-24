// 自我介紹、Side Projects、聯絡方式。中英文共用同一份數字和連結。

export const profile = {
  nameZh: '周致祥',
  nameEn: 'George Zhou',
  photo: { src: '/img/george.webp', w: 807, h: 823 },
  zh: {
    intro:
      '我是周致祥，清華服科所碩士生，大學念資管。我會到現場觀察、和使用者聊，也會寫規格、開 issue，和工程師一起把東西做出來。',
    photoAlt: '周致祥穿學士服、拿著向日葵的畢業照',
  },
}

export const experience = [
  { when: '2026–', zh: { what: '清華大學 服務科學研究所', note: '碩士生' } },
  { when: '2026/02–06', zh: { what: '國泰金控', note: 'AI 賦能 PM 實習生' } },
  { when: '2025 夏', zh: { what: '國泰世華銀行', note: 'IT 實習生' } },
  { when: '大學', zh: { what: '中正大學 資訊管理學系', note: 'GPA 4.11 / 4.3，提早畢業' } },
]

export const sideProjects = [
  {
    id: 'pba',
    zh: { name: '紐約塞車費與 Citi Bike', note: '比對 499 個站點三年資料。加上對照組才看出，塞車費沒有讓騎乘量增加。', tag: 'R、差異中的差異法' },
  },
  {
    id: 'hakka',
    image: '/img/side-hakka.webp',
    zh: { name: '客（蛤）仰般講？', note: '用影像辨識學客語。桃園市有 AI 哈客松技術實作組優選。', tag: 'YOLO' },
  },
  {
    id: 'fuji',
    image: '/img/side-fuji.webp',
    zh: { name: '福日小賣所', note: '社群經營三個月近 8 萬瀏覽，資管電商競賽第一名。', tag: '社群經營' },
  },
  {
    id: 'salama',
    image: '/img/side-salama.webp',
    zh: { name: '傻啦慢食旅', note: '品牌網站與搜尋排名，資管 SEO 競賽第三名。', tag: 'SEO' },
  },
  {
    id: '3c',
    image: '/img/side-3c.webp',
    zh: { name: '3C 賣場銷售分析', note: '從資料倉儲設計做到互動儀表板。', tag: 'SQL、Tableau' },
  },
]

// 真實引言，出處都在各專案的期末簡報裡。不標受試者代號。
export const voices = {
  kiln: { zh: { text: '作品要被使用才有意義。', from: '葉佐燁老師，古峰窯' } },
  bias: { zh: { text: '希望服科所可以讓更多人認識，不再只有做服務的標籤。', from: '偏見回收站問卷回覆' } },
  feeleat: { zh: { text: '寫下來之後，我才發現這件事這麼常發生。', from: 'Feeleat 參與者，中譯' } },
}

export const contact = {
  email: 'onion0208@gmail.com',
  linkedin: 'https://www.linkedin.com/in/zhi-siang-zhou',
  github: 'https://github.com/imgeorgechou',
}
