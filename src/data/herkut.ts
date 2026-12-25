import { LANG_PREFIX, type Lang } from '../lang';

/**
 * laplandgifts.comin herkkusivu, joka on olemassa kaikilla 12 kielellä. Nimi on sama asia kuin sivun oma otsikko
 * (suomalaiset herkut, ei Lapin herkut), jotta linkki ei lupaa muuta kuin perillä on.
 */
export const HERKUT: Record<Lang, string> = {
  en: 'Finnish treats',
  fi: 'Suomalaiset herkut',
  de: 'Finnische Leckereien',
  ja: 'フィンランドのお菓子',
  es: 'Delicias finlandesas',
  'pt-BR': 'Delícias finlandesas',
  'zh-CN': '芬兰甜食与美食',
  ko: '핀란드 과자와 식품',
  fr: 'Gourmandises finlandaises',
  it: 'Dolci e sapori finlandesi',
  nl: 'Finse lekkernijen',
  sv: 'Finska godsaker',
};

export const herkkusivu = (lang: Lang): string =>
  `https://laplandgifts.com/${LANG_PREFIX[lang] ? `${LANG_PREFIX[lang]}/` : ''}treats/`;
