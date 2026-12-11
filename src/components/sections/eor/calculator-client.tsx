"use client";

import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import { animate, m, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Collapsible } from "radix-ui";

import { Button } from "@/components/ui/button";
import { calculatorAssumptions, pricing } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { eorCalculatorCopy as copy } from "@/content/eor";
import { calculateEorCostFromPhp } from "@/lib/calculator";
import {
  defaultEorCalculatorState,
  parseEorCalculatorParams,
  serializeEorCalculatorParams,
  EXTRA_MAX_PHP,
  FX_MAX,
  FX_MIN,
  SALARY_MAX_PHP,
  SALARY_MIN_PHP,
  type EorCalculatorState,
} from "@/lib/eor-calculator-params";
import { softSpring } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* ---------- formatting ---------- */

const peso = (n: number) => `₱${Math.round(n).toLocaleString("en-US")}`;
const usd = (n: number) =>
  `US$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const pct = (n: number) => `${(n * 100).toLocaleString("en-US", { maximumFractionDigits: 2 })}%`;

/** Parse a user-typed peso amount ("60,000", "₱60000", "60 000"). */
function parsePhp(raw: string): number | null {
  const cleaned = raw.replace(/[₱,\s]/g, "");
  if (cleaned === "") return 0;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

/** True when any rate feeding the estimate is still unverified. */
const pendingVerification = !(
  pricing.eorFee.verified &&
  pricing.recruitmentFee.verified &&
  pricing.fx.verified &&
  calculatorAssumptions.thirteenthMonth.verified &&
  calculatorAssumptions.sss.verified &&
  calculatorAssumptions.philHealth.verified &&
  calculatorAssumptions.pagIbig.verified
);

/** The assumptions rows, built from config values only. */
function assumptionRows(fx: number): { label: string; value: string }[] {
  const a = calculatorAssumptions;
  const labels = copy.assumptions.rowLabels;
  return [
    { label: labels.fx, value: `₱${fx.toLocaleString("en-US")} = US$1` },
    {
      label: labels.thirteenthMonth,
      value: `Accrued at 1/${a.thirteenthMonth.monthsPerYear} of base pay`,
    },
    {
      label: labels.sss,
      value: `${pct(a.sss.employerRate)} of the salary credit (capped at ₱${a.sss.mscMaxPhp.toLocaleString("en-US")}), plus EC`,
    },
    {
      label: labels.philHealth,
      value: `${pct(a.philHealth.premiumRate * a.philHealth.employerShare)} on a ₱${a.philHealth.floorPhp.toLocaleString("en-US")}–₱${a.philHealth.ceilingPhp.toLocaleString("en-US")} salary band`,
    },
    {
      label: labels.pagIbig,
      value: `${pct(a.pagIbig.employerRate)}, capped at a ₱${a.pagIbig.salaryCapPhp.toLocaleString("en-US")} salary`,
    },
  ];
}

/* ---------- small pieces ---------- */

/** Total that springs to each new value; static under reduced motion. */
function AnimatedUsd({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const mv = useMotionValue(value);
  useEffect(() => {
    if (reduced) {
      mv.set(value);
      return;
    }
    // animate() snaps to the exact target on completion (useSpring can rest
    // a few cents off, which matters for a price).
    const controls = animate(mv, value, { type: "spring", ...softSpring });
    return () => controls.stop();
  }, [value, reduced, mv]);
  const text = useTransform(mv, usd);
  if (reduced) return <span>{usd(value)}</span>;
  return <m.span>{text}</m.span>;
}

function SegmentedButton({
  pressed,
  onClick,
  children,
  className,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "min-h-11 cursor-pointer rounded-button border-[1.5px] px-1.5 py-3 text-[15px] font-semibold transition-colors duration-200",
        pressed
          ? "border-navy bg-navy text-white"
          : "border-line-chip bg-white text-navy hover:border-navy",
        className,
      )}
    >
      {children}
    </button>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | null;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 mb-0 text-[13px] text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass =
  "h-11 w-full rounded-button border-[1.5px] border-line-chip bg-white px-3.5 text-[15px] text-navy tabular-nums placeholder:text-muted/60";

/* ---------- the calculator ---------- */

/**
 * E8 — EOR cost calculator. All maths comes from calculateEorCostFromPhp /
 * calculateEorCost (src/lib/calculator.ts) and the rates in
 * src/config/pricing.ts; this component only collects input and renders the
 * result. State is mirrored into the URL (debounced router.replace) so
 * estimates can be shared.
 */
export function EorCalculatorClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const reduced = useReducedMotion();

  const [state, setState] = useState<EorCalculatorState>(() =>
    parseEorCalculatorParams(new URLSearchParams(searchParams)),
  );
  const [customText, setCustomText] = useState(() =>
    copy.salary.presetsPhp.includes(state.salaryPhp as (typeof copy.salary.presetsPhp)[number])
      ? ""
      : String(state.salaryPhp),
  );
  const [salaryError, setSalaryError] = useState<string | null>(null);
  const [fxText, setFxText] = useState(() =>
    state.phpPerUsd === defaultEorCalculatorState.phpPerUsd ? String(state.phpPerUsd) : String(state.phpPerUsd),
  );
  const [fxError, setFxError] = useState<string | null>(null);
  const [announced, setAnnounced] = useState("");

  const patch = (partial: Partial<EorCalculatorState>) =>
    setState((prev) => ({ ...prev, ...partial }));

  /* URL sync: debounced, replace (no history spam), no scroll. */
  const qs = serializeEorCalculatorParams(state);
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const t = setTimeout(() => {
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 400);
    return () => clearTimeout(t);
  }, [qs, pathname, router]);

  /* The estimate itself — pure functions, nothing computed here. */
  const result = useMemo(
    () =>
      calculateEorCostFromPhp(
        {
          salaryPhp: state.salaryPhp,
          hmoPhp: state.hmoPhp,
          allowancesPhp: state.allowancesPhp,
          phpPerUsd: state.phpPerUsd,
          includeRecruitment: state.recruit,
        },
        state.period,
      ),
    [state],
  );
  const b = result.breakdown;
  const hasExtras = state.hmoPhp > 0 || state.allowancesPhp > 0;
  const periodNoun = state.period === "monthly" ? "month" : "year";

  /* Debounced announcement for screen readers. */
  useEffect(() => {
    const t = setTimeout(
      () =>
        setAnnounced(
          `Estimated ${state.period === "monthly" ? "monthly" : "annual"} total ${usd(result.recurringTotal)}`,
        ),
      700,
    );
    return () => clearTimeout(t);
  }, [result.recurringTotal, state.period]);

  /* Breakdown rows: [label, usd amount] with a PHP twin. */
  const rows: [string, number][] = [
    [copy.result.rowLabels.baseSalary, b.baseSalary],
    [copy.result.rowLabels.thirteenthMonth, b.thirteenthMonth],
    [copy.result.rowLabels.sss, b.sss],
    [copy.result.rowLabels.philHealth, b.philHealth],
    [copy.result.rowLabels.pagIbig, b.pagIbig],
    ...(state.hmoPhp > 0 ? [[copy.result.rowLabels.hmo, b.hmo] as [string, number]] : []),
    ...(state.allowancesPhp > 0 ? [[copy.result.rowLabels.bonus, b.bonus] as [string, number]] : []),
  ];

  /* Stacked bar segments (share of the recurring total). */
  const statutory = b.sss + b.philHealth + b.pagIbig;
  const extras = b.hmo + b.bonus;
  const segments = [
    { label: "Salary", value: b.baseSalary, className: "bg-navy" },
    { label: "13th month", value: b.thirteenthMonth, className: "bg-steel" },
    { label: "Statutory", value: statutory, className: "bg-gold" },
    ...(extras > 0 ? [{ label: "Extras", value: extras, className: "bg-navy-border-strong" }] : []),
    { label: "EOR fee", value: b.eorFee, className: "bg-gold-text" },
  ].map((s) => ({ ...s, pctValue: result.recurringTotal > 0 ? (s.value / result.recurringTotal) * 100 : 0 }));

  /* Inputs */
  const onPreset = (value: number) => {
    patch({ salaryPhp: value });
    setCustomText("");
    setSalaryError(null);
  };
  const onCustom = (raw: string) => {
    setCustomText(raw);
    const n = parsePhp(raw);
    if (raw.trim() === "" || n === null) {
      setSalaryError(raw.trim() === "" ? null : "Enter a number.");
      return;
    }
    if (n < SALARY_MIN_PHP || n > SALARY_MAX_PHP) {
      setSalaryError(
        `Enter between ₱${SALARY_MIN_PHP.toLocaleString("en-US")} and ₱${SALARY_MAX_PHP.toLocaleString("en-US")}.`,
      );
      return;
    }
    setSalaryError(null);
    patch({ salaryPhp: Math.round(n) });
  };
  const onExtra = (key: "hmoPhp" | "allowancesPhp") => (raw: string) => {
    const n = parsePhp(raw);
    if (n === null || n < 0) return;
    patch({ [key]: Math.min(Math.round(n), EXTRA_MAX_PHP) } as Partial<EorCalculatorState>);
  };
  const onFx = (raw: string) => {
    setFxText(raw);
    const n = Number(raw);
    if (!Number.isFinite(n) || n < FX_MIN || n > FX_MAX) {
      setFxError(`Enter a rate between ${FX_MIN} and ${FX_MAX}.`);
      return;
    }
    setFxError(null);
    patch({ phpPerUsd: n });
  };

  /* "Email us this estimate": a pre-filled email to BehindDesk. */
  const shareUrl = `${siteConfig.url}${pathname}${qs ? `?${qs}` : ""}#calculator`;
  const emailBody = [
    `Hello BehindDesk,`,
    ``,
    `Here is the EOR estimate I put together on your site:`,
    ``,
    `Monthly base salary: ${peso(state.salaryPhp)}`,
    `Recruitment: ${state.recruit ? copy.recruit.options[1].label : copy.recruit.options[0].label}`,
    ...(state.hmoPhp > 0 ? [`HMO / health cover: ${peso(state.hmoPhp)} per month`] : []),
    ...(state.allowancesPhp > 0 ? [`Allowances: ${peso(state.allowancesPhp)} per month`] : []),
    `Exchange rate: ₱${state.phpPerUsd} = US$1`,
    ``,
    `Estimated ${state.period === "monthly" ? "monthly" : "annual"} total: ${usd(result.recurringTotal)} (≈ ${peso(result.recurringTotalPhp)})`,
    ...(state.recruit ? [`One-off recruitment fee: ${usd(result.oneOffRecruitment)}`] : []),
    ``,
    `View or adjust the estimate: ${shareUrl}`,
  ].join("\n");
  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `EOR cost estimate — ${peso(state.salaryPhp)} monthly salary`,
  )}&body=${encodeURIComponent(emailBody)}`;

  return (
    <div className="mt-11 flex flex-wrap items-stretch gap-5">
      {/* ----- inputs card ----- */}
      <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-6 rounded-card border border-line bg-white p-6 md:p-[34px]">
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-1.5 text-base font-bold text-navy">{copy.salary.legend}</legend>
          <p className="mt-0 mb-3.5 text-sm text-muted">{copy.salary.hint}</p>
          <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-3">
            {copy.salary.presetsPhp.map((value) => (
              <SegmentedButton
                key={value}
                pressed={customText === "" && state.salaryPhp === value}
                onClick={() => onPreset(value)}
                className="tabular-nums"
              >
                ₱{value.toLocaleString("en-US")}
              </SegmentedButton>
            ))}
          </div>
          <div className="mt-3">
            <Field id="eor-custom-salary" label={copy.salary.customLabel} error={salaryError}>
              <input
                id="eor-custom-salary"
                inputMode="numeric"
                placeholder={copy.salary.customPlaceholder}
                value={customText}
                onChange={(e) => onCustom(e.target.value)}
                aria-describedby={salaryError ? "eor-custom-salary-error" : undefined}
                aria-invalid={salaryError ? true : undefined}
                className={inputClass}
              />
            </Field>
          </div>
        </fieldset>

        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-3.5 text-base font-bold text-navy">{copy.recruit.legend}</legend>
          <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
            {copy.recruit.options.map((option) => (
              <SegmentedButton
                key={option.label}
                pressed={state.recruit === option.value}
                onClick={() => patch({ recruit: option.value })}
                className="px-2.5"
              >
                {option.label}
              </SegmentedButton>
            ))}
          </div>
        </fieldset>

        {/* ----- more options (approved addition) ----- */}
        <Collapsible.Root>
          <Collapsible.Trigger className="group flex min-h-11 cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-[15px] font-semibold text-navy">
            {copy.moreOptions.toggle}
            <CaretDownIcon
              aria-hidden="true"
              size={16}
              weight="bold"
              className="text-gold-text transition-transform duration-200 group-data-open:rotate-180 motion-reduce:transition-none"
            />
          </Collapsible.Trigger>
          <Collapsible.Content className="overflow-hidden data-open:animate-collapsible-down data-closed:animate-collapsible-up motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none">
            <div className="flex flex-col gap-4 pt-4">
              <Field id="eor-hmo" label={copy.moreOptions.hmoLabel}>
                <input
                  id="eor-hmo"
                  inputMode="numeric"
                  placeholder="0"
                  defaultValue={state.hmoPhp > 0 ? String(state.hmoPhp) : ""}
                  onChange={(e) => onExtra("hmoPhp")(e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field id="eor-allowances" label={copy.moreOptions.allowancesLabel}>
                <input
                  id="eor-allowances"
                  inputMode="numeric"
                  placeholder="0"
                  defaultValue={state.allowancesPhp > 0 ? String(state.allowancesPhp) : ""}
                  onChange={(e) => onExtra("allowancesPhp")(e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field id="eor-fx" label={copy.moreOptions.fxLabel} error={fxError}>
                <input
                  id="eor-fx"
                  inputMode="decimal"
                  value={fxText}
                  onChange={(e) => onFx(e.target.value)}
                  aria-describedby={fxError ? "eor-fx-error" : undefined}
                  aria-invalid={fxError ? true : undefined}
                  className={inputClass}
                />
              </Field>
              <fieldset className="m-0 border-0 p-0">
                <legend className="mb-1.5 text-sm font-semibold text-navy">
                  {copy.moreOptions.periodLabel}
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {copy.moreOptions.periods.map((option) => (
                    <SegmentedButton
                      key={option.value}
                      pressed={state.period === option.value}
                      onClick={() => patch({ period: option.value })}
                    >
                      {option.label}
                    </SegmentedButton>
                  ))}
                </div>
              </fieldset>
            </div>
          </Collapsible.Content>
        </Collapsible.Root>

        {/* ----- assumptions, from config only ----- */}
        <div className="mt-auto rounded-tile bg-paper px-5 py-[18px] text-[13px] text-muted">
          <div className="flex flex-wrap items-center gap-2 font-bold text-navy">
            {copy.assumptions.title}
            {pendingVerification && (
              <span className="rounded-full bg-gold-tint px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.06em] text-navy uppercase">
                {copy.assumptions.badge}
              </span>
            )}
          </div>
          <dl className="mt-2.5">
            {assumptionRows(state.phpPerUsd).map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 border-t border-line-warm py-[7px] first:border-t-0 first:pt-0"
              >
                <dt className="shrink-0 font-semibold text-navy">{row.label}</dt>
                <dd className="text-right leading-[1.5]">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-line-warm pt-2.5 leading-[1.55]">
            {hasExtras ? copy.assumptions.excludesWithExtras : copy.assumptions.excludesDefault}
          </p>
        </div>
      </div>

      {/* ----- results card ----- */}
      <div className="min-w-0 flex-[1.3_1_480px] rounded-card border border-line bg-white p-6 shadow-card-soft md:p-[34px]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="text-xs font-semibold tracking-[0.14em] text-muted">
            {state.period === "monthly"
              ? copy.result.totalLabelMonthly
              : copy.result.totalLabelAnnual}
          </span>
          <span className="text-[13px] text-muted">
            {copy.result.salaryPrefix}
            {state.salaryPhp.toLocaleString("en-US")}
            {copy.result.salarySuffix}
          </span>
        </div>
        <div className="price mt-2 font-serif text-[44px] leading-[1.1] font-semibold text-navy md:text-[56px]">
          <AnimatedUsd value={result.recurringTotal} />
        </div>
        <p className="mt-1 mb-0 text-sm text-muted">
          {copy.result.phpEquivalentLabel} {peso(result.recurringTotalPhp)} per {periodNoun}
        </p>

        <div
          role="img"
          aria-label={copy.result.barAriaLabel}
          className="mt-5 flex h-3.5 overflow-hidden rounded-full bg-line-soft"
        >
          {segments.map((segment) => (
            <m.span
              key={segment.label}
              initial={false}
              animate={{ width: `${segment.pctValue}%` }}
              transition={reduced ? { duration: 0 } : softSpring}
              className={segment.className}
            />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-muted">
          {segments.map((segment) => (
            <span key={segment.label} className="inline-flex items-center gap-1.5">
              <span className={cn("size-2.5 rounded-[3px]", segment.className)} aria-hidden="true" />
              {segment.label}
            </span>
          ))}
        </div>

        <div className="mt-[22px] border-t border-line-soft">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-4 border-b border-paper-zebra py-3 text-[15px]"
            >
              <span className="text-body">{label}</span>
              <span className="text-muted tabular-nums">
                {peso(value * result.phpPerUsd)}{" "}
                <strong className="ml-2.5 text-ink">{usd(value)}</strong>
              </span>
            </div>
          ))}
          <div className="flex justify-between gap-4 py-3 text-[15px] font-bold text-navy">
            <span>{copy.result.eorFeeLabel}</span>
            <span className="tabular-nums">{usd(b.eorFee)}</span>
          </div>
        </div>

        {state.recruit && (
          <div className="mt-2 flex flex-wrap justify-between gap-2 rounded-panel bg-gold-tint px-4 py-3 text-[15px]">
            <span>{copy.result.recruitmentLabel}</span>
            <strong className="tabular-nums">{usd(result.oneOffRecruitment)}</strong>
          </div>
        )}

        <div className="mt-[22px] flex flex-wrap gap-2.5">
          <Button asChild className="flex-[1_1_200px]">
            <a href={copy.result.discussCta.href}>{copy.result.discussCta.label}</a>
          </Button>
          <Button asChild variant="secondary" className="flex-[1_1_160px]">
            <a href={mailtoHref}>{copy.result.emailCta.label}</a>
          </Button>
        </div>
        <p className="mt-3.5 mb-0 text-xs text-muted">{copy.result.disclaimer}</p>
        <p aria-live="polite" className="sr-only">
          {announced}
        </p>
      </div>

      {/* Mobile: the total stays in sight while the section scrolls. */}
      <div
        aria-hidden="true"
        className="sticky bottom-0 z-10 -mx-5 flex w-screen items-center justify-between gap-4 border-t border-navy-line bg-navy px-5 py-3 text-white md:hidden"
      >
        <span className="text-xs font-semibold tracking-[0.1em] uppercase">
          {state.period === "monthly" ? "Est. monthly total" : "Est. annual total"}
        </span>
        <span className="price text-lg font-bold tabular-nums">{usd(result.recurringTotal)}</span>
      </div>
    </div>
  );
}
