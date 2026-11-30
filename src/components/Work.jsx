import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '../i18n/index.jsx'
import { MORE, WORK } from '../content.js'
import { useInView } from '../hooks/useInView'
import { LinkButton } from './Icons.jsx'
import { LINK_ICONS } from './linkIcons.js'
import SectionHead from './SectionHead.jsx'

function TelegramMock({ caption }) {
  return (
    <div className="tg" dir="ltr" aria-label={caption}>
      <div className="tg-bar">
        <span className="tg-avatar" aria-hidden="true">🤖</span>
        <div>
          <p className="tg-name">job alerts</p>
          <p className="tg-sub">bot</p>
        </div>
      </div>
      <div className="tg-msg">
        <p className="tg-line tg-strong">🟢 4.4/5 · Flutter Developer, Example Co.</p>
        <p className="tg-line">📍 Dubai · Hybrid · posted 12 min ago</p>
        <p className="tg-line">✅ Flutter, BLoC, REST, 2 to 4 yrs</p>
        <p className="tg-line">⚠️ Arabic mentioned as a plus</p>
        <div className="tg-buttons">
          <span>Open job</span>
          <span>Applied</span>
          <span>Skip</span>
          <span className="tg-wide">✍️ Tailor CV</span>
        </div>
      </div>
      <p className="tg-caption">{caption}</p>
    </div>
  )
}

function AppVisual({ icon, name, caption }) {
  return (
    <div className="app-visual">
      <img src={icon} alt={`${name} app icon`} className="app-icon" loading="lazy" width="112" height="112" />
      <ul className="app-caption">
        {caption.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  )
}

function CaseStudy({ item, text, labels, linkLabels, index }) {
  const [revealRef, revealCls] = useInView(0.08)
  const num = String(index + 1).padStart(2, '0')
  return (
    <article ref={revealRef} className={`case ${revealCls}`} id={`case-${item.id}`}>
      <div className="case-main">
        <header className="case-head">
          <span className="case-num">{num}</span>
          <div>
            <p className="case-tag">{text.tag}</p>
            <h3>{text.name}</h3>
            <p className="case-one">{text.oneLiner}</p>
            <p className="case-role">{text.role}</p>
          </div>
        </header>

        <div className="case-block">
          <h4>{labels.problem}</h4>
          <p>{text.problem}</p>
        </div>

        <div className="case-block">
          <h4>{labels.built}</h4>
          <ul className="built">
            {text.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        <div className="case-block">
          <h4>{labels.stack}</h4>
          <ul className="chips" dir="ltr">
            {item.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="case-links">
          {item.links.map((l, i) => (
            <LinkButton key={l.url} type={l.type} url={l.url} label={linkLabels[l.type]} variant={i === 0 ? 'solid' : 'soft'} />
          ))}
        </div>
      </div>

      <div className="case-side">
        {item.visual.type === 'telegram' ? (
          <TelegramMock caption={text.visualCaption[0]} />
        ) : (
          <AppVisual icon={item.visual.icon} name={text.name} caption={text.visualCaption} />
        )}
      </div>
    </article>
  )
}

export default function Work() {
  const { c } = useI18n()
  const w = c.work
  const [moreRef, moreCls] = useInView()

  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHead eyebrow={w.eyebrow} title={w.title} intro={w.intro} />

        <nav className="case-index" aria-label={w.eyebrow}>
          {WORK.map((item, i) => (
            <a key={item.id} href={`#case-${item.id}`}>
              <span>{String(i + 1).padStart(2, '0')}</span> {w.items[item.id].name}
            </a>
          ))}
        </nav>

        <div className="cases">
          {WORK.map((item, i) => (
            <CaseStudy
              key={item.id}
              item={item}
              index={i}
              text={w.items[item.id]}
              labels={w.labels}
              linkLabels={w.linkLabels}
            />
          ))}
        </div>

        <div ref={moreRef} className={`more ${moreCls}`}>
          <h3 className="more-title">{w.moreTitle}</h3>
          <ul className="more-list">
            {MORE.map((p) => {
              const Icon = LINK_ICONS[p.link.type]
              const t = w.more[p.id]
              return (
                <li key={p.id}>
                  <a href={p.link.url} target="_blank" rel="noopener noreferrer" className="more-row">
                    <span className="more-name">{t.name}</span>
                    <span className="more-desc">{t.desc}</span>
                    <span className="more-stack" dir="ltr">{p.stack}</span>
                    <span className="more-link" aria-label={w.linkLabels[p.link.type]}>
                      <Icon size={16} />
                      <ArrowUpRight size={14} className="flip-rtl" />
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
