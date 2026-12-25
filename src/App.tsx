import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './shared/Footer';
import Evastelippu from './shared/evasteet/Evastelippu';
import { EVASTEET } from './evasteasetukset';
import NewsletterPopup from './components/NewsletterPopup';
import { AppPromoNudge } from './components/AppPromo';
import SkipLink from './components/SkipLink';
import ScrollToTop from './components/ScrollToTop';
import OsioonVieritys from './shared/OsioonVieritys';
import LocaleAutoRedirect from './i18n/LocaleAutoRedirect';
import { useHtmlLang, useLang, type Lang } from './i18n/useLang';
import { KIELET } from './lib/useSEO';
import { SIVUT, SIVUJARJESTYS } from './data/sisalto.generated';
import { UI, type TopicKey } from './data/uiCopy';
import { PREFIX, href } from './lib/polku';
import { footerDict } from './lang';
import SisaltoSivu from './components/SisaltoSivu';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import CookiePolicy from './pages/CookiePolicy';
import NotFound from './pages/NotFound';

const NOTE: Record<Lang, string> = {
  en: 'Shop details were read from the shops’ own pages on 24–25 December 2026. Independently maintained by LaPeso Oy.',
  fi: 'Putiikkien tiedot on luettu liikkeiden omilta sivuilta 24.–25.12.2026. Sivustoa ylläpitää itsenäisesti LaPeso Oy.',
  de: 'Die Ladenangaben stammen von den eigenen Seiten der Läden und wurden am 24. und 25.12.2026 gelesen. Unabhängig betreut von LaPeso Oy.',
  fr: 'Les informations sur les boutiques ont été recueillies sur les pages des boutiques les 24 et 25 décembre 2026. Publié de manière indépendante par LaPeso Oy.',
  it: 'Le informazioni sulle botteghe sono state lette dalle loro pagine il 24 e 25 dicembre 2026. Gestito in modo indipendente da LaPeso Oy.',
  es: 'Los datos de las tiendas se tomaron de las páginas propias de las tiendas los días 24 y 25 de diciembre de 2026. Gestionado de forma independiente por LaPeso Oy.',
  'pt-BR': 'Os dados das lojas foram obtidos nas páginas das próprias lojas nos dias 24 e 25 de dezembro de 2026. Mantido de forma independente pela LaPeso Oy.',
  nl: 'De winkelgegevens zijn op 24 en 25 december 2026 gehaald van de eigen pagina’s van de winkels. Onafhankelijk beheerd door LaPeso Oy.',
  sv: 'Butiksuppgifterna hämtades från butikernas egna sidor den 24 och 25 december 2026. Oberoende driven av LaPeso Oy.',
  ja: '店舗情報は2026年12月24日〜25日に各店舗の公式ページから確認しました。LaPeso Oy が独立して運営しています。',
  ko: '매장 정보는 2026년 12월 24–25일에 각 매장의 공식 페이지에서 확인했습니다. LaPeso Oy가 독립적으로 운영합니다.',
  'zh-CN': '店铺信息于2026年12月24日至25日根据各店铺自己的页面整理。由 LaPeso Oy 独立运营。',
};

const ABOUT_BODY: Record<Lang, string> = {
  en: 'A travel guide to Finnish Lapland. We tell you where our information comes from.',
  fi: 'Suomen Lapin matkaopas. Kerromme, mistä tietomme ovat.',
  de: 'Ein Reiseführer für Finnisch-Lappland. Wir sagen Ihnen, woher unsere Angaben stammen.',
  fr: 'Un guide de voyage pour la Laponie finlandaise. Nous indiquons nos sources.',
  it: 'Una guida di viaggio per la Lapponia finlandese. Diciamo da dove vengono le nostre informazioni.',
  es: 'Una guía de viaje de la Laponia finlandesa. Le contamos de dónde sale nuestra información.',
  'pt-BR': 'Um guia de viagem da Lapônia finlandesa. Contamos de onde vêm nossas informações.',
  nl: 'Een reisgids voor Fins Lapland. We vertellen waar onze informatie vandaan komt.',
  sv: 'En reseguide till finska Lappland. Vi berättar var vår information kommer från.',
  ja: 'フィンランド・ラップランドの旅行ガイド。情報の出典を明記しています。',
  ko: '핀란드 라플란드 여행 가이드입니다. 정보의 출처를 밝힙니다.',
  'zh-CN': '芬兰拉普兰旅行指南。我们说明信息来源。',
};

