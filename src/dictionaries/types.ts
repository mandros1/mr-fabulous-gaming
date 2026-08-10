export type Locale = 'en' | 'hr'

export type LegalListItem = { lead?: string; text: string }

export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: LegalListItem[] }
  | { type: 'p-link'; before: string; linkText: string; href: string; after: string }

export type LegalSection = {
  heading: string
  blocks: LegalBlock[]
}
