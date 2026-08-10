import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import PrivacyContent from '../../components/PrivacyContent'
import { en } from '@/dictionaries/en'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: en.privacy.metadata.title,
  description: en.privacy.metadata.description,
  alternates: { languages: { en: '/privacy', hr: '/hr/privacy' } },
}

export default function PrivacyPage() {
  return (
    <>
      <Nav dict={en} page="privacy" />
      <PrivacyContent dict={en} />
      <Footer dict={en} />
    </>
  )
}
