import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the BehindDesk Global website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">Terms of Use</h1>
      <p className="mt-6 lead">TODO: Port content from legacy/terms.html.</p>
    </Container>
  );
}
