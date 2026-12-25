import { useLang } from '../lang';
import { luvuilla } from '../lib/luvut';
import { osioon } from '../lib/osiot';
import GradientPlaceholder from './GradientPlaceholder';

const COPY = {
  fi: {
    eyebrow: 'Tarinat tuotteiden takana',
    titleA: 'Kun ostat Lapista,',
    titleB: 'tuet elämäntapaa.',
    body:
      'Inarissa toimii hopeapaja Samekki, jonka Sami Laitin vanhemmat perustivat vuonna 1984. Nyt korut tekee Sami itse. Rovaniemen Pohjolankadulla on tehty puukkoja vuodesta 1924, ja Lauri Handicraftsin pajassa työtä pääsee katsomaan. Äkäslompolon Mailan Putiikkia pitää jo perheen toinen sukupolvi. Nämä tiedot ovat putiikkien omilta sivuilta, luettu %luettu%.',
    facts: 'Hakemistossa on %kaikki% lappilaista putiikkia, ja %verkossa% niistä toimittaa myös verkkokaupasta.',
    browse: 'Selaa putiikkeja',
  },
  en: {
    eyebrow: 'Stories behind the products',
    titleA: 'When you buy from Lapland,',
    titleB: 'you support a way of life.',
    body:
      'Samekki in Inari is a silver workshop that Sami Laiti’s parents founded in 1984, and today Sami makes the jewellery himself. Knives have been made on Pohjolankatu in Rovaniemi since 1924, and you can watch the work in the Lauri Handicrafts workshop. Mailan Putiikki in Äkäslompolo is already in its second generation. These details come from the shops’ own websites, read on %luettu%.',
    facts: 'The directory lists %kaikki% Lapland boutiques, and %verkossa% of them also ship from an online store.',
    browse: 'Browse the boutiques',
  },
  de: {
    eyebrow: 'Geschichten hinter den Produkten',
    titleA: 'Wer in Lappland einkauft,',
    titleB: 'unterstützt eine Lebensweise.',
    body:
      'Die Silberwerkstatt Samekki in Inari wurde 1984 von Sami Laitis Eltern gegründet, und heute fertigt Sami den Schmuck selbst. In der Pohjolankatu in Rovaniemi werden seit 1924 Messer hergestellt, und in der Werkstatt von Lauri Handicrafts können Sie bei der Arbeit zusehen. Mailan Putiikki in Äkäslompolo wird bereits in zweiter Generation geführt. Diese Angaben stammen von den Websites der Läden, Stand %luettu%.',
    facts: 'Das Verzeichnis führt %kaikki% Boutiquen aus Lappland, %verkossa% davon mit eigenem Online-Shop.',
    browse: 'Boutiquen ansehen',
  },

  ja: {
    eyebrow: '商品の背景にある物語',
    titleA: 'ラップランドでお買い物をすることは、',
    titleB: 'ここでの暮らしを支えることです。',
    body:
      'イナリの銀細工工房Samekkiは、1984年にサミ・ライティさんの両親が始めました。今はサミさん自身がジュエリーを作っています。ロヴァニエミのPohjolankatu通りでは1924年からナイフが作られており、Lauri Handicraftsの工房では作業の様子を見学できます。アカスロンポロのMailan Putiikkiは、すでに二代目が営んでいます。以上は%luettu%に各店の公式サイトで確認した内容です。',
    facts: 'ディレクトリには%kaikki%軒のラップランドのブティックを掲載しており、そのうち%verkossa%軒はオンラインショップも運営しています。',
    browse: 'ブティックを見る',
  },
  es: {
    eyebrow: 'Historias detrás de los productos',
    titleA: 'Cuando usted compra en Laponia,',
    titleB: 'sostiene una forma de vida.',
    body:
      'El taller de plata Samekki, en Inari, lo fundaron los padres de Sami Laiti en 1984, y hoy es Sami quien hace las joyas. En la calle Pohjolankatu de Rovaniemi se fabrican cuchillos desde 1924, y en el taller de Lauri Handicrafts puede ver cómo se trabaja. Mailan Putiikki, en Äkäslompolo, va ya por la segunda generación. Estos datos proceden de las webs de las propias tiendas, consultadas el %luettu%.',
    facts: 'El directorio reúne %kaikki% boutiques de Laponia, y %verkossa% de ellas también envían desde su tienda en línea.',
    browse: 'Ver las boutiques',
  },
  'pt-BR': {
    eyebrow: 'As histórias por trás dos produtos',
    titleA: 'Quando você compra na Lapônia,',
    titleB: 'você sustenta um modo de vida.',
    body:
      'O ateliê de prataria Samekki, em Inari, foi fundado pelos pais de Sami Laiti em 1984, e hoje é o próprio Sami quem faz as joias. Na rua Pohjolankatu, em Rovaniemi, fabricam-se facas desde 1924, e na oficina da Lauri Handicrafts você pode ver o trabalho sendo feito. A Mailan Putiikki, em Äkäslompolo, já está na segunda geração. Essas informações vêm dos sites das próprias lojas, consultados em %luettu%.',
    facts: 'O diretório reúne %kaikki% boutiques da Lapônia, e %verkossa% delas também vendem em loja on-line.',
    browse: 'Ver as boutiques',
  },
  'zh-CN': {
    eyebrow: '产品背后的故事',
    titleA: '当您在拉普兰购物时，',
    titleB: '您支持的是一种生活方式。',
    body:
      '伊纳里的 Samekki 银饰工坊由 Sami Laiti 的父母于1984年创办，如今首饰由 Sami 亲手制作。罗瓦涅米的 Pohjolankatu 街自1924年起一直有人制作刀具，在 Lauri Handicrafts 的工坊里可以现场观看制作过程。阿卡斯隆波洛的 Mailan Putiikki 已传到第二代。以上信息来自各店官网，查阅日期为%luettu%。',
    facts: '目录收录了 %kaikki% 家拉普兰精品店，其中 %verkossa% 家也提供网上商店。',
    browse: '浏览精品店',
  },
  ko: {
    eyebrow: '상품 뒤에 숨겨진 이야기',
    titleA: '라플란드 제품을 사시면,',
    titleB: '그곳의 삶에 힘이 됩니다.',
    body:
      '이나리의 은세공 공방 Samekki는 1984년 사미 라이티(Sami Laiti)의 부모님이 세웠고, 지금은 사미 라이티가 직접 장신구를 만듭니다. 로바니에미의 Pohjolankatu 거리에서는 1924년부터 칼을 만들어 왔으며, Lauri Handicrafts 공방에서는 작업하는 모습을 볼 수 있습니다. 애캐슬롬폴로의 Mailan Putiikki는 이미 2대째 이어지고 있습니다. 이 내용은 %luettu%에 각 매장 웹사이트에서 확인한 것입니다.',
    facts: '디렉터리에는 라플란드 부티크 %kaikki%곳이 실려 있으며, 그중 %verkossa%곳은 온라인 상점도 운영합니다.',
    browse: '부티크 보기',
  },
  fr: {
    eyebrow: 'Les histoires derrière les produits',
    titleA: 'Quand vous achetez en Laponie,',
    titleB: 'vous soutenez un mode de vie.',
    body:
      'L’atelier d’orfèvrerie Samekki, à Inari, a été fondé en 1984 par les parents de Sami Laiti, et c’est aujourd’hui Sami qui fabrique les bijoux. Rue Pohjolankatu, à Rovaniemi, on fabrique des couteaux depuis 1924, et vous pouvez regarder le travail se faire dans l’atelier de Lauri Handicrafts. Mailan Putiikki, à Äkäslompolo, en est déjà à la deuxième génération. Ces informations proviennent des sites des boutiques, consultés le %luettu%.',
    facts: 'L’annuaire recense %kaikki% boutiques de Laponie, dont %verkossa% disposent aussi d’une boutique en ligne.',
    browse: 'Voir les boutiques',
  },
  it: {
    eyebrow: 'Le storie dietro i prodotti',
    titleA: 'Quando acquista in Lapponia,',
    titleB: 'sostiene un modo di vivere.',
    body:
      'Il laboratorio di argenteria Samekki, a Inari, fu fondato nel 1984 dai genitori di Sami Laiti, e oggi i gioielli li fa Sami in persona. In via Pohjolankatu, a Rovaniemi, si producono coltelli dal 1924, e nel laboratorio di Lauri Handicrafts può vedere come si lavora. Mailan Putiikki, ad Äkäslompolo, è già alla seconda generazione. Queste informazioni provengono dai siti dei negozi, consultati il %luettu%.',
    facts: 'L’elenco raccoglie %kaikki% boutique della Lapponia, %verkossa% delle quali hanno anche un negozio online.',
    browse: 'Vedi le boutique',
  },
  nl: {
    eyebrow: 'De verhalen achter de producten',
    titleA: 'Wanneer u in Lapland koopt,',
    titleB: 'steunt u een manier van leven.',
    body:
      'Zilversmederij Samekki in Inari is in 1984 opgericht door de ouders van Sami Laiti, en nu maakt Sami de sieraden zelf. Aan de Pohjolankatu in Rovaniemi worden sinds 1924 messen gemaakt, en in de werkplaats van Lauri Handicrafts kunt u zien hoe dat gaat. Mailan Putiikki in Äkäslompolo wordt al door de tweede generatie gerund. Deze gegevens komen van de websites van de winkels zelf, geraadpleegd op %luettu%.',
    facts: 'De gids bevat %kaikki% Laplandse boetieks, waarvan er %verkossa% ook een webshop hebben.',
    browse: 'Bekijk de boetieks',
  },
  sv: {
    eyebrow: 'Berättelserna bakom produkterna',
    titleA: 'När du köper från Lappland',
    titleB: 'stödjer du ett sätt att leva.',
    body:
      'Silversmedjan Samekki i Inari grundades 1984 av Sami Laitis föräldrar, och i dag gör Sami smyckena själv. På Pohjolankatu i Rovaniemi har det gjorts knivar sedan 1924, och i Lauri Handicrafts verkstad kan du se hur arbetet går till. Mailan Putiikki i Äkäslompolo drivs redan av andra generationen. Uppgifterna är hämtade från butikernas egna webbplatser den %luettu%.',
    facts: 'Katalogen listar %kaikki% butiker i Lappland, och %verkossa% av dem har även en webbutik.',
    browse: 'Se butikerna',
  },
} as const;

