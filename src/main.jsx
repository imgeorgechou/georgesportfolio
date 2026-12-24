import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'

// 第一階段：/a /b /c 是三種新首頁，其他網址仍是舊網站。
// 分開載入，新舊的樣式和字體才不會互相影響。選定首頁後，舊網站整個刪掉。
const isNewSite = /^\/(a|b|c|soon)(\/|$)/.test(window.location.pathname)

const App = isNewSite
  ? lazy(() => import('./NewApp.jsx'))
  : lazy(async () => {
      const fonts = document.createElement('link')
      fonts.rel = 'stylesheet'
      fonts.href =
        'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,800;1,9..144,400;1,9..144,600&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+TC:wght@400;500;700;900&display=swap'
      document.head.append(fonts)
      await import('./index.css')
      return import('./App.jsx')
    })

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Suspense fallback={null}>
      <App />
    </Suspense>
  </React.StrictMode>,
)
