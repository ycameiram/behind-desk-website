import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Insights",
  description: "Articles and guidance on hiring and employing in the Philippines.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">Insights</h1>
      <p className="mt-6 lead">TODO: List MDX posts from /content/insights.</p>
    </Container>
  );
}
