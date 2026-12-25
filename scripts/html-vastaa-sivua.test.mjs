// node --test scripts/html-vastaa-sivua.test.mjs
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { puuttuvatVirkkeet, sivunTiedostot, tekstilohko, vieraatTiedostot } from './html-vastaa-sivua.mjs'
import { PAGE_META } from '../src/data/pageMeta.mjs'
import { paivays, putiikkilistaTieto, taytaLuvut } from '../src/data/putiikkilista.mjs'
import { osiolinkkienVirheet } from './lib/osiolinkit.mjs'
import { KIELET, putiikkidata } from './lib/putiikkidata.mjs'
import { EI_LISTALLA } from './putiikkipoikkeukset.mjs'

function sivusto(t, harvestFiles, koti = "import A from '../A'\nexport default A") {
  const juuri = mkdtempSync(join(tmpdir(), 'html-vastaa-'))
  t.after(() => rmSync(juuri, { recursive: true, force: true }))
  const kirjoita = (p, s) => { mkdirSync(dirname(join(juuri, p)), { recursive: true }); writeFileSync(join(juuri, p), s) }
  kirjoita('src/main.tsx', "const Koti = lazy(() => import('./pages/Koti'))")
  kirjoita('src/pages/Koti.tsx', koti)
  kirjoita('src/A.tsx', "import type { T } from './Poistettu'\n// import B from './Poistettu'\nexport default 1")
  kirjoita('src/Poistettu.tsx', 'export default 2')
  kirjoita('src/lib/osiot.ts', "export const OSIOT = ['putiikit'] as const\nexport const osioon = (o: string) => `#${o}`")
  kirjoita('scripts/routes.json', JSON.stringify([{ path: '/', harvestFiles }]))
  return juuri
}

test('sivun osan teksti saa mennä HTML:ään', (t) => {
  assert.deepEqual(vieraatTiedostot(sivusto(t, ['src/A.tsx'])), [])
})

test('sivulta poistetun osan teksti pysäyttää rakennuksen', (t) => {
  const virheet = vieraatTiedostot(sivusto(t, ['src/A.tsx', 'src/Poistettu.tsx']))
  assert.equal(virheet.length, 1)
  assert.match(virheet[0], /src\/Poistettu\.tsx ei ole osa sivua/)
})

test('osa kelpaa taas, kun se on takaisin sivulla', (t) => {
  const juuri = sivusto(t, ['src/Poistettu.tsx'], "import P from '../Poistettu'\nexport default P")
  assert.deepEqual(vieraatTiedostot(juuri), [])
})

test('tämän sivuston jokainen HTML:n tekstilähde on sivulla, poistettu ostoskoriosa ei', () => {
  const juuri = process.cwd()
  assert.deepEqual(vieraatTiedostot(juuri), [])
  assert.ok(![...sivunTiedostot(juuri)].some((f) => f.endsWith('ReadyBaskets.tsx')))
})

test('virke, jota selain ei saa, löytyy', () => {
  const palat = tekstilohko('<div id="lv-prerender" style=""><h1>Otsikko</h1><p>Sivulla &amp; HTML:ssä.</p><p>Vain HTML:ssä, <a href="/x">linkki tässä</a>.</p><nav aria-label="x"><ul><li>Valikko</li></ul></nav></div>')
  assert.deepEqual(palat, ['Otsikko', 'Sivulla & HTML:ssä.', 'Vain HTML:ssä,', 'linkki tässä'])
  assert.deepEqual(puuttuvatVirkkeet(palat, 'x="Otsikko",y="Sivulla & HTML:ssä.",z="linkki tässä"'), ['Vain HTML:ssä,'])
})

test('luvut ja päivä tulevat listasta kaikilla kielillä', async () => {
  const { BOUTIQUES, LUETTU, TOWN_NAMES } = await putiikkidata()
  const verkossa = BOUTIQUES.filter((b) => b.hasOnlineStore).length
  for (const [lang] of KIELET) {
    assert.equal(taytaLuvut('%kaikki%/%verkossa%', { putiikit: BOUTIQUES, luettu: LUETTU, lang }), `${BOUTIQUES.length}/${verkossa}`)
    assert.match(paivays(LUETTU, lang), /24.*2026|2026.*24/)
  }
  const tieto = putiikkilistaTieto({ putiikit: BOUTIQUES, paikat: TOWN_NAMES.fi, osoite: 'https://laplandstore.fi/fi/' })
  assert.equal(tieto.numberOfItems, BOUTIQUES.length)
  assert.deepEqual(tieto.itemListElement.map((e) => e.position), BOUTIQUES.map((_, i) => i + 1))
  assert.ok(BOUTIQUES.every((b) => !(b.slug in EI_LISTALLA) && b.hasPhysicalStore && (!b.shipsTo || b.hasOnlineStore)))
})

const linkkivirheet = (t, koti) => {
  const juuri = sivusto(t, ['src/A.tsx'], koti)
  return osiolinkkienVirheet(juuri, sivunTiedostot(juuri))
}

test('linkki sivulla olevaan osioon kelpaa', (t) => {
  assert.deepEqual(linkkivirheet(t, `import { osioon } from '../lib/osiot'
    <a href={osioon('putiikit')}>x</a>
    <a href="#putiikit" className="text-[#DB2777]" style={{ color: '#DB2777' }}>x</a>
    { href: etusivulla ? '#top' : '/fi/', label: 'x' }
    <a href="https://laplandvibes.com/#sovellus">x</a>
    <img alt={\`#\${nimi}\`} />
    // <a href="#herkut">poistettu</a>
    <section id="putiikit">`), [])
})

test('linkki osioon, jota sivulla ei ole, pysäyttää rakennuksen', (t) => {
  for (const linkki of ['<a href="#herkut">', "{ name: 'Suosittelemme', href: '/fi#suosittelemme' },", "to={etusivulla ? '#herkut' : '/'}"]) {
    const virheet = linkkivirheet(t, `<section id="putiikit">\n${linkki}`)
    assert.equal(virheet.length, 1, linkki)
    assert.match(virheet[0], /^src\/pages\/Koti\.tsx:2: linkki #(herkut|suosittelemme) ei osu/)
  }
})

test('poistettu osio, jota luettelo yhä käyttää, pysäyttää rakennuksen', (t) => {
  assert.deepEqual(linkkivirheet(t, "import { osioon } from '../lib/osiot'"), ['src/lib/osiot.ts: osiota #putiikit ei ole sivulla'])
})

test('linkkiä ei koota muuttujasta, koska kohdetta ei voi tarkistaa', (t) => {
  for (const rivi of ['const linkki = (a) => `#${a}`', 'href={`/${kieli}/#${avain}`}', "href={'#' + avain}"]) assert.match(linkkivirheet(t, `<section id="putiikit">\n${rivi}`)[0] ?? '', /kootaan muuttujasta/, rivi)
})

test('tämän sivuston jokainen sivun sisäinen linkki osuu osioon', () => {
  assert.deepEqual(osiolinkkienVirheet(process.cwd(), sivunTiedostot(process.cwd())), [])
})

test('index.html:n varaotsikot ovat samat kuin sivun otsikot', () => {
  const html = readFileSync('index.html', 'utf8')
  const vara = JSON.parse(html.match(/var T = (\{.*?\});/)[1])
  for (const [lang] of KIELET) assert.equal(vara[{ ko: 'kr' }[lang] ?? lang.toLowerCase()], PAGE_META['/'][lang].title, lang)
  assert.equal(html.match(/<title>([^<]*)<\/title>/)[1], PAGE_META['/'].fi.title)
})
