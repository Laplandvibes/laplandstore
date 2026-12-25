import UutiskirjeKortti from '../shared/uutiskirje/UutiskirjeKortti';
import { useLang } from '../lang';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../lib/supabase';

/**
 * Verkoston yhteinen uutiskirjekortti (Vesa 23.12.2026: sama kaikilla sivustoilla, sääntö 118). Sivusto valitsee vain johdannon aiheen.
 * Otsikko, nappi, kuva, suostumus ja mitat tulevat yhteisestä osasta (lv-ops shared/uutiskirje), eikä niitä muuteta täällä.
 * Lähdetunnus `laplandstore-newsletter` pysyy samana, jotta tilausluvut jatkuvat. Kortti on sivun viimeinen osio. Ei lupauksia hälytyksistä.
 */
const JOHDANTO = {
  en: 'Lappish crafts, design and flavours. I tell you where the genuine products come from and what\'s worth bringing home as a gift.',
  fi: 'Lappilaista käsityötä, designia ja makuja. Kerron, mistä aidot tuotteet tulevat ja mitä kannattaa tuoda tuliaisiksi.',
  de: 'Kunsthandwerk, Design und Kulinarisches aus Lappland. Ich erzähle Ihnen, woher die echten Produkte stammen und was Sie als Mitbringsel mit nach Hause nehmen sollten.',
  ja: 'ラップランドの工芸品、デザイン、そして味。本物の品はどこから来ているのか、お土産に何を持ち帰るとよいかをご紹介します。',
  es: 'Artesanía, diseño y sabores de Laponia: le cuento de dónde vienen los productos auténticos y qué regalos vale la pena llevarse a casa.',
  'pt-BR': 'Artesanato, design e sabores da Lapônia. Conto de onde vêm os produtos autênticos e o que vale a pena levar de presente para quem ficou em casa.',
  'zh-CN': '拉普兰的手工艺、设计与风味。我来讲讲正宗的产品从哪里来，还有哪些值得带回家当伴手礼。',
  ko: '라플란드의 수공예품과 디자인, 그리고 맛. 진짜 라플란드 제품이 어디서 오는지, 선물로 무엇을 챙겨 오면 좋은지 알려드립니다.',
  fr: 'L\'artisanat, le design et les saveurs de Laponie. Je vous raconte d\'où viennent les produits authentiques et ce qu\'il vaut la peine de rapporter en cadeau.',
  it: 'Artigianato, design e sapori della Lapponia. Le racconto da dove vengono i prodotti autentici e cosa vale la pena portare a casa da regalare.',
  nl: 'Handwerk, design en smaken uit Lapland. Ik vertel u waar de echte producten vandaan komen en wat u het best als cadeau mee naar huis neemt.',
  sv: 'Lappländskt hantverk, design och smaker. Jag berättar var de äkta produkterna kommer ifrån och vad som är värt att ta med hem som present.',
};

export default function Newsletter() {
  const { lang } = useLang();
  return (
    <UutiskirjeKortti
      siteId="laplandstore"
      source="laplandstore-newsletter"
      lang={lang}
      intro={JOHDANTO}
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_ANON_KEY}
    />
  );
}
