import RootDocument from "@/components/layout/RootDocument";
import NotFoundPage, { notFoundMetadata } from "@/components/pages/NotFoundPage";
import { ROOT_METADATA, ROOT_VIEWPORT } from "@/lib/seo/rootMetadata";

/**
 * The 404 page for any address that matches no route, in any language tree.
 * With one root layout per language (`app/(fr)`, `app/(en)`, `app/(ar)`)
 * there is no single layout left to compose a site-wide 404 from: this is
 * the case Next's `global-not-found` exists for (`experimental.globalNotFound`
 * in next.config.mjs).
 *
 * It is one static document, so it is served in French; `langFromPath`
 * switches `<html lang dir>` and `NotFoundContent` its wording to English or
 * Arabic in the browser under `/en/...` and `/ar/...`, as the previous
 * `app/not-found.jsx` did. `notFound()` thrown inside a page still uses the
 * `not-found.jsx` of that page's language tree.
 */
export const metadata = { ...ROOT_METADATA, ...notFoundMetadata("fr") };
export const viewport = ROOT_VIEWPORT;

export default function GlobalNotFound() {
  return (
    <RootDocument lang="fr" langFromPath>
      <NotFoundPage lang="fr" />
    </RootDocument>
  );
}
