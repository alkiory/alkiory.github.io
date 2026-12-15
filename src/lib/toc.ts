import { slugifyHeading, uniqueSlug } from "./slug.mjs";

export type TocItem = { id: string; text: string; depth: 2 | 3 };

/**
 * Build a table of contents from the raw Markdown body. Runs at build
 * time and uses the same slugger as the `heading-ids` rehype plugin, so
 * the anchors always match the rendered headings.
 */
export function tocFromMarkdown(markdown: string): TocItem[] {
  const seen = new Map<string, number>();
  const items: TocItem[] = [];
  let fence: string | null = null;

  for (const line of markdown.split("\n")) {
    const fenceMatch = line.match(/^\s*(```+|~~~+)/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (fence === null) fence = marker;
      else if (fence === marker) fence = null;
      continue;
    }
    if (fence !== null) continue;

    const heading = line.match(/^(#{2,3})\s+(.+?)\s*$/);
    if (!heading) continue;

    const text = heading[2]
      .replace(/<[^>]+>/g, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[`*_]/g, "")
      .trim();
    if (!text) continue;

    items.push({
      id: uniqueSlug(slugifyHeading(text), seen),
      text,
      depth: heading[1].length === 2 ? 2 : 3,
    });
  }

  return items;
}
