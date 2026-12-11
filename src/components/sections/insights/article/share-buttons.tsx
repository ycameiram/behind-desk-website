"use client";

import {
  CheckIcon,
  EnvelopeSimpleIcon,
  LinkedinLogoIcon,
  LinkSimpleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";

import { Icon } from "@/components/ui/icon";

type ShareCopy = {
  label: string;
  copy: string;
  copied: string;
  linkedin: string;
  linkedinLabel: string;
  emailLabel: string;
};

const pill =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-line-chip bg-white px-3.5 text-sm font-semibold text-navy no-underline transition-colors duration-200 hover:border-navy hover:text-navy motion-reduce:transition-none";

/**
 * Article.dc.html share row: Copy link (Clipboard API; "Link copied" with a
 * check for 2 seconds, announced politely), LinkedIn and email. Every
 * control is at least 44px tall.
 */
export function ShareButtons({
  url,
  title,
  copy,
}: {
  url: string;
  title: string;
  copy: ShareCopy;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const mailto = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-[13px] text-muted">{copy.label}</span>
      <button type="button" onClick={copyLink} className={pill}>
        <Icon
          icon={copied ? CheckIcon : LinkSimpleIcon}
          weight={copied ? "bold" : "regular"}
          className="size-[18px]"
        />
        {copied ? copy.copied : copy.copy}
      </button>
      <span role="status" className="sr-only">
        {copied ? copy.copied : ""}
      </span>
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.linkedinLabel}
        className={pill}
      >
        <Icon icon={LinkedinLogoIcon} weight="regular" className="size-[18px]" />
        {copy.linkedin}
      </a>
      <a
        href={mailto}
        aria-label={copy.emailLabel}
        className="inline-flex size-11 items-center justify-center rounded-full border border-line-chip bg-white text-navy transition-colors duration-200 hover:border-navy motion-reduce:transition-none"
      >
        <Icon icon={EnvelopeSimpleIcon} weight="regular" className="size-[18px]" />
      </a>
    </div>
  );
}
