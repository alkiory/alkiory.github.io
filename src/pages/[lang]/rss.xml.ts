import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { entriesForLang } from "../../lib/content-helpers";
import { slugFromId } from "../../lib/routes-names";
import { getDictionary } from "../../lib/content";
import { LOCALES, toLocale } from "../../lib/i18n";

export function getStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET: APIRoute = async ({ params, site }) => {
  const lang = toLocale(params.lang);
  const dict = getDictionary(lang);
  const base = site ?? new URL("https://alkiory.com");

  const posts = entriesForLang(await getCollection("blog"), lang);
  const home = new URL(`/${lang}/blog/`, base).toString();

  const items = posts
    .map((post) => {
      const url = new URL(
        `/${lang}/blog/${slugFromId(post.id)}/`,
        base,
      ).toString();

      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${post.data.publishDate.toUTCString()}</pubDate>
      <description>${escapeXml(post.data.description)}</description>
      ${post.data.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join("\n      ")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(dict.blog.title)} — Alkiory</title>
    <link>${home}</link>
    <description>${escapeXml(dict.blog.description)}</description>
    <language>${lang}</language>
    <atom:link href="${new URL(`/${lang}/rss.xml`, base).toString()}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
