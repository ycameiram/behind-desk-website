/**
 * Sitemap lastModified for a listing page: its own content date, or the
 * newest item's date when that is later (a new article updates the index).
 */
export function listingLastModified(ownDate: string, newestItem?: Date): string | Date {
  return newestItem && newestItem > new Date(ownDate) ? newestItem : ownDate;
}
