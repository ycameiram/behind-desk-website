import {
  BuildingsIcon,
  LightningIcon,
  MagnifyingGlassIcon,
  ReceiptIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/ui/icon-badge";
import { SectionHeader } from "@/components/ui/section-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { pricing } from "@/config/pricing";
import { formatUsd } from "@/lib/calculator";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

const coreColors = [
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

const supportColors = [
  { name: "gold-tint", hex: "#F4EEE2", className: "bg-gold-tint", note: "Icon tiles on light" },
  { name: "gold-line", hex: "#E2D6BC", className: "bg-gold-line", note: "Icon circle borders" },
  { name: "line-soft", hex: "#ECE9E2", className: "bg-line-soft", note: "Inner card dividers" },
  { name: "line-warm", hex: "#E2DED4", className: "bg-line-warm", note: "Dividers on paper" },
  { name: "chip", hex: "#F4F1EA", className: "bg-chip", note: "Role chips" },
];

const navyColors = [
  { name: "navy-raised", hex: "#12284A", className: "bg-navy-raised", note: "Raised on navy" },
  { name: "navy-panel", hex: "#0E2240", className: "bg-navy-panel", note: "Segmented control bg" },
  { name: "navy-line", hex: "#22385A", className: "bg-navy-line", note: "Dividers on navy" },
  { name: "navy-border", hex: "#1E3354", className: "bg-navy-border", note: "Borders on navy" },
  {
    name: "navy-border-strong",
    hex: "#3A4E6E",
    className: "bg-navy-border-strong",
    note: "Outline buttons on navy",
  },
  { name: "on-navy-body", hex: "#CDD4E1", className: "bg-on-navy-body", note: "Body text on navy" },
  {
    name: "on-navy-muted",
    hex: "#B9C2D3",
    className: "bg-on-navy-muted",
    note: "Secondary text on navy",
  },
  { name: "on-navy-dim", hex: "#8D98AE", className: "bg-on-navy-dim", note: "Fine print on navy" },
  { name: "cream", hex: "#E9DDC4", className: "bg-cream", note: "Seasonal message text" },
];

const radii = [
  { name: "button", px: "8px", className: "rounded-button" },
  { name: "panel", px: "10px", className: "rounded-panel" },
  { name: "tile", px: "12px", className: "rounded-tile" },
  { name: "card-sm", px: "14px", className: "rounded-card-sm" },
  { name: "card", px: "16px", className: "rounded-card" },
];

function Swatches({ colors }: { colors: typeof coreColors }) {
  return (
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
  );
}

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
        Design tokens and shared primitives for the BehindDesk Global redesign. Use this page to
        verify colours, type, buttons and focus states. Press Tab to see focus rings.
      </p>

      <Section id="colors" title="Colours">
        <div className="space-y-8">
          <Swatches colors={coreColors} />
          <div>
            <p className="mb-4 eyebrow text-gold-text">Supporting · light backgrounds</p>
            <Swatches colors={supportColors} />
          </div>
          <div>
            <p className="mb-4 eyebrow text-gold-text">Supporting · navy backgrounds</p>
            <Swatches colors={navyColors} />
          </div>
        </div>
      </Section>

      <Section id="type" title="Type scale">
        <div className="space-y-8">
          <div>
            <p className="eyebrow text-gold-text">H1 · Serif 500 · 66/1.04 (mobile 42)</p>
            <p className="mt-2 font-serif text-h1 text-ink">
              The people and systems behind growing businesses.
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">H2 · Serif 500 · 48/1.08 (mobile 32)</p>
            <p className="mt-2 font-serif text-h2 text-ink">
              One partner for people, employment and systems.
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">H3 · Serif 500 · 26–30/1.15</p>
            <p className="mt-2 font-serif text-h3 text-ink">Employer of Record</p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">Lead · Inter 19/1.6</p>
            <p className="mt-2 max-w-2xl lead">
              We help international businesses employ Filipino professionals, build dedicated remote
              teams, and automate the work that slows them down.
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

      <Section id="eyebrow" title="Eyebrow">
        <div className="space-y-4">
          <div className="rounded-card border border-line p-6">
            <Eyebrow>Behinddesk at a glance</Eyebrow>
            <Eyebrow rule className="mt-4">
              Philippine EOR · Specialist talent · Automation
            </Eyebrow>
            <p className="mt-3 text-sm text-muted">
              tone=&quot;light&quot; · with and without the 28×1px gold rule
            </p>
          </div>
          <div className="rounded-card surface-navy p-6">
            <Eyebrow tone="navy">How it works</Eyebrow>
            <p className="mt-3 text-sm text-on-navy-muted">tone=&quot;navy&quot;</p>
          </div>
        </div>
      </Section>

      <Section id="section-header" title="SectionHeader">
        <div className="space-y-6">
          <div className="rounded-card border border-line p-6">
            <SectionHeader
              eyebrow="Behinddesk at a glance"
              heading="One partner for people, employment and systems."
              intro="An international EOR, outsourcing and technology partner with its team and delivery in the Philippines."
            />
          </div>
          <div className="rounded-card border border-line p-6">
            <SectionHeader
              eyebrow="Our expertise"
              heading="Specialists across eight business functions."
              aside={<Button variant="secondary">Browse all roles →</Button>}
            />
          </div>
        </div>
      </Section>

      <Section id="icon-badge" title="IconBadge">
        <div className="flex flex-wrap items-end gap-10 rounded-card border border-line p-6">
          <div className="space-y-3">
            <IconBadge icon={ReceiptIcon} variant="circle-light" />
            <p className="text-sm text-muted">
              circle · 44px
              <br />
              white + gold-line, navy icon
            </p>
          </div>
          <div className="space-y-3">
            <IconBadge icon={BuildingsIcon} variant="tile-tint" />
            <p className="text-sm text-muted">
              tile · 44px rounded-10
              <br />
              gold-tint, navy icon
            </p>
          </div>
          <div className="space-y-3">
            <IconBadge icon={LightningIcon} variant="tile-navy" />
            <p className="text-sm text-muted">
              navy · 48px rounded-12
              <br />
              navy, gold icon
            </p>
          </div>
        </div>
      </Section>

      <Section id="buttons" title="Buttons">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-4 rounded-card border border-line p-6">
            <Button>primary</Button>
            <Button variant="secondary">secondary</Button>
            <Button variant="link">link</Button>
            <Button disabled>disabled</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 rounded-card border border-line p-6">
            <Button size="sm">Small (header CTA)</Button>
            <Button>Default (cards)</Button>
            <Button size="lg">Large (hero)</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 rounded-card surface-navy p-6">
            <Button variant="gold">gold (on navy)</Button>
            <Button variant="onNavyOutline">onNavyOutline</Button>
            <a
              href="#buttons"
              className="rounded-sm font-semibold text-white underline underline-offset-4"
            >
              White link on navy
            </a>
          </div>
        </div>
      </Section>

      <Section id="card-lift" title="Card lift">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="card-lift rounded-card border border-line bg-white p-7">
            <IconBadge icon={UsersThreeIcon} variant="tile-tint" />
            <p className="mt-4 font-bold text-navy">Hover me</p>
            <p className="mt-1 text-sm text-muted">
              translateY(-3px), shadow-card-hover, gold border. No movement under reduced motion.
            </p>
          </div>
          <a
            href="#card-lift"
            className="block card-lift rounded-card-sm border border-line bg-white p-7 no-underline"
          >
            <IconBadge icon={MagnifyingGlassIcon} variant="tile-navy" />
            <p className="mt-4 font-bold text-navy">As a link card</p>
            <p className="mt-1 text-sm text-muted">
              The whole card is the link, like the expertise grid.
            </p>
          </a>
        </div>
      </Section>

      <Section id="shadows" title="Shadows">
        <div className="flex flex-wrap gap-10 rounded-card bg-paper p-10">
          <div className="w-56 rounded-card-sm bg-white p-6 shadow-card-hover">
            <p className="font-semibold text-ink">shadow-card-hover</p>
            <p className="text-sm text-muted price">0 18px 40px navy/10%</p>
          </div>
          <div className="flex w-64 items-center gap-4 rounded-card-sm bg-white p-6 shadow-float">
            <IconBadge icon={ReceiptIcon} variant="circle-navy" />
            <div>
              <p className="eyebrow text-muted">EOR from</p>
              <p className="font-serif text-h3 text-ink price">
                {formatUsd(pricing.eorFee.amount)}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="radius" title="Radius">
        <div className="flex flex-wrap gap-6">
          {radii.map((r) => (
            <div
              key={r.name}
              className={`${r.className} border border-line bg-paper px-8 py-6 text-center`}
            >
              <p className="font-semibold text-ink">{r.name}</p>
              <p className="text-sm text-muted price">{r.px}</p>
            </div>
          ))}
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
              <AccordionTrigger>
                What is the difference between EOR and outsourcing?
              </AccordionTrigger>
              <AccordionContent>Placeholder answer for styling only.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>Can I bring a professional I have already found?</AccordionTrigger>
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
