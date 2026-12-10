import type { MDXComponents } from "mdx/types";

/** Global MDX component overrides. Style article elements here when Insights is designed. */
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
