import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { useI18n } from '../i18n/index.jsx'
import { LINKS } from '../content.js'

const NAV = ['work', 'thinking', 'experience', 'about', 'contact']

export default function Header() {
  const { c, lang, setLang } = useI18n()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-row">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">AT</span>
          <span className="brand-name">{lang === 'ar' ? 'عبدالله توفيق' : 'Abdalla Tawfig'}</span>
        </a>

        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {NAV.map((key) => (
            <a key={key} href={`#${key}`} onClick={() => setOpen(false)}>
              {c.nav[key]}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="lang-btn"
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            aria-label={c.meta.switchLabel}
            lang={lang === 'ar' ? 'en' : 'ar'}
          >
            {c.meta.switchTo}
          </button>
          <a className="btn btn--primary btn--sm cv-btn" href={LINKS.cv} target="_blank" rel="noopener">
            <Download size={15} />
            <span>{c.nav.cv}</span>
          </a>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={c.nav.menu}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
