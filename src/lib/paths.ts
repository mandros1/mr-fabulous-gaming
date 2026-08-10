import type { Locale } from '@/dictionaries/types'

export type Page = 'home' | 'terms' | 'privacy'

const SEGMENT: Record<Page, string> = {
  home: '',
  terms: '/terms',
  privacy: '/privacy',
}

export function localePath(locale: Locale, page: Page): string {
  const prefix = locale === 'hr' ? '/hr' : ''
  return `${prefix}${SEGMENT[page]}` || '/'
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'hr' : 'en'
}
