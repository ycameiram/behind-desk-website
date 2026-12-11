import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * Article body elements (Article.dc.html `.prose`): 18px / 1.75 text capped
 * at 680px, serif H2s that clear the sticky header when jumped to, and the
 * board's numbered-circle ordered list.
 */

export function MdxH2({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "mt-12 mb-4 scroll-mt-28 font-serif text-[28px] leading-[1.2] font-medium text-navy first:mt-0 md:text-[32px]",
        className,
      )}
      {...props}
    />
  );
}

export function MdxH3({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "mt-9 mb-3 scroll-mt-28 font-serif text-[22px] leading-[1.3] font-medium text-navy",
        className,
      )}
      {...props}
    />
  );
}

export function MdxP(props: ComponentProps<"p">) {
  return <p className="mt-0 mb-5 max-w-[680px] text-lg leading-[1.75] text-prose" {...props} />;
}

export function MdxUl(props: ComponentProps<"ul">) {
  return (
    <ul
      className="mt-0 mb-6 max-w-[680px] list-disc space-y-2 pl-6 text-lg leading-[1.75] text-prose marker:text-gold-text"
      {...props}
    />
  );
}

/** Numbered circles (gold tint, gold-text number) as on the board. */
export function MdxOl(props: ComponentProps<"ol">) {
  return (
    <ol
      className="mt-0 mb-6 flex max-w-[680px] list-none flex-col gap-2.5 p-0 text-[17px] leading-[1.6] text-prose [counter-reset:item] [&>li]:relative [&>li]:min-h-7 [&>li]:pl-[42px] [&>li]:[counter-increment:item] [&>li]:before:absolute [&>li]:before:top-0 [&>li]:before:left-0 [&>li]:before:flex [&>li]:before:size-7 [&>li]:before:items-center [&>li]:before:justify-center [&>li]:before:rounded-full [&>li]:before:bg-gold-tint [&>li]:before:text-sm [&>li]:before:font-bold [&>li]:before:text-gold-text [&>li]:before:content-[counter(item)]"
      {...props}
    />
  );
}

export function MdxStrong(props: ComponentProps<"strong">) {
  return <strong className="font-semibold text-ink" {...props} />;
}

export function MdxHr(props: ComponentProps<"hr">) {
  return <hr className="my-10 border-0 border-t border-line-soft" {...props} />;
}

export function MdxBlockquote(props: ComponentProps<"blockquote">) {
  return (
    <blockquote
      className="mx-0 mt-0 mb-6 max-w-[680px] border-l-2 border-gold pl-5 text-lg leading-[1.75] text-body italic [&>p]:mb-0"
      {...props}
    />
  );
}
