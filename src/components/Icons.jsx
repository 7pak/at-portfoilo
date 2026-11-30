import { LINK_ICONS } from './linkIcons.js'

export function LinkButton({ type, url, label, variant = 'soft' }) {
  const Icon = LINK_ICONS[type]
  return (
    <a className={`linkbtn linkbtn--${variant}`} href={url} target="_blank" rel="noopener noreferrer">
      {Icon && <Icon size={16} />}
      <span>{label}</span>
    </a>
  )
}
