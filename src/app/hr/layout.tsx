import type { Metadata } from 'next'
import { inter, spaceGrotesk } from '../fonts'
import '../globals.css'

export const metadata: Metadata = {
  title: 'Mr. Fabulous Gaming',
  description: 'Softverski inženjer, otac dvoje djece i gamer koji odbija odrasti. Uživo streamovi na Twitchu, highlightsi na TikToku i Instagramu.',
  alternates: { languages: { en: '/', hr: '/hr' } },
  icons: { icon: '/logo.png', shortcut: '/logo.png', apple: '/logo.png' },
}

export default function HrRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hr">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  )
}
