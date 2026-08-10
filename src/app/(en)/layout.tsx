import type { Metadata } from 'next'
import { inter, spaceGrotesk } from '../fonts'
import '../globals.css'

export const metadata: Metadata = {
  title: 'Mr. Fabulous Gaming',
  description: 'Software developer, dad of two, and gamer who refuses to grow up. Live streams on Twitch, highlights on TikTok & Instagram.',
  alternates: { languages: { en: '/', hr: '/hr' } },
  icons: { icon: '/logo.png', shortcut: '/logo.png', apple: '/logo.png' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  )
}
