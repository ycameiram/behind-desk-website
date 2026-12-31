import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";

import { Icon } from "@/components/ui/icon";

export type SearchSelectItem = { key: string; textValue: string; content: ReactNode };
export type SearchSelectSection = { title?: string; items: readonly SearchSelectItem[] };

export type SearchSelectProps = {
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

/** Shared by the first button and the full control, so the swap is invisible. */
export const searchSelectButtonClass =
  "flex min-h-[50px] w-full cursor-pointer items-center gap-2.5 rounded-button border border-control bg-white px-3.5 text-left text-base text-navy transition-colors duration-200 hover:border-navy data-invalid:border-error";

/** The chosen item, or the placeholder. */
export function SearchSelectFace({
  value,
  placeholder,
  renderValue,
}: Pick<SearchSelectProps, "value" | "placeholder" | "renderValue">) {
  return value ? renderValue(value) : <span className="text-muted">{placeholder}</span>;
}

export function SearchSelectCaret() {
  return <Icon icon={CaretDownIcon} size="sm" weight="bold" className="flex-none" />;
}
