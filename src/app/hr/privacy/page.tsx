import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import PrivacyContent from '../../components/PrivacyContent'
import { hr } from '@/dictionaries/hr'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: hr.privacy.metadata.title,
  description: hr.privacy.metadata.description,
  alternates: { languages: { en: '/privacy', hr: '/hr/privacy' } },
}

export default function PrivacyPage() {
  return (
    <>
      <Nav dict={hr} page="privacy" />
      <PrivacyContent dict={hr} />
      <Footer dict={hr} />
    </>
  )
}
