import { ArrowDown, Download } from 'lucide-react'
import { useI18n } from '../i18n/index.jsx'
import { LINKS, WORK } from '../content.js'
import { LINK_ICONS } from './linkIcons.js'

const corteksaLinks = WORK.find((w) => w.id === 'corteksa').links

export default function Hero() {
  const { c } = useI18n()
  const h = c.hero

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            {h.status}
          </p>
          <p className="kicker">{h.kicker}</p>
          <h1>{h.title}</h1>
          <p className="lead">{h.lead}</p>

          <div className="hero-actions">
            <a className="btn btn--primary" href="#work">
              {h.ctaWork}
              <ArrowDown size={16} />
            </a>
            <a className="btn btn--ghost" href={LINKS.cv} target="_blank" rel="noopener">
              <Download size={16} />
              {h.ctaCv}
            </a>
          </div>

          <div className="hero-stores" dir="ltr">
            {corteksaLinks.map((l) => {
              const Icon = LINK_ICONS[l.type]
              return (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="store-chip">
                  <Icon size={15} />
                  <span>{c.hero.storeOn} {c.work.linkLabels[l.type]}</span>
                </a>
              )
            })}
          </div>
        </div>

        <aside className="glance" aria-label={h.glanceTitle}>
          <div className="glance-top">
            <img
              src="/professional_linkedin.jpg"
              alt={h.photoAlt}
              width="720"
              height="900"
              fetchPriority="high"
              className="glance-photo"
            />
            <p className="glance-title">{h.glanceTitle}</p>
          </div>
          <dl className="glance-list">
            {h.glance.map(([k, v]) => (
              <div key={k} className="glance-row">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="container">
        <ul className="proof">
          {h.proof.map(([n, label]) => (
            <li key={label}>
              <span className="proof-num" dir="ltr">{n}</span>
              <span className="proof-label">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