/* ja/zh/ko: otsikon kaksi lausetta ovat 2–3 kertaa latinalaisten kielten mittaisia, joten 60 px:n otsikko 672 px:n
 * palstassa jatkui 3–5 riville ja katkesi kesken sanan ("ラップランドでお買 / い物をすることは、", mitattu 3.10.2026).
 * sm+: koko = clamp(2rem, palstaan mahtuva, suunniteltu), keep-all. Latinalaiset kielet ennallaan (mahtuvat jo).
 * ko:n jälkimmäinen lause (26 em) mahtuisi riville vasta 25 px:llä, joten se saa kaksi tasattua riviä (~45 px) —
 * kolme riviä yhteensä, kunnes lyhyempi natiiviteksti on tarkistettu. */
const CJK_CHAR = /[　-ヿ㐀-鿿가-힯＀-￯]/;
/** Rivin leveysarvio em-yksiköinä: CJK-merkki ja -välimerkki (、。) 1,05 em, välilyönti 0,25, muu 0,4. */
const emWidth = (s: string): number =>
  [...s].reduce((w, ch) => w + (CJK_CHAR.test(ch) ? 1.05 : ch === ' ' ? 0.25 : 0.4), 0);
/** Tätä pidempi lause jaetaan kahdelle riville: 672 px / 21 em = 32 px, pienin sallittu koko. */
const ONE_LINE_MAX_EM = 21;

