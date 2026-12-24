/** 標題文字。「|」是換行提示：每一段是一塊，放不下時整塊換行，不會把詞切開。 */
export default function Lines({ children }) {
  const parts = children.split('|')
  if (parts.length === 1) return children
  return parts.map((s, i) => <span key={i} className="nb">{s}</span>)
}
