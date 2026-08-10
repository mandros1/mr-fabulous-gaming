import type { LegalBlock, LegalSection } from '@/dictionaries/types'

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>
    case 'p-link':
      return (
        <p>
          {block.before}{' '}
          <a href={block.href} target="_blank" rel="noopener noreferrer">{block.linkText}</a>
          {block.after}
        </p>
      )
    case 'ul':
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>
              {item.lead && <strong>{item.lead} </strong>}
              {item.text}
            </li>
          ))}
        </ul>
      )
  }
}

export default function LegalDoc({
  eyebrow,
  title,
  meta,
  intro,
  sections,
  contact,
}: {
  eyebrow: string
  title: string
  meta: string
  intro: string
  sections: LegalSection[]
  contact: { heading: string; before: string; email: string }
}) {
  return (
    <div className="doc-page">
      <div className="doc-hero">
        <div className="doc-hero-inner">
          <p className="doc-hero-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="doc-hero-meta">{meta}</p>
        </div>
      </div>

      <div className="doc-body">
        <p>{intro}</p>

        {sections.map(section => (
          <div key={section.heading}>
            <h2>{section.heading}</h2>
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        ))}

        <h2>{contact.heading}</h2>
        <div className="doc-contact-box">
          <p>
            {contact.before}{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
      </div>
    </div>
  )
}
