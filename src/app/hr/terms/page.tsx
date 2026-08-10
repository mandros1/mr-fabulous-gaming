import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import TermsContent from '../../components/TermsContent'
import { hr } from '@/dictionaries/hr'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: hr.terms.metadata.title,
  description: hr.terms.metadata.description,
  alternates: { languages: { en: '/terms', hr: '/hr/terms' } },
}

export default function TermsPage() {
  return (
    <>
      <Nav dict={hr} page="terms" />
      <TermsContent dict={hr} />
      <Footer dict={hr} />
    </>
  )
}
