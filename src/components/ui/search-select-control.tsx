"use client";

import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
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
import {
  SearchSelectCaret,
  SearchSelectFace,
  searchSelectButtonClass,
  type SearchSelectProps,
} from "@/components/ui/search-select-button";
import { cn } from "@/lib/utils";

/**
 * A button that opens a searchable list (react-aria-components Select with
 * Autocomplete): keyboard, touch and screen reader ready. About 100 KB, so
 * pages use <SearchSelect>, which downloads this when it is needed.
 */
export function SearchSelectControl(props: SearchSelectProps & { defaultOpen: boolean }) {
  const { contains } = useFilter({ sensitivity: "base" });
  const { label, hint, error, value } = props;
  return (
    <Select
      value={value || null}
      onChange={(key) => props.onChange(key == null ? "" : String(key))}
      onBlur={props.onBlur}
      defaultOpen={props.defaultOpen}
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
      <Button className={cn(searchSelectButtonClass, props.buttonClassName)}>
        <SelectValue className="min-w-0 flex-1">
          {() => <SearchSelectFace {...props} />}
        </SelectValue>
        <SearchSelectCaret />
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
  );
}
