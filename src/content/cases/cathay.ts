import type { Img } from '../types'

export const cathay = {
  problem: {
    title: { zh: '工具買了，|怎麼讓大家真的用？', en: 'The tools are here. Will people use them?' },
    body: { zh: '國泰導入 M365 Copilot 和 ChatGPT，對象是集團 13,000 名員工。金融業有嚴格的資料保護規定，所以教學、資安和溝通要同時處理。', en: 'Cathay brought in M365 Copilot and ChatGPT for 13,000 employees. Finance has strict data protection rules, so training, security and communication had to move together.' },
  },
  did: {
    title: { zh: '從授權、課程，|到發表會影片', en: 'From licenses and courses to the launch video' },
    items: [
      { title: { zh: '管理 700+ 個 Copilot 授權', en: 'Managed 700+ Copilot licenses' }, body: { zh: '用 Excel 和 Power BI 追蹤使用狀況，決定授權要收回還是分配給別人。遇到資安（DLP）問題，就重現問題、整理紀錄給 IT，再向微軟開單。', en: 'I tracked usage in Excel and Power BI to decide which licenses to take back and reassign. For data protection (DLP) issues, I reproduced the problem, documented it for IT and opened tickets with Microsoft.' } },
      { title: { zh: '主持每月 Office Hour', en: 'Hosted monthly Office Hours' }, body: { zh: '從規劃、找講師、宣傳到主持，共 4 次，每次都依課後回饋調整。', en: 'I ran four sessions from planning and finding speakers to promotion and hosting, and adjusted each one based on feedback.' }, img: { name: 'cathay-courses', alt: { zh: '四場 Copilot Office Hour 的宣傳圖', en: 'Promotional images for four Copilot Office Hours' } } as Img },
      { title: { zh: '製作發表會 Demo 影片', en: 'Made the launch demo video' }, body: { zh: '先和副總確認想傳達什麼，再製作影片與簡報，在 2026 ChatGPT Enterprise 發表會上播放。', en: 'I first asked the VP what the message should be, then made the video and slides shown at the 2026 ChatGPT Enterprise launch.' }, img: { name: 'cathay-stage', alt: { zh: '副總在發表會台上，大螢幕播放 George 製作的影片', en: 'The VP on stage with George’s video on the screen' } } as Img },
      { title: { zh: '協助 ChatGPT 上線', en: 'Helped launch ChatGPT' }, body: { zh: '校對課程內容與中文翻譯，和 OpenAI 團隊對接，並擔任課程助教 15+ 次。', en: 'I checked course content and Chinese translations with the OpenAI team, and was a teaching assistant in 15+ sessions.' }, img: { name: 'cathay-group', alt: { zh: '發表會結束後的大合照', en: 'Group photo after the launch' } } as Img },
    ],
    credit: { zh: 'Copilot 由 2 人小組負責，ChatGPT 由 4 人小組負責。', en: 'Copilot was run by a team of 2, and ChatGPT by a team of 4.' },
  },
  results: {
    title: { zh: '4 次 Office Hour，|滿意度 99%', en: '4 Office Hours, 99% satisfaction' },
    limits: { zh: '滿意度說的是課程本身，不代表大家之後都常用這些工具。', en: 'Satisfaction is about the sessions. It does not tell us how often people used the tools afterwards.' },
  },
}
