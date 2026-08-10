import Link from 'next/link'
import type { Dictionary } from '@/dictionaries/en'
import { localePath } from '@/lib/paths'

export default function Footer({ dict }: { dict: Dictionary }) {
  const locale = dict.locale
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <Link href={localePath(locale, 'home')}>{dict.footer.home}</Link>
        <Link href={localePath(locale, 'terms')}>{dict.footer.terms}</Link>
        <Link href={localePath(locale, 'privacy')}>{dict.footer.privacy}</Link>
      </div>
      <p>{dict.footer.rights(year)}</p>
    </footer>
  )
}
