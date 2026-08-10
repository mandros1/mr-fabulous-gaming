import type { LegalSection, Locale } from './types'

export const en = {
  locale: 'en' as Locale,
  nav: {
    home: 'Home',
    terms: 'Terms',
    privacy: 'Privacy',
    switchTo: 'HR',
  },
  footer: {
    home: 'Home',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    rights: (year: number) => `© ${year} Mr. Fabulous Gaming. All rights reserved.`,
  },
  home: {
    metadata: {
      title: 'Mr. Fabulous Gaming',
      description:
        'Software developer, dad of two, and gamer who refuses to grow up. Live streams on Twitch, highlights on TikTok & Instagram.',
    },
    hero: {
      eyebrow: 'Live Streaming & Gaming Content',
      titlePrefix: 'Welcome to',
      titleBrand: 'Mr. Fabulous',
      titleSuffix: 'Gaming',
      sub: 'High-energy streams, gaming highlights, and a community built for real ones. No schedules — just good sessions.',
      followLabel: 'Follow',
      watchLiveLabel: 'Watch Live',
    },
    about: {
      eyebrow: 'About Me',
      heading: 'Software Developer, Dad of Two & Gamer Who Refuses to Grow Up 🎮',
      p1: "I play R6 Siege, Tarkov, Baldur's Gate, Oblivion — and pretty much anything else that catches my attention. Sometimes seriously. Sometimes catastrophically. Always entertaining.",
      p2: 'I stream a few times a week, solo or with the squad. No schedule, no pressure — just good sessions when the time is right.',
      tags: ['R6 Siege', 'Escape from Tarkov', "Baldur's Gate 3", 'Oblivion Remastered', 'Croatian Gaming', 'FPS', 'RPG'],
    },
    features: {
      sectionTitle: 'What to Expect',
      cards: [
        {
          icon: '🎮',
          title: 'Live Gaming Streams',
          desc: 'High-energy live sessions — R6 Siege, Tarkov, RPGs, and whatever else is on the radar. Solo or with the squad.',
        },
        {
          icon: '🎵',
          title: 'TikTok Highlights',
          desc: 'The best clips, funniest moments, and most unhinged plays — posted daily to TikTok.',
        },
        {
          icon: '📸',
          title: 'Instagram Highlights',
          desc: 'Behind-the-scenes, stream recaps, and curated gaming moments saved in Instagram highlights.',
        },
        {
          icon: '📺',
          title: 'YouTube VODs',
          desc: 'Missed the stream? Full sessions and edited highlights go up on YouTube so you never miss a moment.',
        },
        {
          icon: '💬',
          title: 'Real Community',
          desc: 'No bots, no fake hype. An active chat and crew of regulars who show up every session.',
        },
        {
          icon: '🎲',
          title: 'Variety Chaos',
          desc: "No two streams are the same. New game? Let's run it. Random idea at 11pm? We're doing it.",
        },
      ],
    },
    legalStrip: {
      prefix: 'By using our content or services you agree to our',
      termsLink: 'Terms of Service',
      and: 'and',
      privacyLink: 'Privacy Policy',
      suffix: '.',
    },
  },
  privacy: {
    metadata: {
      title: 'Privacy Policy — Mr. Fabulous Gaming',
      description: 'Privacy Policy for Mr. Fabulous Gaming TikTok integration and content platform.',
    },
    hero: {
      eyebrow: 'Legal',
      title: 'Privacy Policy',
      meta: 'Last updated: June 28, 2025 · Effective immediately',
    },
    intro:
      'Mr. Fabulous Gaming ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains what information we collect, how we use it, and your rights regarding that information when you use our website or interact with our content.',
    sections: <LegalSection[]>[
      {
        heading: '1. Information We Collect',
        blocks: [
          { type: 'p', text: 'We may collect the following types of information:' },
          {
            type: 'ul',
            items: [
              { lead: 'Information you provide voluntarily:', text: 'such as your name or email address if you contact us directly.' },
              { lead: 'Usage data:', text: 'information about how you interact with our website, including pages visited, time spent, and referring URLs. This is collected automatically through standard web server logs and analytics tools.' },
              { lead: 'Cookies and tracking technologies:', text: 'small data files stored on your device that help us understand site usage. See Section 5 for more detail.' },
            ],
          },
        ],
      },
      {
        heading: '2. TikTok API Data',
        blocks: [
          { type: 'p', text: 'We use the TikTok Content Posting API to publish gaming content to the Mr. Fabulous Gaming TikTok account. Through this integration:' },
          {
            type: 'ul',
            items: [
              { text: 'We access only the TikTok account data necessary to upload and manage our own content (e.g. access tokens, video metadata, upload status).' },
              { text: 'We do not collect, store, or process personal data of other TikTok users through the API.' },
              { text: 'Access tokens are stored securely and used exclusively for content publishing operations on the Mr. Fabulous Gaming account.' },
              { text: "Data obtained through TikTok's API is not shared with third parties, sold, or used for advertising purposes." },
            ],
          },
          {
            type: 'p-link',
            before: "Your interactions with our TikTok content (likes, comments, follows) are governed by TikTok's own",
            linkText: 'Privacy Policy',
            href: 'https://www.tiktok.com/legal/page/global/privacy-policy/en',
            after: '.',
          },
        ],
      },
      {
        heading: '3. How We Use Your Information',
        blocks: [
          { type: 'p', text: 'We use the information we collect to:' },
          {
            type: 'ul',
            items: [
              { text: 'Operate, maintain, and improve this website;' },
              { text: 'Respond to your enquiries or messages;' },
              { text: 'Understand how visitors use our site so we can improve the experience;' },
              { text: 'Publish gaming content to our social media platforms via authorised API integrations;' },
              { text: 'Comply with applicable legal obligations.' },
            ],
          },
          { type: 'p', text: 'We do not sell, rent, or trade your personal information to third parties.' },
        ],
      },
      {
        heading: '4. Legal Basis for Processing (GDPR)',
        blocks: [
          { type: 'p', text: 'If you are located in the European Economic Area (EEA), our legal basis for collecting and using your personal information depends on the data concerned:' },
          {
            type: 'ul',
            items: [
              { lead: 'Legitimate interests:', text: 'for analytics and site improvement;' },
              { lead: 'Consent:', text: 'for optional cookies and tracking technologies;' },
              { lead: 'Legal obligation:', text: 'where we are required to comply with applicable law.' },
            ],
          },
        ],
      },
      {
        heading: '5. Cookies',
        blocks: [
          { type: 'p', text: 'This website may use essential cookies required for the site to function, and optional analytics cookies (e.g. from Google Analytics) to understand how visitors interact with our pages. You may configure your browser to refuse cookies, though this may affect some site functionality.' },
        ],
      },
      {
        heading: '6. Data Retention',
        blocks: [
          { type: 'p', text: 'We retain personal data only for as long as necessary to fulfil the purposes outlined in this policy, or as required by law. Contact information from direct enquiries is deleted within 12 months of the last communication.' },
        ],
      },
      {
        heading: '7. Data Security',
        blocks: [
          { type: 'p', text: 'We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. However, no internet-based service is completely secure, and we cannot guarantee absolute security.' },
        ],
      },
      {
        heading: '8. Your Rights',
        blocks: [
          { type: 'p', text: 'Depending on your jurisdiction, you may have the right to:' },
          {
            type: 'ul',
            items: [
              { text: 'Access the personal data we hold about you;' },
              { text: 'Request correction of inaccurate data;' },
              { text: 'Request deletion of your personal data ("right to be forgotten");' },
              { text: 'Object to or restrict our processing of your data;' },
              { text: 'Request portability of your data in a machine-readable format;' },
              { text: 'Withdraw consent at any time where processing is based on consent.' },
            ],
          },
          { type: 'p', text: 'To exercise any of these rights, please contact us using the details in Section 11 below.' },
        ],
      },
      {
        heading: "9. Children's Privacy",
        blocks: [
          { type: 'p', text: 'Our Service is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal data from a child under 13 without parental consent, we will take steps to delete that information promptly.' },
        ],
      },
      {
        heading: '10. Changes to This Policy',
        blocks: [
          { type: 'p', text: 'We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last updated" date. We encourage you to review this policy periodically. Your continued use of the Service after changes are posted constitutes your acceptance of the revised policy.' },
        ],
      },
    ],
    contact: {
      heading: '11. Contact Us',
      before: 'If you have any questions about this Privacy Policy or wish to exercise your data rights, please contact us at:',
      email: 'contact@mrfabulousgaming.com',
    },
  },
  terms: {
    metadata: {
      title: 'Terms of Service — Mr. Fabulous Gaming',
      description: 'Terms of Service for Mr. Fabulous Gaming TikTok integration and content platform.',
    },
    hero: {
      eyebrow: 'Legal',
      title: 'Terms of Service',
      meta: 'Last updated: June 28, 2025 · Effective immediately',
    },
    intro:
      'Please read these Terms of Service ("Terms") carefully before using the Mr. Fabulous Gaming website, TikTok content, or any associated services (collectively, the "Service"). By accessing or using the Service, you agree to be bound by these Terms. If you do not agree, please do not use the Service.',
    sections: <LegalSection[]>[
      {
        heading: '1. Who We Are',
        blocks: [
          { type: 'p', text: 'Mr. Fabulous Gaming is a personal gaming content brand operated by an individual content creator. We publish live-stream highlights, gaming clips, and entertainment content primarily through TikTok and other social media platforms.' },
        ],
      },
      {
        heading: '2. Acceptance of Terms',
        blocks: [
          { type: 'p', text: 'By accessing this website or any content published under the Mr. Fabulous Gaming brand, you confirm that you are at least 13 years of age, that you have read and understood these Terms, and that you agree to be bound by them. If you are under 18, you represent that a parent or legal guardian has reviewed and consented to these Terms on your behalf.' },
        ],
      },
      {
        heading: '3. Use of the Service',
        blocks: [
          { type: 'p', text: 'You agree to use the Service only for lawful purposes and in a way that does not:' },
          {
            type: 'ul',
            items: [
              { text: 'Infringe the rights of others, including intellectual property rights;' },
              { text: 'Transmit any unsolicited or unauthorised advertising or promotional material;' },
              { text: 'Harass, abuse, threaten, or intimidate other users or the content creator;' },
              { text: 'Attempt to gain unauthorised access to any part of the Service or related systems;' },
              { text: 'Use the Service for any commercial purpose without our express written consent;' },
              { text: 'Violate any applicable local, national, or international laws or regulations.' },
            ],
          },
        ],
      },
      {
        heading: '4. Intellectual Property',
        blocks: [
          { type: 'p', text: 'All content published by Mr. Fabulous Gaming — including but not limited to stream recordings, video clips, thumbnails, logos, and written text — is the exclusive property of the content creator and is protected by applicable copyright and intellectual property laws.' },
          { type: 'p', text: "You may not reproduce, redistribute, transmit, modify, or commercially exploit any content from this Service without prior written permission. Sharing clips via TikTok's native share features is permitted provided proper attribution is maintained." },
        ],
      },
      {
        heading: '5. Third-Party Platforms',
        blocks: [
          { type: 'p', text: 'Our content is distributed through third-party platforms including TikTok, Twitch, YouTube, and others. Your use of those platforms is governed by their respective terms of service. We are not responsible for the practices, policies, or content of third-party platforms.' },
          { type: 'p', text: "We use TikTok's API to automate the publishing of content. This means that by following or interacting with our TikTok account, you agree to TikTok's Terms of Service in addition to these Terms." },
        ],
      },
      {
        heading: '6. TikTok API Integration',
        blocks: [
          { type: 'p', text: 'Mr. Fabulous Gaming uses the TikTok API to publish gaming content, including video uploads and metadata management. Access tokens and data obtained through the TikTok API are used solely for the purpose of managing and publishing content from the Mr. Fabulous Gaming account. We do not use TikTok API access to collect or process data about other TikTok users beyond what is necessary to operate our account.' },
        ],
      },
      {
        heading: '7. Disclaimer of Warranties',
        blocks: [
          { type: 'p', text: 'The Service is provided on an "as is" and "as available" basis without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or free of viruses or other harmful components. We make no warranty that the Service will meet your requirements or that any content will be accurate or reliable.' },
        ],
      },
      {
        heading: '8. Limitation of Liability',
        blocks: [
          { type: 'p', text: 'To the fullest extent permitted by law, Mr. Fabulous Gaming shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, goodwill, or other intangible losses, resulting from your access to or use of (or inability to access or use) the Service.' },
        ],
      },
      {
        heading: '9. Links to External Sites',
        blocks: [
          { type: 'p', text: 'The Service may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.' },
        ],
      },
      {
        heading: '10. Changes to These Terms',
        blocks: [
          { type: 'p', text: 'We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to this page with an updated "Last updated" date. Your continued use of the Service after any such changes constitutes your acceptance of the new Terms.' },
        ],
      },
      {
        heading: '11. Governing Law',
        blocks: [
          { type: 'p', text: 'These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which the content creator is resident, without regard to its conflict of law provisions.' },
        ],
      },
    ],
    contact: {
      heading: '12. Contact Us',
      before: 'If you have any questions about these Terms of Service, please contact us at:',
      email: 'contact@mrfabulousgaming.com',
    },
  },
}

export type Dictionary = typeof en
