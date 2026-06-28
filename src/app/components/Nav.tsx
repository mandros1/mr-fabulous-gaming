import Link from 'next/link'
import Image from 'next/image'

export default function Nav() {
  return (
    <nav className="site-nav">
      <Link href="/" className="nav-logo">
        <Image src="/logo.jpg" alt="Mr. Fabulous Gaming logo" width={32} height={32} />
        Mr.<span className="accent">Fabulous</span>Gaming
      </Link>
      <ul className="nav-links">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/terms">Terms</Link></li>
        <li><Link href="/privacy">Privacy</Link></li>
      </ul>
    </nav>
  )
}
