/**
 * The notification email for a new application: plain text plus a simple
 * HTML table. Every value is escaped; links are https only (the schema
 * checks that), so they are safe to make clickable.
 */
import { SHEET_HEADERS, type ApplicationRecord, type SheetHeader } from "@/lib/careers/record";

const LINK_HEADERS: ReadonlySet<SheetHeader> = new Set(["Résumé/CV", "Portfolio", "Introduction"]);

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** One line, at most 150 characters: header injection and long subjects are out. */
function oneLine(value: string, max = 150): string {
  const flat = value.replace(/[\r\n\t]+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

export type ApplicationEmail = { subject: string; text: string; html: string };

export function buildEmail(record: ApplicationRecord, savedToSheet: boolean): ApplicationEmail {
  const subject = oneLine(`New application: ${record.Position} (${record["Full name"]})`);
  const sheetNote = savedToSheet
    ? "This application was also added to the Applications sheet."
    : "This application could NOT be added to the Applications sheet. Please add it by hand.";

  const text = [
    ...SHEET_HEADERS.map((header) => `${header}: ${record[header] || "-"}`),
    "",
    sheetNote,
  ].join("\n");

  const rows = SHEET_HEADERS.map((header) => {
    const value = record[header];
    const cell = !value
      ? "-"
      : LINK_HEADERS.has(header)
        ? `<a href="${escapeHtml(value)}">${escapeHtml(value)}</a>`
        : escapeHtml(value).replace(/\n/g, "<br>");
    return `<tr><th align="left" valign="top" style="padding:6px 12px 6px 0;white-space:nowrap">${escapeHtml(header)}</th><td style="padding:6px 0">${cell}</td></tr>`;
  }).join("");

  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#0b1f3a"><h2 style="font-size:18px">${escapeHtml(subject)}</h2><table cellspacing="0" cellpadding="0">${rows}</table><p>${escapeHtml(sheetNote)}</p></div>`;

  return { subject, text, html };
}
