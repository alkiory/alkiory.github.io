import { slugifyHeading, uniqueSlug } from "../lib/slug.mjs";

/**
 * Astro does not add `id` attributes to Markdown headings, so the post
 * table of contents and deep links had nothing to target. This small
 * rehype plugin walks the H2/H3 nodes and assigns the same slug the TOC
 * helper computes from the raw Markdown.
 */
export function headingIds() {
  return (tree) => {
    const seen = new Map();

    const textOf = (node) => {
      if (node.type === "text") return node.value ?? "";
      if (node.children) return node.children.map(textOf).join("");
      return "";
    };

    const visit = (node) => {
      if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3")) {
        const text = textOf(node);
        node.properties = node.properties ?? {};
        node.properties.id = uniqueSlug(slugifyHeading(text), seen);
      }
      if (node.children) node.children.forEach(visit);
    };

    visit(tree);
  };
}