export default function ArtisanStory() {
  const { lang } = useLang();
  const t = COPY[lang];
  const cjk = CJK_CHAR.test(t.titleA);
  const emB = emWidth(t.titleB);
  // 1,5 em varaa: kahden rivin katko osuu sanaväliin, ei tasan puoliväliin.
  const h2Em = Math.max(emWidth(t.titleA), emB > ONE_LINE_MAX_EM ? emB / 2 + 1.5 : emB);
  // Luvut luetaan putiikkilistasta. Kovakoodattuna ne ajautuivat erilleen listasta.
  const facts = luvuilla(t.facts, lang);

  return (
    <section id="tarina" className="relative py-28 overflow-hidden">
      <GradientPlaceholder
        theme="wood"
        showIcon={false}
        imgSrc="/img/artisan-hands.jpg"
        avifSrcSet="/img/artisan-hands-800.avif 800w, /img/artisan-hands-1200.avif 1200w, /img/artisan-hands-1920.avif 1920w"
        photoKey="artisan-hands"
        ariaLabel={
          lang === 'fi'
            ? 'Veitsi nahkatupessa ja kirves kannon päällä'
            : lang === 'de'
            ? 'Ein Messer in Lederscheide neben einer Axt auf einem Baumstumpf'
            : lang === 'ja'
            ? '切り株の上の革の鞘に入ったナイフと斧'
            : lang === 'es'
            ? 'Un cuchillo en su funda de cuero junto a un hacha sobre un tocón'
            : lang === 'pt-BR'
            ? 'Uma faca em bainha de couro ao lado de um machado sobre um toco de árvore'
            : lang === 'zh-CN'
            ? '树桩上的皮鞘小刀和斧头'
            : lang === 'ko'
            ? '나무 그루터기 위의 가죽 칼집에 든 칼과 도끼'
            : lang === 'fr'
            ? 'Un couteau dans son étui en cuir à côté d’une hache sur une souche'
            : lang === 'it'
            ? 'Un coltello nella sua fodera di cuoio accanto a un’ascia su un ceppo'
            : lang === 'nl'
            ? 'Een mes in een leren schede naast een bijl op een boomstronk'
            : lang === 'sv'
            ? 'En kniv i läderslida bredvid en yxa på en stubbe'
            : 'A knife in a leather sheath beside an axe on a tree stump'
        }
      />
      {/* Side-vignette: dark on left where text sits, lets the image breathe on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-night/85 via-night/50 to-night/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-night/20" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 text-white">
        {/* @container: CJK-otsikon koko lasketaan tämän palstan leveydestä (100cqi). */}
        <div className="@container max-w-2xl max-lg:mx-auto text-center lg:text-left">
          <span className="text-sm tracking-[0.3em] uppercase text-amber-light font-bold">
            {t.eyebrow}
          </span>

          <h2
            className={`font-heading text-4xl mt-4 leading-tight [text-wrap:balance] ${cjk ? `${lang === 'ko' ? '[word-break:keep-all]' : 'sm:[word-break:keep-all]'} [overflow-wrap:anywhere] sm:[--h2-max:3rem] md:[--h2-max:3.75rem] sm:[font-size:clamp(2rem,calc(100cqi/var(--h2-em)),var(--h2-max))]` : 'sm:text-5xl md:text-6xl'}`}
            style={cjk ? { ['--h2-em' as string]: h2Em.toFixed(2) } : undefined}
          >
            {/* Puhelimessa (kiinteä 36 px) ja/zh-lause ei mahdu riville, ja keep-all jättäisi välimerkin yksin
                ("购物时 / ，"); ko katkeaa sanavälistä kaikilla leveyksillä. */}
            {/* block (ei <br> + inline): jälkimmäinen lause tasataan omana lohkonaan, jos se rivittyy. */}
            {t.titleA}
            <span className="block text-amber-light">{t.titleB}</span>
          </h2>

          <p className="text-white/85 text-lg mt-8 leading-relaxed [text-wrap:pretty] text-left">
            {luvuilla(t.body, lang)}
          </p>
          {/* Luvut yhtenä virkkeenä tekstin jatkona, ei kolmena lasilaattana. Vesa 6.9.:
              "tämä osio on lukujen osalta visuaalisesti todella AI slop". Laatat olivat
              geneerinen laskeutumissivun kuvio, ja niiden ensimmäinen luku ("100+ vuotta
              käsityöperinnettä") oli väite, jolle ei ole lähdettä — se on pudotettu
              (CLAUDE.md: ei keksittyjä tilastoja). Jäljelle jäävät kaksi lukua tulevat
              datasta ja johtavat hakemistoon, jossa ne voi tarkistaa. */}
          <p className="text-white/85 text-lg mt-6 leading-relaxed [text-wrap:pretty] text-left">
            {facts.split(/(\d+)/).map((part, i) =>
              /^\d+$/.test(part) ? (
                <b key={i} className="font-semibold text-amber-light">{part}</b>
              ) : (
                part
              ),
            )}
          </p>
          <a
            href={osioon('putiikit')}
            className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-amber-light/70 bg-night/30 px-5 text-sm font-semibold text-amber-light shadow-[0_12px_28px_-14px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-[background-color,color,transform] duration-150 hover:-translate-y-0.5 hover:bg-amber-light hover:text-night active:scale-[0.97]"
          >
            {t.browse}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
