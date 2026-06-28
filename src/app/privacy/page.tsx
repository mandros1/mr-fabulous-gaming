import Nav from '../components/Nav'
import Footer from '../components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — Mr. Fabulous Gaming',
  description: 'Privacy Policy for Mr. Fabulous Gaming TikTok integration and content platform.',
}

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <div className="doc-page">
        <div className="doc-hero">
          <div className="doc-hero-inner">
            <p className="doc-hero-eyebrow">Legal</p>
            <h1>Privacy Policy</h1>
            <p className="doc-hero-meta">Last updated: June 28, 2025 · Effective immediately</p>
          </div>
        </div>

        <div className="doc-body">
          <p>
            Mr. Fabulous Gaming ("we", "us", or "our") is committed to protecting your privacy. This
            Privacy Policy explains what information we collect, how we use it, and your rights
            regarding that information when you use our website or interact with our content.
          </p>

          <h2>1. Information We Collect</h2>
          <p>We may collect the following types of information:</p>
          <ul>
            <li>
              <strong>Information you provide voluntarily:</strong> such as your name or email address
              if you contact us directly.
            </li>
            <li>
              <strong>Usage data:</strong> information about how you interact with our website,
              including pages visited, time spent, and referring URLs. This is collected automatically
              through standard web server logs and analytics tools.
            </li>
            <li>
              <strong>Cookies and tracking technologies:</strong> small data files stored on your
              device that help us understand site usage. See Section 5 for more detail.
            </li>
          </ul>

          <h2>2. TikTok API Data</h2>
          <p>
            We use the TikTok Content Posting API to publish gaming content to the Mr. Fabulous Gaming
            TikTok account. Through this integration:
          </p>
          <ul>
            <li>
              We access only the TikTok account data necessary to upload and manage our own content
              (e.g. access tokens, video metadata, upload status).
            </li>
            <li>
              We do <strong>not</strong> collect, store, or process personal data of other TikTok users
              through the API.
            </li>
            <li>
              Access tokens are stored securely and used exclusively for content publishing operations
              on the Mr. Fabulous Gaming account.
            </li>
            <li>
              Data obtained through TikTok's API is not shared with third parties, sold, or used for
              advertising purposes.
            </li>
          </ul>
          <p>
            Your interactions with our TikTok content (likes, comments, follows) are governed by
            TikTok's own{' '}
            <a href="https://www.tiktok.com/legal/page/global/privacy-policy/en" target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>
            .
          </p>

          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Operate, maintain, and improve this website;</li>
            <li>Respond to your enquiries or messages;</li>
            <li>Understand how visitors use our site so we can improve the experience;</li>
            <li>Publish gaming content to our social media platforms via authorised API integrations;</li>
            <li>Comply with applicable legal obligations.</li>
          </ul>
          <p>
            We do <strong>not</strong> sell, rent, or trade your personal information to third parties.
          </p>

          <h2>4. Legal Basis for Processing (GDPR)</h2>
          <p>
            If you are located in the European Economic Area (EEA), our legal basis for collecting and
            using your personal information depends on the data concerned:
          </p>
          <ul>
            <li><strong>Legitimate interests:</strong> for analytics and site improvement;</li>
            <li><strong>Consent:</strong> for optional cookies and tracking technologies;</li>
            <li><strong>Legal obligation:</strong> where we are required to comply with applicable law.</li>
          </ul>

          <h2>5. Cookies</h2>
          <p>
            This website may use essential cookies required for the site to function, and optional
            analytics cookies (e.g. from Google Analytics) to understand how visitors interact with
            our pages. You may configure your browser to refuse cookies, though this may affect some
            site functionality.
          </p>

          <h2>6. Data Retention</h2>
          <p>
            We retain personal data only for as long as necessary to fulfil the purposes outlined in
            this policy, or as required by law. Contact information from direct enquiries is deleted
            within 12 months of the last communication.
          </p>

          <h2>7. Data Security</h2>
          <p>
            We implement appropriate technical and organisational measures to protect your personal
            data against unauthorised access, alteration, disclosure, or destruction. However, no
            internet-based service is completely secure, and we cannot guarantee absolute security.
          </p>

          <h2>8. Your Rights</h2>
          <p>Depending on your jurisdiction, you may have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you;</li>
            <li>Request correction of inaccurate data;</li>
            <li>Request deletion of your personal data ("right to be forgotten");</li>
            <li>Object to or restrict our processing of your data;</li>
            <li>Request portability of your data in a machine-readable format;</li>
            <li>Withdraw consent at any time where processing is based on consent.</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us using the details in Section 11 below.
          </p>

          <h2>9. Children's Privacy</h2>
          <p>
            Our Service is not directed to children under the age of 13. We do not knowingly collect
            personal information from children under 13. If we become aware that we have collected
            personal data from a child under 13 without parental consent, we will take steps to delete
            that information promptly.
          </p>

          <h2>10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page
            with an updated "Last updated" date. We encourage you to review this policy periodically.
            Your continued use of the Service after changes are posted constitutes your acceptance of
            the revised policy.
          </p>

          <h2>11. Contact Us</h2>
          <div className="doc-contact-box">
            <p>
              If you have any questions about this Privacy Policy or wish to exercise your data rights,
              please contact us at:{' '}
              <a href="mailto:mr.fabulous.development@gmail.com">contact@mrfabulousgaming.com</a>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
