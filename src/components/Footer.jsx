import { ArrowUp } from 'lucide-react'
import { useI18n } from '../i18n/index.jsx'

export default function Footer() {
  const { c } = useI18n()
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <p>
          © {new Date().getFullYear()} {c.footer.rights}
        </p>
        <a href="#top" className="to-top">
          <ArrowUp size={14} />
          {c.footer.top}
        </a>
      </div>
    </footer>
  )
}
