import { Container } from "@/components/layout/Container";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: "AI & Automation",
  description: "AI and automation support for offshore teams.",
  path: "/ai-automation",
});

export default function AiAutomationPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">AI & Automation</h1>
      <p className="mt-6 lead">TODO: Content and design to be confirmed.</p>
    </Container>
  );
}
