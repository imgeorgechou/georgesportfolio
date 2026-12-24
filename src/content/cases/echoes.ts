import type { Img, T } from '../types'

const stops: [string, string, string][] = [
  ['station', '民雄車站', 'Minxiong Station'],
  ['goose-street', '鵝肉街', 'Goose Meat Street'],
  ['pharmacy', '七星藥局', 'Seven Star Pharmacy'],
  ['market', '民雄市場', 'Minxiong Market'],
  ['temple-street', '廟街', 'Temple Street'],
  ['temple', '大士爺廟', 'Da-Shi-Ye Temple'],
]

export const echoes = {
  problem: {
    title: { zh: '單向的導覽，|很難吸引年輕人', en: 'One-way tours rarely reach young people' },
    body: {
      zh: '大士爺祭是民雄一年中最熱鬧的日子，但只有農曆七月那三天。我們想讓平常來到民雄的人，也能邊走邊認識它，所以把故事做成一款要走到現場才能解的遊戲。',
      en: 'The Da-Shi-Ye Festival is the busiest time of year in Minxiong, but it lasts only three days in the seventh lunar month. We wanted visitors to discover it on any other day, so we turned the story into a game you solve on the spot.',
    },
  },
  route: {
    title: { zh: '從民雄車站，|一路走到大士爺廟', en: 'From Minxiong Station to Da-Shi-Ye Temple' },
    body: { zh: '玩家陪一個迷路的小男孩回家，一關解開，才知道下一站在哪裡。', en: 'Players help a lost boy find his way home. Each solved puzzle reveals the next stop.' },
    stops: stops.map(([id, zh, en]) => ({ img: `echoes-route-${id}`, name: { zh, en } as T })),
    note: { zh: '場景插畫取自遊戲畫面。', en: 'Scenes are from the game.' },
  },
  did: {
    title: { zh: '找夥伴、定做法、|帶著團隊做完', en: 'Finding partners, choosing the format, getting it done' },
    items: [
      { title: { zh: '向文史組織提案', en: 'Pitched local history groups' }, body: { zh: '向「打貓街坊文化協會」和「重構大學路」USR 計畫提案，透過會議和實地走訪，把地方文史變成故事和關卡。', en: 'I pitched the Dovoha Cultural Association and CCU’s Reconstructing University Road project. Through meetings and site visits, we turned local history into a story and levels.' } },
      { title: { zh: '不做 App，做手機網頁', en: 'Chose the browser over an app' }, body: { zh: '遊客打開網頁就能玩，不用先安裝。系統也做成模板，讓文史組織之後能重複使用。', en: 'Visitors open a web page and start playing, with nothing to install. The system is also a template, so local groups can reuse it.' } },
      { title: { zh: '寫計畫，管進度', en: 'Wrote the grant, ran the schedule' }, body: { zh: '撰寫並通過國科會大專生研究計畫，負責 4 人團隊的分工、進度和時程，也是主要開發。', en: 'I wrote the proposal that won an NSTC undergraduate research grant, managed tasks and timing for a team of 4, and was the main developer.' } },
      { title: { zh: '帶人試玩，再改', en: 'Played along, then fixed things' }, body: { zh: '在草草戲劇節和中正電傳所的課程帶人試玩，在旁邊觀察、蒐集回饋，再調整流程和故事節奏。', en: 'I guided players at the Grassstraw Festival and in a CCU graduate course, watched where they got stuck, and adjusted the flow and pacing.' } },
    ],
    credit: { zh: '4 人團隊。使用 Unity、C#、React、MindAR；AI 工具用了 ChatGPT、Suno、Midjourney、Leonardo AI。', en: 'Team of 4. Built with Unity, C#, React and MindAR. AI tools: ChatGPT, Suno, Midjourney and Leonardo AI.' },
  },
  product: {
    title: { zh: '用鏡頭找線索，|答對才往下走', en: 'Find clues with your camera, then move on' },
    screens: { name: 'echoes-screens', alt: { zh: '遊戲畫面：小男孩對話、封面、地圖和鵝肉街關卡', en: 'Game screens: dialogue with the boy, the cover, the map and the Goose Meat Street level' } } as Img,
    items: [
      { title: { zh: 'AR 掃描', en: 'AR scanning' }, body: { zh: '拿手機對準現場的圖示，觸發劇情和任務。', en: 'Point the phone at a real sign to trigger the story and a task.' } },
      { title: { zh: '線性關卡', en: 'Levels in order' }, body: { zh: '照故事順序解鎖，答對才會指向下一站。', en: 'Levels unlock with the story. A right answer points to the next stop.' } },
      { title: { zh: '背包和進度', en: 'Backpack and progress' }, body: { zh: '拿到的道具、看過的劇情都能回頭查。', en: 'Players can go back to items they found and chapters they read.' } },
    ],
    photos: [
      { name: 'echoes-ar-scan', alt: { zh: '遊客在民雄車站前舉起手機掃描', en: 'Visitors holding up their phones at Minxiong Station' } },
      { name: 'echoes-players', alt: { zh: '玩家在街上低頭解謎', en: 'Players solving a puzzle on the street' } },
      { name: 'echoes-temple-visit', alt: { zh: '團隊在廟裡聽文史工作者講解', en: 'The team learning about the temple’s history' } },
    ] as Img[],
  },
  results: {
    title: { zh: '2026 教育遊戲設計大賞|金獎，全國第一', en: 'Gold Award, first in Taiwan, at the 2026 Educational Game Design Awards' },
    items: [
      { value: '50+', body: { zh: '人實際走到現場或在課堂上試玩', en: 'people tested it on the street or in class' } },
      { value: '86%', body: { zh: '表示玩完更認識民雄', en: 'said they knew Minxiong better afterwards' } },
    ],
    also: { zh: '也通過國科會大專生研究計畫，並在 2025 草草戲劇節公開展出。', en: 'The project also won an NSTC undergraduate research grant and was shown at the 2025 Grassstraw Festival.' },
    limits: { zh: '86% 是玩家自己的感受，測試人數也只有五十多人。', en: 'The 86% is what players told us about themselves, from a group of just over fifty.' },
  },
}
