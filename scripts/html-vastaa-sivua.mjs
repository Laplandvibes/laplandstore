/**
 * Portti: hakukoneelle annettu HTML ja sivu näyttävät saman tekstin. Ajetaan rakennuksen viimeisenä askeleena.
 *
 *   1. routes.jsonin harvestFiles-tiedostot ovat osa sivua, eli niihin pääsee tuontien kautta tiedostosta src/main.tsx.
 *      Sivulta poistetun osan teksti ei siis pääse HTML:ään, vaikka tiedosto jäisi levylle.
 *   2. Jokainen HTML:n virke on myös selaimelle lähtevässä JavaScriptissä.
 *   3. Etusivun putiikkilista ja ItemList vastaavat dataa, muilla sivuilla listaa ei ole, ja luvut on täytetty.
 *   4. Sivusto ei esitä itseään kauppana (Store), eivätkä listalta poistetut putiikit näy missään tiedostossa.
 *   5. Jokainen sivun sisäinen linkki (#osio) osuu osioon, joka on sivulla (scripts/lib/osiolinkit.mjs).
 *
 * Testi: node --test scripts/html-vastaa-sivua.test.mjs
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { paikkateksti, taytaLuvut } from '../src/data/putiikkilista.mjs'
import { osiolinkkienVirheet } from './lib/osiolinkit.mjs'
import { KIELET, putiikkidata } from './lib/putiikkidata.mjs'
import { EI_LISTALLA } from './putiikkipoikkeukset.mjs'

const lue = (p) => readFileSync(p, 'utf8')
const tasoita = (s) => s.replace(/\s+/g, ' ').trim()
const purkaaHtml = (s) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const purkaaJs = (s) =>
  s.replace(/\\u\{([0-9a-f]+)\}|\\u([0-9a-f]{4})|\\x([0-9a-f]{2})/gi, (_, a, b, c) => String.fromCodePoint(parseInt(a || b || c, 16)))
    .replace(/\\[ntr]/g, ' ').replace(/\\(['"`\\/$])/g, '$1')

/** Tiedostot, joihin sivu pääsee tuontien kautta (myös import() ja export … from, ei pelkkiä tyyppituonteja). */
export function sivunTiedostot(juuri, alku = 'src/main.tsx') {
  const loydetyt = new Set()
  const jono = [resolve(juuri, alku)]
  while (jono.length) {
    const tiedosto = jono.pop()
    if (loydetyt.has(tiedosto)) continue
    loydetyt.add(tiedosto)
    const lahde = lue(tiedosto).replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/^\s*\/\/.*$/gm, ' ').replace(/\b(?:import|export)\s+type\b[^;]*?from\s*['"][^'"]+['"]/g, ' ')
    for (const m of lahde.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)['"](\.{1,2}\/[^'"]+)['"]/g)) {
      const polku = resolve(dirname(tiedosto), m[1])
      const osuma = ['', '.tsx', '.ts', '.mjs', '.js', '/index.tsx', '/index.ts'].map((p) => polku + p).find((p) => existsSync(p) && statSync(p).isFile())
      if (osuma && /\.(tsx?|m?js)$/.test(osuma)) jono.push(osuma)
    }
  }
  return loydetyt
}

/** harvestFiles-merkinnät, jotka eivät ole osa sivua. */
export function vieraatTiedostot(juuri) {
  const omat = sivunTiedostot(juuri)
  const virheet = []
  for (const reitti of JSON.parse(lue(resolve(juuri, 'scripts/routes.json')))) {
    for (const malli of reitti.harvestFiles ?? []) {
      const tiedostot = malli.includes('{lang}') ? KIELET.map(([, , tunnus]) => malli.replace('{lang}', tunnus)) : [malli]
      for (const t of tiedostot) if (!omat.has(resolve(juuri, t))) virheet.push(`${reitti.path}: ${t} ei ole osa sivua, mutta sen teksti menisi HTML:ään`)
    }
  }
  return virheet
}

/** HTML:n tekstilohkon palat: { tagi, palat } ilman linkkiluetteloita. */
export function tekstilohko(html) {
  const alku = html.indexOf('<div id="lv-prerender"')
  if (alku < 0) return null
  const loppu = html.indexOf('<nav ', alku)
  const runko = html.slice(alku, loppu < 0 ? undefined : loppu).replace(/<ul id="lv-putiikit"[\s\S]*?<\/ul>/, '')
  return [...runko.matchAll(/<(h1|h2|p|li)\b[^>]*>([\s\S]*?)<\/\1>/g)].flatMap((m) => m[2].split(/<[^>]+>/)).map((s) => tasoita(purkaaHtml(s))).filter((s) => s.length > 3)
}

