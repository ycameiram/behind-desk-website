import {
  ChatCircleTextIcon,
  CopyrightIcon,
  FileTextIcon,
  GlobeHemisphereWestIcon,
  GraduationCapIcon,
  HandshakeIcon,
  LockKeyIcon,
  ShieldCheckIcon,
  UserCheckIcon,
  WarningOctagonIcon,
} from "@phosphor-icons/react/dist/ssr";

import type { LegalDocument, LegalInline, LegalSection } from "@/lib/legal";

/** A section with one paragraph (most legal sections). */
function p(id: string, title: string, text: readonly LegalInline[]): LegalSection {
  return { id, title, blocks: [{ type: "p", text }] };
}

/**
 * Legal pages (/privacy, /terms, /security). Search titles and
 * descriptions need founder approval (docs/seo-performance/REPORT.md).
 */
export const legalMeta = {
  privacy: {
    title: "Privacy Policy",
    description:
      "How BehindDesk Global collects, uses, shares and protects personal information, and how to ask to access, correct or delete your information.",
    path: "/privacy",
  },
  terms: {
    title: "Terms of Use",
    description:
      "The terms for using the BehindDesk Global website: general information only, no client relationship, our intellectual property and how to reach us.",
    path: "/terms",
  },
  security: {
    title: "Security and Data Protection",
    description:
      "How BehindDesk Global protects business information: need-to-know access, staff training, secure communication and how we respond to incidents.",
    path: "/security",
  },
} as const;

/* ----------------------------------------------------------------------------
 * The legal text below is VERBATIM from legacy/{privacy,terms,security}.html
 * ("Last updated: 13 August 2026"); src/content/legal.test.ts compares it
 * word for word. Only a lawyer-reviewed version may replace it: then update
 * `updated` and the sitemap date in src/config/routes.ts.
 * The "At a glance" summaries and contact cards are the design boards' copy
 * (Privacy/Terms/Security.dc.html); summaries need founder approval and stay
 * hidden until siteConfig.legal.showSummaries is true.
 * ------------------------------------------------------------------------- */

const email = { email: "hello@behinddeskglobal.com" } as const;

/** Shared copy of the legal template. */
export const legalUi = {
  breadcrumb: { home: "Home", legal: "Legal" },
  eyebrow: "LEGAL",
  updatedLabel: "Last updated",
  minRead: (minutes: number) => `${minutes} min read`,
  print: "Print or save as PDF",
  tabsLabel: "Legal pages",
  glance: {
    heading: "AT A GLANCE",
    note: "A plain-English summary. The full text below is what applies.",
  },
  toc: (count: number) => `ON THIS PAGE · ${count} SECTIONS`,
  tocMobile: "On this page",
  emailCta: "Email hello@behinddeskglobal.com",
  alsoRead: "ALSO READ",
  contactLink: { label: "Contact us", href: "/contact" },
} as const;

