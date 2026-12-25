import { useEffect } from 'react';
import Hero from '../components/Hero';
import ArtisanStory from '../components/ArtisanStory';
import LocalShops from '../components/LocalShops';
import WhyBuyFromUs from '../components/WhyBuyFromUs';
import FAQ, { FAQ_BY_LANG } from '../components/FAQ';
import RelatedSites from '../components/RelatedSites';
import Newsletter from '../components/Newsletter';
import GiftsHubBanner from '../components/GiftsHubBanner';
import KalevalaRail from '../shared/ads/KalevalaRail';
import { ScandinavianOutdoorKortti, type SoTuote } from '../shared/ads/KampanjaKortti';
import { SuomikauppaLumiKortti } from '../shared/ads/SuomikauppaLumiKortti';
import { SUOMIKAUPPA_COPY_BY_LANG } from '../data/suomikauppaAd';
import { MainPartnerBanner } from '../shared/HomeAdSlots';
import { AD_SLOTS } from '../data/adSlots';
import { BOUTIQUES, TOWN_NAMES } from '../data/boutiques.generated';
import { putiikkilistaTieto } from '../data/putiikkilista.mjs';
import { useLang, LANG_PREFIX, type Lang } from '../lang';
import { AppPromoHero } from '../components/AppPromo';
import PageCredits from '../components/PageCredits';

/** Open-licence and stock photographs shown on the home page (credit line with the source links). */
const PHOTOS = ['hero-market', 'artisan-hands'];
// Title and meta description: src/data/pageMeta.mjs, the same values the prerender writes into the static HTML.
import { PAGE_META } from '../data/pageMeta.mjs';

const BCP47: Record<Lang, string> = {
  en: 'en-US', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES',
  'pt-BR': 'pt-BR', 'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};

/** Scandinavian Outdoorin talvituotteet, tarkistettu Adtractionin syötteestä 21.12.2026. */
const SCANDINAVIANOUTDOOR_TUOTTEET: readonly SoTuote[] = [
  {
    sku: '7028567100516',
    title: 'Merinopoolo',
    meta: 'Devold, naisten',
    price: 119.0,
    url: 'https://scandinavianoutdoor.fi/devold/vaatteet/alus-ja-valiasut/merinovilla-alusasut/expedition-poolo-lady/?currency=EUR&delivery_country=FI&select-color=black&select-size=l',
    image: '/images/ads/so-merinopoolo.jpg',
  },
  {
    sku: '7028567100165',
    title: 'Merinohousut',
    meta: 'Devold, naisten',
    price: 99.9,
    url: 'https://scandinavianoutdoor.fi/devold/vaatteet/alus-ja-valiasut/merinovilla-alusasut/expedition-housut-lady/?currency=EUR&delivery_country=FI&select-color=black&select-size=l',
    image: '/images/ads/so-merinohousut.jpg',
  },
  {
    sku: '7332540711997',
    title: 'Villalapaset',
    meta: 'Hestra Basic Wool',
    price: 34.9,
    url: 'https://scandinavianoutdoor.fi/hestra/vaatteet/kasineet/basic-wool-mitt/?currency=EUR&delivery_country=FI&select-color=white&select-size=6',
    image: '/images/ads/so-villalapaset.jpg',
  },
];

export default function Home() {
  const { lang } = useLang();
  const m = PAGE_META['/'][lang];

  useEffect(() => {
    document.title = m.title;
    let desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!desc) {
      desc = document.createElement('meta');
      desc.setAttribute('name', 'description');
      document.head.appendChild(desc);
    }
    desc.setAttribute('content', m.description);
  }, [m.title, m.description]);

  // FAQPage rich-snippet JSON-LD, built from the same source as the visible FAQ.
  useEffect(() => {
    const faqPage = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: BCP47[lang],
      mainEntity: FAQ_BY_LANG[lang].map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.aPlain },
      })),
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-faqpage', 'home');
    script.textContent = JSON.stringify(faqPage);
    document.querySelectorAll('script[data-faqpage="home"]').forEach((el) => el.remove());
    document.head.appendChild(script);
    return () => script.remove();
  }, [lang]);

  // ItemList JSON-LD: the boutiques shown on this page. scripts/putiikit-html.mjs writes the same script into the
  // static HTML, so the earlier one is removed first and the page never carries two.
  useEffect(() => {
    const prefix = LANG_PREFIX[lang];
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-itemlist', 'home');
    script.textContent = JSON.stringify(
      putiikkilistaTieto({
        putiikit: BOUTIQUES,
        paikat: TOWN_NAMES[lang],
        osoite: `https://laplandstore.fi/${prefix ? `${prefix}/` : ''}`,
      }),
    );
    document.querySelectorAll('script[data-itemlist="home"]').forEach((el) => el.remove());
    document.head.appendChild(script);
    return () => script.remove();
  }, [lang]);

  return (
    <>
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AppPromoHero />
      </div>
      <MainPartnerBanner config={AD_SLOTS} locale={lang} surface="light" />
      <WhyBuyFromUs />

      {/* Mainosuudistus Erä 2 (22.12.2026): etusivulla enintään 2 kumppanimainosta per kieli.
          Poistettu nanso (198/0), ivalo (143/0), store_home_activity (172/0), ReadyBaskets (vanhat 5.9. hinnat
          ja FI-kauppa vieraskielisille), finlayson, luckydiscs ja nordicbuddies.
          FI-kielellä: Kulta-Center (Kalevala, 4 korttia ilman vierityspalkkia) + Scandinavian Outdoor (talvi 21.12.).
          Ulkomaisilla kielillä: Suomikauppa (uusi mainosrunko, ei hintoja 204-syötteen vuoksi). */}
      {lang === 'fi' && (
        <section className="px-4 py-10 sm:py-14 bg-cream">
          <div className="max-w-5xl mx-auto">
            <KalevalaRail lang="fi" sid="home_kalevala" variant="light" />
          </div>
        </section>
      )}

      <ArtisanStory />
      <LocalShops />

      {lang !== 'fi' && (
        <section className="px-4 py-10 sm:py-14 bg-cream">
          <div className="max-w-5xl mx-auto">
            <SuomikauppaLumiKortti
              lang={lang}
              sid="after_boutiques_ships_home"
              copyByLang={SUOMIKAUPPA_COPY_BY_LANG}
              logoSrc="/images/partners/suomikauppa.png"
              unmodifiedTiles
            />
          </div>
        </section>
      )}

      <GiftsHubBanner />

      {lang === 'fi' && (
        <section className="px-4 py-10 sm:py-14 bg-cream">
          <div className="max-w-5xl mx-auto">
            <ScandinavianOutdoorKortti
              lang="fi"
              sid="pack_for_trip"
              fetchedAt="2026-12-21"
              items={SCANDINAVIANOUTDOOR_TUOTTEET}
            />
          </div>
        </section>
      )}

      <FAQ />
      <RelatedSites />
      <div className="bg-cream pb-20">
        <PageCredits images={PHOTOS} />
      </div>
      <Newsletter />
    </>
  );
}
