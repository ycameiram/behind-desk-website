"use client";

import { CaretDownIcon, MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import {
  Autocomplete,
  Button,
  Collection,
  Header,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  ListBoxSection,
  Popover,
  SearchField,
  Select,
  SelectValue,
  Text,
  useFilter,
} from "react-aria-components";

import { AriaError, popoverClass } from "@/components/ui/aria-field-error";
import { labelClass } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export type SearchSelectItem = { key: string; textValue: string; content: ReactNode };
export type SearchSelectSection = { title?: string; items: readonly SearchSelectItem[] };

type SearchSelectProps = {
  /** On the wrapper, so a form can move focus to the button. */
  id: string;
  label: string;
  /** Keep the label for screen readers only (e.g. the country code beside a number). */
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  placeholder: string;
  searchLabel: string;
  noResults: string;
  sections: readonly SearchSelectSection[];
  value: string;
  onChange: (key: string) => void;
  onBlur?: () => void;
  /** What the button shows for the chosen item. */
  renderValue: (key: string) => ReactNode;
  className?: string;
  buttonClassName?: string;
  popoverClassName?: string;
};

/**
 * A button that opens a searchable list (react-aria-components Select with
 * Autocomplete): keyboard, touch and screen reader ready.
 */
export function SearchSelect(props: SearchSelectProps) {
  const { contains } = useFilter({ sensitivity: "base" });
  const { id, label, hint, error, value } = props;
  return (
    <div id={id} className={props.className}>
      <Select
        value={value || null}
        onChange={(key) => props.onChange(key == null ? "" : String(key))}
        onBlur={props.onBlur}
        isInvalid={Boolean(error)}
        placeholder={props.placeholder}
        aria-label={props.hideLabel ? label : undefined}
      >
        {!props.hideLabel && <Label className={labelClass}>{label}</Label>}
        {hint && (
          <Text slot="description" className="-mt-0.5 mb-2 block text-sm leading-normal text-muted">
            {hint}
          </Text>
        )}
        <Button
          className={cn(
            "flex min-h-[50px] w-full cursor-pointer items-center gap-2.5 rounded-button border border-control bg-white px-3.5 text-left text-base text-navy transition-colors duration-200 hover:border-navy data-invalid:border-error",
            props.buttonClassName,
          )}
        >
          <SelectValue className="min-w-0 flex-1">
            {() =>
              value ? (
                props.renderValue(value)
              ) : (
                <span className="text-muted">{props.placeholder}</span>
              )
            }
          </SelectValue>
          <Icon icon={CaretDownIcon} size="sm" weight="bold" className="flex-none" />
        </Button>
        <AriaError message={error} />
        <Popover
          placement="bottom start"
          className={cn(
            popoverClass,
            "flex max-h-[min(26rem,var(--visual-viewport-height))] w-(--trigger-width) min-w-72 flex-col",
            props.popoverClassName,
          )}
        >
          <Autocomplete filter={contains}>
            {/* One scroll area holding the search box, so it stays keyboard reachable. */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <SearchField
                aria-label={props.searchLabel}
                autoFocus
                className="sticky top-0 z-10 bg-white p-2"
              >
                <Icon
                  icon={MagnifyingGlassIcon}
                  size="sm"
                  className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-muted"
                />
                <Input
                  placeholder={props.searchLabel}
                  className="min-h-11 w-full rounded-button border border-control py-2 pr-3 pl-9 text-base text-navy outline-none focus:border-navy [&::-webkit-search-cancel-button]:hidden"
                />
              </SearchField>
              <ListBox
                className="px-1 pb-2 outline-none"
                renderEmptyState={() => (
                  <p className="px-3 py-4 text-sm text-muted">{props.noResults}</p>
                )}
              >
                {props.sections.map((section, index) => (
                  <ListBoxSection
                    key={section.title ?? index}
                    id={section.title ?? `section-${index}`}
                  >
                    {section.title && (
                      <Header className="px-3 pt-3 pb-1 text-xs font-semibold tracking-wide text-gold-text uppercase">
                        {section.title}
                      </Header>
                    )}
                    <Collection items={section.items} dependencies={[section.items]}>
                      {(item) => (
                        <ListBoxItem
                          id={item.key}
                          textValue={item.textValue}
                          className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-button px-3 py-2 text-base text-navy outline-none data-focused:bg-chip data-selected:font-semibold"
                        >
                          {item.content}
                        </ListBoxItem>
                      )}
                    </Collection>
                  </ListBoxSection>
                ))}
              </ListBox>
            </div>
          </Autocomplete>
        </Popover>
      </Select>
    </div>
  );
}
