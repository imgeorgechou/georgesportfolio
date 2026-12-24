import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import './styles/new.css'

const HomeA = lazy(() => import('./homes/a/HomeA.jsx'))
const HomeB = lazy(() => import('./homes/b/HomeB.jsx'))
const HomeC = lazy(() => import('./homes/c/HomeC.jsx'))
const ComingSoon = lazy(() => import('./homes/ComingSoon.jsx'))

export default function NewApp() {
  return (
    // reducedMotion="user"：使用者開啟「減少動態效果」時，位移和旋轉動畫會自動關掉
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/a" element={<HomeA />} />
            <Route path="/b" element={<HomeB />} />
            <Route path="/c" element={<HomeC />} />
            <Route path="/soon/:id" element={<ComingSoon />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  )
}
