import type { Img } from '../types'

export const kiln = {
  problem: {
    title: { zh: '每位客人來，|老師都要從頭說一遍', en: 'Every visitor needs the same explanation, from the start' },
    body: {
      zh: '葉佐燁老師一個人經營工坊。我們先以顧客身分上了一堂手拉坯，再深度訪談老師，找到三個落差。',
      en: 'Mr. Yeh runs the studio alone. We took his pottery class as customers, then interviewed him in depth, and found three gaps.',
    },
    gaps: [
      { title: { zh: '預約前', en: 'Before booking' }, body: { zh: '知道有手拉坯，卻不知道多久、多少錢、怎麼進門。', en: 'People know there is a class, but not how long it takes, what it costs or how to get in.' } },
      { title: { zh: '體驗中', en: 'During the class' }, body: { zh: '不清楚有哪些步驟，也不知道作品何時能拿。', en: 'They are unsure of the steps, or when their piece will be ready.' } },
      { title: { zh: '看作品時', en: 'Looking at the work' }, body: { zh: '架上的作品很多，看不出每一件的故事。', en: 'The shelves are full, but nothing tells the story behind each piece.' } },
    ],
    keep: { zh: '也有一件要留下來的事：老師的人生故事和幽默，是客人覺得溫暖的原因。', en: 'One thing had to stay: his life stories and humor are what make visitors feel welcome.' },
  },
  did: {
    title: { zh: '把範圍從一張小卡，|拉大到整段旅程', en: 'I widened the scope from one card to the whole journey' },
    items: [
      { title: { zh: '帶團隊重新定範圍', en: 'Led the team to rethink the scope' }, body: { zh: '期中時我們只有作品故事小卡。身為組長，我帶團隊回頭看整段顧客旅程，最後做了六項介入。', en: 'At midterm we only had story cards. As team lead, I took us back to the full customer journey, and we ended up with six changes.' } },
      { title: { zh: '做預約體驗須知', en: 'Made the booking guide' }, body: { zh: '三步驟說完怎麼預約、怎麼確認、到了怎麼進門，費用也寫在上面。', en: 'Three steps cover how to book, how it gets confirmed and how to get in. The price is on it too.' } },
      { title: { zh: '做手拉坯體驗流程圖', en: 'Made the process chart' }, body: { zh: '把老師每次口頭說的流程畫成七個步驟，放在工坊裡。', en: 'I drew what he explains every time as seven steps, displayed in the studio.' } },
      { title: { zh: '做 A1 海報', en: 'Made the A1 poster' }, body: { zh: '期末發表用，從找到工坊講到帶著回憶回家。', en: 'For the final presentation: from finding the studio to taking a memory home.' } },
    ],
    poster: { name: 'kiln-poster', alt: { zh: 'George 製作的古峰窯 A1 海報，中間是釉色陶罐', en: 'George’s A1 poster for Gufong Kiln, with a glazed jar in the center' } } as Img,
    credit: { zh: '6 人團隊，和黃敏怡、江柏儀、蔡晨瑜、羅安妤、莊雅淇一起完成。訪談、旅程地圖、同理心地圖和報告是大家一起做的。', en: 'I worked with five teammates. We did the interviews, journey map, empathy maps and report together.' },
  },
  journey: {
    title: { zh: '四個階段，六項介入', en: 'Four stages, six changes' },
    body: { zh: '設計原則是負擔低、好調整，內容由老師決定。', en: 'Our rules: low effort, easy to change, and he decides what goes on them.' },
    mine: { zh: 'George 製作', en: 'Made by George' },
    stages: [
      {
        name: { zh: '找資料、預約', en: 'Finding and booking' },
        img: { name: 'kiln-booking', alt: { zh: '預約體驗須知：私訊預約、確認時間、到場按門鈴', en: 'Booking guide: message, confirm a time, ring the bell' } } as Img,
        items: [
          { title: { zh: 'Google 地圖資訊', en: 'Google Maps listing' }, body: { zh: '讓人搜尋時就找得到工坊。', en: 'So people can find the studio when they search.' } },
          { mine: true, title: { zh: '預約體驗須知', en: 'Booking guide' }, body: { zh: '費用、預約方式、怎麼進門，一次寫清楚。', en: 'Price, how to book and how to get in, all in one place.' } },
        ],
      },
      {
        name: { zh: '到場、體驗', en: 'Arriving and making' },
        img: { name: 'kiln-process', alt: { zh: '手拉坯體驗流程圖，從識土到出窯共七步', en: 'Process chart with seven steps, from learning about clay to firing' } } as Img,
        items: [{ mine: true, title: { zh: '手拉坯體驗流程圖', en: 'Process chart' }, body: { zh: '從識土到出窯七個步驟，客人隨時知道自己走到哪裡。', en: 'Seven steps from clay to kiln, so visitors always know where they are.' } }],
      },
      {
        name: { zh: '候窯、逛作品', en: 'Waiting and browsing' },
        img: { name: 'kiln-story-card', alt: { zh: '手拿作品故事小卡，後面是老師的陶器', en: 'A story card held in front of the owner’s pottery' } } as Img,
        items: [
          { title: { zh: '作品相簿 QR 立牌', en: 'QR stands' }, body: { zh: '掃一下，看老師和學員的作品相簿。', en: 'Scan to see albums of his work and visitors’ work.' } },
          { title: { zh: '作品故事小卡', en: 'Story cards' }, body: { zh: '寫下名稱、材質和創作想法。', en: 'The name, the material and the idea behind each piece.' } },
        ],
      },
      {
        name: { zh: '回家之後', en: 'Back home' },
        img: { name: 'kiln-stickers', alt: { zh: '紀念貼紙，畫著陶器和小狗', en: 'Souvenir stickers with pottery and dogs' } } as Img,
        items: [{ title: { zh: '紀念貼紙', en: 'Souvenir stickers' }, body: { zh: '畫著陶器和小狗，讓客人把回憶帶回家。', en: 'Pottery and dogs, so visitors take a memory home.' } }],
      },
    ],
  },
  results: {
    title: { zh: '12 月 18 日，|六項成品放進工坊', en: 'On December 18, all six went into the studio' },
    body: { zh: '老師邀請我們下學期再去體驗一次。', en: 'Mr. Yeh invited us back to take the class again next semester.' },
    video: { zh: '成品放在工坊裡的樣子，無聲', en: 'The pieces in the studio, no sound' },
    limits: { zh: '現在還沒有使用數據，不能說問題已經改善。接下來要看四件事：', en: 'We have no usage data yet, so we cannot say things have improved. Four things to watch next:' },
    watch: [
      { zh: '老師重複說明的次數', en: 'How often he repeats himself' },
      { zh: '客人到場前知道多少', en: 'What visitors know before arriving' },
      { zh: '作品詢問和 QR 瀏覽', en: 'Questions about pieces, and QR views' },
      { zh: 'Google 評論數', en: 'Number of Google reviews' },
    ],
  },
}
