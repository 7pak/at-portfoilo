import { useI18n } from '../i18n/index.jsx'
import { useInView } from '../hooks/useInView'
import SectionHead from './SectionHead.jsx'

export default function Thinking() {
  const { c } = useI18n()
  const t = c.thinking
  const [gridRef, gridCls] = useInView()

  return (
    <section id="thinking" className="section section--tint">
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title} />
        <ol ref={gridRef} className={`rules ${gridCls}`}>
          {t.items.map((r, i) => (
            <li key={r.title} className="rule" style={{ '--d': `${i * 80}ms` }}>
              <span className="rule-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
              <p className="rule-proof">{r.proof}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
