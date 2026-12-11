import { Container } from "@/components/layout/Container";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: "Contact",
  description: "Contact BehindDesk Global or book a 30-minute consultation.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">Contact</h1>
      <p className="mt-6 lead">
        TODO: Contact form (react-hook-form + zod, posting server-side to GHL) and Calendly embed.
      </p>
    </Container>
  );
}