export const privacyPolicy = {
  name: "Privacy Policy",
  path: "/privacy",
  updated: "2026-08-13",
  intro:
    "This website privacy policy is designed for BehindDesk Global's website and current business model. It should be reviewed by qualified legal counsel before being treated as a final legal document.",
  glance: [
    {
      icon: ShieldCheckIcon,
      title: "We don't sell personal information.",
      text: "We share it only with service providers that help us run the business, where reasonably needed.",
    },
    {
      icon: ChatCircleTextIcon,
      title: "We use it to reply and to help.",
      text: "Responding to enquiries, discussing services, and running and protecting our website.",
    },
    {
      icon: UserCheckIcon,
      title: "You can make a request.",
      text: "Depending on the law that applies to you, ask to access, correct or delete your information.",
    },
    {
      icon: GlobeHemisphereWestIcon,
      title: "It may be processed overseas.",
      text: "We work with international clients and providers, using reasonable safeguards.",
    },
  ],
  contactCard: {
    heading: "Questions about your privacy?",
    body: "Email us and a person from our team will respond. You can also use this address to make a request about your information.",
  },
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      blocks: [
        {
          type: "p",
          text: [
            "BehindDesk Global is a remote business solutions and staffing company. For privacy questions, contact ",
            email,
            ".",
          ],
        },
      ],
    },
    {
      id: "information-we-collect",
      title: "Information we collect",
      blocks: [
        {
          type: "p",
          text: [
            "When you voluntarily contact us or submit our discovery form, we may collect information such as your name, business or company name, work email, industry, the type of support you are seeking, your team requirements, and information you choose to provide about your business needs.",
          ],
        },
        {
          type: "p",
          text: [
            "We may also receive basic technical information associated with website use, such as browser, device, IP address and pages visited, where this is made available through our hosting, security, analytics or similar service providers.",
          ],
        },
      ],
    },
    {
      id: "how-we-use-information",
      title: "How we use information",
      blocks: [
        {
          type: "ul",
          items: [
            "To respond to inquiries and discovery requests.",
            "To understand your business requirements and discuss suitable services or staffing options.",
            "To communicate with you about requested services, meetings or follow-up.",
            "To operate, maintain and improve our website and business systems.",
            "To protect our website, systems and users against misuse, fraud or security threats.",
            "To comply with applicable legal and contractual obligations.",
          ],
        },
      ],
    },
    {
      id: "how-we-share-information",
      title: "How we share information",
      blocks: [
        {
          type: "p",
          text: [
            "We do not sell personal information. We may share information with service providers that help us operate the business, such as website hosting, email, calendar, CRM, communications, scheduling, automation or other technology providers, where reasonably necessary for the purpose for which the information was collected.",
          ],
        },
        {
          type: "p",
          text: [
            "Where BehindDesk provides services to a client, information may also be handled according to the applicable client agreement, confidentiality requirements, data-processing terms and other contractual obligations.",
          ],
        },
      ],
    },
    {
      id: "overseas-processing",
      title: "Overseas processing",
      blocks: [
        {
          type: "p",
          text: [
            "Because BehindDesk Global works with international clients and technology providers, information may be processed or stored in countries outside the country where you are located. Where applicable, we take reasonable steps to use appropriate contractual, technical and organisational safeguards.",
          ],
        },
      ],
    },
    {
      id: "security",
      title: "Security",
      blocks: [
        {
          type: "p",
          text: [
            "We use reasonable administrative, technical and organisational measures designed to protect information from unauthorised access, misuse, loss, alteration or disclosure. No internet transmission or storage system can be guaranteed to be completely secure.",
          ],
        },
      ],
    },
    {
      id: "your-choices-and-requests",
      title: "Your choices and requests",
      blocks: [
        {
          type: "p",
          text: [
            "Depending on the law that applies to your circumstances, you may have rights to request access to, correction of, or deletion of personal information, or to raise a privacy concern. Contact us at ",
            email,
            " and we will consider your request in accordance with applicable law.",
          ],
        },
      ],
    },
    {
      id: "cookies-and-third-party-services",
      title: "Cookies and third-party services",
      blocks: [
        {
          type: "p",
          text: [
            "Our website may use cookies or similar technologies where required for functionality, security, analytics or other legitimate website purposes. Third-party websites and services linked from our website have their own privacy practices and policies.",
          ],
        },
      ],
    },
    {
      id: "changes-to-this-policy",
      title: "Changes to this policy",
      blocks: [
        {
          type: "p",
          text: [
            "We may update this policy from time to time to reflect changes to our services, technology, legal obligations or privacy practices. The latest version will be posted on this page with the updated date.",
          ],
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          type: "dl",
          rows: [
            { term: "Privacy enquiries", email: "hello@behinddeskglobal.com" },
            // Founder to confirm (PRIVACY-GAPS.md): a personal address and an old title.
            { term: "Founder & Managing Director", email: "mariecaballero@behinddeskglobal.com" },
          ],
        },
      ],
    },
  ],
} as const satisfies LegalDocument;

