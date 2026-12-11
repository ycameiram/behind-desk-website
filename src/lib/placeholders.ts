/**
 * Bracketed [placeholders] live in src/config/site.ts until the founders
 * provide the real values (docs/design/PLACEHOLDERS.md). The live site never
 * shows brackets: production drops the row, development keeps it with a
 * visible "placeholder" marker.
 */

export function isPlaceholder(value: string): boolean {
  return value.includes("[");
}

/**
 * Resolve rows whose value may still be a placeholder: production (dev =
 * false) drops them; development keeps them, flagged so the pattern can
 * render its dev-only marker.
 */
export function resolvePlaceholders<T>(
  rows: readonly T[],
  getValue: (row: T) => string,
  dev: boolean,
): (T & { placeholder: boolean })[] {
  return rows
    .filter((row) => dev || !isPlaceholder(getValue(row)))
    .map((row) => ({ ...row, placeholder: isPlaceholder(getValue(row)) }));
}
