import { splitContentId, slugFromId } from "./routes-names";

type ArticleEntry = { id: string; data: { translationKey?: string | undefined } };

/**
 * Slug, translated twin and hreflang alternates for a blog post or a
 * project. Both detail pages build the same links, so this lives in one
 * place: the twin is matched by `translationKey` (the slug when absent).
 */
export function articleLinks(
  entries: ArticleEntry[],
  entry: ArticleEntry,
  lang: string,
  route: string,
) {
  const slug = slugFromId(entry.id);
  const key = entry.data.translationKey ?? slug;
  const twin = entries.find((item) => {
    const parts = splitContentId(item.id);
    return parts.lang !== lang && (item.data.translationKey ?? parts.slug) === key;
  });

  const alternates = [{ lang, href: `/${lang}${route}/${slug}/` }];
  if (twin) {
    const { lang: twinLang } = splitContentId(twin.id);
    alternates.push({
      lang: twinLang,
      href: `/${twinLang}${route}/${slugFromId(twin.id)}/`,
    });
  }

  return { slug, twin, alternates };
}