export const termsOfUse = {
  name: "Terms of Use",
  path: "/terms",
  updated: "2026-08-13",
  intro:
    "These website terms are a general starting point for use of the BehindDesk Global website. Client engagements, staffing arrangements, payment terms, confidentiality, data protection and service-specific obligations should be governed by separate written agreements. Have these terms reviewed by qualified legal counsel before relying on them as a final legal document.",
  glance: [
    {
      icon: FileTextIcon,
      title: "General information only.",
      text: "Website content isn't professional advice and doesn't create a client relationship.",
    },
    {
      icon: HandshakeIcon,
      title: "Services need a written agreement.",
      text: "Any actual engagement is governed by a separate written agreement.",
    },
    {
      icon: LockKeyIcon,
      title: "Keep sensitive data out of forms.",
      text: "Don't send passwords, health or payment details through general website forms.",
    },
    {
      icon: CopyrightIcon,
      title: "Our content is ours.",
      text: "Branding, text and graphics can't be reused without permission.",
    },
  ],
  contactCard: {
    heading: "Questions about these terms?",
    body: "Email us and we will get back to you. For an engagement, your written agreement sets out the terms that apply.",
  },
  sections: [
    p("acceptance", "Acceptance", [
      "By accessing or using the BehindDesk Global website, you agree to use the website lawfully and in accordance with these Terms of Use. If you do not agree, please do not use the website.",
    ]),
    p("website-purpose", "Website purpose", [
      "The website provides general information about BehindDesk Global, its remote business solutions, staffing capabilities and related services. Website content is for general information and does not by itself create a client, employment, contractor, agency, fiduciary or other professional relationship.",
    ]),
    p("services-and-proposals", "Services and proposals", [
      "Descriptions of services, capabilities, savings, staffing models and other information on the website are illustrative and may vary by client, role, location, schedule, engagement structure and applicable requirements. Any actual services will be governed by a separate written agreement.",
    ]),
    p("no-professional-advice", "No professional advice", [
      "Website content is not legal, financial, medical, tax, cybersecurity or other professional advice. Healthcare-related information describes administrative support capabilities and does not replace the judgment, supervision or obligations of appropriately licensed professionals or client organisations.",
    ]),
    p("healthcare-and-sensitive-information", "Healthcare and sensitive information", [
      "Do not submit protected health information, financial account credentials, passwords, payment-card information, confidential client records or other highly sensitive information through a general website form unless specifically requested through an approved secure process. Where healthcare or other regulated information is involved, additional contractual and security requirements may apply.",
    ]),
    p("intellectual-property", "Intellectual property", [
      "Unless otherwise stated, the website, branding, text, graphics, layouts and other materials are owned by or licensed to BehindDesk Global and may not be copied, reproduced, modified or commercially reused without permission.",
    ]),
    p("acceptable-use", "Acceptable use", [
      "You must not use the website to violate applicable laws, interfere with website security or operation, attempt unauthorised access, introduce malicious code, scrape or copy content in a harmful or unlawful manner, or impersonate another person or organisation.",
    ]),
    p("third-party-links-and-services", "Third-party links and services", [
      "The website may link to third-party platforms such as scheduling, social media or other services. BehindDesk Global does not control third-party websites and is not responsible for their content, availability, security or privacy practices.",
    ]),
    p("accuracy-and-availability", "Accuracy and availability", [
      "We aim to keep website information accurate and current, but we do not guarantee that every page is complete, error-free, uninterrupted or current at all times. We may change, suspend or remove website content or functionality without notice.",
    ]),
    p("limitation-of-liability", "Limitation of liability", [
      "To the extent permitted by applicable law, BehindDesk Global is not responsible for indirect, incidental or consequential loss arising from use of the website or reliance on general website content. Nothing in these terms excludes or limits rights or liabilities that cannot lawfully be excluded or limited.",
    ]),
    p("governing-law", "Governing law", [
      "These website terms are intended to operate subject to the laws applicable to BehindDesk Global and the particular circumstances of the user. Client agreements may contain separate governing-law and dispute-resolution provisions.",
    ]),
    p("changes", "Changes", [
      "We may update these Terms of Use from time to time. The latest version posted on this page will apply from its stated update date.",
    ]),
    p("terms-contact", "Contact", ["Questions about these Terms of Use: ", email, "."]),
  ],
} as const satisfies LegalDocument;

