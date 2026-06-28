import Nav from '../components/Nav'
import Footer from '../components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service — Mr. Fabulous Gaming',
  description: 'Terms of Service for Mr. Fabulous Gaming TikTok integration and content platform.',
}

export default function TermsPage() {
  return (
    <>
      <Nav />
      <div className="doc-page">
        <div className="doc-hero">
          <div className="doc-hero-inner">
            <p className="doc-hero-eyebrow">Legal</p>
            <h1>Terms of Service</h1>
            <p className="doc-hero-meta">Last updated: June 28, 2025 · Effective immediately</p>
          </div>
        </div>

        <div className="doc-body">
          <p>
            Please read these Terms of Service ("Terms") carefully before using the Mr. Fabulous Gaming
            website, TikTok content, or any associated services (collectively, the "Service"). By
            accessing or using the Service, you agree to be bound by these Terms. If you do not agree,
            please do not use the Service.
          </p>

          <h2>1. Who We Are</h2>
          <p>
            Mr. Fabulous Gaming is a personal gaming content brand operated by an individual content
            creator. We publish live-stream highlights, gaming clips, and entertainment content
            primarily through TikTok and other social media platforms.
          </p>

          <h2>2. Acceptance of Terms</h2>
          <p>
            By accessing this website or any content published under the Mr. Fabulous Gaming brand,
            you confirm that you are at least 13 years of age, that you have read and understood these
            Terms, and that you agree to be bound by them. If you are under 18, you represent that a
            parent or legal guardian has reviewed and consented to these Terms on your behalf.
          </p>

          <h2>3. Use of the Service</h2>
          <p>You agree to use the Service only for lawful purposes and in a way that does not:</p>
          <ul>
            <li>Infringe the rights of others, including intellectual property rights;</li>
            <li>Transmit any unsolicited or unauthorised advertising or promotional material;</li>
            <li>Harass, abuse, threaten, or intimidate other users or the content creator;</li>
            <li>Attempt to gain unauthorised access to any part of the Service or related systems;</li>
            <li>Use the Service for any commercial purpose without our express written consent;</li>
            <li>Violate any applicable local, national, or international laws or regulations.</li>
          </ul>

          <h2>4. Intellectual Property</h2>
          <p>
            All content published by Mr. Fabulous Gaming — including but not limited to stream
            recordings, video clips, thumbnails, logos, and written text — is the exclusive property of
            the content creator and is protected by applicable copyright and intellectual property laws.
          </p>
          <p>
            You may not reproduce, redistribute, transmit, modify, or commercially exploit any content
            from this Service without prior written permission. Sharing clips via TikTok's native share
            features is permitted provided proper attribution is maintained.
          </p>

          <h2>5. Third-Party Platforms</h2>
          <p>
            Our content is distributed through third-party platforms including TikTok, Twitch, YouTube,
            and others. Your use of those platforms is governed by their respective terms of service.
            We are not responsible for the practices, policies, or content of third-party platforms.
          </p>
          <p>
            We use TikTok's API to automate the publishing of content. This means that by following or
            interacting with our TikTok account, you agree to TikTok's Terms of Service in addition to
            these Terms.
          </p>

          <h2>6. TikTok API Integration</h2>
          <p>
            Mr. Fabulous Gaming uses the TikTok API to publish gaming content, including video uploads
            and metadata management. Access tokens and data obtained through the TikTok API are used
            solely for the purpose of managing and publishing content from the Mr. Fabulous Gaming
            account. We do not use TikTok API access to collect or process data about other TikTok
            users beyond what is necessary to operate our account.
          </p>

          <h2>7. Disclaimer of Warranties</h2>
          <p>
            The Service is provided on an "as is" and "as available" basis without warranties of any
            kind, either express or implied. We do not warrant that the Service will be uninterrupted,
            error-free, or free of viruses or other harmful components. We make no warranty that the
            Service will meet your requirements or that any content will be accurate or reliable.
          </p>

          <h2>8. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, Mr. Fabulous Gaming shall not be liable for any
            indirect, incidental, special, consequential, or punitive damages, including loss of profits,
            data, goodwill, or other intangible losses, resulting from your access to or use of (or
            inability to access or use) the Service.
          </p>

          <h2>9. Links to External Sites</h2>
          <p>
            The Service may contain links to third-party websites. These links are provided for your
            convenience only. We have no control over the content of those sites and accept no
            responsibility for them or for any loss or damage that may arise from your use of them.
          </p>

          <h2>10. Changes to These Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. Changes will be effective
            immediately upon posting to this page with an updated "Last updated" date. Your continued
            use of the Service after any such changes constitutes your acceptance of the new Terms.
          </p>

          <h2>11. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of the
            jurisdiction in which the content creator is resident, without regard to its conflict of
            law provisions.
          </p>

          <h2>12. Contact Us</h2>
          <div className="doc-contact-box">
            <p>
              If you have any questions about these Terms of Service, please contact us at:{' '}
              <a href="mailto:mr.fabulous.development@gmail.com">contact@mrfabulousgaming.com</a>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
