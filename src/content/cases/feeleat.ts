export const feeleat = {
  problem: {
    title: { zh: '紀錄有幫助，|也常讓人責怪自己', en: 'Logging helps, but it can turn into self-blame' },
    body: {
      zh: '約 16% 的中年人有情緒性進食。飲食紀錄能讓人看見情緒和進食的關聯，但很多工具用達標或失敗來看一餐，一次沒達標，很容易變成對自己的否定。',
      en: 'About 16% of middle-aged adults eat in response to emotions. A food journal can show that link. But many tools treat a meal as a pass or a fail, and one missed goal easily becomes a judgment on yourself.',
    },
    source: { zh: '16% 出自 38 篇研究的統合分析，N = 13,662（Sze et al., 2026）', en: '16% is from a meta-analysis of 38 studies, N = 13,662 (Sze et al., 2026)' },
    thoughts: [
      { zh: '吃得比計畫多', en: 'I ate more than I planned.' },
      { zh: '我就是沒有自制力', en: 'I have no self-control.' },
    ],
    question: { zh: '有沒有可能，寫紀錄時少一點自我批判？', en: 'Could people log their meals with less self-criticism?' },
  },
  did: {
    title: { zh: '從研究問題，|一路做到上線測試', en: 'From research question to a working app' },
    items: [
      { title: { zh: '把規格拆成 26 個 issue', en: 'Split the spec into 26 issues' }, body: { zh: '我是 3 人開發小組的 Tech Lead，寫規格、開 GitHub issue、審查並合併 PR，再用手機一步步手動測試。', en: 'As Tech Lead of a 3-person dev team, I wrote the spec and GitHub issues, reviewed and merged pull requests, and tested each flow by hand on a phone.' } },
      { title: { zh: '拿掉金幣獎勵', en: 'Dropped the coin rewards' }, body: { zh: '團隊想加金幣時，我把討論拉回研究問題：獎勵會多一個影響結果的變因。最後決定不做。', en: 'When the team wanted coins, I brought us back to the research question. Rewards would add another variable to the results, so we left them out.' } },
      { title: { zh: '讀文獻，也參與訪談', en: 'Read the papers, joined the interviews' }, body: { zh: '整理 HCI 與心理學研究，把模糊的想法收成研究問題，並負責訪談其中幾位參與者。', en: 'I went through HCI and psychology papers to turn a loose idea into a research question, and interviewed some of the participants myself.' } },
      { title: { zh: '把成果講清楚', en: 'Made the work easy to follow' }, body: { zh: '簡報設計主要由我負責，期末報告則寫研究方法與原型。', en: 'I did most of the presentation design, and wrote the methods and prototype sections of the final report.' } },
    ],
    credit: { zh: '5 人團隊，和蔡晨瑜、陳俞璇、黃于庭、何家興一起完成。Figma 定稿畫面由隊友繪製。', en: 'I worked with four teammates. They drew the final Figma screens.' },
  },
  flow: {
    title: { zh: '回答三個問題，|得到一顆扭蛋', en: 'Three questions, one capsule' },
    note: { zh: '三個問題來自 Obrist 等人 2014 年的感官經驗研究。', en: 'The questions come from research on taste experiences by Obrist et al. (2014).' },
    steps: [
      { img: 'feeleat-ui-name', title: { zh: '替這餐取名', en: 'Name the meal' }, body: { zh: '照片可放可不放，名字也能之後再改。', en: 'A photo is optional, and the name can change later.' } },
      { img: 'feeleat-ui-flavor', title: { zh: '味道怎麼變化？', en: 'How did the flavor change?' }, body: { zh: '從第一口到最後一口，選幾個最接近的詞。', en: 'From first bite to last, pick the words that fit.' } },
      { img: 'feeleat-ui-feeling', title: { zh: '帶來什麼感覺？', en: 'How did it make you feel?' }, body: { zh: '沒有正確答案，也可以自己加詞。', en: 'There is no right answer, and people can add their own words.' } },
      { img: 'feeleat-ui-body', title: { zh: '身體有什麼反應？', en: 'How did your body respond?' }, body: { zh: '嘴巴、臉、全身都算。', en: 'Mouth, face or whole body, it all counts.' } },
      { img: 'feeleat-ui-saved', title: { zh: '存成一顆扭蛋', en: 'Save it as a capsule' }, body: { zh: '沒有分數、連續天數，也沒有評語。', en: 'No score, no streak, no comment on the meal.' } },
    ],
  },
  product: {
    title: { zh: '之後想看，|打開扭蛋櫃就好', en: 'Look back any time in the capsule cabinet' },
    body: { zh: '手機網頁 App，用 Vue 和 Firebase 做成。月曆標出有紀錄的日子，點開扭蛋就能看到那一餐的照片和當時選的詞。只能回顧，不能修改或刪除。', en: 'A mobile web app built with Vue and Firebase. The calendar marks days with entries, and each capsule opens to the photo and words from that meal. It is for looking back only, with no editing or deleting.' },
    demo: { zh: 'Feeleat 操作步驟，27 秒，無聲', en: 'How Feeleat works, 27 seconds, no sound' },
  },
  results: {
    title: { zh: '14 天裡，|自我批判的分數慢慢下降', en: 'Self-criticism scores fell over 14 days' },
    body: { zh: '21 人參與實地研究，我們分析了其中 19 人的 751 筆紀錄。', en: '21 people took part. We analyzed 751 entries from 19 of them.' },
    items: [
      { value: '−0.018', title: { zh: '自我批判，每天', en: 'Self-criticism, per day' }, body: { zh: '滿分 5 分，14 天期間平均每天下降一點。', en: 'On a 1–5 scale. A small average drop per day over the 14 days.' }, stat: 'b = −0.018, p = .032' },
      { value: '3.38 → 3.11', title: { zh: '情緒性進食分數', en: 'Emotional eating score' }, body: { zh: '研究前後各填一次問卷，結束時比較低。', en: 'Measured by questionnaire before and after. It was lower at the end.' }, stat: 'DEBQ, p = .023' },
      { value: '41%', title: { zh: '紀錄用了自訂的詞', en: 'of entries used custom words' }, body: { zh: '我們給的選項不夠用，下一版要補上。', en: 'Our preset words were not enough, so the next version needs more.' } },
    ],
    limits: { zh: '研究沒有對照組，也只有 19 位 18 到 34 歲的女性，所以不能說下降是 Feeleat 造成的。正念飲食分數沒有顯著改變。自我批判也沒有消失，剛吃完或晚點補記時還是會冒出來。', en: 'There was no control group, and all 19 people were women aged 18 to 34. We cannot say Feeleat caused the drop. Mindful eating scores did not change significantly. Self-criticism did not disappear either: it still came up right after eating, or when people logged late.' },
  },
}
