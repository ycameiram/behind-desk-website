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
  homeHero: {
    src: `${dir}/v2-home-group.webp`,
    alt: "Four smiling BehindDesk professionals, two in white coats and two in suits, one holding a laptop",
    position: "50% 100%",
    cutout: true,
  },
  team: {
    src: `${dir}/v2-team.jpg`,
    alt: "Four colleagues reviewing work on laptops",
    position: "50% 25%",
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
    src: `${dir}/v2-network.jpg`,
    alt: "Professional smiling at a laptop surrounded by plants",
    position: "50% 60%",
  },
  talentHero: {
    src: `${dir}/v2-talent-hero.jpg`,
    alt: "Professional in a navy polo shirt working on a laptop",
    position: "50% 12%",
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
