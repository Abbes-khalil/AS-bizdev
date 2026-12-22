import { describe, expect, it } from "vitest";

import { EDITORIAL_ARTICLES } from "@/lib/data/editorialArticles";
import { RICH_ARTICLES } from "@/lib/data/richArticles";
import { SITE_URL } from "@/lib/constants/site";
import { articleUrl } from "@/lib/routes";

const LANGS = ["fr", "en", "ar"];

describe("rich articles", () => {
  it("exist in three languages for every editorial article, on the right URL", () => {
    for (const article of EDITORIAL_ARTICLES) {
      for (const lang of LANGS) {
        const rich = RICH_ARTICLES[article.key]?.[lang];
        expect(rich, `${article.key} ${lang}`).toBeTruthy();
        expect(rich.headline).toBe(article[lang].title);
        expect(rich.url).toBe(`${SITE_URL}${articleUrl(lang, article.slug[lang])}`);
        expect(rich.prompt).toContain(rich.url);
        expect(rich.html.match(/<h1>/g)).toHaveLength(1);
      }
    }
  });

  it("only link to anchors of the page and to articles that exist in that language", () => {
    const news = new Set(
      EDITORIAL_ARTICLES.flatMap((a) => LANGS.map((l) => articleUrl(l, a.slug[l]))),
    );
    for (const article of EDITORIAL_ARTICLES) {
      for (const lang of LANGS) {
        const { html } = RICH_ARTICLES[article.key][lang];
        for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
          if (href.startsWith("#")) expect(html).toContain(`id="${href.slice(1)}"`);
          if (/\/news\/./.test(href) && href.startsWith("/")) expect(news.has(href), href).toBe(true);
          if (href.startsWith("/")) {
            const prefix = /^\/(en|ar)(\/|$)/.exec(href)?.[1] ?? "fr";
            expect(prefix, href).toBe(lang);
          }
        }
      }
    }
  });
});
