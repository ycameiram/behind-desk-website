"use client";

import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { Suspense, useEffect, useId, useState } from "react";

import { Icon } from "@/components/ui/icon";
import { SEARCH_EVENT, useSearchQuery } from "@/lib/hooks/use-search-query";

type SearchCopy = { label: string; placeholder: string; clear: string };

type FieldProps = SearchCopy & {
  value?: string;
  onChange?: (value: string) => void;
};

/** The board's labelled search field; controlled when `onChange` is given. */
function SearchField({ label, placeholder, clear, value, onChange }: FieldProps) {
  const id = useId();
  const controlled = onChange !== undefined;
  return (
    <div className="w-full">
      <label htmlFor={id} className="mb-2 block text-[13px] font-semibold text-navy">
        {label}
      </label>
      <div className="flex items-center gap-2.5 rounded-panel border-[1.5px] border-line-chip bg-white pl-3.5 focus-within:border-navy focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-(--focus-ring)">
        <Icon icon={MagnifyingGlassIcon} size="md" className="text-muted" />
        <input
          id={id}
          type="search"
          autoComplete="off"
          enterKeyHint="search"
          placeholder={placeholder}
          {...(controlled
            ? { value, onChange: (e) => onChange(e.target.value) }
            : { defaultValue: "" })}
          className="min-w-0 flex-1 bg-transparent py-3.5 text-base text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
        {controlled && value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label={clear}
            className="flex size-11 shrink-0 items-center justify-center rounded-panel text-muted hover:text-navy"
          >
            <Icon icon={XIcon} size="sm" weight="bold" />
          </button>
        ) : (
          <span className="w-3.5 shrink-0" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}

/** Live field: local value for smooth typing, written through to `?q=`. */
function LiveSearch(copy: SearchCopy) {
  const [query, setQuery] = useSearchQuery();
  const [value, setValue] = useState(query);

  // Follow writes made elsewhere (the listing's "Clear filters").
  useEffect(() => {
    const onWrite = (event: Event) => setValue((event as CustomEvent<string>).detail);
    window.addEventListener(SEARCH_EVENT, onWrite);
    return () => window.removeEventListener(SEARCH_EVENT, onWrite);
  }, []);

  return (
    <SearchField
      {...copy}
      value={value}
      onChange={(next) => {
        setValue(next);
        setQuery(next);
      }}
    />
  );
}

/**
 * Journal search island. The prerendered shell shows the same field
 * (uncontrolled) until the URL can be read on the client.
 */
export function JournalSearch(copy: SearchCopy) {
  return (
    <Suspense fallback={<SearchField {...copy} />}>
      <LiveSearch {...copy} />
    </Suspense>
  );
}
