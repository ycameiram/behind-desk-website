import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Security",
  description: "How BehindDesk Global protects client and employee data.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">Security</h1>
      <p className="mt-6 lead">TODO: Port content from legacy/security.html.</p>
    </Container>
  );
}
