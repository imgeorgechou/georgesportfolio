import { useNavigate, useParams } from 'react-router-dom'
import { projects } from '../content/projects.ts'

// 暫時的頁面：第一階段只做首頁，專案內頁在第二階段完成。
export default function ComingSoon() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find((p) => p.id === id)
  return (
    <main className="grid min-h-screen place-items-center bg-[#f3f4f6] px-6 font-[system-ui]">
      <div className="max-w-md">
        <h1 className="text-3xl font-bold">{project?.zh.name ?? '這個專案'}的內頁還沒做</h1>
        <p className="mt-4 leading-7 text-[#4b4f56]">第一階段先比較三種首頁，選好之後才會製作專案頁。</p>
        <button className="mt-6 rounded-md bg-[#111214] px-5 py-3 text-white" onClick={() => navigate(-1)}>回到首頁</button>
      </div>
    </main>
  )
}
