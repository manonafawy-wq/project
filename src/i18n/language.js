import { dictionary } from "./dictionary.js";

const STORAGE_KEY = "yourguide-lang";

export function getInitialLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "ar" || saved === "en") return saved;
  return "ar";
}

export function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = dictionary[lang].meta.title;
  localStorage.setItem(STORAGE_KEY, lang);
}

export function t(lang, path) {
  const value = path.split(".").reduce((node, key) => node[key], dictionary[lang]);
  return value;
}
