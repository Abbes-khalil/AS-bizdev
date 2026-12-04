import RootDocument from "@/components/layout/RootDocument";
import { ROOT_METADATA, ROOT_VIEWPORT } from "@/lib/seo/rootMetadata";

export const metadata = ROOT_METADATA;
export const viewport = ROOT_VIEWPORT;

/** Root layout of the "fr" pages: the server writes `<html lang="fr">`. */
export default function RootLayout({ children }) {
  return <RootDocument lang="fr">{children}</RootDocument>;
}
