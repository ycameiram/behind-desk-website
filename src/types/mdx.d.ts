// Augments the `*.mdx` module from @types/mdx with the frontmatter export
// added by remark-mdx-frontmatter. Validate with insightFrontmatterSchema.
declare module "*.mdx" {
  export const frontmatter: unknown;
}
