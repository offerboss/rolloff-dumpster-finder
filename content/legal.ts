// ─────────────────────────────────────────────────────────────
//  Legal pages: Privacy Policy and Terms of Service
//  Rendered by components/LegalPage.tsx. Data practices described here
//  must match the site's actual integrations; update this file when
//  forms, analytics, or messaging tools change.
// ─────────────────────────────────────────────────────────────

export const LEGAL_DETAILS = {
  siteName: 'Rolloff Dumpster Finder',
  siteUrl: 'https://www.rolloffdumpsterfinder.com',
  operator: 'Rental Growth Systems, LLC',
  mailingAddress: '775 Yampa Ave., Craig, CO 81625',
  email: 'adam@RolloffDumpsterFinder.com',
  phone: '(970) 329-9463',
  governingState: 'Colorado',
  effectiveDate: 'November 29, 2026',
}

export type LegalBlock = { type: 'p'; text: string } | { type: 'ul'; items: string[] }

export interface LegalSection {
  id: string
  heading: string
  blocks: LegalBlock[]
}

const { siteName, operator, mailingAddress, email, phone, governingState } = LEGAL_DETAILS

// ─── PRIVACY POLICY ───────────────────────────────────────────

export const privacySections: LegalSection[] = [
  {
    id: 'who-we-are',
    heading: 'Who we are',
    blocks: [
      {
        type: 'p',
        text: `${siteName} (“we,” “us,” or “our”) is an independent directory and referral platform for roll-off dumpster rentals. It is operated by ${operator}. We are not a dumpster rental company. We do not own containers, set rental prices, or deliver, haul, or dispose of anything.`,
      },
      {
        type: 'p',
        text: `This Privacy Policy explains what information we collect through www.rolloffdumpsterfinder.com (the “Site”), how we use it, who we share it with, and the choices you have.`,
      },
    ],
  },
  {
    id: 'information-we-collect',
    heading: 'Information we collect',
    blocks: [
      { type: 'p', text: 'Information you give us when you request a quote. Our quote form asks for:' },
      {
        type: 'ul',
        items: [
          'What the dumpster is for (for example, a cleanout, a remodel, roofing, or yard waste).',
          'The city or ZIP code of the job site.',
          'How long you need the dumpster and whether you know the size you need.',
          'Your name, email address, and phone number.',
          'Whether you agree to receive text messages from us.',
        ],
      },
      {
        type: 'p',
        text: 'Information rental companies give us. Companies that apply for a featured listing through our For Rental Companies page provide business and contact details. Companies listed in our directory may also provide business information for their listing.',
      },
      {
        type: 'p',
        text: 'Information you send us directly. If you email or call us, we receive your contact details and whatever you choose to tell us.',
      },
      {
        type: 'p',
        text: 'Information collected automatically with a quote request. When you submit our quote form, it also records:',
      },
      {
        type: 'ul',
        items: [
          'The page you submitted the form from and where the form appeared on that page.',
          'The first page of the Site you visited in that browser, which we store in your browser’s local storage under the name “rdf_landing_page.”',
          'The website that referred you to the Site, if your browser shares it.',
          'Campaign tags in the link you followed, if any (utm_source, utm_medium, utm_campaign, and utm_content).',
        ],
      },
      {
        type: 'p',
        text: 'Technical information. Our hosting provider and the third-party tools embedded on the Site receive standard technical information when your browser loads them, such as your IP address, browser type, device type, and the pages requested.',
      },
    ],
  },
  {
    id: 'how-we-use-information',
    heading: 'How we use your information',
    blocks: [
      {
        type: 'ul',
        items: [
          'To respond to your quote request and connect you with rental providers that serve your area.',
          'To contact you about your request by phone, text message (if you agreed), or email.',
          'To review rental company applications and manage directory listings.',
          'To understand which pages and links produce quote requests, so we can improve the Site.',
          'To keep business records, prevent fraud and abuse, and comply with the law.',
        ],
      },
    ],
  },
  {
    id: 'how-we-share-information',
    heading: 'How we share your information',
    blocks: [
      {
        type: 'p',
        text: 'With rental providers. Submitting a rental inquiry authorizes us to share the relevant project details and your contact information with one or more independent rental providers that serve your area, for the purpose of responding to that inquiry. Those providers may contact you directly by phone, text message, or email about your request. Each provider handles your information under its own privacy practices, and any rental agreement is between you and that provider.',
      },
      {
        type: 'p',
        text: 'Paid relationships. We may receive compensation from rental providers for advertising, featured placements, referrals, and qualified rental inquiries. A provider that pays us may receive your inquiry. Under some state privacy laws, sharing personal information with a business in exchange for payment can count as a “sale.” Depending on where you live, you may have the right to opt out of that. See “Your privacy rights” below.',
      },
      {
        type: 'p',
        text: 'With service providers that run the Site for us. These include:',
      },
      {
        type: 'ul',
        items: [
          'GoHighLevel (LeadConnector), which hosts our quote form and rental company application form and stores the submissions in our customer relationship management system. It is also used to send our emails and text messages.',
          'Vercel, which hosts the Site.',
          'Typeform, which hosts a quote form that some buttons on the Site link to. Information you enter there is collected by Typeform for us.',
          'YouTube, which plays the videos embedded on some pages. We use YouTube’s privacy-enhanced (youtube-nocookie.com) player.',
        ],
      },
      {
        type: 'p',
        text: 'For legal reasons and business transfers. We may disclose information if the law requires it, to protect our rights or the safety of others, or to investigate fraud. If our business or the Site is sold or transferred, your information may be transferred as part of that transaction.',
      },
    ],
  },
  {
    id: 'text-messages-and-email',
    heading: 'Text messages and email',
    blocks: [
      {
        type: 'p',
        text: `Our quote form asks whether you agree to receive non-marketing text messages from ${siteName}. Agreeing is optional. Message frequency varies. Message and data rates may apply. Reply STOP to stop receiving our text messages, or HELP for help. You can also contact us using the details below.`,
      },
      {
        type: 'p',
        text: `Your text message consent is given to ${siteName} only. We do not transfer it to rental providers or to anyone else, and we do not share your mobile opt-in information or text message consent with third parties or affiliates for their marketing or promotional purposes.`,
      },
      {
        type: 'p',
        text: 'Sharing your rental inquiry is separate from text message consent. When we share your inquiry with rental providers, they receive the contact information you submitted so they can respond to that inquiry. Any provider that contacts you is responsible for its own communications.',
      },
      {
        type: 'p',
        text: 'If we email you about your inquiry, you can ask us to stop at any time.',
      },
    ],
  },
  {
    id: 'cookies-and-tracking',
    heading: 'Cookies, local storage, and tracking',
    blocks: [
      {
        type: 'p',
        text: 'We store one item in your browser’s local storage, “rdf_landing_page,” so a quote request can record the first page you visited. It stays until you clear your browser data.',
      },
      {
        type: 'p',
        text: 'Embedded third-party tools may set their own cookies or similar technologies when they load. These include the GoHighLevel quote and application forms, and YouTube videos when you play them. Typeform may do the same if you open a Typeform link. Their use is governed by their own privacy policies.',
      },
      {
        type: 'p',
        text: 'We do not currently run third-party analytics or advertising pixels on the Site. If we add them, we will update this policy first.',
      },
      {
        type: 'p',
        text: 'You can block or delete cookies and local storage in your browser settings. The Site will still work, but embedded forms may not.',
      },
    ],
  },
  {
    id: 'data-retention',
    heading: 'How long we keep information',
    blocks: [
      {
        type: 'p',
        text: 'We keep quote requests, applications, and messages for as long as we need them to respond to you, maintain business records, resolve disputes, and meet legal obligations. After that, we delete them or remove the details that identify you. Information already shared with a rental provider is kept under that provider’s own practices.',
      },
    ],
  },
  {
    id: 'your-privacy-rights',
    heading: 'Your privacy rights',
    blocks: [
      {
        type: 'p',
        text: 'Depending on where you live, including in Colorado, Texas, and California, you may have the right to:',
      },
      {
        type: 'ul',
        items: [
          'Know what personal information we hold about you and get a copy of it.',
          'Correct inaccurate information.',
          'Delete your information.',
          'Opt out of the sale of your personal information and of targeted advertising.',
          'Appeal our decision on your request.',
        ],
      },
      {
        type: 'p',
        text: 'To make any of these requests, including an opt-out, email or call us using the details below. We handle requests individually. We may need to confirm your identity before we act on one. We aim to respond within 45 days. We will not treat you differently for using these rights.',
      },
    ],
  },
  {
    id: 'security',
    heading: 'Security',
    blocks: [
      {
        type: 'p',
        text: 'We use reasonable measures to protect the information we collect. No website, form, or storage system is completely secure, so we cannot guarantee absolute security.',
      },
    ],
  },
  {
    id: 'childrens-privacy',
    heading: 'Children’s privacy',
    blocks: [
      {
        type: 'p',
        text: 'The Site is not directed to children under 13, and we do not knowingly collect their personal information. If you believe a child has submitted information to us, contact us and we will delete it.',
      },
    ],
  },
  {
    id: 'third-party-links',
    heading: 'Third-party websites',
    blocks: [
      {
        type: 'p',
        text: 'The Site links to rental provider websites, government websites, and other third-party sites. Links to partner websites may include tracking tags so the partner can see the visit came from us. We are not responsible for the privacy practices of other websites.',
      },
    ],
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    blocks: [
      {
        type: 'p',
        text: 'We may update this Privacy Policy. The effective date at the top of the page shows when it last changed. If we make a material change to how we share your information, we will post the change here before it takes effect.',
      },
    ],
  },
]

