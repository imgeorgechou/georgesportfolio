// Side Projects。home: true 的會出現在首頁拼貼
import type { T } from './types'

export type SideProject = { id: string; home?: boolean; image?: string; name: T; note: T; tools: T }

export const pbaStudy = {
  name: { zh: '紐約塞車費，有沒有讓更多人騎 Citi Bike？', en: 'Did New York’s congestion toll get more people on Citi Bike?' },
  stations: 499,
  estimate: -1.9,
  low: -5.1,
  high: 1.4,
  body: {
    zh: '只看收費區，騎乘量有成長，很容易以為政策有效。但不收費的皇后區也一起成長。拿兩邊相比，看不出塞車費讓騎乘量增加。',
    en: 'Look only at the toll zone and ridership grew, so the policy seems to work. But Queens, with no toll, grew too. Compared side by side, we see no evidence that the toll raised ridership.',
  },
  did: {
    zh: '3 人團隊。我寫資料與平行趨勢段落、製作趨勢差距圖，期末報告負責結果到結論。資料清理主要由隊友完成。',
    en: 'Team of 3. I wrote the data and parallel-trends sections, made the trend-gap chart, and wrote results through conclusion in the final report. Teammates did most of the data cleaning.',
  },
  facts: { zh: '499 個站點，2023–2025，約 54.7 萬筆站點日資料。使用 R 和差異中的差異法。', en: '499 stations, 2023–2025, about 547,000 station-days. Done in R with difference-in-differences.' },
  chartLabel: { zh: '塞車費對騎乘量的估計影響', en: 'Estimated effect of the toll on ridership' },
  chartNote: { zh: '橫線是 95% 信賴區間，橫跨 0，代表分不出有沒有影響。', en: 'The bar is the 95% confidence interval. It crosses zero, so we can’t tell the effect apart from none.' },
}

export const sideProjects: SideProject[] = [
  { id: 'pba', home: true, name: { zh: '紐約塞車費與 Citi Bike', en: 'New York’s toll and Citi Bike' }, note: { zh: '比對 499 個站點三年資料。加上對照組，看不出塞車費讓騎乘量增加。', en: 'Three years of data from 499 stations. With a control group, no evidence that the toll raised ridership.' }, tools: { zh: 'R', en: 'R' } },
  { id: 'hakka', home: true, image: 'side-hakka', name: { zh: '客（蛤）仰般講？', en: 'Say It in Hakka' }, note: { zh: '用影像辨識學客語。桃園市有 AI 哈客松技術實作組優選。', en: 'Learn Hakka words by pointing a camera at real objects. Merit award (top 8), technical track, Taoyuan AI Hackathon.' }, tools: { zh: 'YOLO、React、Flask', en: 'YOLO, React, Flask' } },
  { id: 'fuji', home: true, image: 'side-fuji', name: { zh: '福日小賣所', en: 'Fu-Ri Xiaomaisuo' }, note: { zh: '社群經營三個月近 8 萬瀏覽，資管電商競賽第一名。', en: 'Ran social media for a new restaurant in Minxiong: nearly 80,000 views in three months. First place, e-commerce contest.' }, tools: { zh: '社群、LINE 官方帳號', en: 'Social media, LINE' } },
  { id: 'salama', home: true, image: 'side-salama', name: { zh: '傻啦慢食旅', en: 'SALAMA' }, note: { zh: '品牌網站與搜尋排名，資管 SEO 競賽第三名。', en: 'Website and search ranking for a local B&B and brunch spot. Third place, SEO contest.' }, tools: { zh: 'Google Analytics、Search Console', en: 'Google Analytics, Search Console' } },
  { id: '3c', home: true, image: 'side-3c', name: { zh: '3C 賣場銷售分析', en: '3C Retail Sales Analysis' }, note: { zh: '從資料倉儲設計做到互動儀表板。', en: 'An electronics store’s sales data, from warehouse design to an interactive dashboard.' }, tools: { zh: 'SQL、Tableau', en: 'SQL, Tableau' } },
  { id: 'graduates', image: 'side-graduates', name: { zh: '中正畢業生趨勢', en: 'CCU Graduate Trends' }, note: { zh: '整理 2017–2021 共 12,783 名畢業生的資料，做成各學院可以往下看的儀表板。', en: 'Reshaped five years of data on 12,783 graduates into dashboards for each college.' }, tools: { zh: 'SQL、Tableau、Excel', en: 'SQL, Tableau, Excel' } },
  { id: 'traffic', image: 'side-traffic', name: { zh: '交通事故死亡預測', en: 'Predicting fatal traffic accidents' }, note: { zh: '課堂專案，比較五種機器學習模型。', en: 'A course project comparing five machine learning models.' }, tools: { zh: 'Python', en: 'Python' } },
  { id: 'taiwan', image: 'side-taiwan', name: { zh: '探索福爾摩沙', en: 'Explore Formosa' }, note: { zh: '自學專案。串接運輸資料，依縣市查台灣景點。介面設計參考 The F2E，設計師 jhen。', en: 'Self-taught project. Browse Taiwan’s sights by county, using open transport data. UI design by jhen, from The F2E.' }, tools: { zh: 'React、TDX API', en: 'React, TDX API' } },
  { id: 'ccu', image: 'side-ccu', name: { zh: '中正校系探索網', en: 'CCU Department Explorer' }, note: { zh: '讓高中生搜尋、收藏中正的科系。從資料庫設計做到前端。', en: 'Lets high school students search and save CCU departments. Database design through to front end.' }, tools: { zh: 'SQL、PHP', en: 'SQL, PHP' } },
]
