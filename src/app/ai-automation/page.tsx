import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "AI & Automation",
  description: "AI and automation support for offshore teams.",
  alternates: { canonical: "/ai-automation" },
};

export default function AiAutomationPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">AI & Automation</h1>
      <p className="mt-6 lead">TODO: Content and design to be confirmed.</p>
    </Container>
  );
}
