import Link from 'next/link'
import Image from 'next/image'
import type { Dictionary } from '@/dictionaries/en'
import { localePath, otherLocale, type Page } from '@/lib/paths'

export default function Nav({ dict, page }: { dict: Dictionary; page: Page }) {
  const locale = dict.locale
  return (
    <nav className="site-nav">
      <Link href={localePath(locale, 'home')} className="nav-logo">
        <Image src="/logo.jpg" alt="Mr. Fabulous Gaming logo" width={32} height={32} />
        Mr.<span className="accent">Fabulous</span>Gaming
      </Link>
      <ul className="nav-links">
        <li><Link href={localePath(locale, 'home')}>{dict.nav.home}</Link></li>
        <li><Link href={localePath(locale, 'terms')}>{dict.nav.terms}</Link></li>
        <li><Link href={localePath(locale, 'privacy')}>{dict.nav.privacy}</Link></li>
        <li><Link href={localePath(otherLocale(locale), page)} className="nav-lang">{dict.nav.switchTo}</Link></li>
      </ul>
    </nav>
  )
}