const TOPIC_PAGES: { key: TopicKey; page: string }[] = [
  { key: 'puukko', page: 'puukko' }, { key: 'kuksa', page: 'kuksa' }, { key: 'saam', page: 'saamenkasityo' },
  { key: 'taljat', page: 'taljat-ja-sarvi' }, { key: 'pajat', page: 'pajat' },
];

function LocaleSync() {
  const lang = useHtmlLang();
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return null;
}

function FooterWithProps({ lang }: { lang: Lang }) {
  const ui = UI[lang];
  const page = SIVUT.etusivu.langs[lang];
  const towns = (page.osiot.find((o) => o.id === 'paikat')?.paikat ?? []).map((p) => ({
    name: p.h3 ?? '', href: p.linkki ?? href(lang, '/'),
  }));
  const topics = TOPIC_PAGES.map((t) => ({ name: ui.topics[t.key], href: href(lang, `/${SIVUT[t.page].slug}/`) }));
  const pillars = [
    { name: ui.navHome, href: href(lang, '/') },
    ...towns,
    ...topics,
  ];
  return (
    <Footer
      pillarLinks={pillars}
      editorialNote={NOTE[lang]}
      legalPaths={{ privacy: '/privacy', cookie: '/cookie-policy', terms: '/terms' }}
      dict={{ ...footerDict(lang), about: { ...footerDict(lang).about, body: ABOUT_BODY[lang] } }}
    />
  );
}

function Layout({ children, legal }: { children: React.ReactNode; legal?: boolean }) {
  const lang = useLang();
  return (
    <div className="min-h-screen flex flex-col bg-[#F1F6FC] text-[#0F172A]">
      <SkipLink />
      <Header />
      {legal ? (
        <div id="main-content" tabIndex={-1} className="lv-light flex-1 lv-legal-main">{children}</div>
      ) : (
        <main id="main-content" tabIndex={-1} className="lv-light flex-1">{children}</main>
      )}
      <FooterWithProps lang={lang} />
      <Evastelippu asetukset={EVASTEET} />
      <NewsletterPopup />
      <AppPromoNudge />
    </div>
  );
}

const contentRoutes: { path: string; key: string }[] = [];
for (const key of SIVUJARJESTYS) {
  for (const lang of KIELET) {
    const p = PREFIX[lang];
    const base = key === 'etusivu' ? '/' : `/${SIVUT[key].slug}`;
    let path: string;
    if (!p) path = base;
    else path = base === '/' ? `/${p}` : `/${p}${base}`;
    contentRoutes.push({ path, key });
  }
}
const legalRoutes: { path: string; page: 'privacy' | 'terms' | 'cookie' }[] = [];
for (const slug of ['privacy', 'terms', 'cookie-policy'] as const) {
  const page = slug === 'cookie-policy' ? 'cookie' : slug;
  for (const lang of KIELET) {
    const p = PREFIX[lang];
    legalRoutes.push({ path: p ? `/${p}/${slug}` : `/${slug}`, page });
  }
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <OsioonVieritys />
      <LocaleAutoRedirect />
      <LocaleSync />
      <Routes>
        {contentRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={<Layout><SisaltoSivu pageKey={r.key} /></Layout>} />
        ))}
        {legalRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={
            <Layout legal>
              {r.page === 'privacy' ? <PrivacyPolicy /> : r.page === 'terms' ? <Terms /> : <CookiePolicy />}
            </Layout>
          } />
        ))}
        <Route path="*" element={<Layout><NotFound /></Layout>} />
      </Routes>
    </>
  );
}
