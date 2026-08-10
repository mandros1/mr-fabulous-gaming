import type { Dictionary } from '@/dictionaries/en'
import LegalDoc from './LegalDoc'

export default function PrivacyContent({ dict }: { dict: Dictionary }) {
  const { hero, intro, sections, contact } = dict.privacy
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
