"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { translations } from "@/lib/translations";

const STORAGE_KEY = "osaka-tours-lang";
const listeners = new Set();
let current = null;

// Saved choice first, then the browser's language, then English.
function readLang() {
  let saved = null;
  try {
    saved = window.localStorage.getItem(STORAGE_KEY);
  } catch {}
  const browser = (navigator.language || "en").slice(0, 2);
  return translations[saved] ? saved : translations[browser] ? browser : "en";
}

function getSnapshot() {
  if (current === null) current = readLang();
  return current;
}

function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function setLang(code) {
  current = code;
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {}
  listeners.forEach((l) => l());
}

const LanguageContext = createContext({ lang: "en", t: translations.en, setLang });

export function LanguageProvider({ children }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, () => "en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
