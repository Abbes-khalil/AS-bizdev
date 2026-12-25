"use client";

import { createContext, useContext, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";

import { alternatesOf, DIR, langFromPath } from "@/lib/routes";

/**
 * The active language is derived from the URL prefix (`/en/…`, `/ar/…`),
 * never from client state: each language has its own indexable URLs, and a
 * shared link always opens in the language it was written in.
 *
 * `articleSlugs` comes from the server (RootDocument), so the article bodies
 * stay out of the client bundle.
 */
const LanguageContext = createContext({
  lang: "fr",
  alternates: { fr: "/", en: "/en", ar: "/ar" },
});

export function LanguageProvider({ articleSlugs, children }) {
  const pathname = usePathname();
  const lang = langFromPath(pathname);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = DIR[lang];
  }, [lang]);

  const value = useMemo(
    () => ({ lang, alternates: alternatesOf(pathname, lang, articleSlugs) }),
    [articleSlugs, lang, pathname],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
