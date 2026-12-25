import { useEffect } from 'react';
import { useLang, type Lang } from '../i18n/useLang';
import { PREFIX } from './polku';

const SITE = 'https://laplandstore.fi';
const BCP47: Record<Lang, string> = {
  en: 'en-US', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR',
  'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};
const OG_LOCALE: Record<Lang, string> = {
  en: 'en_US', fi: 'fi_FI', de: 'de_DE', ja: 'ja_JP', es: 'es_ES', 'pt-BR': 'pt_BR',
  'zh-CN': 'zh_CN', ko: 'ko_KR', fr: 'fr_FR', it: 'it_IT', nl: 'nl_NL', sv: 'sv_SE',
};
export const KIELET: Lang[] = ['en', 'fi', 'de', 'ja', 'es', 'pt-BR', 'zh-CN', 'ko', 'fr', 'it', 'nl', 'sv'];

function siteUrl(lang: Lang, path: string): string {
  const p = PREFIX[lang];
  if (!p) return `${SITE}${path === '/' ? '/' : path}`;
  return `${SITE}/${p}${path === '/' ? '/' : path}`;
}

export function useSEO({ title, description, path, image }: { title: string; description: string; path: string; image?: string }) {
  const lang = useLang();
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = BCP47[lang];
    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:locale', OG_LOCALE[lang]);
    setMeta('property', 'og:url', siteUrl(lang, path));
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    const canonical = siteUrl(lang, path);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.setAttribute('href', canonical);

    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    for (const l of KIELET) {
      const a = document.createElement('link');
      a.rel = 'alternate';
      a.hreflang = l;
      a.href = siteUrl(l, path);
      a.setAttribute('data-seo-hreflang', 'true');
      document.head.appendChild(a);
    }
    const x = document.createElement('link');
    x.rel = 'alternate'; x.hreflang = 'x-default'; x.href = siteUrl('en', path);
    x.setAttribute('data-seo-hreflang', 'true');
    document.head.appendChild(x);

    if (image) {
      setMeta('property', 'og:image', image);
      setMeta('name', 'twitter:image', image);
    }
  }, [lang, title, description, path, image]);
  return lang;
}
