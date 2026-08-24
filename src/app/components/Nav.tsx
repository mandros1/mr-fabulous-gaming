import Link from 'next/link'
import Image from 'next/image'
import type { Dictionary } from '@/dictionaries/en'
import { localePath, otherLocale, type Page } from '@/lib/paths'
import LiveBadge from './LiveBadge'
import { LIVE_BADGE_PLATFORMS } from '@/lib/livePlatforms'

export default function Nav({ dict, page }: { dict: Dictionary; page: Page }) {
  const locale = dict.locale
  return (
    <nav className="site-nav">
      <div className="nav-brand">
        <Link href={localePath(locale, 'home')} className="nav-logo">
          <Image src="/logo.jpg" alt="Mr. Fabulous Gaming logo" width={32} height={32} />
          Mr.<span className="accent">Fabulous</span>Gaming
        </Link>
        {LIVE_BADGE_PLATFORMS.map(platform => (
          <LiveBadge
            key={platform.key}
            label={dict.nav.liveNow}
            platformKey={platform.key}
            endpoint={platform.endpoint}
            url={platform.url}
          />
        ))}
      </div>
      <ul className="nav-links">
        <li><Link href={localePath(locale, 'home')}>{dict.nav.home}</Link></li>
        <li><Link href={localePath(locale, 'terms')}>{dict.nav.terms}</Link></li>
        <li><Link href={localePath(locale, 'privacy')}>{dict.nav.privacy}</Link></li>
        <li><Link href={localePath(otherLocale(locale), page)} className="nav-lang">{dict.nav.switchTo}</Link></li>
      </ul>
    </nav>
  )
}
