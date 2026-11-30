import { useI18n } from '../i18n/index.jsx'
import { useInView } from '../hooks/useInView'
import SectionHead from './SectionHead.jsx'

export default function About() {
  const { c } = useI18n()
  const a = c.about
  const [bodyRef, bodyCls] = useInView()

  return (
    <section id="about" className="section section--tint">
      <div className="container">
        <SectionHead eyebrow={a.eyebrow} title={a.title} />
        <div ref={bodyRef} className={`about-grid ${bodyCls}`}>
          <div className="about-text">
            {a.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="skills">
            <h3>{a.skillsTitle}</h3>
            <dl>
              {a.skills.map(([k, v]) => (
                <div key={k} className="skill-row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              <div className="skill-row skill-row--learning">
                <dt>{a.learningLabel}</dt>
                <dd>{a.learning}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
