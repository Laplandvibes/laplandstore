import { ShieldCheck, Truck, Heart, Gift } from 'lucide-react';
import { useLang } from '../lang';
import { luvuilla } from '../lib/luvut';

/**
 * Neljä lupausta etusivun yläosassa.
 *
 * 🔴🔴 Miksi kortit 1 ja 3 sanotaan näin (Vesa 7.9.2026): "eikö nuo väitteet
 * tue paikallisia ole tässä vaiheessa aika väärin koska ohjaamme Haltiin jne."
 * Hän oli oikeassa, ja vika oli katteeton lupaus eikä sanamuoto:
 *
 *  - Kortti 3 lupasi "Ei välikäsiä" sivulla, jonka kaupallinen sisältö on
 *    pääosin provisiollisia merkkimainoksia (Halti, Sukkamestarit, Finlayson,
 *    Nanso, Kalevala, Nordic Buddies, Scandinavian Outdoor, Suomikauppa,
 *    IVALO). Niistä me OLEMME välikäsi: otamme komission. Väite oli siis
 *    epätosi juuri siinä kohtaa sivua, jossa raha liikkuu, ja se oli lisäksi
 *    ristiriidassa saman sivun oman AffiliateDisclosuren kanssa.
 *  - Kortti 1 lupasi että "mukaan pääsee vain lappilaisia yrityksiä", vaikka
 *    yksikään yllä luetelluista merkeistä ei ole lappilainen. Lupaus koski
 *    aina vain putiikkihakemistoa (kaikki Lapissa) — nyt se
 *    myös sanoo niin.
 *
 * Mikä on totta ja siksi jää: putiikkilinkit menevät giftsin hakemistoon ja
 * sieltä yrittäjän omaan kauppaan, eikä yhdellekään putiikille ole reittiä
 * Workerin PARTNERS-kartassa ⇒ niistä emme saa senttiäkään. Kortti 3 kertoo
 * nyt molemmat puolet: mistä emme ota provisiota ja mistä otamme.
 *
 * 🔴 Älä palauta ehdotonta muotoa ("suoraan käsityöläiselle", "ei välikäsiä")
 * niin kauan kuin sivulla on yksikin affiliate-CTA. Kuluttajansuojalain 2:6 §
 * ja UCPD kieltävät olennaisesti harhaanjohtavan tiedon myös silloin, kun se
 * on vain vanhentunut.
 *
 * Kortit 1, 2 ja 4 kertovat vain sen, mikä on luettu putiikkien omilta sivuilta. Luvut ja lukupäivä
 * tulevat putiikkilistasta (%verkossa%, %luettu%, src/data/putiikkilista.mjs), ei käännöksestä.
 */
