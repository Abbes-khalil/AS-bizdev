import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { ROUTE_IMAGES, articleImages } from "@/lib/seo/sitemapImages";
import { EDITORIAL_ARTICLES } from "@/lib/data/editorialArticles";
import { ORGANIZATION_ID, organisationJsonLd, websiteJsonLd } from "@/lib/seo/headTags";
import { SITE_URL } from "@/lib/constants/site";

const publicFile = (url) =>
  fileURLToPath(new URL(`../public${url.slice(SITE_URL.length)}`, import.meta.url));

const editorial = EDITORIAL_ARTICLES[0];

describe("sitemap images", () => {
  it("declares the home map and the six team portraits", () => {
    expect(ROUTE_IMAGES.home).toEqual([`${SITE_URL}/brand_assets/maps.webp`]);
    expect(ROUTE_IMAGES.about).toHaveLength(6);
  });

  it("only declares files that exist under public/", () => {
    const all = [
      ...Object.values(ROUTE_IMAGES).flat(),
      ...["fr", "en", "ar"].flatMap((lang) => articleImages(editorial, lang)),
    ];
    for (const url of all) {
      expect(url.startsWith(`${SITE_URL}/`)).toBe(true);
      expect(existsSync(publicFile(url)), url).toBe(true);
    }
  });

  it("keeps the rich article's photos and drops its logos and icons", () => {
    for (const lang of ["fr", "en", "ar"]) {
      const images = articleImages(editorial, lang);
      expect(images).toHaveLength(7);
      expect(images.some((u) => u.endsWith(".svg"))).toBe(false);
      expect(images.some((u) => u.includes("/pilotone/"))).toBe(false);
    }
  });

  it("skips a cover image hosted on another domain", () => {
    const row = { key: "post-linkedin", image: "https://media.licdn.com/x.jpg" };
    expect(articleImages(row, "fr")).toEqual([]);
    expect(articleImages({ ...row, image: `${SITE_URL}/news/a.webp` }, "fr")).toEqual([
      `${SITE_URL}/news/a.webp`,
    ]);
  });
});

describe("websiteJsonLd", () => {
  it("names the site per language and points at the organisation", () => {
    expect(websiteJsonLd("fr")).toMatchObject({
      "@type": "WebSite",
      name: "AS Biz Dev",
      url: `${SITE_URL}/`,
      inLanguage: "fr",
      publisher: { "@id": ORGANIZATION_ID },
    });
    expect(websiteJsonLd("en").url).toBe(`${SITE_URL}/en`);
    expect(websiteJsonLd("ar").url).toBe(`${SITE_URL}/ar`);
    expect(organisationJsonLd("fr")["@id"]).toBe(ORGANIZATION_ID);
  });
});
