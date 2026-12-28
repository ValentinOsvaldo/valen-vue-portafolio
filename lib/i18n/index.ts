import { en } from "./en"
import { es } from "./es"

export type { Dictionary } from "./en"

const dictionaries = { en, es }

export type Locale = keyof typeof dictionaries
export const locales = Object.keys(dictionaries) as Locale[]
export const defaultLocale: Locale = "en"

export const hasLocale = (value: string): value is Locale => value in dictionaries
export const getDictionary = (locale: Locale) => dictionaries[locale]
