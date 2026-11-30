import { useInView } from '../hooks/useInView'

export default function SectionHead({ eyebrow, title, intro }) {
  const [revealRef, revealCls] = useInView()
  return (
    <header ref={revealRef} className={`section-head ${revealCls}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  )
}
