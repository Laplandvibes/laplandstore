/**
 * Storen omat poikkeukset laplandgiftsin putiikkilistaan. Käyttäjät: generate-boutiques.mjs ja html-vastaa-sivua.mjs.
 * Kun muutat tätä, aja node scripts/generate-boutiques.mjs.
 */

/** Päivä, jona listan putiikkien tiedot luettiin niiden omilta sivuilta. */
export const LUETTU = '2026-12-24'

/** Putiikit, joita store ei listaa (tunnus ja nimi). Rakennus pysähtyy, jos jokin näistä päätyy sivulle. */
export const EI_LISTALLA = {
  'shoppi-craft-design': 'SHOPPI Craft & Design',
  'lappi-shop-levi': 'Lappi Shop Levi',
  'tankavaaran-kultakyla': 'Tankavaaran Kultakylä',
  'utsjoki-handicraft': 'Utsjoki Handicraft',
}

/**
 * Liikkeen omalta sivulta luettu tieto, joka poikkeaa laplandgiftsin listasta tai puuttuu siitä.
 * shipsTo vain, kun verkkokaupan omat ehdot rajaavat toimituksen: 'fi' = vain Suomeen,
 * 'fi-ask' = Suomeen, ulkomaille erikseen sopimalla.
 */
export const TARKENNUKSET = {
  // Nimi christmashousesanta.fi:n mukaan. Christmas House Shop on Pajakylän toinen liike.
  'christmas-house-shop': { name: 'Christmas House Santa’s Gift Shop' },
  // Verkkokauppa siida.fi/museokauppa. Toimitusehdot: tuotteita voi tilata vain Suomeen.
  'siida-shop': { hasOnlineStore: true, shipsTo: 'fi' },
  // Verkkokauppa kuukkeli.org, toimitus postitse.
  'kuukkeli-shop': { hasOnlineStore: true },
  // tiinuska.fi, toimitusehdot: vain Manner-Suomeen, erikseen sopimalla myös ulkomaille.
  'lahjapuoti-tiinuska': { shipsTo: 'fi-ask' },
}
