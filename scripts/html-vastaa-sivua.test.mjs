// node --test scripts/html-vastaa-sivua.test.mjs
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { puuttuvatVirkkeet, sivunTiedostot, tekstilohko, vieraatTiedostot } from './html-vastaa-sivua.mjs'
import { paivays, putiikkilistaTieto, taytaLuvut } from '../src/data/putiikkilista.mjs'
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
  assert.ok(BOUTIQUES.every((b) => !(b.slug in EI_LISTALLA) && b.hasPhysicalStore))
})
