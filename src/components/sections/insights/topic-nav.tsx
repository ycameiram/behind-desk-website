import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { Icon } from "@/components/ui/icon";
import { allTopics, insightTopics, topicBar } from "@/content/insights";

import { TopicBar, type TopicBarLink } from "./topic-bar";

function icons(icon: PhosphorIcon) {
  return {
    icon: <Icon icon={icon} size="sm" weight="duotone" className="text-navy" />,
    activeIcon: <Icon icon={icon} size="sm" weight="duotone" className="text-gold" />,
  };
}

const links: TopicBarLink[] = [
  { id: "all", label: allTopics.label, href: "/insights", ...icons(allTopics.icon) },
  ...insightTopics.map((topic) => ({
    id: topic.slug,
    label: topic.label,
    href: `/insights/topic/${topic.slug}` as const,
    ...icons(topic.icon),
  })),
];

/** "All topics" plus the four topics; `activeId` is "all" or a topic slug. */
export function TopicNav({ activeId }: { activeId: string }) {
  return <TopicBar links={links} activeId={activeId} ariaLabel={topicBar.ariaLabel} />;
}
