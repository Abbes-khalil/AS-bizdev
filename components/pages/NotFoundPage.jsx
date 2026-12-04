import NotFoundContent from "@/components/pages/NotFoundContent";
import { organisationJsonLd } from "@/lib/seo/headTags";
import { SEO_META } from "@/lib/seo/metadata";

/**
 * The 404 page of one language tree. Each root layout (`app/(fr)`,
 * `app/(en)`, `app/(ar)`) has its own `not-found.jsx` built from this, so an
 * unknown `/en/...` or `/ar/...` address is answered in its own language,
 * inside a document whose `<html lang dir>` is right.
 */
export const notFoundMetadata = (lang) => ({
  title: SEO_META.notFound[lang].title,
  description: SEO_META.notFound[lang].description,
  robots: { index: false, follow: true },
});

export default function NotFoundPage({ lang }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organisationJsonLd(lang)),
        }}
      />
      <NotFoundContent />
    </>
  );
}
