import type { Img } from '../types'

export const bias = {
  problem: {
    title: { zh: '一句玩笑，|常常就是我們對外系的全部認識', en: 'One joke is often all we know about another department' },
    body: {
      zh: '總圖 1F 的逗留點是大家等人的地方，多半各自滑手機。我們同時發現，清大人最常被誤會的是自己的系，所以想把等人的這 3 分鐘用起來。',
      en: 'The meeting point on the first floor of the NTHU library is where people wait for friends, mostly on their phones. We also learned that students often feel misunderstood because of their department, so we put those 3 minutes to use.',
    },
    score: '2.7 / 5',
    scoreNote: { zh: '刻板印象有幾分真？22 份問卷、11 個系所的平均。一半的人只給 2 分。', en: 'How true is the stereotype about your department? Average of 22 surveys from 11 departments. Half gave it a 2.' },
    pairs: [
      { dept: { zh: '服科所', en: 'Service Science' }, old: { zh: '所以你們以後是要去飯店業還是餐飲業嗎？', en: 'So will you work in hotels or restaurants?' }, real: { zh: '要寫 Python 跑資料分析、研究生成式 AI', en: 'We analyze data in Python and study generative AI' } },
      { dept: { zh: '經濟系', en: 'Economics' }, old: { zh: '教我買什麼股票才會賺錢？', en: 'Which stocks should I buy?' }, real: { zh: '基本上都是理論跟數學', en: 'It is mostly theory and math' } },
      { dept: { zh: '人社院', en: 'Humanities and Social Sciences' }, old: { zh: '那你畢業以後要做什麼？', en: 'What will you even do after you graduate?' }, real: { zh: '學的東西能接上各種專業', en: 'What we learn connects to many fields' } },
    ],
  },
  did: {
    title: { zh: '我主要負責|問卷、影片和簡報', en: 'I led the survey, the videos and the presentation' },
    items: [
      { title: { zh: '用問卷找到真實的偏見', en: 'Found real stereotypes with a survey' }, body: { zh: '收回 22 份、11 個系所的回覆，問大家最常被誤會什麼、想怎麼回答。分身說的話就從這裡來。', en: 'We got 22 replies from 11 departments on what people get wrong and how they would answer. The avatars’ lines come from these.' } },
      { title: { zh: '做 5 位 AI 分身的影片', en: 'Made videos of five AI avatars' }, body: { zh: '把問卷整理成語料、去掉個資，再生成腳本、語音和影片。影片是事先做好的，不是即時對話。', en: 'I turned the survey into source text, removed personal details, then generated scripts, voices and video. They are pre-made videos, not a live chat.' } },
      { title: { zh: '把服務講清楚', en: 'Explained the service' }, body: { zh: '期末簡報主要由我負責，也做了商業海報，用圖示說明這個服務為什麼成立。', en: 'I led the final presentation and made a business poster that shows why the service works.' } },
    ],
    credit: { zh: '3 人團隊，和陳俞璇、李大安一起完成。訪談和報告由大家分工。', en: 'I worked with two teammates. We shared the interviews and the report.' },
  },
  versions: {
    title: { zh: '概念改了兩次', en: 'We changed the concept twice' },
    items: [
      { date: { zh: '11/03', en: 'Nov 3' }, name: { zh: '五分鐘正念充電站', en: 'Five-minute mindfulness stop' }, body: { zh: '等人時戴上耳機，跟著影片做正念。', en: 'Put on headphones and follow a short mindfulness video.' }, svg: 'headphones' },
      { date: { zh: '11/17', en: 'Nov 17' }, name: { zh: '真人書版', en: 'Human library' }, body: { zh: '聽常被貼標籤的人說自己的故事，靈感來自丹麥的真人圖書館。這版用樂高做原型。', en: 'Hear stories from people who often get labeled, inspired by Denmark’s Human Library. We prototyped this one in LEGO.' }, img: { name: 'bias-lego', alt: { zh: '第二版的樂高原型', en: 'LEGO prototype of the second version' } } as Img },
      { date: { zh: '12/01', en: 'Dec 1' }, name: { zh: '清大系所版', en: 'NTHU departments' }, body: { zh: '換成各系學生的 AI 分身。等人的你，也可能是被誤會的那一方。', en: 'AI avatars of students from each department. The person waiting may be the one who is misunderstood.' }, img: { name: 'bias-poster', alt: { zh: '最終版商業海報，由 George 製作', en: 'Poster for the final version, made by George' } } as Img },
    ],
  },
  steps: {
    title: { zh: '揉掉舊的，|貼上新的', en: 'Crumple the old one, post the new one' },
    items: [
      { title: { zh: '寫下偏見', en: 'Write the stereotype' }, body: { zh: '把對某個系的印象寫在便利貼上。', en: 'Put your impression of a department on a note.' } },
      { title: { zh: '看 AI 分身', en: 'Watch an AI avatar' }, body: { zh: '聽那個系的學生說其實是怎樣。', en: 'Hear how it really is from that department.' } },
      { title: { zh: '寫下新看法', en: 'Write a new view' }, body: { zh: '換一張黃色便利貼。', en: 'This time on a yellow note.' } },
      { title: { zh: '丟掉舊的，貼上新的', en: 'Bin the old, post the new' }, body: { zh: '舊的揉成一團丟進回收箱，新的貼上布告欄。', en: 'The old note goes in the bin, the new one on the board.' } },
    ],
    say: { zh: '「讀服科是做服務業」這句，先丟進偏見回收站吧。', en: '“Service Science means working in service.” Let’s drop that one in the bin.' },
    sayer: { zh: 'AI 分身，服科的子安', en: 'Zi-An, AI avatar for Service Science' },
    board: { zh: '布告欄', en: 'Board' },
  },
  avatars: {
    title: { zh: '5 位 AI 分身，|各接住一句玩笑', en: 'Five AI avatars, each answering one joke' },
    note: { zh: '分身的臉和聲音都是 AI 生成，不是真實學生。', en: 'Their faces and voices are AI-generated. They are not real students.' },
    list: [
      { who: { zh: '服科', en: 'Service Science' }, line: { zh: '所以你以後是要做服務業喔？', en: 'So you’ll work in the service industry?' } },
      { who: { zh: '經濟', en: 'Economics' }, line: { zh: '欸，現在買哪支股票會賺？', en: 'Hey, which stock should I buy now?' } },
      { who: { zh: '人社', en: 'Humanities' }, line: { zh: '畢業到底要做什麼？', en: 'What do you do after graduation?' } },
      { who: { zh: '資工', en: 'Computer Science' }, line: { zh: '資工系只有宅、沒有生活', en: 'CS students are nerds with no life' } },
      { who: { zh: '外文', en: 'Foreign Languages' }, line: { zh: '畢業以後就是當英文老師', en: 'You’ll just become an English teacher' } },
    ],
    video: { zh: '服務流程動畫，19 秒，無聲', en: 'Animation of the service, 19 seconds, no sound' },
  },
  results: {
    title: { zh: '在圖書館展出，|拿下最佳轉型價值獎', en: 'Shown in the library, and won Best Transformation Value' },
    body: {
      zh: '2026 年 12 月 22 日，我們在圖書館現場展出，有人實際體驗並留下便利貼。獎項來自清大服科所服務設計課程的期末成果展「引導轉型，清華圖書館未來探索」。',
      en: 'On December 22, 2026 we set up in the library. People tried it and left notes on the board. The award is from the final exhibition of NTHU’s service design course, “Guided Transformation, Co-working with AI”.',
    },
    team: { name: 'bias-team', alt: { zh: '三位組員在展攤前合照，George 拿著獎狀', en: 'The three of us at the booth, with the certificate' } } as Img,
    limits: { zh: '這是課程獎項。體驗人數我們沒有統計，也還不知道大家的看法之後會不會維持。', en: 'This is a course award. We did not count visitors, and we do not know whether their new views will last.' },
    awardNote: { zh: '', en: 'The certificate is in Chinese (最佳轉型價值獎). The English name is our translation.' },
  },
}
