import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const WT = process.cwd();
const data = JSON.parse(readFileSync(resolve(WT, 'scripts/sisalto/laplandstore.json'), 'utf-8'));
const LANGS = ['en', 'fi', 'de', 'ja', 'es', 'pt-BR', 'zh-CN', 'ko', 'fr', 'it', 'nl', 'sv'];
const PFX = { en: '', fi: '/fi', de: '/de', ja: '/ja', es: '/es', 'pt-BR': '/br', 'zh-CN': '/cn', ko: '/kr', fr: '/fr', it: '/it', nl: '/nl', sv: '/sv' };
const CJK = new Set(['ja', 'zh-CN', 'ko']);

test('12 sivua ja 12 kieltä, jokaisella otsikko, kuvaus, H1 ja johdanto', () => {
  assert.equal(Object.keys(data).length, 12);
  for (const [key, p] of Object.entries(data)) {
    assert.equal(Object.keys(p.langs).length, 12, key);
    for (const l of LANGS) {
      const t = p.langs[l];
      assert.ok(t.title && t.kuvaus && t.h1 && t.johdanto, `${key}/${l}`);
      assert.ok(t.osiot.length >= 3, `${key}/${l} osioita`);
      if (!CJK.has(l)) {
        assert.ok(t.title.length <= 65, `${key}/${l} title ${t.title.length}: ${t.title}`);
        assert.ok(t.kuvaus.length >= 60 && t.kuvaus.length <= 170, `${key}/${l} kuvaus ${t.kuvaus.length}`);
      }
    }
  }
});

test('title ja kuvaus ovat uniikkeja saman kielen sisällä', () => {
  for (const l of LANGS) {
    const titles = Object.values(data).map((p) => p.langs[l].title);
    const descs = Object.values(data).map((p) => p.langs[l].kuvaus);
    assert.equal(new Set(titles).size, 12, `${l} titles`);
    assert.equal(new Set(descs).size, 12, `${l} descs`);
  }
});

test('sivujen sisäiset linkit osoittavat olemassa oleville sivuille', () => {
  const valid = new Set();
  for (const p of Object.values(data)) {
    for (const l of LANGS) valid.add(`${PFX[l]}${p.path}`.replace(/\/+$/, '') || '/');
  }
  for (const slug of ['privacy', 'terms', 'cookie-policy']) for (const l of LANGS) valid.add((`${PFX[l]}/${slug}`).replace(/\/+$/, ''));
  const walk = (v, fn) => typeof v === 'string' ? fn(v) : Array.isArray(v) ? v.forEach((x) => walk(x, fn)) : v && typeof v === 'object' ? Object.values(v).forEach((x) => walk(x, fn)) : null;
  for (const [key, p] of Object.entries(data)) {
    for (const l of LANGS) {
      walk(p.langs[l], (s) => {
        for (const m of s.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
          const url = m[2];
          assert.ok(!/laplandtours\.online|laplandhoteldeals\.com|go\.laplandvibes\.com/.test(url), `${key}/${l}: suljettu osoite ${url}`);
          if (url.startsWith('/')) {
            const base = url.split('#')[0].replace(/\/+$/, '') || '/';
            assert.ok(valid.has(base), `${key}/${l}: kuollut linkki ${url}`);
          }
        }
      });
    }
  }
});

test('kielletyt vanhat väitteet eivät palaa', () => {
  const bad = /ready[- ]made basket|valmis ostoskori|valmiit korit|four baskets straight|straight into the shop|SHOPPI Craft|Lappi Shop Levi|Tankavaaran Kultakyl|Utsjoki Handicraft|independently verified, with sources|sources on file|learned the craft from their grandparents|oppi taidon isovanhemm|comes from a real Lapland maker|verifioitua putiikkia/i;
  const s = JSON.stringify(data) + readFileSync(resolve(WT, 'src/components/Newsletter.tsx'), 'utf-8');
  assert.ok(!bad.test(s));
});

test('kaikki sivujen kuvat löytyvät public-kansiosta', () => {
  for (const [key, p] of Object.entries(data)) {
    for (const path of [p.hero.src, p.hero.mob, ...p.inline.flatMap((i) => [i.src, i.mob]), ...Object.values(p.cardImgs).map((c) => c.src)]) {
      assert.ok(existsSync(resolve(WT, 'public' + path)), `${key}: kuva puuttuu ${path}`);
    }
  }
});

test('lakisivujen meta on 12 kielellä', () => {
  const m = JSON.parse(readFileSync(resolve(WT, 'scripts/sisalto/laki-meta.json'), 'utf-8'));
  for (const path of ['/privacy', '/terms', '/cookie-policy']) {
    for (const l of LANGS) assert.ok(m[path][l].title && m[path][l].description, `${path}/${l}`);
  }
});
