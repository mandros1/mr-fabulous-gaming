import type { Dictionary } from '@/dictionaries/en'
import LegalDoc from './LegalDoc'

export default function TermsContent({ dict }: { dict: Dictionary }) {
  const { hero, intro, sections, contact } = dict.terms
  return (
    <LegalDoc
      eyebrow={hero.eyebrow}
      title={hero.title}
      meta={hero.meta}
      intro={intro}
      sections={sections}
      contact={contact}
    />
  )
}