export const securityPolicy = {
  name: "Security",
  path: "/security",
  updated: "2026-08-13",
  intro:
    "Security is a shared responsibility. BehindDesk Global uses reasonable safeguards for its website and business operations, while clients remain responsible for their own access controls, systems, credentials and secure handling requirements.",
  glance: [
    {
      icon: LockKeyIcon,
      title: "Need-to-know access.",
      text: "Business information is limited to authorised people who need it for their role.",
    },
    {
      icon: GraduationCapIcon,
      title: "Training where relevant.",
      text: "Security, privacy and confidentiality awareness appropriate to the assignment.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Secure communication.",
      text: "Never send passwords or sensitive data through ordinary forms or email.",
    },
    {
      icon: WarningOctagonIcon,
      title: "Incident response.",
      text: "We assess, contain and communicate as the law and our contracts require.",
    },
  ],
  contactCard: {
    heading: "Found a security issue?",
    body: "Tell us what you found and how to reproduce it. Please don't include passwords or other sensitive data.",
  },
  sections: [
    p("our-approach", "Our approach", [
      "We aim to protect business and personal information through appropriate administrative, technical and organisational safeguards proportionate to the nature of the information and services involved.",
    ]),
    p("access-and-confidentiality", "Access and confidentiality", [
      "Access to business information should be limited to authorised personnel who need it to perform their assigned responsibilities. Confidential information should be handled according to applicable client instructions, confidentiality obligations and written agreements.",
    ]),
    p("security-awareness", "Security awareness", [
      "Where relevant to an assignment, team members may receive security, privacy, confidentiality, cybersecurity awareness or industry-specific training appropriate to their role. Training does not mean that BehindDesk is a cybersecurity certification body or that every engagement is automatically compliant with a particular regulatory framework.",
    ]),
    p("healthcare-information", "Healthcare information", [
      "For healthcare work, additional safeguards and contractual requirements may apply depending on the client, information involved and services performed. Where applicable, the parties should establish appropriate data-processing, confidentiality and business-associate arrangements before protected or regulated information is accessed.",
    ]),
    p("credentials-and-client-systems", "Credentials and client systems", [
      "Clients should provide individual, role-appropriate access wherever possible and should not share passwords unnecessarily. Access should be removed or adjusted when a role ends or responsibilities change.",
    ]),
    p("secure-communication", "Secure communication", [
      "Do not send passwords, payment credentials, protected health information or other highly sensitive information through ordinary website forms or unsecured email unless an approved secure method has been specifically provided.",
    ]),
    p("incident-response", "Incident response", [
      "If we become aware of a suspected security or privacy incident involving information handled by BehindDesk, we will take reasonable steps to assess and contain the issue and will communicate with affected clients or individuals as required by applicable law and contract.",
    ]),
    p("client-responsibility", "Client responsibility", [
      "No website or technology environment is completely risk-free. Clients are responsible for maintaining appropriate security controls within their own systems, including multi-factor authentication, endpoint security, user access management, backups and secure configuration.",
    ]),
    p("security-contact", "Contact", [
      "For security concerns, contact ",
      email,
      ". If you believe you have discovered a security issue affecting the website, please provide enough information for us to investigate without including unnecessary sensitive data.",
    ]),
  ],
} as const satisfies LegalDocument;

/** The three documents in tab order. */
export const legalDocuments = [privacyPolicy, termsOfUse, securityPolicy] as const;
