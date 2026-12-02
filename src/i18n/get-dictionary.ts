import type { Locale } from "@/i18n/config";
import type en from "@/i18n/dictionaries/en";

type DeepStringify<T> = T extends string
  ? string
  : T extends ReadonlyArray<infer U>
    ? DeepStringify<U>[]
    : T extends object
      ? { [K in keyof T]: DeepStringify<T[K]> }
      : T;

export type Dictionary = DeepStringify<typeof en>;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/i18n/dictionaries/en").then((module) => module.default),
  ar: () => import("@/i18n/dictionaries/ar").then((module) => module.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
