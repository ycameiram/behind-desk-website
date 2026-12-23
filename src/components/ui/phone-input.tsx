"use client";

import { useMemo, type Ref } from "react";

import { controlClass, Field } from "@/components/ui/field";
import { Flag } from "@/components/ui/flag";
import { SearchSelect, type SearchSelectSection } from "@/components/ui/search-select";
import { isPhoneCountry, phoneCountries } from "@/lib/phone";

export type PhoneValue = { country: string; number: string };

type PhoneInputProps = {
  /** The number input's id (the label points at it). */
  id: string;
  label: string;
  hint?: string;
  error?: string;
  value: PhoneValue;
  onChange: (value: PhoneValue) => void;
  onBlur?: () => void;
  inputRef?: Ref<HTMLInputElement>;
  copy: { country: string; search: string; noResults: string };
  className?: string;
};

/** A country-code picker with flags beside the phone number. */
export function PhoneInput(props: PhoneInputProps) {
  const { id, label, hint, error, value, onChange, onBlur, inputRef, copy, className } = props;
  const countries = phoneCountries();
  const sections = useMemo<SearchSelectSection[]>(
    () => [
      {
        items: countries.map((c) => ({
          key: c.code,
          textValue: `${c.name} +${c.callingCode}`,
          content: (
            <>
              <Flag code={c.code} />
              <span className="min-w-0 flex-1 truncate">{c.name}</span>
              <span className="text-muted tabular-nums">+{c.callingCode}</span>
            </>
          ),
        })),
      },
    ],
    [countries],
  );

  return (
    <Field id={id} label={label} hint={hint} error={error} className={className}>
      {(a11y) => (
        <div className="flex gap-2">
          <SearchSelect
            id={`${id}-country`}
            label={copy.country}
            hideLabel
            placeholder={copy.country}
            searchLabel={copy.search}
            noResults={copy.noResults}
            sections={sections}
            value={value.country}
            onChange={(country) => {
              if (country) onChange({ ...value, country });
            }}
            renderValue={(key) => {
              const country = countries.find((c) => c.code === key);
              if (!country || !isPhoneCountry(key)) return key;
              return (
                <span className="flex items-center gap-2 tabular-nums">
                  <Flag code={country.code} />+{country.callingCode}
                </span>
              );
            }}
            className="flex-none"
            buttonClassName="w-auto aria-invalid:border-error"
            popoverClassName="w-[min(22rem,calc(100vw-2rem))]"
          />
          <input
            {...a11y}
            ref={inputRef}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={value.number}
            onChange={(event) => onChange({ ...value, number: event.target.value })}
            onBlur={onBlur}
            className={controlClass}
          />
        </div>
      )}
    </Field>
  );
}
