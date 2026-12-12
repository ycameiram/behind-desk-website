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
