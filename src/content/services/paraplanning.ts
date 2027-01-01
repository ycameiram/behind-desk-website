import {
  ArrowsClockwiseIcon,
  ChatTextIcon,
  FileTextIcon,
  FolderUserIcon,
  MagnifyingGlassIcon,
  PiggyBankIcon,
} from "@phosphor-icons/react/dist/ssr";

import type { ServicePage } from "@/content/services/types";
import { photos } from "@/content/shared/photos";
import { talentAfter } from "@/content/talent";

/**
 * Paraplanning support (SEO plan task 22). The limits ("administrative support
 * only", no regulated advice) are the approved wording from Talent Solutions.
 * No security certificate is claimed: none has been confirmed.
 */
export const paraplanningPage: ServicePage = {
  id: "paraplanning",
  meta: {
    title: "Outsourced Paraplanning Support",
    description:
      "Paraplanning and administration support from the Philippines for Australian financial advice firms. Your advisers give the advice and approve every document.",
    path: "/talent-solutions/paraplanning",
  },
  name: "Paraplanning support",
  serviceType: "Outsourced paraplanning and advice administration support",
  parent: { label: "Talent Solutions", href: "/talent-solutions" },
  hero: {
    heading: "Paraplanning support for Australian advice firms",
    tagline: "Your advisers advise. We help with the file behind it.",
    lead: "A Filipino professional who gathers the research, keeps client records tidy and prepares draft documents for your team to check. Administrative support only: our professionals do not give regulated advice.",
    primary: { label: "Ask about paraplanning support", href: "/contact?topic=talent" },
    secondary: { label: "See who does what", href: "#paraplanning-table" },
    photo: photos.employment,
  },
  tasks: {
    heading: "Work you can hand over.",
    text: "These are typical tasks for the role. You agree the exact list with us before anyone starts.",
    items: [
      {
        icon: FolderUserIcon,
        title: "Client records",
        text: "Entering and updating client details in your planning software, such as XPLAN.",
      },
      {
        icon: MagnifyingGlassIcon,
        title: "Research",
        text: "Collecting the product information and figures your adviser asks for.",
      },
      {
        icon: FileTextIcon,
        title: "Draft documents",
        text: "Preparing drafts from your templates and instructions, for your adviser to review.",
      },
      {
        icon: ArrowsClockwiseIcon,
        title: "Applications and forms",
        text: "Filling in paperwork and tracking what is still outstanding.",
      },
      {
        icon: PiggyBankIcon,
        title: "SMSF administration",
        text: "Records and paperwork for self-managed super funds.",
      },
      {
        icon: ChatTextIcon,
        title: "Review meetings",
        text: "Scheduling, and gathering the papers your adviser needs beforehand.",
      },
    ],
  },
  table: {
    heading: "Who does what.",
    lead: "A clear line between advice and administration protects your clients, your licence and the person helping you.",
    caption: "How the work is shared",
    head: ["Part of the work", "Your firm", "Our professional"],
    rows: [
      ["Advice", "Gives it, and is responsible for it", "Never gives advice"],
      [
        "Documents",
        "Checks, corrects and approves",
        "Prepares drafts from your templates and instructions",
      ],
      [
        "Client contact",
        "Decides what may be sent, and by whom",
        "Sends only what you have agreed",
      ],
      [
        "Systems and data",
        "Decides which records are needed",
        "Uses only the access agreed for the role",
      ],
    ],
  },
  checks: {
    heading: "Check these before you outsource.",
    lead: "They apply whichever provider you choose, including us. This is general information, not legal advice.",
    items: [
      {
        title: "Your obligations stay with you",
        text: "In October 2025, ASIC published its review of how advice licensees use offshore providers. Licensees can outsource services, but they remain responsible for meeting their licence obligations.",
        source: {
          label: "ASIC’s review of offshore outsourcing",
          href: "https://www.asic.gov.au/about-asic/news-centre/articles/review-of-offshore-outsourcing-financial-services-advice-licensees/",
        },
      },
      {
        title: "Your licensee should know first",
        text: "If you work under someone else’s licence, ask for its outsourcing policy and its agreement before you start.",
      },
      {
        title: "Client information will cross a border",
        text: "Under Australian Privacy Principle 8, a business covered by the Privacy Act generally has to take reasonable steps to protect personal information it sends overseas, and can be held accountable if it is mishandled there.",
        source: {
          label: "The privacy regulator’s guide to Principle 8",
          href: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information",
        },
      },
      {
        title: "Checking doesn’t stop on day one",
        text: "Decide who reviews the work, how often, and who can switch off access. Put it in writing.",
      },
    ],
  },
  steps: { heading: talentAfter.heading, size: "serif", steps: talentAfter.steps },
  faq: {
    heading: "Questions from advice firms.",
    items: [
      {
        question: "Will your professional give financial advice?",
        answer:
          "No. We provide administrative support only, and our professionals do not give regulated advice. Your adviser gives the advice, and checks and approves each document.",
      },
      {
        question: "Which planning software can they use?",
        answer:
          "XPLAN is one of the skills we recruit for. Tell us which software and version you use, and we will look for that experience and test for it where we can.",
      },
      {
        question: "How is client information protected?",
        answer:
          "Access is limited to people who need it for their role. We agree which systems and records are involved before any access is given, and we ask you never to send client records through our website form.",
      },
      {
        question: "How do you choose the person?",
        answer:
          "Candidates go through our seven selection stages, including tests for the role and a final interview with our Head of Operations. You meet the people we recommend, and you make the final choice.",
      },
      {
        question: "Can we start part-time?",
        answer:
          "Yes. Part-time is 10 to 30 hours a week, and full-time is typically 40. A project with a defined scope is also possible.",
      },
      {
        question: "What does it cost?",
        answer:
          "It depends on the role, the hours and the experience you need. We send a written proposal before you commit to anything.",
      },
    ],
  },
  related: {
    heading: "Read before you decide.",
    items: [
      {
        title: "EOR, outsourcing or contractor",
        text: "Three ways to work with someone in the Philippines, compared.",
        href: "/insights/eor-outsourcing-or-contractor",
      },
      {
        title: "The first 90 days",
        text: "How to start well with a Filipino professional.",
        href: "/insights/working-well-with-a-filipino-professional",
      },
      {
        title: "Virtual assistants",
        text: "For everyday office work that isn’t part of an advice file.",
        href: "/talent-solutions/virtual-assistants",
      },
    ],
  },
  closing: {
    heading: "Tell us what slows your advice files down.",
    text: "Share the tasks, the software and the hours you need. Please leave out client details. We will reply with a recommended approach and a written proposal.",
    primary: { label: "Ask about paraplanning support", href: "/contact?topic=talent" },
  },
};
