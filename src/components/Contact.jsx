import { Github, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react'
import { useI18n } from '../i18n/index.jsx'
import { LINKS } from '../content.js'
import { useInView } from '../hooks/useInView'

export default function Contact() {
  const { c } = useI18n()
  const k = c.contact
  const [revealRef, revealCls] = useInView()

  return (
    <section id="contact" className="section">
      <div className="container">
        <div ref={revealRef} className={`contact-card ${revealCls}`}>
          <p className="eyebrow">{k.eyebrow}</p>
          <h2>{k.title}</h2>
          <p className="contact-body">{k.body}</p>
          <div className="contact-actions">
            <a className="btn btn--primary" href={`mailto:${LINKS.email}`}>
              <Mail size={16} />
              {k.email}
            </a>
            <a className="btn btn--ghost" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} />
              {k.whatsapp}
            </a>
          </div>
          <ul className="contact-lines" dir="ltr">
            <li>
              <Mail size={15} aria-hidden="true" />
              <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            </li>
            <li>
              <Phone size={15} aria-hidden="true" />
              <a href={`tel:${LINKS.phone.replace(/\s/g, '')}`}>{LINKS.phone}</a>
            </li>
            <li>
              <Linkedin size={15} aria-hidden="true" />
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/abdella-tawfig
              </a>
            </li>
            <li>
              <Github size={15} aria-hidden="true" />
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                github.com/7pak
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
