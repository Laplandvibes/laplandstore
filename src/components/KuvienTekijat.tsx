import { useLang, type Lang } from '../i18n/useLang';
import { UI } from '../data/uiCopy';

export interface Credit {
  caption?: Partial<Record<Lang, string>>;
  alt?: Partial<Record<Lang, string>>;
  tekija?: string | null;
  lisenssi?: string | null;
  lisenssin_osoite?: string | null;
  lahde?: string | null;
}

const CROPPED: Record<Lang, string> = {
  en: 'cropped', fi: 'rajattu', de: 'zugeschnitten', fr: 'recadrée', it: 'ritagliata', es: 'recortada',
  'pt-BR': 'recortada', nl: 'bijgesneden', sv: 'beskuren', ja: 'トリミング', ko: '잘라냄', 'zh-CN': '已裁剪',
};

export default function KuvienTekijat({ credits }: { credits: Credit[] }) {
  const lang = useLang();
  const rows: { key: string; text: string; tekija: string; lisenssi: string; licUrl?: string | null; source?: string | null }[] = [];
  const seen = new Set<string>();
  for (const c of credits) {
    if (!c || !c.tekija) continue;
    const l = c.lisenssi || '';
    if (!/CC\s|BY/i.test(l)) continue;
    const caption = c.caption?.[lang] || c.caption?.en || c.alt?.[lang] || '';
    const key = `${c.tekija}|${l}|${caption}`;
    if (seen.has(key)) continue;
    seen.add(key);
    rows.push({ key, text: caption, tekija: c.tekija, lisenssi: l, licUrl: c.lisenssin_osoite, source: c.lahde });
  }
  if (!rows.length) return null;
  return (
    <div className="sk-loppu store-loppu">
      <div className="ev-sisus">
        <details className="sk-tekijat">
          <summary>{UI[lang].creditsTitle} ({rows.length})</summary>
          <ul>
            {rows.map((r) => (
              <li key={r.key}>
                {r.text && <>{r.text} </>}
                {r.source ? <a href={r.source} target="_blank" rel="noopener" translate="no">{r.tekija}</a> : <span translate="no">{r.tekija}</span>}
                {', '}
                {r.licUrl ? <a href={r.licUrl} target="_blank" rel="license noopener">{r.lisenssi}</a> : r.lisenssi}
                {', '}{CROPPED[lang]}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  );
}
