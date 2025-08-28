"use client";

import { dictionaries, type Dictionary, type Lang } from "@/lib/i18n";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type LanguageContextType = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  dict: Dictionary;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({
  children,
  defaultLang = "en",
  storageKey = "metareal-lang",
}: {
  children: React.ReactNode;
  defaultLang?: Lang;
  storageKey?: string;
}) {
  const [lang, setLang] = useState<Lang>(defaultLang);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey) as Lang | null;
      if (stored === "en" || stored === "ja") setLang(stored);
    } catch {}
  }, [storageKey]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, lang);
    } catch {}
  }, [lang, storageKey]);

  const dict = useMemo(() => dictionaries[lang], [lang]);

  const value: LanguageContextType = {
    lang,
    setLang,
    toggle: () => setLang((l) => (l === "en" ? "ja" : "en")),
    dict,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx)
    throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
};
