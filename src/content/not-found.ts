/** Copy for the 404 page (src/app/not-found.tsx). */
export const notFoundContent = {
  eyebrow: "404",
  title: "Page not found",
  heading: "We couldn't find that page",
  body: "The page may have moved, or the address may have a typo. These links will get you back on track.",
  links: [
    { label: "Home", href: "/" },
    { label: "Employer of Record", href: "/employer-of-record" },
    { label: "Talent Solutions", href: "/talent-solutions" },
    { label: "AI & Automation", href: "/ai-automation" },
    { label: "Careers", href: "/careers" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;
