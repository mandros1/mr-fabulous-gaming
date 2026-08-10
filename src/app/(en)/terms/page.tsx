import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import TermsContent from '../../components/TermsContent'
import { en } from '@/dictionaries/en'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: en.terms.metadata.title,
  description: en.terms.metadata.description,
  alternates: { languages: { en: '/terms', hr: '/hr/terms' } },
}

export default function TermsPage() {
  return (
    <>
      <Nav dict={en} page="terms" />
      <TermsContent dict={en} />
      <Footer dict={en} />
    </>
  )
}
