/*
 * Site data. Copy lives in copy.en.js and copy.ar.js (same shape in both).
 *
 * Truth rules (from Abdalla's brief, keep them):
 *  - The only numbers allowed: 100+ releases (all apps), 43 Corteksa releases,
 *    4,000+ Corteksa tests, 1,000-file Dart codebase, 33 field types, 115+ job-alert-bot tests.
 *  - AI: he built the app side of the assistant; the agents run on the backend team's service.
 *  - Metadata engine: "extended and own". No integration tests. No em or en dashes.
 */
import en from './copy.en.js'
import ar from './copy.ar.js'

export const LINKS = {
  email: 'abdella.tawfig@gmail.com',
  phone: '+971 55 160 9926',
  whatsapp: 'https://wa.me/971551609926',
  linkedin: 'https://www.linkedin.com/in/abdella-tawfig/',
  github: 'https://github.com/7pak',
  cv: '/at_software_resume.pdf',
}

const STORE = {
  corteksaPlay: 'https://play.google.com/store/apps/details?id=com.moontij.corteksa',
  corteksaApple: 'https://apps.apple.com/us/app/corteksa/id6772713745',
  recallly: 'https://play.google.com/store/apps/details?id=com.at.recallly',
  mwaqi3: 'https://play.google.com/store/apps/details?id=com.at.mwaqi3',
  autoinvo: 'https://play.google.com/store/apps/details?id=com.at.autoinvo.auto_invo&hl=en',
}

/* Language-independent parts of each case study. Order = order on the page. */
export const WORK = [
  {
    id: 'corteksa',
    visual: { type: 'app', icon: '/corteks_icon.png' },
    stack: ['Flutter', 'Kotlin', 'Swift', 'BLoC / Cubit', 'WebSockets (Socket.IO)', 'SQLite (Drift)', 'Firebase', 'Codemagic CI/CD'],
    links: [
      { type: 'play', url: STORE.corteksaPlay },
      { type: 'apple', url: STORE.corteksaApple },
    ],
  },
  {
    id: 'jobbot',
    visual: { type: 'telegram' },
    stack: ['Python', 'SQLite', 'Telegram Bot API', 'Gemini API', 'Claude API', 'Docker', 'GitHub Actions'],
    links: [{ type: 'github', url: 'https://github.com/7pak/job-alert-bot' }],
  },
  {
    id: 'recallly',
    visual: { type: 'app', icon: '/recallly_logo.png' },
    stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Hilt', 'Room', 'Coroutines / Flow', 'whisper.cpp (JNI)', 'Gemini API'],
    links: [{ type: 'play', url: STORE.recallly }],
  },
  {
    id: 'mwaqi3',
    visual: { type: 'app', icon: '/mawaqi3_logo.jpg' },
    stack: ['Flutter', 'BLoC', 'Google Maps', 'Arabic / English RTL'],
    links: [{ type: 'play', url: STORE.mwaqi3 }],
  },
  {
    id: 'autoinvo',
    visual: { type: 'app', icon: '/autoinvo/auto_invo_icon.png' },
    stack: ['Flutter', 'Firebase', 'Camera OCR', 'PDF'],
    links: [{ type: 'play', url: STORE.autoinvo }],
  },
]

export const MORE = [
  { id: 'b2b', stack: 'Flutter, BLoC, Iyzico', link: { type: 'web', url: 'https://www.turkishmarketer.com' } },
  { id: 'lonepaw', stack: 'Kotlin, Jetpack Compose, Ktor, Room', link: { type: 'github', url: 'https://github.com/7pak/LonePaw-PetAdoption' } },
  { id: 'tasty', stack: 'Kotlin, Jetpack Compose, Ktor, Koin', link: { type: 'github', url: 'https://github.com/7pak/Tasty-Table' } },
  { id: 'vib', stack: 'Kotlin, ExoPlayer, Coroutines', link: { type: 'github', url: 'https://github.com/7pak/Vib-Player' } },
]

export default { en, ar }
