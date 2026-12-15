import type { Locale } from './i18n'
import { en } from './locales/en'
import { es } from './locales/es'

export const SITE = {
  name: 'Alkiory',
  person: 'Sergio Campbell',
  email: 'info@alkiory.com',
  github: 'https://github.com/alkiory',
  linkedin: 'https://www.linkedin.com/in/iamsergiocampbell',
}

export const ROUTES = ['/', '/portfolio', '/blog', '/about', '/contact'] as const
export type Route = (typeof ROUTES)[number]

/** Each page is a location on the world map, used by the teleport transition. */
export const MAP_POINTS: Record<Route, { x: number; y: number }> = {
  '/': { x: 20, y: 30 },
  '/about': { x: 30, y: 55 },
  '/portfolio': { x: 63, y: 7 },
  '/blog': { x: 70, y: 9 },
  '/contact': { x: 78, y: 40 },
}

/** Elemental school shown on each project card, keyed by content slug. */
export const ELEMENTS: Record<string, { en: string; es: string }> = {
  'el-chambeador': { en: 'Fire', es: 'Fuego' },
  'vehicle-manager': { en: 'Earth', es: 'Tierra' },
  'image-to-pdf': { en: 'Wind', es: 'Viento' },
  'language-history': { en: 'Water', es: 'Agua' },
  'downloader-yt': { en: 'Wind', es: 'Viento' },
  'ree-view': { en: 'Fire', es: 'Fuego' },
  'home-lab-dashboard': { en: 'Earth', es: 'Tierra' },
  'financial-app-fullstack': { en: 'Water', es: 'Agua' },
  'face-recognition': { en: 'Healing', es: 'Sanación' },
  'react-chat-firebase': { en: 'Wind', es: 'Viento' },
}

export function elementFor(slug: string, lang: Locale): string {
  return ELEMENTS[slug]?.[lang] ?? ''
}

export const CERTIFICATION = {
  title: 'IBM Systems and Solutions Architect',
  url: 'https://www.coursera.org/account/accomplishments/professional-cert/TXAU4QH2YPA8',
  courses: [
    {
      name: 'Cloud Native, Microservices, Containers, DevOps and Agile',
      by: 'IBM',
      url: 'https://www.credly.com/badges/a6335c91-df87-4ea9-afc7-e021464b82c6',
    },
    {
      name: 'Introduction to Systems Architecture',
      by: 'IBM',
      url: 'https://www.credly.com/badges/018035dc-1402-455b-8e8d-e6a1c6210135',
    },
    {
      name: 'Software Systems: Testing, Deployment and Maintenance',
      by: 'IBM',
      url: 'https://www.credly.com/badges/8c78a312-44be-4541-8102-8e88c38124bf',
    },
    {
      name: 'Business Process Modeling, Analysis and Improvement',
      by: 'SkillUp Online',
      url: 'https://coursera.org/share/9b22e18c35620224d9685b0ba05cb05f',
    },
    {
      name: 'IT Systems Design and Analysis',
      by: 'SkillUp Online',
      url: 'https://coursera.org/share/8d00378a220aa349fd5f5963fb014a18',
    },
    {
      name: 'Software Processes and Agile Practices',
      by: 'University of Alberta',
      url: 'https://coursera.org/share/c42432aa370e50eb5448c6cf75b3d024',
    },
  ],
}

export const SKILL_GROUPS = [
  {
    key: 'frontend',
    items: ['TypeScript', 'React', 'Angular', 'Next.js', 'Redux', 'Astro', 'React Query', 'React Native'],
  },
  { key: 'backend', items: ['Node.js', 'NestJS', 'Python', 'SQL / NoSQL', 'REST & GraphQL'] },
  { key: 'testing', items: ['Jest', 'Playwright', 'Testing Library', 'Vitest'] },
  { key: 'devops', items: ['GitHub Actions', 'AWS', 'Google Cloud', 'Firebase', 'Docker'] },
  {
    key: 'ai',
    items: ['Ollama', 'DeepSeek', 'Codex', 'Claude', 'Gemma 4', 'Gemini', 'Qwen', 'Kimi'],
  },
] as const

export type Role = {
  period: string
  title: string
  company?: string
  summary: string
  points: string[]
  turningPoint?: boolean
}

export type Dictionary = typeof en

const DICTIONARIES: Record<Locale, Dictionary> = { en, es }

export function getDictionary(lang: Locale): Dictionary {
  return DICTIONARIES[lang]
}

export function getNav(lang: Locale) {
  const dict = getDictionary(lang)
  return ROUTES.map((href) => ({ href, label: dict.nav[href] }))
}
