/** Rakennuksen jälkeinen tarkistus: jokainen 12 sivun × 12 kielen HTML on olemassa, sisältää tekstin ja oikeat metat. */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
const DIST = resolve('dist');
const meta = JSON.parse(readFileSync('scripts/prerender-meta.json', 'utf-8'));
const LANGS = ['en', 'fi', 'de', 'ja', 'es', 'pt-BR', 'zh-CN', 'ko', 'fr', 'it', 'nl', 'sv'];
const PFX = { en: '', fi: 'fi', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'br', 'zh-CN': 'cn', ko: 'kr', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv' };
const dec = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const problems = [];
let count = 0;
for (const [path, byLang] of Object.entries(meta)) {
  for (const l of LANGS) {
    const p = PFX[l];
    const base = path === '/' ? '' : path;
    const rel = p ? `${p}${base}/index.html` : base === '' ? 'index.html' : `${base.replace(/^\//, '')}/index.html`;
    const file = resolve(DIST, rel);
    if (!existsSync(file)) { problems.push(`puuttuu ${rel}`); continue; }
    count++;
    const html = readFileSync(file, 'utf-8');
    if (!html.includes('id="lv-prerender"')) problems.push(`${rel}: crawable-osa puuttuu`);
    if (!html.includes('<h1')) problems.push(`${rel}: h1 puuttuu`);
    const title = dec((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
    if (title !== byLang[l].title) problems.push(`${rel}: otsikko eroaa (${title.slice(0, 50)})`);
    const desc = dec((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
    if (desc !== byLang[l].description) problems.push(`${rel}: kuvaus eroaa (${desc.slice(0, 50)})`);
    for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      try {
        const j = JSON.parse(m[1]);
        if (/"@type"\s*:\s*"Store"/.test(JSON.stringify(j))) problems.push(`${rel}: Store-tyyppi JSON-LD:ssä`);
      } catch { problems.push(`${rel}: rikkinäinen JSON-LD`); }
    }
  }
}
if (!existsSync(resolve(DIST, '404.html'))) problems.push('404.html puuttuu');
const sm = readFileSync(resolve(DIST, 'sitemap.xml'), 'utf-8');
const locs = (sm.match(/<loc>/g) || []).length;
if (locs !== 180) problems.push(`sitemapissa ${locs} osoitetta, pitää olla 180`);
const assets = resolve(DIST, 'assets');
const cssFile = existsSync(assets) ? readdirSync(assets).find((f) => /^index-.*\.css$/.test(f)) : undefined;
const css = cssFile ? readFileSync(resolve(assets, cssFile), 'utf-8') : '';
if (/font-family:[^;}]*(Bebas Neue|DM Sans)/.test(css)) problems.push('vanha fontti (Bebas Neue tai DM Sans) CSS:ssä');
if (!css.includes('store-sivu')) problems.push('store-sivu-luokka puuttuu CSS:stä');
if (problems.length) { console.error(problems.slice(0, 30).join('\n')); console.error(`[tarkista-dist] ${problems.length} virhettä`); process.exit(1); }
console.log(`[tarkista-dist] OK: ${count} sivua, ${locs} sitemap-osoitetta`);
