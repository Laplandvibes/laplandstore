/** Lisää FAQPage- ja ItemList-tiedot joka sivun HTML:ään (12 sivua × 12 kieltä). */
import { existsSync, readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const DIST = resolve('dist');
const data = JSON.parse(readFileSync('scripts/sisalto/laplandstore.json', 'utf-8'));
const LANGS = ['en', 'fi', 'de', 'ja', 'es', 'pt-BR', 'zh-CN', 'ko', 'fr', 'it', 'nl', 'sv'];
const PFX = { en: '', fi: 'fi', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'br', 'zh-CN': 'cn', ko: 'kr', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv' };
const PREFIX_LANG = Object.fromEntries(Object.entries(PFX).map(([l, p]) => [p, l]));
const SITE = 'https://laplandstore.fi';
const BCP = { en: 'en-US', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR', 'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE' };

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? files(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : []);
}
const byPath = Object.fromEntries(Object.values(data).map((p) => [p.path === '/' ? '/' : p.path.replace(/\/$/, ''), p]));
let added = 0;
for (const file of files(DIST)) {
  const rel = relative(DIST, file).split('\\').join('/');
  if (rel === '404.html') continue;
  const segs = rel.replace(/\/?index\.html$/, '').split('/').filter(Boolean);
  let lang = 'en';
  if (segs.length && segs[0] in PREFIX_LANG) { lang = PREFIX_LANG[segs.shift()]; }
  const logical = segs.length ? `/${segs.join('/')}` : '/';
  const page = byPath[logical];
  if (!page) continue;
  const t = page.langs[lang];
  let html = readFileSync(file, 'utf-8');
  html = html.replace(/<script[^>]*data-lv-sivu-ld[^>]*>[\s\S]*?<\/script>\s*/g, '');
  const ogAlt = (page.hero.alt[lang] || page.hero.alt.en || '') + ' #LAPLANDSTORE';
  const asetaTaiLisaa = (attr, key, sisalto) => {
    const re = new RegExp('(<meta\\s+' + attr + '="' + key + '"[^>]*content=")[^"]*(")', 'i');
    if (re.test(html)) html = html.replace(re, (m, a, b) => a + sisalto + b);
    else html = html.replace('</head>', `    <meta ${attr}="${key}" content="${sisalto}" />\n  </head>`);
  };
  asetaTaiLisaa('property', 'og:image:alt', ogAlt.replace(/"/g, '&quot;'));
  asetaTaiLisaa('name', 'twitter:image:alt', ogAlt.replace(/"/g, '&quot;'));
  const scripts = [];
  const prefix = PFX[lang] ? `/${PFX[lang]}` : '';
  const pageUrl = `${SITE}${prefix}${logical === '/' ? '/' : logical + '/'}`;
  const faq = (t.kysymykset ?? []).map((k) => ({ '@type': 'Question', name: k.kysymys, acceptedAnswer: { '@type': 'Answer', text: k.vastaus.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1') } }));
  if (faq.length) {
    scripts.push({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: BCP[lang], mainEntity: faq });
  }
  const places = t.osiot.flatMap((o) => (o.paikat ?? []).filter((p) => p.kortti).map((p) => ({ p, o })));
  if (places.length) {
    scripts.push({
      '@context': 'https://schema.org', '@type': 'ItemList', inLanguage: BCP[lang], name: t.h1,
      numberOfItems: places.length,
      itemListElement: places.map(({ p }, i) => ({
        '@type': 'ListItem', position: i + 1, name: p.h3,
        url: `${pageUrl}#${p.id}`,
      })),
    });
  }
  for (const s of scripts) {
    html = html.replace('</head>', `    <script type="application/ld+json" data-lv-sivu-ld="1">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>\n  </head>`);
  }
  writeFileSync(file, html);
  added++;
}
console.log(`[jsonld] lisätty ${added} sivulle`);
