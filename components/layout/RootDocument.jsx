import "@/styles/globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import Layout from "@/components/layout/Layout";
import { EDITORIAL_ARTICLES } from "@/lib/data/editorialArticles";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { DIR } from "@/lib/routes";

/** Slugs of the site's own articles, for direct links in the language switcher. */
const ARTICLE_SLUGS = EDITORIAL_ARTICLES.map((article) => article.slug);

/**
 * Sets `<html lang dir>` from the address, during HTML parsing. Only the
 * site-wide 404 page needs it (see `langFromPath` below): every real page is
 * served with the right attributes by its own root layout.
 */
const LANG_FROM_PATH = `(function(){var p=location.pathname,l="fr";if(p==="/en"||p.indexOf("/en/")===0)l="en";else if(p==="/ar"||p.indexOf("/ar/")===0)l="ar";document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";})();`;

/**
 * The whole document, shared by the three root layouts. The language is a
 * prop, so the server writes `<html lang dir>` itself: crawlers, screen
 * readers and no-JavaScript clients get the right language and reading
 * direction from the first byte, on French, English and Arabic pages alike.
 *
 * Before this, one root layout served `lang="fr" dir="ltr"` on every page
 * and an inline script corrected it in the browser. A root layout cannot
 * read the request path, which is why each language now has its own
 * (`app/(fr)/layout.jsx`, `app/(en)/layout.jsx`, `app/(ar)/layout.jsx`).
 * Keep anything that must be on every page here, not in those three files.
 *
 * `langFromPath` is for `app/global-not-found.jsx` only: that page is one
 * static document for every unknown address, in any language tree, so it is
 * served in French and corrects itself in the browser before first paint.
 */
export default function RootDocument({ lang, langFromPath = false, children }) {
  return (
    <html lang={lang} dir={DIR[lang]} suppressHydrationWarning={langFromPath}>
      {langFromPath ? (
        <head>
          <script dangerouslySetInnerHTML={{ __html: LANG_FROM_PATH }} />
        </head>
      ) : null}
      <body>
        {/* Google Analytics 4 with a consent banner (fr/en/ar, follows the
            page's lang). Nothing is loaded before the visitor accepts. */}
        <script
          defer
          src="/analytics.js"
          data-ga4="G-3KLFRGSWGC"
          data-ahrefs="SvM1F42hztgErolfGp6PJQ"
          data-cookie-illustration="/brand_assets/cookie-consentement-asbizdev.webp"
          data-site-name="AS Biz Dev"
          data-privacy-href="/politiques-de-confidentialite"
          data-privacy-href-en="/en/privacy-policy"
          data-privacy-href-ar="/ar/privacy-policy"
        />
        <SpeedInsights />
        <Analytics />
        <noscript>
          <style>{`[data-scroll-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <LanguageProvider articleSlugs={ARTICLE_SLUGS}>
          <Layout>{children}</Layout>
        </LanguageProvider>
      </body>
    </html>
  );
}
