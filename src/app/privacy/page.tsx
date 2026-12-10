import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How BehindDesk Global collects, uses and protects personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">Privacy Policy</h1>
      <p className="mt-6 lead">TODO: Port content from legacy/privacy.html.</p>
    </Container>
  );
}
