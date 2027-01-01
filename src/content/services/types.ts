import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import type { deskScenarios } from "@/content/shared/desk-demo";
import type { Photo } from "@/content/shared/photos";

type Action = { label: string; href: string };

/** One page about a single role or setup, below its service (SEO plan tasks 22 and 23). */
export type ServicePage = {
  /** Used in element ids and by the share card. */
  id: string;
  meta: { title: string; description: string; path: `/${string}` };
  /** Breadcrumb and structured data name. */
  name: string;
  serviceType: string;
  parent: { label: string; href: "/talent-solutions" | "/ai-automation" };
  /** The page between its service and this one, if it has one. */
  hub?: { label: string; href: "/ai-automation/ai-receptionist" };
  hero: {
    heading: string;
    tagline: string;
    lead: string;
    primary: Action;
    secondary: Action;
    photo: Photo;
  };
  demo?: { heading: string; lead: string; set: keyof typeof deskScenarios };
  tasks: {
    heading: string;
    text: string;
    items: readonly { icon: PhosphorIcon; title: string; text: string }[];
  };
  table: {
    heading: string;
    lead: string;
    caption: string;
    head: readonly string[];
    rows: readonly (readonly string[])[];
  };
  /** Points to check, with the source where one is quoted. */
  checks?: {
    heading: string;
    lead: string;
    items: readonly { title: string; text: string; source?: Action }[];
  };
  checklist?: { heading: string; text: string; items: readonly string[] };
  steps: {
    heading: string;
    size: "serif" | "compact";
    steps: readonly { title: string; text: string }[];
  };
  faq: { heading: string; items: readonly { question: string; answer: string }[] };
  related: {
    heading: string;
    items: readonly { title: string; text: string; href: string }[];
  };
  closing: { heading: string; text: string; primary: Action };
};
