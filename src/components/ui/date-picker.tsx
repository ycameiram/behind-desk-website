"use client";

import { parseDate, type CalendarDate } from "@internationalized/date";
import { CalendarBlankIcon, CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  DateInput,
  DatePicker as AriaDatePicker,
  DateSegment,
  Dialog,
  Group,
  Heading,
  I18nProvider,
  Label,
  Popover,
} from "react-aria-components";

import { AriaError, popoverClass } from "@/components/ui/aria-field-error";
import { labelClass } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";

type DatePickerProps = {
  /** On the wrapper, so a form can move focus to the first segment. */
  id: string;
  label: string;
  error?: string;
  /** YYYY-MM-DD, or "" when empty. */
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  min?: CalendarDate;
  max?: CalendarDate;
  copy: { calendar: string; previous: string; next: string };
};

function toDate(value: string): CalendarDate | null {
  try {
    return value ? parseDate(value) : null;
  } catch {
    return null;
  }
}

const navButton =
  "grid size-11 cursor-pointer place-items-center rounded-button text-navy hover:bg-chip data-disabled:cursor-default data-disabled:opacity-30";

/**
 * Type the date (month / day / year) or pick it from a calendar
 * (react-aria-components DatePicker). Month-first, as in the Philippines and
 * the US, and fixed so the server and browser render the same.
 */
export function DatePicker({
  id,
  label,
  error,
  value,
  onChange,
  onBlur,
  min,
  max,
  copy,
}: DatePickerProps) {
  return (
    <I18nProvider locale="en-US">
      <AriaDatePicker
        id={id}
        value={toDate(value)}
        onChange={(date) => onChange(date ? date.toString() : "")}
        onBlur={onBlur}
        minValue={min}
        maxValue={max}
        isInvalid={Boolean(error)}
        granularity="day"
      >
        <Label className={labelClass}>{label}</Label>
        <Group className="flex min-h-[50px] w-full items-center rounded-button border border-control bg-white pl-3.5 text-base text-navy transition-colors duration-200 focus-within:border-navy hover:border-navy data-invalid:border-error">
          <DateInput className="flex flex-1 py-[11px] tabular-nums">
            {(segment) => (
              <DateSegment
                segment={segment}
                className="rounded-[3px] px-0.5 outline-none focus:bg-navy focus:text-white data-placeholder:text-muted data-[type=literal]:px-0"
              />
            )}
          </DateInput>
          <Button
            aria-label={copy.calendar}
            className="grid size-12 flex-none cursor-pointer place-items-center text-navy"
          >
            <Icon icon={CalendarBlankIcon} weight="duotone" />
          </Button>
        </Group>
        <AriaError message={error} />
        <Popover placement="bottom end" className={popoverClass}>
          <Dialog className="p-3 outline-none">
            <Calendar>
              <header className="mb-2 flex items-center justify-between gap-2">
                <Button slot="previous" aria-label={copy.previous} className={navButton}>
                  <Icon icon={CaretLeftIcon} size="sm" weight="bold" />
                </Button>
                <Heading className="text-base font-semibold text-navy" />
                <Button slot="next" aria-label={copy.next} className={navButton}>
                  <Icon icon={CaretRightIcon} size="sm" weight="bold" />
                </Button>
              </header>
              <CalendarGrid className="border-separate border-spacing-0.5">
                {(date) => (
                  <CalendarCell
                    date={date}
                    className="grid size-11 cursor-pointer place-items-center rounded-button text-[15px] text-navy outline-none hover:bg-chip data-focus-visible:ring-2 data-focus-visible:ring-gold-text data-outside-month:invisible data-unavailable:text-line-draft data-selected:bg-navy data-selected:font-semibold data-selected:text-white data-disabled:cursor-default data-disabled:text-line-draft data-disabled:hover:bg-transparent"
                  />
                )}
              </CalendarGrid>
            </Calendar>
          </Dialog>
        </Popover>
      </AriaDatePicker>
    </I18nProvider>
  );
}