// ─── TERMS OF SERVICE ─────────────────────────────────────────

export const termsSections: LegalSection[] = [
  {
    id: 'agreement',
    heading: 'Agreement to these terms',
    blocks: [
      {
        type: 'p',
        text: `These Terms of Service govern your use of www.rolloffdumpsterfinder.com (the “Site”), operated by ${operator}. By using the Site or submitting a form on it, you agree to these terms. If you do not agree, do not use the Site.`,
      },
    ],
  },
  {
    id: 'what-we-do',
    heading: 'What Rolloff Dumpster Finder does',
    blocks: [
      {
        type: 'p',
        text: `${siteName} is an independent directory and referral platform. We publish information about roll-off dumpster rentals, list rental providers, and pass quote requests to providers that serve your area.`,
      },
      {
        type: 'p',
        text: 'We are not a dumpster rental company. We do not own or operate containers or trucks, and we do not deliver, haul, or dispose of debris. We are not a party to any agreement between you and a rental provider.',
      },
    ],
  },
  {
    id: 'quote-requests',
    heading: 'Quote requests',
    blocks: [
      {
        type: 'p',
        text: 'Submitting a rental inquiry authorizes us to share the relevant project details and your contact information with one or more rental providers that serve your area, for the purpose of responding to that inquiry. Those providers may contact you about it. Our Privacy Policy explains how we handle that information.',
      },
      {
        type: 'p',
        text: 'Submitting a request does not commit you to rent anything. We do not guarantee that a provider will respond, or how fast. We do not guarantee any price, availability, or delivery date.',
      },
      { type: 'p', text: 'You agree to give accurate information and to submit requests only for real projects.' },
    ],
  },
  {
    id: 'rental-providers',
    heading: 'Rental providers',
    blocks: [
      {
        type: 'p',
        text: 'Rental providers are independent businesses. Each provider sets its own prices, fees, weight limits, accepted materials, rental periods, and service terms, and is responsible for its own equipment and services. Your rental agreement, payment, and any dispute about the rental are between you and the provider.',
      },
      {
        type: 'p',
        text: 'A directory listing is not an endorsement or a guarantee. We do not verify every provider’s licensing, insurance, or service quality. Check those details with the provider before you book.',
      },
    ],
  },
  {
    id: 'paid-placements',
    heading: 'Advertising and paid placements',
    blocks: [
      {
        type: 'p',
        text: 'We may receive compensation from rental providers for advertising, featured placements, referrals, and qualified rental inquiries. Paid placements are labeled on the Site, for example as “Preferred Partner” or “Sponsored.” Payment can affect where and how a provider appears, and which providers receive a quote request.',
      },
    ],
  },
  {
    id: 'site-content',
    heading: 'Site content is general information',
    blocks: [
      {
        type: 'p',
        text: 'Pricing guidance, size recommendations, permit notes, local rules, and other content on the Site are general information. They can change, and they may not fit your situation. Confirm prices with the provider and local rules with your city, county, or homeowners association before you rent. Nothing on the Site is legal, engineering, or professional advice.',
      },
    ],
  },
  {
    id: 'communications',
    heading: 'Communications',
    blocks: [
      {
        type: 'p',
        text: 'If you agree to receive text messages on our quote form, we may text you about your inquiry. That consent is given to us only and is not transferred to rental providers. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Rental providers that receive your inquiry may contact you separately to respond to it.',
      },
    ],
  },
  {
    id: 'acceptable-use',
    heading: 'Acceptable use',
    blocks: [
      { type: 'p', text: 'You agree not to:' },
      {
        type: 'ul',
        items: [
          'Use the Site for any unlawful purpose.',
          'Submit false, misleading, or someone else’s information in a form.',
          'Scrape, copy, or harvest Site content or listings without our written permission.',
          'Interfere with the Site’s security or operation.',
          'Impersonate any person or business.',
        ],
      },
    ],
  },
  {
    id: 'third-party-sites',
    heading: 'Third-party websites and services',
    blocks: [
      {
        type: 'p',
        text: 'The Site links to provider websites, government websites, and other third-party services, and it uses third-party forms and video players. We do not control them and are not responsible for their content, availability, or practices.',
      },
    ],
  },
  {
    id: 'intellectual-property',
    heading: 'Intellectual property',
    blocks: [
      {
        type: 'p',
        text: `The Site’s text, graphics, logos, and layout belong to ${operator} or its licensors. You may not reproduce or republish them without written permission. Provider names, logos, and banners belong to their owners.`,
      },
    ],
  },
  {
    id: 'disclaimers',
    heading: 'Disclaimers',
    blocks: [
      {
        type: 'p',
        text: 'THE SITE AND ITS CONTENT ARE PROVIDED “AS IS” AND “AS AVAILABLE,” WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, AND NON-INFRINGEMENT. WE MAKE NO WARRANTY ABOUT ANY RENTAL PROVIDER OR ITS SERVICES.',
      },
    ],
  },
  {
    id: 'limitation-of-liability',
    heading: 'Limitation of liability',
    blocks: [
      {
        type: 'p',
        text: `TO THE FULLEST EXTENT PERMITTED BY LAW, ${operator.toUpperCase()} AND ${siteName.toUpperCase()} ARE NOT LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR ANY LOSS ARISING FROM A RENTAL PROVIDER’S EQUIPMENT, SERVICES, PRICING, OR CONDUCT, EVEN IF WE WERE TOLD SUCH DAMAGES WERE POSSIBLE.`,
      },
    ],
  },
  {
    id: 'indemnification',
    heading: 'Indemnification',
    blocks: [
      {
        type: 'p',
        text: 'You agree to indemnify and hold us harmless from claims arising out of your misuse of the Site, your violation of these terms, or information you submit.',
      },
    ],
  },
  {
    id: 'governing-law',
    heading: 'Governing law',
    blocks: [
      {
        type: 'p',
        text: `These terms are governed by the laws of the State of ${governingState}, without regard to its conflict-of-law rules. Any dispute about these terms or the Site will be resolved in the state or federal courts located in ${governingState}. This does not limit any rights you have under the consumer protection laws of the state where you live.`,
      },
    ],
  },
  {
    id: 'changes-to-terms',
    heading: 'Changes to these terms',
    blocks: [
      {
        type: 'p',
        text: 'We may update these terms. The effective date at the top of the page shows when they last changed. Using the Site after a change means you accept the updated terms.',
      },
    ],
  },
]

export const legalContact = {
  heading: 'Contact us',
  lines: [operator, mailingAddress],
  email,
  phone,
}
