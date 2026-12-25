import { LANG_PREFIX, type Lang } from '../lang';

/**
 * Etusivun osiot, joihin sivun omat linkit vievät. Linkki tehdään aina näillä kahdella funktiolla, joten poistettuun
 * osioon ei voi linkittää: tuntematon nimi ei käänny, ja rakennus tarkistaa, että jokainen osio on sivulla
 * (scripts/lib/osiolinkit.mjs).
 */
export const OSIOT = ['putiikit', 'tarina'] as const;
export type Osio = (typeof OSIOT)[number];

/** Linkki saman sivun osioon. */
export const osioon = (osio: Osio): string => `#${osio}`;

/** Linkki etusivun osioon miltä sivulta tahansa. Kauttaviiva ennen ristikkoa, koska /fi on 308-ohjaus. */
export const etusivunOsioon = (osio: Osio, lang: Lang): string =>
  `/${LANG_PREFIX[lang] ? `${LANG_PREFIX[lang]}/` : ''}#${osio}`;
