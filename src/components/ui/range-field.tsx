import { Field } from "@/components/ui/field";

type RangeFieldProps = {
  id: string;
  label: string;
  hint?: string;
  min: number;
  max: number;
  value: number;
  /** The value in words, shown beside the slider and read out with it. */
  valueText: string;
  onChange: (value: number) => void;
  className?: string;
};

/** A slider for a small whole number, 44px tall, with its value beside it. */
export function RangeField({
  id,
  label,
  hint,
  min,
  max,
  value,
  valueText,
  onChange,
  className,
}: RangeFieldProps) {
  return (
    <Field id={id} label={label} hint={hint} className={className}>
      {(control) => (
        <div className="flex items-center gap-4.5">
          <input
            {...control}
            type="range"
            min={min}
            max={max}
            value={value}
            aria-valuetext={valueText}
            onChange={(event) => onChange(event.target.valueAsNumber)}
            className="m-0 h-11 min-w-0 flex-1 cursor-pointer accent-navy"
          />
          <span
            aria-hidden="true"
            className="w-26 flex-none font-semibold whitespace-nowrap text-navy tabular-nums"
          >
            {valueText}
          </span>
        </div>
      )}
    </Field>
  );
}
