import type { Lang } from '../i18n/useLang';

export const PREFIX: Record<Lang, string> = {
  en: '', fi: 'fi', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'br',
  'zh-CN': 'cn', ko: 'kr', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv',
};

/** Paikallinen polku: path alkaa aina kauttaviivalla. */
export function href(lang: Lang, path: string): string {
  const p = PREFIX[lang];
  if (!p) return path;
  if (path === '/') return `/${p}/`;
  return `/${p}${path}`;
}

export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(fi|de|ja|es|br|cn|kr|fr|it|nl|sv)(?=\/|$)/);
  const rest = m ? pathname.slice(m[0].length) : pathname;
  return rest === '' ? '/' : rest;
}
