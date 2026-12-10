import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="eyebrow text-gold-text">404</p>
      <h1 className="mt-4 text-h1">Page not found</h1>
      <p className="mt-6 lead">TODO: Design the 404 page. The page you requested does not exist.</p>
      <Button asChild className="mt-8">
        <Link href="/">Back to home</Link>
      </Button>
    </Container>
  );
}
