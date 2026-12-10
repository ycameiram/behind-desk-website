import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { pricing } from "@/config/pricing";
import { formatUsd } from "@/lib/calculator";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const colors = [
  { name: "navy", hex: "#0B1F3A", className: "bg-navy", note: "Primary surface" },
  { name: "navy-deep", hex: "#071427", className: "bg-navy-deep", note: "Footer, deep surface" },
  { name: "gold", hex: "#C6A15B", className: "bg-gold", note: "Only on navy" },
  {
    name: "gold-text",
    hex: "#8B6A2B",
    className: "bg-gold-text",
    note: "Only on light backgrounds",
  },
  { name: "ink", hex: "#111214", className: "bg-ink", note: "Headings" },
  { name: "body", hex: "#3E4656", className: "bg-body", note: "Body copy" },
  { name: "muted", hex: "#4A5263", className: "bg-muted", note: "Secondary text" },
  { name: "line", hex: "#E6E3DC", className: "bg-line", note: "Borders, dividers" },
  { name: "paper", hex: "#F7F5F0", className: "bg-paper", note: "Light section background" },
  { name: "white", hex: "#FFFFFF", className: "bg-white", note: "Page background" },
];

const buttonVariants = ["default", "outline", "secondary", "ghost", "link"] as const;

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-14">
      <h2 id={id} className="mb-8">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <Container className="py-16">
      <p className="eyebrow text-gold-text">Internal · noindex</p>
      <h1 className="mt-4">Styleguide</h1>
      <p className="mt-6 max-w-2xl lead">
        Design tokens for the BehindDesk Global redesign. Use this page to verify colours, type,
        buttons and focus states. Press Tab to see focus rings.
      </p>

      <Section id="colors" title="Colours">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {colors.map((c) => (
            <li key={c.name} className="overflow-hidden rounded-card border border-line bg-white">
              <div className={`h-20 ${c.className}`} />
              <div className="p-3 text-sm">
                <p className="font-semibold text-ink">{c.name}</p>
                <p className="text-muted price">{c.hex}</p>
                <p className="text-muted">{c.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="type" title="Type scale">
        <div className="space-y-8">
          <div>
            <p className="eyebrow text-gold-text">H1 · Serif 500 · 66/1.04 (mobile 42)</p>
            <p className="mt-2 font-serif text-h1 text-ink">Hire in the Philippines, properly.</p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">H2 · Serif 500 · 48/1.08 (mobile 32)</p>
            <p className="mt-2 font-serif text-h2 text-ink">Employer of Record, done right</p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">H3 · Serif 500 · 26–30/1.15</p>
            <p className="mt-2 font-serif text-h3 text-ink">Payroll, benefits and compliance</p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">Lead · Inter 19/1.6</p>
            <p className="mt-2 max-w-2xl lead">
              We employ your team in the Philippines so you can focus on the work, not the
              paperwork.
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">Body · Inter 16–17/1.6</p>
            <p className="mt-2 max-w-2xl">
              Body copy is set in Inter at 16px on mobile and 17px from tablet up, with a 1.6 line
              height for comfortable reading.
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">Eyebrow · Inter 600 · 12px · 0.16em</p>
            <p className="mt-2 eyebrow text-gold-text">Employer of Record</p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">Prices · tabular numbers</p>
            <p className="mt-2 font-serif text-h3 text-ink price">
              {formatUsd(pricing.eorFee.amount)}
              <span className="ml-2 font-sans text-base text-muted">per employee / month</span>
            </p>
            <p className="text-ink price">
              {formatUsd(1111.11)}
              <br />
              {formatUsd(9999.99)}
            </p>
            <p className="mt-2 text-sm text-muted">Status: {pricing.eorFee.status}</p>
          </div>
        </div>
      </Section>

      <Section id="buttons" title="Buttons">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-4 rounded-card border border-line p-6">
            {buttonVariants.map((v) => (
              <Button key={v} variant={v}>
                {v}
              </Button>
            ))}
            <Button disabled>disabled</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 rounded-card border border-line p-6">
            <Button size="sm">Small</Button>
            <Button>Default</Button>
            <Button size="lg">Large</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 rounded-card surface-navy p-6">
            <Button variant="gold">Gold on navy</Button>
            <Button variant="outline-inverse">Outline inverse</Button>
            <a href="#buttons" className="rounded-sm text-gold underline underline-offset-4">
              Gold link on navy
            </a>
          </div>
        </div>
      </Section>

      <Section id="focus" title="Focus states">
        <p className="mb-6 max-w-2xl">
          All interactive elements show a 2px ring with a 3px offset when focused by keyboard. On
          light backgrounds the ring uses gold-text (#8B6A2B); inside navy surfaces it uses gold
          (#C6A15B), so it always meets the 3:1 non-text contrast requirement.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-card border border-line bg-paper p-6">
            <p className="mb-4 text-sm font-semibold text-ink">Light (simulated focus)</p>
            <Button className="outline-2 outline-offset-3 outline-gold-text">Focused button</Button>
          </div>
          <div className="rounded-card surface-navy p-6">
            <p className="mb-4 text-sm font-semibold">Navy (simulated focus)</p>
            <Button variant="gold" className="outline-2 outline-offset-3 outline-gold">
              Focused button
            </Button>
          </div>
        </div>
      </Section>

      <Section id="components" title="Components">
        <div className="grid gap-10 lg:grid-cols-2">
          <Accordion type="single" collapsible className="rounded-card border border-line px-6">
            <AccordionItem value="a">
              <AccordionTrigger>What does an Employer of Record do?</AccordionTrigger>
              <AccordionContent>Placeholder answer for styling only.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>Which countries do you serve?</AccordionTrigger>
              <AccordionContent>Placeholder answer for styling only.</AccordionContent>
            </AccordionItem>
          </Accordion>
          <Tabs defaultValue="monthly">
            <TabsList>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="annual">Annual</TabsTrigger>
            </TabsList>
            <TabsContent value="monthly" className="pt-4">
              Monthly tab content.
            </TabsContent>
            <TabsContent value="annual" className="pt-4">
              Annual tab content.
            </TabsContent>
          </Tabs>
        </div>
      </Section>
    </Container>
  );
}
