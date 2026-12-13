import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/constants/site";

/**
 * Metadata shared by the three root layouts (`app/(fr)`, `app/(en)`,
 * `app/(ar)`). Each language has its own root layout so the server writes
 * the right `<html lang dir>`; what does not depend on the language lives
 * here, once.
 *
 * `metadataBase` is what lets every page's relative `openGraph.images`
 * (e.g. "/brand_assets/og-image.png") resolve to an absolute HTTPS URL in
 * the rendered <meta property="og:image"> tag — without it Next falls back
 * to the deploy's own origin (localhost in dev, the preview URL on Vercel
 * previews), which is wrong wherever the page is actually shared from.
 * Every page's own generateMetadata() already sets its own openGraph, so
 * this root-level one is the fallback for any route that doesn't (e.g. a
 * future page added without full metadata).
 */
export const ROOT_METADATA = {
  metadataBase: new URL(SITE_URL),
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "GbOxjBP_zEy5FRPMeQc77o8M_V7Wc8Qo8KabSY8TxKs",
    // ChatGPT business profile (requested by Stéphane Allain, 13/12/2026).
    other: {
      "business-profile-verification": "2RJw5O7CCoS7omO8OebAsbnd45dc8oimZrnAig8X1mE",
    },
  },
  openGraph: {
    siteName: SITE_NAME,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE],
  },
};

export const ROOT_VIEWPORT = {
  themeColor: "#D9342B",
};
