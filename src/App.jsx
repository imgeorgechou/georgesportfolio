import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import PageEffects from './components/PageEffects.jsx'
import { useLang } from './i18n.jsx'
import Home from './pages/Home.jsx'

// 首頁直接載入，其他頁點進去才下載，首頁才會輕。
const pages = [
  ['work/feeleat', lazy(() => import('./pages/FeeleatPage.jsx'))],
  ['work/seeking-the-echoes', lazy(() => import('./pages/EchoesPage.jsx'))],
  ['work/gufong-kiln', lazy(() => import('./pages/KilnPage.jsx'))],
  ['work/bias-recycling-station', lazy(() => import('./pages/BiasPage.jsx'))],
  ['work/cathay', lazy(() => import('./pages/CathayPage.jsx'))],
  ['side-projects', lazy(() => import('./pages/SideProjectsPage.jsx'))],
  ['about', lazy(() => import('./pages/AboutPage.jsx'))],
]
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

// PDF 和分享圖的版面，只在本機開發時存在，不會放上網站（見 scripts/exports.mjs）
const PrintPage = import.meta.env.DEV ? lazy(() => import('./print/PrintPage.jsx')) : null
const ShareCard = import.meta.env.DEV ? lazy(() => import('./print/ShareCard.jsx')) : null

// 中文在 /，英文在 /en，兩邊是同一組頁面
const routesFor = (prefix) => [
  <Route key={`${prefix}home`} path={`/${prefix}`} element={<Home />} />,
  ...pages.map(([path, Page]) => <Route key={prefix + path} path={`/${prefix}${path}`} element={<Page />} />),
]

export default function App() {
  const { base } = useLang()
  if (PrintPage && base === '/print') return <Suspense><PrintPage /></Suspense>
  if (ShareCard && base === '/share') return <Suspense><ShareCard /></Suspense>
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<main className="min-h-screen" />}>
        <PageEffects />
        <Routes>
          {routesFor('')}
          {routesFor('en/')}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <SiteFooter />
      </Suspense>
    </>
  )
}
