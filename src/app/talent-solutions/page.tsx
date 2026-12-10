import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Talent Solutions",
  description: "Sourcing, screening and shortlisting of Filipino professionals for your team.",
  alternates: { canonical: "/talent-solutions" },
};

export default function TalentSolutionsPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">Talent Solutions</h1>
      <p className="mt-6 lead">TODO: Build from the approved Talent Solutions design.</p>
    </Container>
  );
}
