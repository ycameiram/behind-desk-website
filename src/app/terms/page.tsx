import { Container } from "@/components/layout/Container";
import { legalMeta } from "@/content/legal";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: legalMeta.terms.title,
  description: legalMeta.terms.description,
  path: legalMeta.terms.path,
});

export default function TermsPage() {
  return (
    <Container className="py-24">
      <h1 className="text-h1">Terms of Use</h1>
      <p className="mt-6 lead">TODO: Port content from legacy/terms.html.</p>
    </Container>
  );
}
