/**
 * The shared name of an article's image, so it can travel from a card to the
 * article's hero and back. Takes a slug or the article's path.
 */
export function insightImageName(slugOrPath: string): string {
  return `insight-image-${slugOrPath.split("/").pop()}`;
}
