import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "About",
  description: "About BehindDesk Global, a Philippines-based remote business solutions company.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">About</h1>
      <p className="mt-6 lead">TODO: Content and design to be confirmed.</p>
    </Container>
  );
}
