import { useLang, type Lang } from '../i18n/useLang';
import { useSEO } from '../lib/useSEO';
import { SIVUT, type Osio, type Paikka, type SivuData } from '../data/sisalto.generated';
import { UI } from '../data/uiCopy';
import Hero from './Hero';
import Paikkakuntavalinta from './Paikkakuntavalinta';
import RichText, { InlineText } from './RichText';
import KuvienTekijat, { type Credit } from './KuvienTekijat';
import { OsionOtsikko, Kysymykset, taustat, Nuoli } from './evOsat';
import { AppPromoHero } from './AppPromo';
import Newsletter from './Newsletter';

function crediterot(page: SivuData, suppressed: Set<string>): Credit[] {
  const out: Credit[] = [page.hero, ...page.inline];
  for (const [base, img] of Object.entries(page.cardImgs)) {
    if (!suppressed.has(base)) out.push(img);
  }
  return out;
}

function Paikkakortti({
  p, pageKey, lang, wide,
}: { p: Paikka; pageKey: string; lang: Lang; wide: boolean }) {
  const ui = UI[lang];
  const base = p.kuva ? p.kuva.split('/').pop() ?? '' : '';
  const skipImg = pageKey === 'puukko' && p.id === 'marttiini';
  const img = base && !skipImg ? SIVUT[pageKey].cardImgs[base] : undefined;
  const k = p.kortti;
  const cls = `ev-kortti store-kortti${wide ? ' store-kortti--levea' : ''}${img ? ' store-kortti--kuvalla' : ''}`;
  return (
    <article id={p.id} className={cls}>
      <div className="ev-kortti-sisus">
        <div className="store-kortti-yla">
          {img && (
            <div className="store-kortti-pikkukuva">
              <img src={img.src} alt={img.alt[lang] || img.alt.en || ''} loading="eager" decoding="async" width={1000} height={667} />
            </div>
          )}
          <h3>{p.h3}</h3>
        </div>
        {(p.kappaleet ?? []).map((t, i) => <RichText key={i} text={t} className="store-kp" />)}
        {k && (
          <dl className="store-tiedot">
            <div><dt>{ui.myy}</dt><dd>{k.myy}</dd></div>
            <div><dt>{ui.tekee}</dt><dd>{k.tekee}</dd></div>
            <div><dt>{ui.matka}</dt><dd>{k.matka}</dd></div>
          </dl>
        )}
        {k && (
          <div className="store-linkit">
            <a className="ev-linkki" href={k.linkki} target="_blank" rel="noopener" aria-label={`${ui.open}: ${p.h3 ?? ''}`}>
              {ui.open}<Nuoli suunta="ulos" />
            </a>
            {k.aukiolo_linkki && (
              <a className="ev-linkki" href={k.aukiolo_linkki} target="_blank" rel="noopener" aria-label={`${ui.hours}: ${p.h3 ?? ''}`}>
                {ui.hours}<Nuoli suunta="ulos" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function OsioSisus({ o, idx, page, pageKey, lang }: {
  o: Osio; idx: number; page: SivuData; pageKey: string; lang: Lang;
}) {
  const places = o.paikat ?? [];
  const inline = page.inline.filter((x) => x.osio === o.id);
  const bg = idx % 2 === 0 ? taustat('jaa', 'lumi') : taustat('lumi', 'jaa');
  return (
    <section id={o.id} className="ev-osio" style={bg}>
      <div className="ev-sisus">
        {o.h2 && <OsionOtsikko otsikko={o.h2} />}
        {(o.kappaleet ?? []).length > 0 && (
          <div className={places.length ? 'store-proosa store-proosa--ennen' : 'sk-paneeli store-proosa'}>
            {o.kappaleet!.map((t, i) => <RichText key={i} text={t} />)}
          </div>
        )}
        {o.luettelo && o.luettelo.length > 0 && (
          <div className="sk-paneeli store-luettelo-paneeli">
            {o.luettelo_tyyppi === 'numeroitu' ? (
              <ol className="store-numeroitu">{o.luettelo.map((t, i) => <li key={i}><InlineText text={t} /></li>)}</ol>
            ) : (
              <ul className="sk-pallot">{o.luettelo.map((t, i) => <li key={i}><InlineText text={t} /></li>)}</ul>
            )}
            {(o.kappaleet_luettelon_jalkeen ?? []).map((t, i) => <RichText key={i} text={t} />)}
          </div>
        )}
        {inline.map((im) => (
          <figure key={im.src} className="store-sisakuva">
            <picture>
              <source media="(max-width: 639px)" srcSet={im.mob} type="image/jpeg" />
              <img src={im.src} alt={im.alt[lang] || im.alt.en || ''} loading="lazy" decoding="async" width={2560} height={1440} />
            </picture>
          </figure>
        ))}
        {(o.kappaleet_luettelon_jalkeen ?? []).length > 0 && !o.luettelo && (
          <div className="sk-paneeli store-proosa">
            {o.kappaleet_luettelon_jalkeen!.map((t, i) => <RichText key={i} text={t} />)}
          </div>
        )}
        {places.length > 0 && (
          <div className="ev-kortit store-kortit">
            {places.map((p, i) => {
              const wide = places.length === 1 || (places.length % 2 === 1 && i === places.length - 1);
              return <Paikkakortti key={p.id} p={p} pageKey={pageKey} lang={lang} wide={wide} />;
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default function SisaltoSivu({ pageKey }: { pageKey: string }) {
  const lang = useLang();
  const ui = UI[lang];
  const page = SIVUT[pageKey];
  const t = page.langs[lang];
  const home = pageKey === 'etusivu';
  useSEO({ title: t.title, description: t.kuvaus, path: page.path });

  const suppressed = new Set<string>();
  if (pageKey === 'puukko') suppressed.add('kortti-marttiini.jpg');
  const credits = crediterot(page, suppressed);
  const osiot = home ? t.osiot.filter((o) => o.id !== 'paikat') : t.osiot;
  const paikatOsio = home ? t.osiot.find((o) => o.id === 'paikat') : undefined;

  return (
    <div className={home ? 'store-sivu store-home' : 'store-sivu'}>
      <Hero pageKey={pageKey} home={home} />
      {home && paikatOsio && <Paikkakuntavalinta osio={paikatOsio} />}
      {osiot.map((o, i) => (
        <OsioSisus key={o.id} o={o} idx={i + (home ? 1 : 0)} page={page} pageKey={pageKey} lang={lang} />
      ))}
      {t.verkostolinkki?.teksti && (
        <section className="ev-osio" style={taustat(lastBg(osiot.length + (home ? 1 : 0)), 'jaa')}>
          <div className="ev-sisus">
            <div className="sk-paneeli store-verkosto">
              <InlineText text={t.verkostolinkki.teksti} />
            </div>
          </div>
        </section>
      )}
      {(t.kysymykset ?? []).length > 0 && (
        <section id="kysymykset" className="ev-osio" style={taustat('jaa', 'lumi')}>
          <div className="ev-sisus">
            <OsionOtsikko otsikko={ui.faqTitle} />
            <Kysymykset items={(t.kysymykset ?? []).map((k) => ({ q: k.kysymys, a: <InlineText text={k.vastaus} /> }))} />
          </div>
        </section>
      )}
      {home && (
        <section className="ev-osio" style={taustat('lumi', 'jaa')}>
          <div className="ev-sisus store-sovellus">
            <AppPromoHero />
          </div>
        </section>
      )}
      <KuvienTekijat credits={credits} />
      <Newsletter />
    </div>
  );
}

function lastBg(n: number): 'jaa' | 'lumi' {
  return n % 2 === 0 ? 'jaa' : 'lumi';
}
