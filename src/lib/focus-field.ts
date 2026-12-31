/** Focuses a field by id, or the first control inside it (for pickers). */
export function focusField(id: string): void {
  const element = document.getElementById(id);
  if (!element) return;
  const target = element.matches("input, textarea, button")
    ? element
    : element.querySelector<HTMLElement>(
        "input:not([type=hidden]):not([tabindex='-1']), textarea, button, [role=spinbutton]",
      );
  target?.focus();
}
