import { useEffect, lazy, Suspense, type ReactNode } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Footer from './shared/Footer';
import Evastelippu from './shared/evasteet/Evastelippu';
import { EVASTEET } from './evasteasetukset';
import Nav from './components/Nav';
import NewsletterPopup from './components/NewsletterPopup';
const Home = lazy(() => import('./pages/Home'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Terms = lazy(() => import('./pages/Terms'))
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'))
const NotFound = lazy(() => import('./pages/NotFound'))
import { useLang, footerDict, type Lang } from './lang';
import LocaleAutoRedirect from './i18n/LocaleAutoRedirect';
import LocaleHead from './components/LocaleHead';
import { AppPromoNudge } from './components/AppPromo';
import SkipLink from './components/SkipLink';
import OsioonVieritys from './components/OsioonVieritys';
import SivunAlku from './components/SivunAlku';
import { luvuilla } from './lib/luvut';
import { etusivunOsioon } from './lib/osiot';

/** Alaosan linkkien nimet: putiikit, tarina, laplandgifts.com ja laplandchristmas.com. */
const FOOTER_PILLARS: Record<Lang, readonly [string, string, string, string]> = {
  en: ['Boutiques', 'Story', 'Online shop: LaplandGifts', 'Christmas in Lapland'],
  fi: ['Putiikit', 'Tarina', 'Verkkokauppa: LaplandGifts', 'Joulu Lapissa'],
  de: ['Boutiquen', 'Geschichte', 'Onlineshop: LaplandGifts', 'Weihnachten in Lappland'],
  ja: ['ブティック', 'ストーリー', 'オンラインショップ：LaplandGifts', 'ラップランドのクリスマス'],
  es: ['Boutiques', 'Historia', 'Tienda en línea: LaplandGifts', 'Navidad en Laponia'],
  'pt-BR': ['Boutiques', 'História', 'Loja online: LaplandGifts', 'Natal na Lapônia'],
  'zh-CN': ['精品店', '故事', '线上商店:LaplandGifts', '拉普兰的圣诞节'],
  ko: ['부티크', '이야기', '온라인 상점: LaplandGifts', '라플란드의 크리스마스'],
  fr: ['Boutiques', 'Histoire', 'Boutique en ligne : LaplandGifts', 'Noël en Laponie'],
  it: ['Boutique', 'Storia', 'Negozio online: LaplandGifts', 'Natale in Lapponia'],
  nl: ['Boutiques', 'Verhaal', 'Webshop: LaplandGifts', 'Kerst in Lapland'],
  sv: ['Butiker', 'Berättelse', 'Webbutik: LaplandGifts', 'Jul i Lappland'],
};

const FOOTER_NOTE_FI =
  'Sivustoa ylläpitää itsenäisesti LaPeso Oy · putiikkien tiedot luettu %luettu% · listaus on ilmainen lappilaisille yrittäjille.';
const FOOTER_NOTE_EN =
  'Independently maintained by LaPeso Oy · shop details read on %luettu% · listings are free for Lapland-based entrepreneurs.';
const FOOTER_NOTE_DE =
  'Redaktionell betreut von LaPeso Oy · Angaben zu den Läden, Stand %luettu% · Eintragungen sind für Unternehmen aus Lappland kostenfrei.';
const FOOTER_NOTE_JA =
  'LaPeso Oy が独立して運営 · 店舗情報の確認日 %luettu% · ラップランドの事業者は無料で掲載いただけます。';
const FOOTER_NOTE_ES =
  'Mantenido de forma independiente por LaPeso Oy · datos de las tiendas consultados el %luettu% · el alta es gratuita para los emprendedores de la Laponia finlandesa.';
const FOOTER_NOTE_PT =
  'Mantido de forma independente pela LaPeso Oy · informações das lojas consultadas em %luettu% · o cadastro é gratuito para empreendedores da Lapônia finlandesa.';
const FOOTER_NOTE_ZH =
  '由 LaPeso Oy 独立运营 · 店铺信息查阅日期 %luettu% · 来自拉普兰的商家可免费列入。';
const FOOTER_NOTE_KO =
  'LaPeso Oy가 독립적으로 운영 · 매장 정보 확인일 %luettu% · 라플란드 사업자는 무료로 등재됩니다.';
const FOOTER_NOTE_FR =
  'Édité de façon indépendante par LaPeso Oy · informations des boutiques consultées le %luettu% · les inscriptions sont gratuites pour les entrepreneurs de Laponie finlandaise.';
const FOOTER_NOTE_IT =
  'Gestito in modo indipendente da LaPeso Oy · informazioni sui negozi consultate il %luettu% · l\'iscrizione è gratuita per gli imprenditori della Lapponia finlandese.';
const FOOTER_NOTE_NL =
  'Onafhankelijk beheerd door LaPeso Oy · winkelgegevens geraadpleegd op %luettu% · vermeldingen zijn gratis voor ondernemers uit Fins Lapland.';
const FOOTER_NOTE_SV =
  'Oberoende drivet av LaPeso Oy · butiksuppgifter hämtade den %luettu% · det är gratis att listas för företagare i finska Lappland.';

/**
 * 🔴 The app layout's landmark, EXCEPT on /terms.
 *
 * shared/Legal/TermsContent opens its own <main>; nesting it inside this one is
 * invalid HTML and gives a screen reader two "main" regions. Its siblings
 * PrivacyContent/CookieContent open a <div>, so only /terms is affected.
 * Measured from the rendered DOM 2026-08-13 (12 network sites) -- the raw HTML
 * has zero <main> elements, so this is invisible to grep.
 *
 * Do NOT "simplify" this back to a plain <main>.
 */
function MainOrDiv({ children }: { children?: ReactNode }) {
  const { pathname } = useLocation();
  const Tag = /(^|\/)terms\/?$/.test(pathname) ? 'div' : 'main';
  return <Tag className="flex-1" id="main-content" tabIndex={-1}>{children}</Tag>;
}

function LocaleSync({ lang }: { lang: 'en' | 'fi' | 'de' | 'ja' | 'es' | 'pt-BR' | 'zh-CN' | 'ko' | 'fr' | 'it' | 'nl' | 'sv' }) {
  useEffect(() => {
    const map: Record<typeof lang, string> = { en: 'en-US', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR', 'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE' };
    document.documentElement.lang = map[lang];
  }, [lang]);
  return null;
}

export default function App() {
  const { lang } = useLang();
  const [putiikit, tarina, gifts, joulu] = FOOTER_PILLARS[lang];
  const pillars = [
    { name: putiikit, href: etusivunOsioon('putiikit', lang) },
    { name: tarina, href: etusivunOsioon('tarina', lang) },
    { name: gifts, href: 'https://laplandgifts.com' },
    { name: joulu, href: 'https://laplandchristmas.com' },
  ];
  const note =
    lang === 'fi' ? FOOTER_NOTE_FI
    : lang === 'de' ? FOOTER_NOTE_DE
    : lang === 'ja' ? FOOTER_NOTE_JA
    : lang === 'es' ? FOOTER_NOTE_ES
    : lang === 'pt-BR' ? FOOTER_NOTE_PT
    : lang === 'zh-CN' ? FOOTER_NOTE_ZH
    : lang === 'ko' ? FOOTER_NOTE_KO
    : lang === 'fr' ? FOOTER_NOTE_FR
    : lang === 'it' ? FOOTER_NOTE_IT
    : lang === 'nl' ? FOOTER_NOTE_NL
    : lang === 'sv' ? FOOTER_NOTE_SV
    : FOOTER_NOTE_EN;
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {/* Ensimmäisenä tab-järjestyksessä, muuten se ei ohita mitään. */}
      <SkipLink />
      <LocaleAutoRedirect />
      <LocaleSync lang={lang} />
      <LocaleHead />
      <SivunAlku />
      <OsioonVieritys />
      <Nav />
      <MainOrDiv>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fi" element={<Home />} />
          <Route path="/de" element={<Home />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/fi/privacy" element={<PrivacyPolicy />} />
          <Route path="/de/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/fi/terms" element={<Terms />} />
          <Route path="/de/terms" element={<Terms />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/fi/cookie-policy" element={<CookiePolicy />} />
          <Route path="/de/cookie-policy" element={<CookiePolicy />} />
      {/* JA */}
          <Route path="/ja" element={<Home />} />
          <Route path="/ja/privacy" element={<PrivacyPolicy />} />
          <Route path="/ja/terms" element={<Terms />} />
          <Route path="/ja/cookie-policy" element={<CookiePolicy />} />
      {/* ES */}
          <Route path="/es" element={<Home />} />
          <Route path="/es/privacy" element={<PrivacyPolicy />} />
          <Route path="/es/terms" element={<Terms />} />
          <Route path="/es/cookie-policy" element={<CookiePolicy />} />
      {/* PT-BR */}
          <Route path="/br" element={<Home />} />
          <Route path="/br/privacy" element={<PrivacyPolicy />} />
          <Route path="/br/terms" element={<Terms />} />
          <Route path="/br/cookie-policy" element={<CookiePolicy />} />
      {/* ZH-CN */}
          <Route path="/cn" element={<Home />} />
          <Route path="/cn/privacy" element={<PrivacyPolicy />} />
          <Route path="/cn/terms" element={<Terms />} />
          <Route path="/cn/cookie-policy" element={<CookiePolicy />} />
      {/* KO */}
          <Route path="/kr" element={<Home />} />
          <Route path="/kr/privacy" element={<PrivacyPolicy />} />
          <Route path="/kr/terms" element={<Terms />} />
          <Route path="/kr/cookie-policy" element={<CookiePolicy />} />
      {/* FR */}
          <Route path="/fr" element={<Home />} />
          <Route path="/fr/privacy" element={<PrivacyPolicy />} />
          <Route path="/fr/terms" element={<Terms />} />
          <Route path="/fr/cookie-policy" element={<CookiePolicy />} />
      {/* IT */}
          <Route path="/it" element={<Home />} />
          <Route path="/it/privacy" element={<PrivacyPolicy />} />
          <Route path="/it/terms" element={<Terms />} />
          <Route path="/it/cookie-policy" element={<CookiePolicy />} />
      {/* NL */}
          <Route path="/nl" element={<Home />} />
          <Route path="/nl/privacy" element={<PrivacyPolicy />} />
          <Route path="/nl/terms" element={<Terms />} />
          <Route path="/nl/cookie-policy" element={<CookiePolicy />} />
      {/* SV */}
          <Route path="/sv" element={<Home />} />
          <Route path="/sv/privacy" element={<PrivacyPolicy />} />
          <Route path="/sv/terms" element={<Terms />} />
          <Route path="/sv/cookie-policy" element={<CookiePolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </MainOrDiv>
      <Footer pillarLinks={pillars} editorialNote={luvuilla(note, lang)} dict={footerDict(lang)} />
      <Evastelippu asetukset={EVASTEET} />
      <NewsletterPopup />
      <AppPromoNudge />
    </div>
  );
}
