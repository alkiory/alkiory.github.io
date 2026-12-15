/** URL-safe tag slug shared by the index, post rail and tag hubs. */
export function tagSlug(tag: string): string {
  return tag
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Count tags for one locale, newest-post-first order preserved. Returns
 * the canonical label (as written in frontmatter) plus its slug.
 */
export function tagCounts(tags: readonly (readonly string[])[]): {
  label: string;
  slug: string;
  count: number;
}[] {
  const bySlug = new Map<string, { label: string; slug: string; count: number }>();
  for (const list of tags) {
    for (const label of list) {
      const slug = tagSlug(label);
      if (!slug) continue;
      const current = bySlug.get(slug);
      if (current) current.count += 1;
      else bySlug.set(slug, { label, slug, count: 1 });
    }
  }
  return [...bySlug.values()].sort(
    (a, b) => b.count - a.count || a.label.localeCompare(b.label, "en"),
  );
}
