import { Github, Globe, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { AppStoreIcon, GooglePlayIcon } from './StoreIcons.jsx'

/* One icon per link type used in content.js. */
export const LINK_ICONS = {
  play: GooglePlayIcon,
  apple: AppStoreIcon,
  github: Github,
  web: Globe,
  linkedin: Linkedin,
  email: Mail,
  whatsapp: MessageCircle,
}
