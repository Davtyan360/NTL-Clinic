import hy from "./dictionaries/hy.json";
import ru from "./dictionaries/ru.json";
import en from "./dictionaries/en.json";

export const locales = ["hy", "ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "hy";

export type Dictionary = typeof en;
const dictionaries: Record<Locale, Dictionary> = { hy, ru, en };

export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);
export const getDictionary = (l: Locale): Dictionary => dictionaries[l];

/** BCP-47 tags used for hreflang and <html lang> */
export const hreflang: Record<Locale, string> = { hy: "hy-AM", ru: "ru-AM", en: "en" };
/** Open Graph locales */
export const ogLocale: Record<Locale, string> = { hy: "hy_AM", ru: "ru_RU", en: "en_US" };
export const langLabel: Record<Locale, string> = { hy: "ՀԱՅ", ru: "РУС", en: "ENG" };
export const langName: Record<Locale, string> = { hy: "Հայերեն", ru: "Русский", en: "English" };