const COPY = {
  fi: [
    {
      title: 'Aitoja tuotteita',
      body: 'Luimme putiikkien tiedot niiden omilta sivuilta %luettu%. Jokaisella on myymälä Lapissa.',
    },
    {
      title: 'Tilaa kotiin',
      body: '%verkossa% putiikilla on oma verkkokauppa. Osa niistä lähettää vain Suomeen, osa myös ulkomaille.',
    },
    {
      title: 'Tue paikallisia',
      body: 'Putiikeista tilaat suoraan yrittäjältä, emmekä ota siitä provisiota. Merkkituotteiden mainoksista saamme komission, ja se kerrotaan jokaisen kohdalla.',
    },
    {
      title: 'Täydellinen lahja',
      body: 'Lauri Handicrafts kaivertaa nimen kuksaan, Marttiini puukon terään ja Rovaniemi Souvenirs Shop poronsarveen. Kaikissa kolmessa se on ilmaista.',
    },
  ],
  en: [
    {
      title: 'Authentic products',
      body: 'We read each shop’s details on its own website on %luettu%. Every one of them has a shop in Lapland.',
    },
    {
      title: 'Order to your door',
      body: '%verkossa% of the shops have their own online store. Some deliver only within Finland, others also ship abroad.',
    },
    {
      title: 'Support locals',
      body: 'Order from a boutique and you buy straight from the owner; we take no cut. On the brand ads we earn a commission, and we say so at every one.',
    },
    {
      title: 'A souvenir that lasts',
      body: 'Lauri Handicrafts engraves a name on a kuksa, Marttiini on a knife blade and Rovaniemi Souvenirs Shop on reindeer antler. All three do it free of charge.',
    },
  ],
  de: [
    {
      title: 'Authentische Produkte',
      body: 'Die Angaben zu den Läden haben wir am %luettu% auf deren eigenen Websites nachgelesen. Alle haben ein Ladengeschäft in Lappland.',
    },
    {
      title: 'Lieferung nach Hause',
      body: '%verkossa% der Läden haben einen eigenen Onlineshop. Einige liefern nur innerhalb Finnlands, andere auch ins Ausland.',
    },
    {
      title: 'Regional einkaufen',
      body: 'In den Boutiquen bestellen Sie direkt beim Betrieb, ohne Provision für uns. Bei den Markenanzeigen erhalten wir eine Provision – das steht bei jeder dabei.',
    },
    {
      title: 'Geschenk und Souvenir',
      body: 'Lauri Handicrafts graviert einen Namen in die Kuksa, Marttiini in die Messerklinge und der Rovaniemi Souvenirs Shop in Rentiergeweih. Alle drei machen das kostenlos.',
    },
  ],

  ja: [
    {
      title: '本物の商品',
      body: '各店の情報は、%luettu%にそれぞれの公式サイトで確認しました。どの店もラップランドに実店舗があります。',
    },
    {
      title: 'ご自宅まで配送',
      body: 'このうち%verkossa%軒が自社のオンラインショップを運営しています。発送先がフィンランド国内のみの店と、海外にも発送する店があります。',
    },
    {
      title: '地元を応援',
      body: 'ブティックへのご注文は事業者に直接届き、当サイトは手数料を受け取りません。ブランド広告経由のご購入では手数料を受け取り、その旨を各広告に明記しています。',
    },
    {
      title: '記憶に残る贈り物',
      body: 'Lauri Handicraftsはククサに、Marttiiniはナイフの刃に、Rovaniemi Souvenirs Shopはトナカイの角に名前を彫ってくれます。3軒とも無料です。',
    },
  ],
  es: [
    { title: 'Productos auténticos', body: 'Consultamos los datos de cada tienda en su propia web el %luettu%. Todas tienen un local en Laponia.' },
    { title: 'Pida a domicilio', body: '%verkossa% de estos comercios tienen tienda online propia. Algunos envían solo dentro de Finlandia y otros también al extranjero.' },
    { title: 'Apoye lo local', body: 'En las boutiques compra directamente al negocio y nosotros no cobramos comisión. En los anuncios de marcas sí la recibimos, y lo indicamos en cada uno.' },
    { title: 'Un regalo que dura', body: 'Lauri Handicrafts graba un nombre en la kuksa, Marttiini en la hoja del cuchillo y Rovaniemi Souvenirs Shop en el asta de reno. Las tres lo hacen gratis.' },
  ],
  'pt-BR': [
    { title: 'Produtos autênticos', body: 'Consultamos as informações no site de cada loja em %luettu%. Todas têm loja física na Lapônia.' },
    { title: 'Peça para sua casa', body: '%verkossa% dessas lojas também têm loja virtual própria. Algumas entregam só na Finlândia, outras também enviam para o exterior.' },
    { title: 'Apoie quem é local', body: 'Nas boutiques você compra direto do negócio e não ficamos com comissão. Nos anúncios de marcas recebemos comissão, e avisamos em cada um deles.' },
    { title: 'Uma lembrancinha que dura', body: 'A Lauri Handicrafts grava um nome na kuksa, a Marttiini na lâmina da faca e a Rovaniemi Souvenirs Shop no chifre de rena. Nas três, a gravação é gratuita.' },
  ],
  'zh-CN': [
    { title: '正宗商品', body: '我们于%luettu%在各店官网查阅了店铺信息。所有店家在拉普兰都有实体店。' },
    { title: '送货到家', body: '其中%verkossa%家有自己的网店。有的只在芬兰境内配送，有的也可寄往其他国家。' },
    { title: '支持本地', body: '在精品店下单，货款直接付给店家，我们不抽成。通过品牌广告购买时我们会获得佣金，每则广告都会注明。' },
    { title: '历久弥新的礼物', body: 'Lauri Handicrafts 可在库克萨杯上刻名，Marttiini 可在刀刃上刻名，Rovaniemi Souvenirs Shop 可在驯鹿角上刻名，三家均免费。' },
  ],
  ko: [
    { title: '정품 보장', body: '각 매장 정보는 %luettu%에 해당 매장의 웹사이트에서 확인했습니다. 모두 라플란드에 오프라인 매장이 있습니다.' },
    { title: '자택으로 주문', body: '이 가운데 %verkossa%곳은 자체 온라인 스토어를 운영합니다. 핀란드 국내로만 배송하는 곳도 있고 해외로 배송하는 곳도 있습니다.' },
    { title: '현지인을 응원하세요', body: '부티크 주문은 사업자에게 바로 가고 저희는 수수료를 받지 않습니다. 브랜드 광고를 통한 구매에서는 수수료를 받으며, 광고마다 이를 밝힙니다.' },
    { title: '오래 남는 기념품', body: 'Lauri Handicrafts는 쿡사 컵에, Marttiini는 칼날에, Rovaniemi Souvenirs Shop은 순록 뿔에 이름을 새겨 줍니다. 세 곳 모두 무료입니다.' },
  ],
  fr: [
    { title: 'Produits authentiques', body: 'Nous avons relevé les informations de chaque boutique sur son propre site le %luettu%. Toutes ont un magasin en Laponie.' },
    { title: 'Livraison à domicile', body: 'Parmi ces boutiques, %verkossa% ont leur propre boutique en ligne. Certaines livrent uniquement en Finlande, d’autres expédient aussi à l’étranger.' },
    { title: "Soutenir le local", body: 'Dans les boutiques, vous commandez directement auprès de l\'entreprise, sans commission pour nous. Sur les annonces de marques, nous en percevons une et nous l\'indiquons à chaque fois.' },
    { title: 'Un souvenir qui dure', body: 'Lauri Handicrafts grave un nom sur la kuksa, Marttiini sur la lame du couteau et Rovaniemi Souvenirs Shop sur du bois de renne. C’est gratuit dans les trois boutiques.' },
  ],
  it: [
    { title: 'Prodotti autentici', body: 'Abbiamo consultato le informazioni di ogni negozio sul suo sito il %luettu%. Tutti hanno un punto vendita in Lapponia.' },
    { title: 'Consegna a domicilio', body: '%verkossa% di questi negozi hanno un proprio shop online. Alcuni spediscono solo in Finlandia, altri anche all’estero.' },
    { title: 'Sostenga il locale', body: 'Nelle boutique ordina direttamente dall\'attività, senza commissioni per noi. Sugli annunci dei marchi riceviamo una commissione e lo indichiamo ogni volta.' },
    { title: 'Un ricordo che dura', body: 'Lauri Handicrafts incide un nome sulla kuksa, Marttiini sulla lama del coltello e Rovaniemi Souvenirs Shop sul corno di renna. Tutti e tre lo fanno gratuitamente.' },
  ],
  nl: [
    { title: 'Authentieke producten', body: 'De gegevens van elke winkel hebben we op %luettu% nagelezen op de eigen website. Ze hebben allemaal een fysieke winkel in Lapland.' },
    { title: 'Thuisbezorging', body: '%verkossa% van de winkels hebben een eigen webshop. Sommige bezorgen alleen binnen Finland, andere verzenden ook naar het buitenland.' },
    { title: 'Steun lokale makers', body: 'Bij de boutiques bestelt u rechtstreeks bij de ondernemer, zonder commissie voor ons. Bij merkadvertenties krijgen we wel commissie, en dat vermelden we er telkens bij.' },
    { title: 'Een souvenir dat blijft', body: 'Lauri Handicrafts graveert een naam in de kuksa, Marttiini in het lemmet van het mes en Rovaniemi Souvenirs Shop in rendiergewei. Bij alle drie is dat gratis.' },
  ],
  sv: [
    { title: 'Äkta produkter', body: 'Vi läste uppgifterna på butikernas egna webbplatser den %luettu%. Alla har en fysisk butik i Lappland.' },
    { title: 'Beställ hem till dörren', body: '%verkossa% av butikerna har en egen webbutik. En del skickar bara inom Finland, andra även utomlands.' },
    { title: 'Stöd lokala', body: 'Hos butikerna beställer du direkt av företagaren, utan provision till oss. På varumärkesannonserna får vi provision, och det står vid varje annons.' },
    { title: 'En souvenir som håller', body: 'Lauri Handicrafts graverar ett namn på kåsan, Marttiini på knivbladet och Rovaniemi Souvenirs Shop på renhorn. Det är gratis hos alla tre.' },
  ],
} as const;

