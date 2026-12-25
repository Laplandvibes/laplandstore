import { Link } from 'react-router-dom';
import { useLang } from '../i18n/useLang';
import { SIVUT } from '../data/sisalto.generated';
import { UI } from '../data/uiCopy';
import { href } from '../lib/polku';
import { Nuoli } from './evOsat';
import RichText from './RichText';

export default function Hero({ pageKey, home }: { pageKey: string; home?: boolean }) {
  const lang = useLang();
  const ui = UI[lang];
  const page = SIVUT[pageKey];
  const t = page.langs[lang];
  const hero = page.hero;
  const alt = hero.alt[lang] || hero.alt.en;
  const firstOsio = pageKey === 'etusivu' ? 'paikkakunnat' : t.osiot[0]?.id;
  return (
    <section className={`sk-hero${home ? ' sk-hero--iso' : ''}`}>
      {home ? (
        <>
          <div className="sk-hero-kuva" data-lv-tp-tausta="hero">
            <picture>
              <source media="(max-width: 639px)" srcSet={hero.mob} type="image/jpeg" />
              <img src={hero.src} alt={alt} loading="eager" fetchPriority="high" width={2560} height={1440} />
            </picture>
          </div>
          <div className="ev-sisus">
            <div className="sk-levy">
              <h1>{t.h1}</h1>
              <RichText className="sk-levy-johdanto" text={t.johdanto} />
              <div className="sk-teko">
                <a href="#paikkakunnat" className="ev-nappi ev-nappi--teko">{ui.heroCta}<Nuoli /></a>
                <a href="#esineet" className="ev-nappi sk-nappi-reuna">{ui.heroCta2}<Nuoli /></a>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="ev-sisus">
          <div className="sk-hero-kortti">
            <div className="sk-hero-kuva">
              <picture>
                <source media="(max-width: 639px)" srcSet={hero.mob} type="image/jpeg" />
                <img src={hero.src} alt={alt} loading="eager" fetchPriority="high" width={2560} height={1440} />
              </picture>
            </div>
            <div className="sk-levy">
              <nav className="sk-murut" aria-label={ui.navHome}>
                <Link to={href(lang, '/')} className="sk-linkki">{ui.navHome}</Link>
                <span aria-hidden="true"> / </span>
                <span>{t.h1}</span>
              </nav>
              <h1>{t.h1}</h1>
              <RichText className="sk-levy-johdanto" text={t.johdanto} />
              {firstOsio && (
                <div className="sk-teko">
                  <a href={`#${firstOsio}`} className="ev-nappi ev-nappi--teko">{ui.heroCtaPage}<Nuoli /></a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
