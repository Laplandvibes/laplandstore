/**
 * Putiikkilistan luvut, lukupäivä ja rakenteinen tieto. Yksi lähde kahdelle: sivu (React) ja esirenderöity
 * HTML (scripts/putiikit-html.mjs) kutsuvat samoja funktioita, joten molemmissa on sama teksti.
 *
 * Teksteissä käytettävät merkit:
 *   %kaikki%    putiikkeja listalla
 *   %verkossa%  niistä oman verkkokaupan pitäviä
 *   %luettu%    päivä, jona tiedot luettiin putiikkien omilta sivuilta, sivun kielellä
 *
 * Tavallinen ESM (.mjs), jotta rakennusskripti voi tuoda sen Nodessa. Tyypit: putiikkilista.d.mts.
 */
const PAIVAYSKIELI = {
  en: 'en-GB', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR',
  'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};

/** '2026-12-24' sivun kielellä, esim. '24. joulukuuta 2026'. Päiväys pysyy yhdellä rivillä. */
export function paivays(iso, lang) {
  return new Intl.DateTimeFormat(PAIVAYSKIELI[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${iso}T00:00:00Z`))
    .replaceAll(' ', '\u00a0');
}

/** Täyttää tekstin merkit listan luvuilla ja lukupäivällä. */
export function taytaLuvut(teksti, { putiikit, luettu, lang }) {
  return teksti
    .replaceAll('%kaikki%', String(putiikit.length))
    .replaceAll('%verkossa%', String(putiikit.filter((p) => p.hasOnlineStore).length))
    .replaceAll('%luettu%', paivays(luettu, lang));
}

/** Sivulla näkyvä paikka, esim. 'Inari, Sajos'. */
export function paikkateksti(putiikki, paikat) {
  return paikat[putiikki.town] + (putiikki.district ? `, ${putiikki.district}` : '');
}

/** Schema.org ItemList: vain se, mikä sivulla näkyy (nimi ja paikkakunta). */
export function putiikkilistaTieto({ putiikit, paikat, osoite }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${osoite}#putiikit`,
    numberOfItems: putiikit.length,
    itemListElement: putiikit.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'LocalBusiness',
        name: p.name,
        address: { '@type': 'PostalAddress', addressLocality: paikat[p.town], addressCountry: 'FI' },
      },
    })),
  };
}
