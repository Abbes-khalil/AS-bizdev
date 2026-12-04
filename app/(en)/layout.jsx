import RootDocument from "@/components/layout/RootDocument";
import { ROOT_METADATA, ROOT_VIEWPORT } from "@/lib/seo/rootMetadata";

export const metadata = ROOT_METADATA;
export const viewport = ROOT_VIEWPORT;

/** Root layout of the "en" pages: the server writes `<html lang="en">`. */
export default function RootLayout({ children }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
