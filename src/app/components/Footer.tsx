import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <Link href="/">Home</Link>
        <Link href="/terms">Terms of Service</Link>
        <Link href="/privacy">Privacy Policy</Link>
      </div>
      <p>© {year} Mr. Fabulous Gaming. All rights reserved.</p>
    </footer>
  )
}
