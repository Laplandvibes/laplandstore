import type { Lang } from '../lang';
import { BOUTIQUES, LUETTU } from '../data/boutiques.generated';
import { taytaLuvut } from '../data/putiikkilista.mjs';

/** Tekstin %kaikki%, %verkossa% ja %luettu% putiikkilistasta. Luku ei ole koskaan käännöksessä. */
export const luvuilla = (teksti: string, lang: Lang): string =>
  taytaLuvut(teksti, { putiikit: BOUTIQUES, luettu: LUETTU, lang });

/** Paikkakuntia, joilla listan putiikkeja on. */
export const PAIKKAKUNTIA = new Set(BOUTIQUES.map((b) => b.town)).size;
