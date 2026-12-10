import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Employer of Record",
  description:
    "Hire full-time employees in the Philippines through BehindDesk Global as your Employer of Record.",
  alternates: { canonical: "/employer-of-record" },
};

export default function EmployerOfRecordPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">Employer of Record</h1>
      <p className="mt-6 lead">
        TODO: Build from the approved Employer of Record design, including the Roadmap component and
        the EOR cost calculator.
      </p>
    </Container>
  );
}
