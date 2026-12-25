import { Store, ArrowRight } from 'lucide-react';
import { useLang, type Lang } from '../lang';
import { sisterHref } from '../lib/sisterHref';

/**
 * Cross-link to laplandgifts.com, the network's online shop.
 *
 * 🔴 REWRITTEN 2026-08-10 (Vesa: "miksi meillä edelleen on jokin coming soon").
 * Every one of the twelve languages announced a shop that was "in the works"
 * and promised that "until it opens, every link here goes straight to a local
 * boutique". laplandgifts.com OPENED ON 2026-07-31 and has been a full
 * multi-page shop since. So this block had been telling twelve languages
 * something untrue for ten days, and it was doing it on the page whose entire
 * job is to send people to that shop.
 *
 * The pattern to watch for: copy written in the future tense outlives the
 * launch it was written for. Anything that says "coming", "soon" or "in the
 * works" needs an owner and a date, or it becomes a lie on a schedule.
 *
 * 🔴 Colours corrected in the same pass. The gradient ended on #064e3b, a dark
 * emerald that is in no network palette, with an amber radial over it. Now:
 * deep-night → slate → finland-blue, with pink and arctic-cyan washes. Those
 * are the network's actual tokens.
 *
 * 🔴 `noreferrer` removed. laplandgifts.com is OUR OWN site and a registered
 * Daisycon media; stripping the Referer on a network link throws away the
 * attribution that tells us the traffic came from store. Same fix as the
 * footer network links (monorepo 9c7bca9).
 */

/**
 * 🔴 REWRITTEN AGAIN 2026-09-06 (Vesa: "eikö tämä ole aika tuhraa? kuka edes
 * tiesi että se oli kiinni?"). The 10.8. fix replaced "coming soon" with "our
 * shop is open" — but "open" is only news to someone who thought it was
 * closed, and nobody did. An announcement is not a benefit. The heading now
 * says what the reader gets (a gift delivered home) and the body draws the
 * line between the two sites in one breath: this page = where to buy in
 * Lapland, LaplandGifts = the rest. The eyebrow is the domain itself, so the
 * button's destination is never a surprise.
 */
// Kuvakaappauksen alt (laplandgifts.comin etusivu) kaikilla kielillä, gate:a11y-nimet 24.10.2026.
const SHOT_ALT: Record<Lang, string> = {
  en: 'laplandgifts.com: Lapland souvenirs and Finnish gifts',
  fi: 'laplandgifts.com: Lapin tuliaiset ja suomalaiset lahjat',
  sv: 'laplandgifts.com: souvenirer från Lappland och finska presenter',
  de: 'laplandgifts.com: Mitbringsel aus Lappland und finnische Geschenke',
  es: 'laplandgifts.com: recuerdos de Laponia y regalos finlandeses',
  fr: 'laplandgifts.com : souvenirs de Laponie et cadeaux finlandais',
  it: 'laplandgifts.com: souvenir dalla Lapponia e regali finlandesi',
  nl: 'laplandgifts.com: souvenirs uit Lapland en Finse cadeaus',
  'pt-BR': 'laplandgifts.com: lembranças da Lapônia e presentes finlandeses',
  ja: 'laplandgifts.com：ラップランドのお土産とフィンランドのギフト',
  ko: 'laplandgifts.com: 라플란드 기념품과 핀란드 선물',
  'zh-CN': 'laplandgifts.com：拉普兰纪念品和芬兰礼物',
};

