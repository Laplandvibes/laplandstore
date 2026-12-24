/**
 * Putiikkilista ja sivuston kielet rakennusskripteille. Lista luetaan samasta tiedostosta kuin sivu
 * (src/data/boutiques.generated.ts). TypeScript käännetään lennossa, koska GitHubin Node 20 ei tuo .ts-tiedostoja.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import ts from 'typescript'

/** [kieli, osoitteen etuliite, kopiotiedoston tunnus] */
export const KIELET = [
  ['en', '', 'en'], ['fi', 'fi', 'fi'], ['de', 'de', 'de'], ['ja', 'ja', 'ja'], ['es', 'es', 'es'],
  ['pt-BR', 'br', 'ptBR'], ['zh-CN', 'cn', 'zhCN'], ['ko', 'kr', 'ko'], ['fr', 'fr', 'fr'], ['it', 'it', 'it'],
  ['nl', 'nl', 'nl'], ['sv', 'sv', 'sv'],
]

/** Tuo .ts-tiedoston, jossa on vain dataa ja tyyppejä (ei muita ajonaikaisia tuonteja). */
export async function tuoTs(polku, juuri = process.cwd()) {
  const lahde = readFileSync(resolve(juuri, polku), 'utf8')
  const js = ts.transpileModule(lahde, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, verbatimModuleSyntax: true },
  }).outputText
  return import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`)
}

export const putiikkidata = (juuri) => tuoTs('src/data/boutiques.generated.ts', juuri)
