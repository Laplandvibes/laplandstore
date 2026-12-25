// GENEROITU TIEDOSTO. Älä muokkaa käsin.
// Lähde: laplandgifts/src/data/boutiques.ts + locales/shopCopy.ts + scripts/putiikkipoikkeukset.mjs
// Generoi uudelleen: node scripts/generate-boutiques.mjs
import type { Lang } from '../lang'

export interface StoreBoutique {
  slug: string
  name: string
  town: TownId
  district?: string
  hasOnlineStore: boolean
  hasPhysicalStore: boolean
  /** Verkkokaupan omien ehtojen raja: 'fi' = vain Suomeen, 'fi-ask' = Suomeen, ulkomaille sopimalla. */
  shipsTo?: 'fi' | 'fi-ask'
}

export type TownId = "rovaniemi" | "inari" | "posio" | "yllas" | "saariselka" | "enontekio"

export const TOWN_IDS: TownId[] = ["rovaniemi", "inari", "posio", "yllas", "saariselka", "enontekio"]

/** Päivä, jona putiikkien tiedot luettiin niiden omilta sivuilta. */
export const LUETTU = "2026-12-24"

export const BOUTIQUES: StoreBoutique[] = [
  { slug: "lauri-handicrafts", name: "Lauri Handicrafts", town: "rovaniemi", hasOnlineStore: true, hasPhysicalStore: true },
  { slug: "marttiini", name: "Marttiini", town: "rovaniemi", hasOnlineStore: true, hasPhysicalStore: true },
  { slug: "pentik", name: "Pentik", town: "posio", hasOnlineStore: true, hasPhysicalStore: true },
  { slug: "duodji-shop", name: "Duodji Shop", town: "inari", district: "Sajos", hasOnlineStore: true, hasPhysicalStore: true },
  { slug: "samekki", name: "Samekki", town: "inari", hasOnlineStore: true, hasPhysicalStore: true },
  { slug: "piece-of-lapland", name: "Piece of Lapland", town: "rovaniemi", hasOnlineStore: true, hasPhysicalStore: true },
  { slug: "rovaniemi-souvenirs-shop", name: "Rovaniemi Souvenirs Shop", town: "rovaniemi", district: "Joulupukin Pajakylä", hasOnlineStore: true, hasPhysicalStore: true },
  { slug: "christmas-house-shop", name: "Christmas House Santa’s Gift Shop", town: "rovaniemi", district: "Joulupukin Pajakylä", hasOnlineStore: false, hasPhysicalStore: true },
  { slug: "korundi-shop", name: "Korundi Shop", town: "rovaniemi", hasOnlineStore: false, hasPhysicalStore: true },
  { slug: "siida-shop", name: "Siida Shop", town: "inari", district: "Saamelaismuseo Siida", hasOnlineStore: true, hasPhysicalStore: true, shipsTo: "fi" },
  { slug: "mailan-putiikki", name: "Mailan Putiikki", town: "yllas", district: "Äkäslompolo", hasOnlineStore: false, hasPhysicalStore: true },
  { slug: "kuukkeli-shop", name: "Kuukkeli Shop", town: "saariselka", hasOnlineStore: true, hasPhysicalStore: true },
  { slug: "mariellen-vaatehuone", name: "Mariellen Vaatehuone", town: "enontekio", hasOnlineStore: false, hasPhysicalStore: true },
  { slug: "lahjapuoti-tiinuska", name: "Lahjapuoti Tiinuska", town: "rovaniemi", hasOnlineStore: true, hasPhysicalStore: true, shipsTo: "fi-ask" },
]

export const TOWN_NAMES: Record<Lang, Record<TownId, string>> = {
  "en": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
  "fi": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
  "de": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
  "ja": { rovaniemi: "ロヴァニエミ", inari: "イナリ", posio: "ポシオ", yllas: "ユッラス", saariselka: "サーリセルカ", enontekio: "エノンテキオ" },
  "es": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
  "pt-BR": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
  "zh-CN": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
  "ko": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
  "fr": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
  "it": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
  "nl": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
  "sv": { rovaniemi: "Rovaniemi", inari: "Inari", posio: "Posio", yllas: "Ylläs", saariselka: "Saariselkä", enontekio: "Enontekiö" },
}

/** Giftsin kieliprefiksi: '' = englanti, muut esim. 'fi', 'br', 'cn', 'kr'. */
const GIFTS_PREFIX: Record<Lang, string> = {
  "en": "",
  "fi": "fi",
  "de": "de",
  "ja": "ja",
  "es": "es",
  "pt-BR": "br",
  "zh-CN": "cn",
  "ko": "kr",
  "fr": "fr",
  "it": "it",
  "nl": "nl",
  "sv": "sv",
}

/**
 * Linkki putiikin sivulle laplandgifts.comissa, samalla kielellä kuin storen
 * sivu. Uloslinkitys yrityksen omille sivuille tapahtuu giftsin puolella,
 * jolloin se on mitattavissa yhdessä paikassa.
 */
export function giftsBoutiqueUrl(slug: string, lang: Lang): string {
  const p = GIFTS_PREFIX[lang]
  return `https://laplandgifts.com${p ? '/' + p : ''}/boutique/${slug}`
}

export function giftsDirectoryUrl(lang: Lang): string {
  const p = GIFTS_PREFIX[lang]
  return `https://laplandgifts.com${p ? '/' + p : ''}/boutiques`
}