const COPY = {
  fi: {
    eyebrow: 'laplandgifts.com',
    heading: 'Lahja kotiin toimitettuna',
    body:
      'Kaiken ei tarvitse mahtua matkalaukkuun. LaplandGifts toimittaa suomalaiset lahjat, herkut ja käsityöt kotiovelle, myös ulkomaille. Tämä sivu kertoo, mistä ostat paikan päällä; loput hoitaa LaplandGifts.',
    cta: 'Selaa lahjoja',
  },
  en: {
    eyebrow: 'laplandgifts.com',
    heading: 'Gifts delivered to your door',
    body:
      'Not everything has to fit in the suitcase. LaplandGifts ships Finnish gifts, treats and crafts to your home, abroad included. This page tells you where to buy in Lapland itself; LaplandGifts handles the rest.',
    cta: 'Browse the gifts',
  },
  de: {
    eyebrow: 'laplandgifts.com',
    heading: 'Geschenke bis vor die Haustür',
    body:
      'Nicht alles muss in den Koffer passen. LaplandGifts liefert finnische Geschenke, Delikatessen und Handwerk nach Hause, auch ins Ausland. Diese Seite zeigt, wo Sie in Lappland selbst einkaufen; den Rest übernimmt LaplandGifts.',
    cta: 'Geschenke ansehen',
  },
  ja: {
    eyebrow: 'laplandgifts.com',
    heading: 'ギフトはご自宅までお届け',
    body:
      'すべてをスーツケースに詰める必要はありません。LaplandGifts はフィンランドのギフト、食品、工芸品を海外を含むご自宅までお届けします。このページは現地でどこで買うかをご案内し、残りは LaplandGifts が引き受けます。',
    cta: 'ギフトを見る',
  },
  es: {
    eyebrow: 'laplandgifts.com',
    heading: 'Regalos entregados en su casa',
    body:
      'No todo tiene que caber en la maleta. LaplandGifts envía regalos, delicias y artesanía de Finlandia a su domicilio, también al extranjero. Esta página le dice dónde comprar en la propia Laponia; del resto se ocupa LaplandGifts.',
    cta: 'Ver los regalos',
  },
  'pt-BR': {
    eyebrow: 'laplandgifts.com',
    heading: 'Presentes entregues na sua porta',
    body:
      'Nem tudo precisa caber na mala. A LaplandGifts envia presentes, guloseimas e artesanato finlandês para a sua casa, inclusive no exterior. Esta página mostra onde comprar na própria Lapônia; do resto cuida a LaplandGifts.',
    cta: 'Ver os presentes',
  },
  'zh-CN': {
    eyebrow: 'laplandgifts.com',
    heading: '礼物直接送到家',
    body:
      '不必什么都塞进行李箱。LaplandGifts 把芬兰的礼品、美味和手工艺品送到您家，也寄往国外。本页告诉您在拉普兰当地去哪里买，其余的交给 LaplandGifts。',
    cta: '挑选礼物',
  },
  ko: {
    eyebrow: 'laplandgifts.com',
    heading: '선물은 집으로 배송',
    body:
      '모든 것을 여행 가방에 넣을 필요는 없습니다. LaplandGifts가 핀란드의 선물, 먹거리, 수공예품을 해외까지 집으로 배송합니다. 이 페이지는 라플란드 현지에서 어디서 살지 알려 드리고, 나머지는 LaplandGifts가 맡습니다.',
    cta: '선물 보기',
  },
  fr: {
    eyebrow: 'laplandgifts.com',
    heading: 'Des cadeaux livrés chez vous',
    body:
      'Tout ne doit pas tenir dans la valise. LaplandGifts livre cadeaux, gourmandises et artisanat finlandais à domicile, y compris à l’étranger. Cette page vous dit où acheter en Laponie même ; LaplandGifts s’occupe du reste.',
    cta: 'Voir les cadeaux',
  },
  it: {
    eyebrow: 'laplandgifts.com',
    heading: 'Regali consegnati a casa',
    body:
      'Non tutto deve entrare in valigia. LaplandGifts consegna regali, specialità e artigianato finlandese a casa, estero compreso. Questa pagina dice dove comprare in Lapponia di persona; al resto pensa LaplandGifts.',
    cta: 'Vedi i regali',
  },
  nl: {
    eyebrow: 'laplandgifts.com',
    heading: 'Cadeaus thuisbezorgd',
    body:
      'Niet alles hoeft in de koffer te passen. LaplandGifts bezorgt Finse cadeaus, lekkernijen en ambacht aan huis, ook in het buitenland. Deze pagina vertelt waar u in Lapland zelf koopt; de rest regelt LaplandGifts.',
    cta: 'Bekijk de cadeaus',
  },
  sv: {
    eyebrow: 'laplandgifts.com',
    heading: 'Presenter levererade hem',
    body:
      'Allt behöver inte få plats i resväskan. LaplandGifts levererar finska presenter, delikatesser och hantverk hem till dig, även utomlands. Den här sidan berättar var du handlar i Lappland på plats; resten sköter LaplandGifts.',
    cta: 'Se presenterna',
  },
} as const;

export default function GiftsHubBanner() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="px-4 py-12 sm:py-16 bg-cream">
      <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden relative shadow-md">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #0F172A 0%, #1e293b 45%, #002F6C 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background:
              'radial-gradient(circle at 20% 30%, rgba(236,72,153,0.32), transparent 55%), radial-gradient(circle at 80% 70%, rgba(6,182,212,0.28), transparent 55%)',
          }}
        />

        <div className="relative px-6 sm:px-10 py-10 sm:py-14 grid grid-cols-1 md:grid-cols-[1fr_minmax(280px,42%)] gap-8 md:gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[#7DD3FC] text-xs font-bold tracking-[0.25em] uppercase">
              <Store className="w-3.5 h-3.5" />
              {t.eyebrow}
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl text-white mt-3 leading-tight [text-wrap:balance]">
              {t.heading}
            </h2>
            <p className="text-white/75 text-base mt-4 leading-relaxed max-w-xl [text-wrap:pretty]">
              {t.body}
            </p>
            <a
              href={sisterHref('https://laplandgifts.com', lang)}
              target="_blank"
              rel="noopener"
              className="group mt-7 inline-flex items-center gap-2 px-7 py-3.5 bg-[#DB2777] text-white font-bold rounded-full hover:bg-[#DB2777] transition-colors shadow-[0_14px_30px_-12px_rgba(236,72,153,0.8)] whitespace-nowrap min-h-[44px]"
            >
              {t.cta}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* The shop itself, as a framed capture of laplandgifts.com's front page with light
              behind it (Vesa 6.9.: "mikset tähän ota kuvaa gifts etusivulta ja liitä tähän,
              vähän valoja päälle"). A capture of our own site is a new asset, so the
              one-image-one-site rule is not touched. Same idiom as the app promo's phone. */}
          <a
            href={sisterHref('https://laplandgifts.com', lang)}
            target="_blank"
            rel="noopener"
            aria-label={t.cta}
            className="group relative block"
          >
            <div aria-hidden className="absolute -inset-6 rounded-[36px] bg-[#EC4899]/30 blur-3xl" />
            <div aria-hidden className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-[#06B6D4]/35 blur-3xl" />
            <div aria-hidden className="absolute -bottom-8 left-6 h-32 w-48 rounded-full bg-[#34D399]/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-[18px] border border-white/20 bg-[#0F172A] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:-translate-y-1">
              {/* Browser chrome: three dots and the address, so the capture reads as a live site. */}
              <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.06] px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="ml-2 truncate rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium tracking-wide text-white/70">laplandgifts.com</span>
              </div>
              <img
                src="/img/gifts/gifts-front.webp"
                srcSet="/img/gifts/gifts-front-640.webp 640w, /img/gifts/gifts-front.webp 1280w"
                sizes="(min-width: 768px) 40vw, 90vw"
                alt={SHOT_ALT[lang]}
                width={1280}
                height={760}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
