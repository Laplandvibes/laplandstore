/** Validoi ja kirjoittaa scripts/prerender-meta.json: 12 sivua + 3 lakisivua, 12 kieltä. */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
const LANGS = ['en', 'fi', 'de', 'ja', 'es', 'pt-BR', 'zh-CN', 'ko', 'fr', 'it', 'nl', 'sv'];
const WIDE = [[0x1100,0x11ff],[0x2e80,0xa4cf],[0xa960,0xa97f],[0xac00,0xd7ff],[0xf900,0xfaff],[0xfe30,0xfe4f],[0xff00,0xff60],[0xffe0,0xffe6]];
const isWide = (ch) => { const cp = ch.codePointAt(0); return WIDE.some(([a,b]) => cp >= a && cp <= b); };
const width = (s) => [...s].reduce((n, ch) => n + (isWide(ch) ? 2 : 1), 0);
const data = JSON.parse(readFileSync(resolve(DIR, 'sisalto/laplandstore.json'), 'utf-8'));
const laki = JSON.parse(readFileSync(resolve(DIR, 'sisalto/laki-meta.json'), 'utf-8'));
const routes = JSON.parse(readFileSync(resolve(DIR, 'routes.json'), 'utf-8'));
const meta = {};
const problems = [];
for (const r of routes) {
  if (laki[r.path] && r.path !== '/') { meta[r.path] = laki[r.path]; }
  else {
    const page = Object.values(data).find((p) => p.path === r.path);
    if (!page) { problems.push(`${r.path}: sivua ei löydy sisalto/laplandstore.json:sta`); continue; }
    meta[r.path] = {};
    for (const l of LANGS) {
      const t = page.langs[l];
      if (!t) { problems.push(`${l} ${r.path}: käännös puuttuu`); continue; }
      meta[r.path][l] = { title: t.title, description: t.kuvaus };
    }
  }
  for (const l of LANGS) {
    const m = meta[r.path]?.[l];
    if (!m || !m.title || !m.description) { problems.push(`${l} ${r.path}: otsikko tai kuvaus puuttuu`); continue; }
    const d = m.description.replace(/\s+/g, ' ').trim();
    const w = width(d);
    if (d.length > 160 || w > 200 || (d.length < 70 && w < 100)) problems.push(`${l} ${r.path}: kuvauksen pituus ${d.length}/${w}: ${d}`);
  }
}
writeFileSync(resolve(DIR, 'prerender-meta.json'), JSON.stringify(meta, null, 2) + '\n', 'utf-8');
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`[meta] OK: ${Object.keys(meta).length} reittiä × ${LANGS.length} kieltä`);
