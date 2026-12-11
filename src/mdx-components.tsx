import type { MDXComponents } from "mdx/types";

import { Callout, InlineCta, KeyTakeaway } from "@/components/mdx/article-blocks";
import { MdxLink } from "@/components/mdx/mdx-link";
import { MdxTable, MdxTd, MdxTh, MdxThead, MdxTr } from "@/components/mdx/mdx-table";
import {
  MdxBlockquote,
  MdxH2,
  MdxH3,
  MdxHr,
  MdxOl,
  MdxP,
  MdxStrong,
  MdxUl,
} from "@/components/mdx/prose";

/**
 * Global MDX components: article element styling (Article.dc.html) and the
 * three components content/insights/README.md documents.
 */
const components: MDXComponents = {
  h2: MdxH2,
  h3: MdxH3,
  p: MdxP,
  ul: MdxUl,
  ol: MdxOl,
  strong: MdxStrong,
  hr: MdxHr,
  blockquote: MdxBlockquote,
  a: MdxLink,
  table: MdxTable,
  thead: MdxThead,
  th: MdxTh,
  tr: MdxTr,
  td: MdxTd,
  KeyTakeaway,
  Callout,
  InlineCta,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
