/**
 * Etusivujen HTML samaksi kuin sivu: ajetaan heti esirenderöinnin jälkeen 12 kielelle.
 *
 *   1. Luvut ja lukupäivä: tekstien %kaikki%, %verkossa% ja %luettu% täytetään samalla funktiolla kuin selaimessa.
 *   2. Putiikkilista: sivulla näkyvät nimet ja paikkakunnat myös HTML:ään.
 *   3. Rakenteinen tieto: ItemList samoista putiikeista (Home.tsx kirjoittaa saman selaimessa).
 *
 * Pysäyttää rakennuksen, jos tekstilohkoa ei löydy. html-vastaa-sivua.mjs tarkistaa tuloksen.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { paikkateksti, putiikkilistaTieto, taytaLuvut } from '../src/data/putiikkilista.mjs'
import { KIELET, putiikkidata, tuoTs } from './lib/putiikkidata.mjs'

const SIVUSTO = 'https://laplandstore.fi'
const { BOUTIQUES, TOWN_NAMES, LUETTU } = await putiikkidata()
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

for (const [lang, etuliite, tunnus] of KIELET) {
  const tiedosto = resolve('dist', etuliite, 'index.html')
  const html = readFileSync(tiedosto, 'utf8')
  const alku = html.indexOf('<div id="lv-prerender"')
  const loppu = html.indexOf('<nav ', alku)
  const paa = html.indexOf('</head>')
  if (alku < 0 || loppu < 0 || paa < 0 || paa > alku) throw new Error(`[putiikit-html] ${tiedosto}: tekstilohkoa ei löydy`)
  if (html.includes('data-itemlist=')) throw new Error(`[putiikit-html] ${tiedosto}: lista on jo lisätty`)

  const { default: otsikot } = await tuoTs(`src/components/LocalShops.copy.${tunnus}.ts`)
  const rivit = BOUTIQUES.map((b) => `<li>${esc(`${b.name}, ${paikkateksti(b, TOWN_NAMES[lang])}`)}</li>`).join('')
  const lista =
    `<h2 style="font-size:1.25rem;margin:0 0 .6rem;font-weight:400">${esc(otsikot.heading)}</h2>` +
    `<ul id="lv-putiikit" style="font-size:.95rem;line-height:1.55;margin:0 0 3rem;padding:0 0 0 1.1rem;opacity:.8">${rivit}</ul>`
  const tieto = JSON.stringify(
    putiikkilistaTieto({ putiikit: BOUTIQUES, paikat: TOWN_NAMES[lang], osoite: `${SIVUSTO}/${etuliite ? `${etuliite}/` : ''}` }),
  ).replace(/</g, '\\u003c')

  writeFileSync(
    tiedosto,
    `${html.slice(0, paa)}<script type="application/ld+json" data-itemlist="home">${tieto}</script>\n  ${html.slice(paa, alku)}` +
      taytaLuvut(html.slice(alku, loppu), { putiikit: BOUTIQUES, luettu: LUETTU, lang }) +
      lista +
      html.slice(loppu),
    'utf8',
  )
}
console.log(`[putiikit-html] ${KIELET.length} etusivua: ${BOUTIQUES.length} putiikkia, tiedot luettu ${LUETTU}`)
