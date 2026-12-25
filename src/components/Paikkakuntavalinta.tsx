import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../i18n/useLang';
import { SIVUT, type Osio } from '../data/sisalto.generated';
import { UI } from '../data/uiCopy';
import { OsionOtsikko, Nuoli, taustat } from './evOsat';
import RichText from './RichText';

const TOWN_PAGES = ['rovaniemi', 'pajakyla', 'levi', 'yllas', 'saariselka', 'inari'];

export default function Paikkakuntavalinta({ osio }: { osio: Osio }) {
  const lang = useLang();
  const ui = UI[lang];
  const loc = useLocation();
  const towns = osio.paikat ?? [];
  const [sel, setSel] = useState(() => {
    const q = new URLSearchParams(loc.search).get('kaupunki');
    const i = TOWN_PAGES.findIndex((p) => p === q);
    return i >= 0 ? i : 0;
  });
  const pageKey = TOWN_PAGES[sel] ?? 'rovaniemi';
  const town = towns[sel] ?? towns[0];
  const page = SIVUT[pageKey];
  const shops = page.langs[lang].osiot.flatMap((o) => o.paikat ?? []).filter((p) => p.kortti);
  const townHref = town?.linkki ?? '/';

  const valitse = (i: number) => {
    setSel(i);
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('kaupunki', TOWN_PAGES[i] ?? 'rovaniemi');
      window.history.replaceState(window.history.state, '', u.toString());
    } catch { /* histori virhe ei estä valintaa */ }
  };

  return (
    <section id="paikkakunnat" className="ev-osio store-valinta" style={taustat('jaa', 'lumi')}>
      <div className="ev-sisus">
        <OsionOtsikko otsikko={osio.h2 ?? ''} />
        <div className="store-kaupungit" role="group" aria-label={osio.h2 ?? ''}>
          {towns.map((t, i) => (
            <button key={t.id} type="button" aria-pressed={sel === i}
              className={`store-kaupunki${sel === i ? ' store-kaupunki--valittu' : ''}`} onClick={() => valitse(i)}>
              {t.h3}
            </button>
          ))}
        </div>
        {town && (
          <div className="store-valinta-tulos" aria-live="polite">
            <div className="store-valinta-yla">
              <div className="store-valinta-teksti">
                {(town.kappaleet ?? []).map((k, i) => <RichText key={i} text={k} />)}
              </div>
              <Link to={townHref} className="ev-linkki store-valinta-linkki">{ui.townPage}<Nuoli /></Link>
            </div>
            <div className="store-tulokset">
              {shops.map((s) => (
                <Link key={s.id} to={`${townHref}#${s.id}`} className="store-tulos">
                  <span className="store-tulos-nimi">
                    <strong>{s.h3}</strong>
                    <small>{s.kortti?.myy}</small>
                  </span>
                  <span className="store-tulos-cta">{ui.viewShop}<Nuoli /></span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
