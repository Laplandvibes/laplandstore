import type { Lang } from '../i18n/useLang';

export type TopicKey = 'puukko' | 'kuksa' | 'saam' | 'taljat' | 'pajat';

export interface UiCopy {
  navHome: string;
  navTowns: string;
  navTopics: string;
  topics: Record<TopicKey, string>;
  heroCta: string;
  heroCta2: string;
  heroCtaPage: string;
  myy: string;
  tekee: string;
  matka: string;
  open: string;
  hours: string;
  faqTitle: string;
  creditsTitle: string;
  viewShop: string;
  townPage: string;
  backHome: string;
  notFoundTitle: string;
  notFoundBody: string;
  skipLink: string;
}

export const UI: Record<Lang, UiCopy> = {
  en: {
    navHome: 'Shops', navTowns: 'Towns', navTopics: 'Topics',
    topics: { puukko: 'Puukko knife', kuksa: 'Kuksa cup', saam: 'Sámi handicrafts', taljat: 'Reindeer hides and antlers', pajat: 'Craft workshops' },
    heroCta: 'Choose a town', heroCta2: 'Browse by item', heroCtaPage: 'See the shops',
    myy: 'Sells', tekee: 'Maker', matka: 'Location', open: 'Open', hours: 'Opening hours',
    faqTitle: 'Frequently asked questions', creditsTitle: 'Photo credits',
    viewShop: 'View shop', townPage: 'Open the town page', backHome: 'Back to the home page',
    notFoundTitle: 'Page not found', notFoundBody: 'The page you looked for does not exist. The shop directory starts on the home page.',
    skipLink: 'Skip to content',
  },
  fi: {
    navHome: 'Putiikit', navTowns: 'Paikkakunnat', navTopics: 'Aiheet',
    topics: { puukko: 'Puukko', kuksa: 'Kuksa', saam: 'Saamenkäsityö', taljat: 'Porontaljat ja sarvi', pajat: 'Käsityöpajat' },
    heroCta: 'Valitse paikkakunta', heroCta2: 'Etsi esineen mukaan', heroCtaPage: 'Katso liikkeet',
    myy: 'Myy', tekee: 'Tekijä', matka: 'Sijainti', open: 'Avaa', hours: 'Aukioloajat',
    faqTitle: 'Usein kysytyt kysymykset', creditsTitle: 'Kuvien tekijät',
    viewShop: 'Katso liike', townPage: 'Avaa paikkakunnan sivu', backHome: 'Takaisin etusivulle',
    notFoundTitle: 'Sivua ei löytynyt', notFoundBody: 'Etsimääsi sivua ei ole. Putiikkihakemisto alkaa etusivulta.',
    skipLink: 'Siirry sisältöön',
  },
  de: {
    navHome: 'Läden', navTowns: 'Orte', navTopics: 'Themen',
    topics: { puukko: 'Puukko-Messer', kuksa: 'Kuksa-Becher', saam: 'Sámi-Handwerk', taljat: 'Rentierfelle und Geweih', pajat: 'Handwerkswerkstätten' },
    heroCta: 'Ort wählen', heroCta2: 'Nach Produkt suchen', heroCtaPage: 'Läden ansehen',
    myy: 'Verkauft', tekee: 'Hersteller', matka: 'Lage', open: 'Öffnen', hours: 'Öffnungszeiten',
    faqTitle: 'Häufig gestellte Fragen', creditsTitle: 'Bildnachweise',
    viewShop: 'Zum Laden', townPage: 'Ortseite öffnen', backHome: 'Zurück zur Startseite',
    notFoundTitle: 'Seite nicht gefunden', notFoundBody: 'Die gesuchte Seite gibt es nicht. Das Ladenverzeichnis beginnt auf der Startseite.',
    skipLink: 'Zum Inhalt springen',
  },
  fr: {
    navHome: 'Boutiques', navTowns: 'Villes', navTopics: 'Thèmes',
    topics: { puukko: 'Couteau puukko', kuksa: 'Tasse kuksa', saam: 'Artisanat sámi', taljat: 'Peaux et bois de renne', pajat: 'Ateliers d’artisanat' },
    heroCta: 'Choisir une ville', heroCta2: 'Chercher par objet', heroCtaPage: 'Voir les boutiques',
    myy: 'Vend', tekee: 'Fabricant', matka: 'Emplacement', open: 'Ouvrir', hours: 'Horaires',
    faqTitle: 'Questions fréquentes', creditsTitle: 'Crédits photo',
    viewShop: 'Voir la boutique', townPage: 'Ouvrir la page de la ville', backHome: 'Retour à l’accueil',
    notFoundTitle: 'Page introuvable', notFoundBody: 'La page demandée n’existe pas. L’annuaire des boutiques commence sur la page d’accueil.',
    skipLink: 'Aller au contenu',
  },
  it: {
    navHome: 'Botteghe', navTowns: 'Località', navTopics: 'Argomenti',
    topics: { puukko: 'Coltello puukko', kuksa: 'Tazza kuksa', saam: 'Artigianato sami', taljat: 'Pelli e corna di renna', pajat: 'Laboratori artigiani' },
    heroCta: 'Scegli una località', heroCta2: 'Cerca per oggetto', heroCtaPage: 'Vedi i negozi',
    myy: 'Vende', tekee: 'Produttore', matka: 'Posizione', open: 'Apri', hours: 'Orari',
    faqTitle: 'Domande frequenti', creditsTitle: 'Crediti fotografici',
    viewShop: 'Vedi il negozio', townPage: 'Apri la pagina della località', backHome: 'Torna alla pagina iniziale',
    notFoundTitle: 'Pagina non trovata', notFoundBody: 'La pagina richiesta non esiste. L’elenco delle botteghe inizia dalla pagina iniziale.',
    skipLink: 'Vai al contenuto',
  },
  es: {
    navHome: 'Tiendas', navTowns: 'Localidades', navTopics: 'Temas',
    topics: { puukko: 'Cuchillo puukko', kuksa: 'Taza kuksa', saam: 'Artesanía sami', taljat: 'Pieles y astas de reno', pajat: 'Talleres artesanos' },
    heroCta: 'Elija una localidad', heroCta2: 'Buscar por objeto', heroCtaPage: 'Ver las tiendas',
    myy: 'Vende', tekee: 'Fabricante', matka: 'Ubicación', open: 'Abrir', hours: 'Horario',
    faqTitle: 'Preguntas frecuentes', creditsTitle: 'Créditos de las fotos',
    viewShop: 'Ver la tienda', townPage: 'Abrir la página de la localidad', backHome: 'Volver a la página de inicio',
    notFoundTitle: 'Página no encontrada', notFoundBody: 'La página que busca no existe. El directorio de tiendas empieza en la página de inicio.',
    skipLink: 'Ir al contenido',
  },
  'pt-BR': {
    navHome: 'Lojas', navTowns: 'Cidades', navTopics: 'Temas',
    topics: { puukko: 'Faca puukko', kuksa: 'Caneca kuksa', saam: 'Artesanato sámi', taljat: 'Peles e chifres de rena', pajat: 'Oficinas de artesanato' },
    heroCta: 'Escolha uma cidade', heroCta2: 'Buscar por item', heroCtaPage: 'Ver as lojas',
    myy: 'Vende', tekee: 'Fabricante', matka: 'Localização', open: 'Abrir', hours: 'Horário',
    faqTitle: 'Perguntas frequentes', creditsTitle: 'Créditos das fotos',
    viewShop: 'Ver loja', townPage: 'Abrir a página da cidade', backHome: 'Voltar à página inicial',
    notFoundTitle: 'Página não encontrada', notFoundBody: 'A página que você procura não existe. O diretório de lojas começa na página inicial.',
    skipLink: 'Ir para o conteúdo',
  },
  nl: {
    navHome: 'Winkels', navTowns: 'Plaatsen', navTopics: 'Onderwerpen',
    topics: { puukko: 'Puukko-mes', kuksa: 'Kuksa-beker', saam: 'Sámi-handwerk', taljat: 'Rendierhuiden en gewei', pajat: 'Ambachtelijke werkplaatsen' },
    heroCta: 'Kies een plaats', heroCta2: 'Zoek op voorwerp', heroCtaPage: 'Bekijk de winkels',
    myy: 'Verkoopt', tekee: 'Maker', matka: 'Locatie', open: 'Openen', hours: 'Openingstijden',
    faqTitle: 'Veelgestelde vragen', creditsTitle: 'Fotocredits',
    viewShop: 'Bekijk de winkel', townPage: 'Open de pagina van de plaats', backHome: 'Terug naar de startpagina',
    notFoundTitle: 'Pagina niet gevonden', notFoundBody: 'De pagina die u zoekt bestaat niet. De winkelgids begint op de startpagina.',
    skipLink: 'Naar de inhoud',
  },
  sv: {
    navHome: 'Butiker', navTowns: 'Orter', navTopics: 'Ämnen',
    topics: { puukko: 'Puukko-kniv', kuksa: 'Kuksa-kåsa', saam: 'Samiskt hantverk', taljat: 'Renskinn och horn', pajat: 'Hantverksverkstäder' },
    heroCta: 'Välj ort', heroCta2: 'Sök efter föremål', heroCtaPage: 'Se butikerna',
    myy: 'Säljer', tekee: 'Tillverkare', matka: 'Plats', open: 'Öppna', hours: 'Öppettider',
    faqTitle: 'Vanliga frågor', creditsTitle: 'Fotografer',
    viewShop: 'Visa butik', townPage: 'Öppna ortens sida', backHome: 'Tillbaka till startsidan',
    notFoundTitle: 'Sidan hittades inte', notFoundBody: 'Sidan du letar efter finns inte. Butiksguiden börjar på startsidan.',
    skipLink: 'Gå till innehållet',
  },
  ja: {
    navHome: 'お店', navTowns: '町', navTopics: 'テーマ',
    topics: { puukko: 'プーッコナイフ', kuksa: 'ククサ', saam: 'サーミの手工芸', taljat: 'トナカイの毛皮と角', pajat: '工房' },
    heroCta: '町を選ぶ', heroCta2: '品物から探す', heroCtaPage: 'お店を見る',
    myy: '販売', tekee: '作り手', matka: '場所', open: '開く', hours: '営業時間',
    faqTitle: 'よくある質問', creditsTitle: '写真のクレジット',
    viewShop: 'お店を見る', townPage: '町のページを開く', backHome: 'ホームに戻る',
    notFoundTitle: 'ページが見つかりません', notFoundBody: 'お探しのページはありません。お店の案内はホームから始まります。',
    skipLink: '本文へ移動',
  },
  ko: {
    navHome: '상점', navTowns: '마을', navTopics: '주제',
    topics: { puukko: '푸코 나이프', kuksa: '쿡사', saam: '사미 공예품', taljat: '순록 가죽과 뿔', pajat: '공방' },
    heroCta: '마을 고르기', heroCta2: '물건으로 찾기', heroCtaPage: '매장 보기',
    myy: '판매', tekee: '제작', matka: '위치', open: '열기', hours: '영업시간',
    faqTitle: '자주 묻는 질문', creditsTitle: '사진 출처',
    viewShop: '매장 보기', townPage: '마을 페이지 열기', backHome: '홈으로 돌아가기',
    notFoundTitle: '페이지를 찾을 수 없습니다', notFoundBody: '찾으시는 페이지가 없습니다. 상점 안내는 홈에서 시작됩니다.',
    skipLink: '본문으로 이동',
  },
  'zh-CN': {
    navHome: '商店', navTowns: '城镇', navTopics: '主题',
    topics: { puukko: '芬兰小刀', kuksa: 'kuksa 木杯', saam: '萨米手工艺', taljat: '驯鹿毛皮与鹿角', pajat: '手工作坊' },
    heroCta: '选择城镇', heroCta2: '按物品查找', heroCtaPage: '查看商店',
    myy: '出售', tekee: '制作者', matka: '位置', open: '打开', hours: '营业时间',
    faqTitle: '常见问题', creditsTitle: '图片来源',
    viewShop: '查看店铺', townPage: '打开该城镇页面', backHome: '返回首页',
    notFoundTitle: '找不到页面', notFoundBody: '您查找的页面不存在。商店目录从首页开始。',
    skipLink: '跳到正文',
  },
};