const ICONS = [ShieldCheck, Truck, Heart, Gift] as const;
const COLORS = [
  'bg-amber/10 text-amber',
  'bg-forest/10 text-forest',
  'bg-rose-100 text-rose-600',
  'bg-violet-100 text-violet-600',
] as const;

export default function WhyBuyFromUs() {
  const { lang } = useLang();
  const reasons = COPY[lang];

  return (
    <section className="py-16 px-4 bg-cream">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {reasons.map((r, i) => {
            const Icon = ICONS[i];
            return (
              <div
                key={r.title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 text-center max-lg:text-left flex flex-col h-full"
              >
                {/* Alle 1024 px kortin koko sisältö vasemmalle (Vesa 18.10.2026: korttien sisältö ja leipäteksti
                    yhdestä reunasta; puhelimella kortti on ruudun levyinen ja 3–4-rivinen keskitetty teksti hyppi).
                    Tietokoneella neljä kapeaa korttia rinnakkain keskitettyinä kuten ennen. */}
                <div className={`w-14 h-14 ${COLORS[i]} rounded-xl flex items-center justify-center mx-auto max-lg:mx-0 mb-4`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading text-xl text-night mb-2 [text-wrap:balance]">{r.title}</h3>
                <p className="text-warm-gray text-sm leading-relaxed [text-wrap:pretty]">{luvuilla(r.body, lang)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