/** Virkkeet, joita selaimelle lähtevässä JavaScriptissä ei ole. */
export const puuttuvatVirkkeet = (palat, js) => palat.filter((p) => !js.includes(p))

const kaikkiTiedostot = (k) => readdirSync(k, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? kaikkiTiedostot(join(k, e.name)) : [join(k, e.name)]))
const tyypit = (x) => (Array.isArray(x) ? x.flatMap(tyypit) : x && typeof x === 'object' ? [].concat(x['@type'] ?? [], Object.values(x).flatMap(tyypit)) : [])

export async function tarkista(juuri) {
  const virheet = [...vieraatTiedostot(juuri), ...osiolinkkienVirheet(juuri, sivunTiedostot(juuri))]
  const { BOUTIQUES, TOWN_NAMES, LUETTU } = await putiikkidata(juuri)
  const dist = resolve(juuri, 'dist')
  const tiedostot = kaikkiTiedostot(dist)
  const js = tasoita(purkaaJs(tiedostot.filter((t) => /[\\/]assets[\\/].*\.js$/.test(t)).map(lue).join('\n')))
  const reitit = JSON.parse(lue(resolve(juuri, 'scripts/routes.json')))
  let sivuja = 0
  let virkkeita = 0
  for (const [lang, etuliite] of KIELET) {
    const jsKielella = tasoita(taytaLuvut(js, { putiikit: BOUTIQUES, luettu: LUETTU, lang }))
    for (const reitti of reitit) {
      const osoite = `/${[etuliite, reitti.path.slice(1)].filter(Boolean).join('/')}`
      const html = lue(join(dist, osoite, 'index.html'))
      const palat = tekstilohko(html)
      if (!palat?.length) { virheet.push(`${osoite}: tekstilohko puuttuu`); continue }
      sivuja++
      virkkeita += palat.length
      for (const p of puuttuvatVirkkeet(palat, jsKielella)) virheet.push(`${osoite}: HTML:ssä on teksti, jota sivulla ei ole: ${p.slice(0, 110)}`)
      if (/%(kaikki|verkossa|luettu)%/.test(html)) virheet.push(`${osoite}: luku tai päivä jäi täyttämättä`)
      const tiedot = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]))
      if (tyypit(tiedot).includes('Store')) virheet.push(`${osoite}: rakenteinen tieto väittää sivustoa kaupaksi (Store)`)
      const listat = tiedot.filter((t) => t['@type'] === 'ItemList')
      if (reitti.path !== '/') { if (listat.length) virheet.push(`${osoite}: putiikkilista kuuluu vain etusivulle`); continue }
      const nimet = BOUTIQUES.map((b) => b.name)
      if (listat.length !== 1 || listat[0].numberOfItems !== nimet.length || JSON.stringify(listat[0].itemListElement.map((e) => e.item.name)) !== JSON.stringify(nimet)) virheet.push(`${osoite}: ItemList ei vastaa putiikkilistaa`)
      const rivit = [...(html.match(/<ul id="lv-putiikit"[\s\S]*?<\/ul>/)?.[0] ?? '').matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => purkaaHtml(m[1]))
      if (JSON.stringify(rivit) !== JSON.stringify(BOUTIQUES.map((b) => `${b.name}, ${paikkateksti(b, TOWN_NAMES[lang])}`))) virheet.push(`${osoite}: HTML:n putiikkilista ei vastaa sivua`)
    }
  }
  for (const t of tiedostot.filter((x) => /\.(html|js|txt|xml|json|webmanifest)$/.test(x))) {
    const sisalto = purkaaHtml(lue(t))
    for (const [tunnus, nimi] of Object.entries(EI_LISTALLA)) if (sisalto.includes(nimi) || sisalto.includes(tunnus)) virheet.push(`${relative(dist, t)}: listalta poistettu putiikki ${nimi}`)
  }
  return { virheet, sivuja, virkkeita, putiikkeja: BOUTIQUES.length }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { virheet, sivuja, virkkeita, putiikkeja } = await tarkista(process.cwd())
  if (virheet.length) {
    console.error(`[html-vastaa-sivua] ${virheet.length} virhettä:`)
    for (const v of virheet.slice(0, 40)) console.error(`  - ${v}`)
    process.exit(1)
  }
  console.log(`[html-vastaa-sivua] OK: ${sivuja} sivua, ${virkkeita} tekstiä samat HTML:ssä ja selaimessa, ${putiikkeja} putiikkia`)
}
