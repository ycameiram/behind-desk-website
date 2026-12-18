import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { HandHeartIcon, TargetIcon, TrendUpIcon } from "@phosphor-icons/react/dist/ssr";

import { brandPromise, brandTagline, brandTaglineText, brandValues } from "@/content/shared/brand";
import { cta } from "@/content/shared/cta";
import { photos } from "@/content/shared/photos";

/**
 * About Us: the founder's Appendix A, word for word and in order. Do not
 * merge, shorten or rewrite any of it (about.test.ts guards the key lines).
 */

export const aboutMeta = {
  title: "About BehindDesk Global",
  description:
    "BehindDesk Global helps businesses grow by connecting them with skilled professionals and dependable outsourcing support. Meet the people and purpose behind it.",
  path: "/about",
} as const;

/** About hero in the Home v1 style (user request, 2026-12-18). */
export const aboutHero = {
  label: "BEHINDDESK GLOBAL",
  heading: brandPromise,
  tagline: brandTagline,
  values: brandValues,
  /** The values on the navy card, one per line. */
  valueLines: brandValues.split(/(?<=\.)\s+/),
  photo: photos.aboutHero,
} as const;

export const aboutStory = {
  label: "ABOUT US",
  opening:
    "BehindDesk Global helps businesses grow by connecting them with skilled professionals and dependable outsourcing support.",
  paragraphs: [
    "We bring together business understanding, technology, and people-centered operations to help companies build capable teams, streamline their processes, and focus on what matters most: growing their business.",
    "We believe outsourcing should be more than simply delegating tasks or filling positions. It should be about building dependable partnerships, creating meaningful opportunities, and bringing the right people and resources together to move businesses forward.",
    "Our approach combines human expertise with intelligent technology to deliver practical solutions, efficient operations, and meaningful business outcomes.",
  ],
  photo: photos.team,
} as const;

export const aboutOutcomes = {
  statement: "We focus on outcomes, not just output.",
  paragraphs: [
    "Because completing tasks is only part of the equation. What truly matters is the value created, the progress achieved, and the impact we make along the way.",
    "At BehindDesk Global, your business takes the spotlight. We're the people and partners working behind the scenes to help you get there.",
  ],
} as const;

export const aboutPurpose: {
  label: string;
  items: readonly { icon: PhosphorIcon; title: string; lines: readonly string[] }[];
} = {
  label: "OUR VISION, MISSION & PURPOSE",
  items: [
    {
      icon: TrendUpIcon,
      title: "Our Vision",
      lines: [
        "Empowering people. Transforming businesses. Creating opportunities worldwide.",
        "To accelerate business growth and unlock human potential by combining the power of AI, innovative technology, and the human touch.",
      ],
    },
    {
      icon: TargetIcon,
      title: "Our Mission",
      lines: [
        "To help businesses thrive through exceptional talent, intelligent technology, and reliable solutions that simplify operations, accelerate growth, and deliver lasting impact with integrity and excellence.",
      ],
    },
    {
      icon: HandHeartIcon,
      title: "Our Purpose",
      lines: [
        "To honor God by leveraging our talents and technology to serve others, empower people through meaningful opportunities, and create lasting value through ethical leadership, responsible innovation, and sustainable growth.",
      ],
    },
  ],
};

export const aboutFounders = {
  label: "MEET THE FOUNDERS",
  statement: "Complementary Experience. Shared Direction.",
  /** Shown until the approved portrait arrives (docs/design/PLACEHOLDERS.md). */
  portraitPending: "Approved portrait of Macy Marie",
  name: "Macy Marie",
  role: "CEO Co-Founder | Business Strategy, Operations, People, Partnerships, and Business Development.",
  paragraphs: [
    "Macy Marie comes from the world of business and operations. With a background in Business Management and experience as an entrepreneur, business leader, and Chief Operating Officer (COO), she brings a strong understanding of business operations, strategic planning, team development, and process improvement.",
    "She is passionate about building businesses, empowering people, creating meaningful opportunities, and turning ideas into something impactful. She believes that behind every successful business are people, purpose, and the right opportunities to grow.",
  ],
  outside: {
    heading: "Outside of Work",
    text: "Macy loves travelling and exploring the city, beaches, and mountains. She's drawn to island life, slow living, and appreciating the little things that make life beautiful. A creative soul, she loves music, writing songs and poetry, and spending time in the kitchen cooking. Above all, she loves spending time with her son, Baby Marcus, her greatest joy and ultimate happy pill.",
  },
} as const;

export const aboutApproach = {
  label: "OUR APPROACH",
  statement:
    "We believe ethical, structured, and people-centered outsourcing is the foundation of sustainable business growth.",
  paragraphs: [
    "For us, it goes beyond fair compensation. It's about creating a stable and supportive environment where businesses can grow with confidence and professionals can build meaningful, long-term careers.",
    "We bring together exceptional talent, intelligent technology, and dependable operational support to create solutions that deliver real business value.",
    "We don't simply measure success by the number of tasks completed or positions filled. We measure it by the outcomes we help create.",
    "Our commitment is to build genuine partnerships founded on trust, accountability, integrity, and shared growth.",
  ],
  closing: {
    lead: "Because real success isn't just about growing a business.",
    statement:
      "It's about growing with purpose, creating lasting opportunities, and making a meaningful difference.",
  },
} as const;

export const aboutClosing = {
  label: aboutHero.label,
  lines: [brandPromise, brandTaglineText, brandValues],
  action: cta.call,
} as const;
