import type { Lang } from '../lang';
import type { StoreBoutique, TownId } from './boutiques.generated';

type Paikat = Record<TownId, string>;

export function paivays(iso: string, lang: Lang): string;
export function taytaLuvut(teksti: string, tiedot: { putiikit: StoreBoutique[]; luettu: string; lang: Lang }): string;
export function paikkateksti(putiikki: StoreBoutique, paikat: Paikat): string;
export function putiikkilistaTieto(tiedot: { putiikit: StoreBoutique[]; paikat: Paikat; osoite: string }): object;
