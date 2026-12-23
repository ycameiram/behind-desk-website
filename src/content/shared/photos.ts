/**
 * Every photo the v2 pages use, in one place, with its alt text and focal
 * point. The files are interim: see public/images/interim/README.md for the
 * permissions each one needs before it may be published.
 */
export type Photo = {
  src: string;
  alt: string;
  position: string;
  /** Background removed: shown whole, standing on the bottom edge. */
  cutout?: boolean;
};

const dir = "/images/interim";

export const photos = {
  aboutHero: {
    src: `${dir}/v2-about-discussion.jpg`,
    alt: "Four BehindDesk professionals laughing together over a laptop",
    position: "50% 35%",
  },
  automationHero: {
    src: `${dir}/v2-automation-cutout.webp`,
    alt: "Smiling professional in a navy polo shirt typing on a laptop",
    position: "50% 100%",
    cutout: true,
  },
  aboutStory: {
    src: `${dir}/cta-team.jpg`,
    alt: "Three smiling professionals in navy polo shirts holding laptops",
    position: "50% 0%",
  },
  team: {
    src: `${dir}/v2-team-laptops.jpg`,
    alt: "Four smiling BehindDesk professionals in navy polo shirts, two holding laptops",
    position: "50% 30%",
  },
  automation: {
    src: `${dir}/v2-automation.jpg`,
    alt: "Hands typing on a laptop at a wooden table",
    position: "50% 50%",
  },
  employment: {
    src: `${dir}/v2-employment.jpg`,
    alt: "Professional in a dark blazer working at a wooden desk",
    position: "50% 40%",
  },
  network: {
    src: `${dir}/v2-network-laptop.jpg`,
    alt: "Smiling professional with glasses typing on a laptop at a café table",
    position: "50% 22%",
  },
  talentHero: {
    src: `${dir}/v2-talent-group.webp`,
    alt: "Four professionals, two in white coats and two in suits holding laptops",
    position: "50% 100%",
    cutout: true,
  },
  eorHero: {
    src: `${dir}/v2-eor-hero.jpg`,
    alt: "Professional in a dark suit holding a laptop",
    position: "50% 10%",
  },
  careersHero: {
    src: `${dir}/v2-careers-cutout.webp`,
    alt: "Smiling professional in a navy blazer holding a laptop",
    position: "50% 100%",
    cutout: true,
  },
  interview: {
    src: `${dir}/v2-interview.jpg`,
    alt: "Professional with glasses seated with a laptop",
    position: "50% 18%",
  },
} as const satisfies Record<string, Photo>;
