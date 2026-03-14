"use client";

import React, { createContext, useContext, useCallback, useEffect, useSyncExternalStore } from "react";
import type { Locale } from "@/types";
import fr from "@/content/fr";
import ar from "@/content/ar";

const translations = { fr, ar } as const;

type Translations = typeof fr;

interface LanguageContextType {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType>({
  locale: "fr",
  t: fr,
  setLocale: () => {},
  dir: "ltr",
});

let listeners: Array<() => void> = [];
function emitLocaleChange() {
  listeners.forEach((l) => l());
}
function subscribeLocale(callback: () => void) {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter((l) => l !== callback);
  };
}
function getLocaleSnapshot(): Locale {
  const saved = localStorage.getItem("locale");
  if (saved === "fr" || saved === "ar") return saved;
  return "fr";
}
function getLocaleServerSnapshot(): Locale {
  return "fr";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribeLocale, getLocaleSnapshot, getLocaleServerSnapshot);

  const setLocale = useCallback((newLocale: Locale) => {
    localStorage.setItem("locale", newLocale);
    document.documentElement.lang = newLocale;
    document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr";
    emitLocaleChange();
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const dir = locale === "ar" ? "rtl" : "ltr";
  const t = translations[locale];

  return (
    <LanguageContext.Provider value={{ locale, t, setLocale, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
