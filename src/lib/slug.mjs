/**
 * Heading slug used for in-page anchors and the post table of contents.
 *
 * Mirrors the rules of the `github-slugger` package closely enough for
 * hand-written Markdown headings: lowercase, drop punctuation, spaces
 * to hyphens, keep letters and digits in any script. It lives in a
 * plain `.mjs` file so both the Astro rehype plugin and the TypeScript
 * TOC helper can import it without a build step.
 */
export function slugifyHeading(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[`*_~]/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Append `-2`, `-3`… when the same heading repeats in one document. */
export function uniqueSlug(base, seen) {
  const slug = base || "section";
  if (!seen.has(slug)) {
    seen.set(slug, 1);
    return slug;
  }
  let n = seen.get(slug) + 1;
  let candidate = `${slug}-${n}`;
  while (seen.has(candidate)) {
    n += 1;
    candidate = `${slug}-${n}`;
  }
  seen.set(slug, n);
  seen.set(candidate, 1);
  return candidate;
}
