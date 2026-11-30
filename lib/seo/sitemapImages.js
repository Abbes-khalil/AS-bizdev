import { ASSET, HOME_MAP } from "@/lib/siteData";
import { TEAM_PHOTOS } from "@/lib/data/team";
import { RICH_ARTICLES } from "@/lib/data/richArticles";
import { SITE_URL } from "@/lib/constants/site";

/**
 * Content images declared in sitemap.xml (`<image:image>`), one list per
 * page. Every list is read from the same module the page renders from, so
 * the sitemap cannot drift from what the page shows. Logos, flags, icons and
 * decoration are left out on purpose: only the pictures that carry the page.
 *
 * Google only uses an image hosted on another domain when that domain is
 * also verified in Search Console
 * (https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps),
 * so only images served from this site are declared — LinkedIn's CDN images
 * on ingested articles are skipped.
 */

const absolute = (path) => `${SITE_URL}${path}`;

/** Images displayed by the static pages, by `ROUTES` key (same for all three languages). */
export const ROUTE_IMAGES = {
  home: [absolute(`${ASSET}${HOME_MAP}`)],
  about: Object.values(TEAM_PHOTOS).map((photo) => absolute(`${ASSET}${photo}`)),
};

/** Folders holding logos (PilotOne credit, partners, flags), never content. */
const LOGO_PATHS = ["/pilotone/", "/brand_assets/partenaires/", "/brand_assets/flags/"];

/** A raster picture served by this site that is not a logo or an icon. */
const isContentPhoto = (src) =>
  src.startsWith("/") &&
  !src.startsWith("//") &&
  /\.(webp|jpe?g|png|avif)$/i.test(src) &&
  !LOGO_PATHS.some((dir) => src.startsWith(dir));

/** Local paths of a site-hosted image URL, or null for another domain. */
const localPath = (src) => {
  if (!src) return null;
  if (src.startsWith(SITE_URL)) return src.slice(SITE_URL.length) || null;
  return src.startsWith("/") && !src.startsWith("//") ? src : null;
};

/**
 * Images shown by one language version of an article: the `<img>` tags of
 * its rich layout (`lib/data/richArticles.js`) when it has one, otherwise the
 * article's own cover image (`ArticleContent.jsx`) when it lives on this site.
 * @param {import("@/lib/data/articles").Article} article
 * @param {"fr" | "en" | "ar"} lang
 * @returns {string[]} absolute URLs, deduplicated, in page order
 */
export const articleImages = (article, lang) => {
  const rich = RICH_ARTICLES[article.key]?.[lang];
  const sources = rich
    ? [...rich.html.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/g)].map((m) => m[1])
    : [localPath(article.image)];

  return [...new Set(sources.filter((src) => src && isContentPhoto(src)))].map(absolute);
};
