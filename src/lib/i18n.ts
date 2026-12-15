export const LOCALES = ['en', 'es'] as const
export type Locale = (typeof LOCALES)[number]

export function toLocale(value: string | undefined): Locale {
  return value === 'es' ? 'es' : 'en'
}

function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value)
}

/** Internal URL for a route. The site always serves trailing slashes. */
export function localePath(lang: Locale, href: string) {
  if (href === '/') return `/${lang}/`
  return `/${lang}${href.replace(/\/$/, '')}/`
}

export function stripLocale(pathname: string) {
  const parts = pathname.split('/')
  if (isLocale(parts[1])) parts.splice(1, 1)
  const path = parts.join('/').replace(/\/$/, '')
  return path === '' ? '/' : path
}

export function swapLocale(pathname: string, lang: Locale) {
  return localePath(lang, stripLocale(pathname))
}
