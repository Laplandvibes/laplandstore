/**
 * Sivun sisäiset linkit (#osio): jokainen osuu osioon, joka on sivulla.
 *
 *   1. Luettelon src/lib/osiot.ts jokainen osio on jossakin sivun tiedostossa muodossa id="osio".
 *   2. Suoraan kirjoitettu linkki (href="#x", href: '/fi/#x') osuu olemassa olevaan tunnukseen. #top on selaimen oma.
 *   3. Linkkiä ei koota muuttujasta muualla kuin osiot.ts:ssä, koska kohdetta ei silloin voi tarkistaa.
 *
 * Miksi: osiot #herkut ja #suosittelemme poistettiin sivulta 7.8.2026, mutta yläkuvan nappi, valikko, kysymykset,
 * alaosa ja virhesivu linkittivät niihin yli neljä kuukautta.
 */
import { readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'

const LUETTELO = 'src/lib/osiot.ts'
const VARI = /^(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i
/** Kommentit tyhjiksi niin, että rivinumerot säilyvät. */
const koodi = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/^\s*\/\/.*$/gm, '')

/** @param {string} juuri @param {Iterable<string>} tiedostot sivun tiedostot (sivunTiedostot) */
export function osiolinkkienVirheet(juuri, tiedostot) {
  const virheet = []
  const lahteet = [...tiedostot].map((t) => [relative(juuri, t).replaceAll('\\', '/'), koodi(readFileSync(t, 'utf8'))])
  const tunnukset = new Set(['top'])
  for (const [, s] of lahteet) for (const m of s.matchAll(/\bid=\{?["'`]([\w-]+)["'`]/g)) tunnukset.add(m[1])

  const luettelo = koodi(readFileSync(resolve(juuri, LUETTELO), 'utf8')).match(/\bOSIOT\s*=\s*\[([^\]]*)\]/)
  if (!luettelo) virheet.push(`${LUETTELO}: osioiden luetteloa OSIOT ei löydy`)
  for (const [, osio] of (luettelo?.[1] ?? '').matchAll(/["']([\w-]+)["']/g)) if (!tunnukset.has(osio)) virheet.push(`${LUETTELO}: osiota #${osio} ei ole sivulla`)

  for (const [nimi, s] of lahteet) {
    s.split('\n').forEach((rivi, i) => {
      const paikka = `${nimi}:${i + 1}`
      const linkki = rivi.match(/\b(?:href|to)\s*[=:]\s*(.*)$/)?.[1] ?? ''
      for (const m of linkki.matchAll(/(["'`])(?:https:\/\/laplandstore\.fi)?(?:\/[^"'`#\s]*)?#([\w-]*)\1/g)) {
        if (m[2] && !tunnukset.has(m[2]) && !VARI.test(m[2])) virheet.push(`${paikka}: linkki #${m[2]} ei osu mihinkään sivun osioon`)
      }
      if (nimi !== LUETTELO && (/(?<!\balt=\{)`[^`]*#\$\{/.test(rivi) || /["'`]#["'`]\s*\+/.test(rivi))) virheet.push(`${paikka}: sivun sisäinen linkki kootaan muuttujasta, käytä tiedostoa ${LUETTELO}`)
    })
  }
  return virheet
}
