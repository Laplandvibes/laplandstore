// GENEROITU TIEDOSTO. Lähde: scripts/sisalto/laplandstore.json (SEO-asiantuntijan ja sisältöstrategin tekstit 24.–25.12.2026).
// Älä muokkaa käsin. Aja työkalut/generoi_koodi.py, jos lähdetiedosto muuttuu.
import type { Lang } from '../i18n/useLang';

export interface Kortti {
  myy: string; tekee: string; matka: string; linkki: string; aukiolo_linkki?: string;
}
export interface Paikka {
  id: string; h3?: string; kappaleet?: string[]; kortti?: Kortti; kuva?: string; linkki?: string;
}
export interface Osio {
  id: string; h2?: string; kappaleet?: string[]; paikat?: Paikka[];
  luettelo?: string[]; luettelo_tyyppi?: string; kappaleet_luettelon_jalkeen?: string[];
}
export interface Kysymys { id?: string; kysymys: string; vastaus: string; }
export interface Verkostolinkki { teksti: string; ankkuri?: string; osoite?: string; }
export interface SivuTeksti {
  title: string; kuvaus: string; h1: string; johdanto: string;
  osiot: Osio[]; verkostolinkki?: Verkostolinkki; kysymykset?: Kysymys[];
}
export interface KuvaTieto {
  src: string; mob: string; alt: Record<Lang, string>; caption: Record<Lang, string>;
  tekija?: string | null; lisenssi?: string | null; lisenssin_osoite?: string | null; lahde?: string | null;
}
export interface KorttiKuva {
  src: string; alt: Record<Lang, string>; caption: Record<Lang, string>;
  tekija?: string | null; lisenssi?: string | null; lisenssin_osoite?: string | null; lahde?: string | null;
}
export interface SivuData {
  key: string; slug: string; path: string;
  hero: KuvaTieto;
  inline: { osio: string; src: string; mob: string; alt: Record<Lang, string>; caption: Record<Lang, string>; tekija?: string; lisenssi?: string; lisenssin_osoite?: string; lahde?: string }[];
  cardImgs: Record<string, KorttiKuva>;
  langs: Record<Lang, SivuTeksti>;
}

export const SIVUT: Record<string, SivuData> = {
 "etusivu": {
  "key": "etusivu",
  "slug": "",
  "path": "/",
  "langs": {
   "en": {
    "title": "Lapland shops and crafts, town by town",
    "kuvaus": "Where in Lapland to buy a knife, a kuksa, Sámi handicrafts or a wool jumper. We tell you who makes their own, who sells for others and how to get there.",
    "h1": "Lapland shops and crafts",
    "johdanto": "The same souvenir is sold all over Lapland, and the maker’s own shop is easy to miss. We have gathered shops from Rovaniemi to Inari and say for each one whether it makes its own products. Choose the town you are in, or the thing you are looking for.",
    "osiot": [
     {
      "id": "paikat",
      "h2": "Choose a town",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "Rovaniemi",
        "kappaleet": [
         "Three shopping centres, a knife workshop and the makers of reindeer leather bags, all in one city. Good for gifts and for the winter boots you left at home."
        ],
        "linkki": "/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "Santa Claus Village",
        "kappaleet": [
         "Six shops close to the Arctic Circle line. Two of them put a name on your gift at no extra cost."
        ],
        "linkki": "/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "Levi",
        "kappaleet": [
         "Everything is within walking distance. Knives, down jackets, groceries and a place to leave your bags are all in the centre."
        ],
        "linkki": "/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "Ylläs",
        "kappaleet": [
         "Two villages, and Äkäslompolo is the one for shopping. Three addresses along one road sell handicrafts."
        ],
        "linkki": "/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "Saariselkä",
        "kappaleet": [
         "Berry jam from the village, mittens from the fell top and a wool jumper from a family farm."
        ],
        "linkki": "/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "Inari",
        "kappaleet": [
         "The strongest place in the north for Sámi handicrafts and jewellery. In two of the shops, the jewellery is made in the same building."
        ],
        "linkki": "/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "Worth a stop elsewhere in Lapland",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Pentik Hill, Posio",
        "kappaleet": [
         "Beside the ceramics factory in Posio is a shop with discontinued designs, test pieces and seconds. Collectors of old Pentik will find cups from the 1970s and 1980s. The coffee cup museum is free, and glass corridors lead from one building to the next. That is reason enough to drive to Posio, even if your cupboards are full."
        ],
        "kortti": {
         "myy": "Ceramics, test pieces and vintage Pentik tableware",
         "tekee": "Made in the factory next door",
         "matka": "In Posio, beside the ceramics factory",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "This silver workshop in Hetta sells traditional Lapland jewellery and its own designs. They also repair and polish jewellery, and there is a small museum, described on our [workshops page](/workshops/)."
        ],
        "kortti": {
         "myy": "Silver jewellery, antler pendants and local knitwear",
         "tekee": "Makes its own jewellery",
         "matka": "In Hetta village, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone, Enontekiö",
        "kappaleet": [
         "At the same address as Hetta Silver is a clothes shop for the whole family. It is not a souvenir shop, but if you left your hat somewhere along the way, you can replace it here. Brands include Luhta, Nanso and Rukka."
        ],
        "kortti": {
         "myy": "Clothes and accessories for the whole family",
         "tekee": "Sells other brands",
         "matka": "In Hetta village, Enontekiö",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki, Pello",
        "kappaleet": [
         "If you are driving from Rovaniemi to Levi or Ylläs, you can take the route along the Tornionjoki river. This house in Pello has four shops with Pentik, Marimekko, fishing tackle and local handicrafts, and its Kauppahalli sells chef’s knives forged in Pello. You can charge your car while you shop."
        ],
        "kortti": {
         "myy": "Pentik, Marimekko, outdoor gear and handicrafts",
         "tekee": "Four shops, mostly other makers’ work",
         "matka": "In Pello, by the Tornionjoki river",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki, Salla",
        "kappaleet": [
         "Volunteers from the Salla art society run this art café, where work by local artists is on show and for sale. You are welcome to sit down and do some craft work of your own. Nobody expects you to buy."
        ],
        "kortti": {
         "myy": "Art and handicrafts by makers from Salla",
         "tekee": "Work by members of the local art society",
         "matka": "In Salla village",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "Find it by item",
      "kappaleet": [
       "Hold a [puukko knife](/puukko/) in your hand before you buy, and read how to pack it for a flight. A new [kuksa cup](/kuksa/) is prepared with coffee. The marks on [Sámi handicrafts](/sami-handicraft/) have their own page, and the page on [reindeer hides and antler](/reindeer-hides-and-antler/) has care instructions. To see makers at work, start with the [workshops](/workshops/)."
      ]
     },
     {
      "id": "valinta",
      "h2": "How we chose the shops",
      "kappaleet": [
       "We list shops for which we could check the facts on the company’s own website or the area’s official one. If a shop does not say who makes its products, we tell you that too. We have not visited every shop ourselves. Opening hours in Lapland change with the season, so each entry links to the shop’s own hours."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "If your trip is over or your suitcase is full, these [gift guides](https://laplandgifts.com/gift-guides/) show what you can order from Lapland and the rest of Finland.",
     "ankkuri": "gift guides",
     "osoite": "https://laplandgifts.com/gift-guides/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "What should I bring back from Lapland?",
      "vastaus": "Something useful with a maker behind it. A knife, a kuksa, wool mittens or a silver brooch will last for years, and berry jam pleases people straight away. Always ask where it was made."
     },
     {
      "id": "k2",
      "kysymys": "How do I know if a souvenir was made in Lapland?",
      "vastaus": "Ask for the maker’s name and the town. On this site, every shop entry says whether it makes its own products or sells other makers’ work."
     },
     {
      "id": "k3",
      "kysymys": "Where is the best shopping in Lapland?",
      "vastaus": "Rovaniemi has the most shops. Inari is the easiest place to buy straight from the maker."
     }
    ]
   },
   "fi": {
    "title": "Lapin putiikit ja käsityöt paikkakunnittain",
    "kuvaus": "Mistä Lapista kannattaa ostaa puukko, kuksa, saamenkäsityö tai villapaita. Kerromme, kuka tekee itse, kuka myy muiden töitä ja miten perille pääsee.",
    "h1": "Lapin putiikit ja käsityöt",
    "johdanto": "Samaa matkamuistoa myydään ympäri Lappia, mutta tekijän oma kauppa jää helposti huomaamatta. Olemme koonneet liikkeet Rovaniemeltä Inariin ja kerromme jokaisesta, tekeekö se tuotteensa itse. Valitse alta paikkakunta, jossa olet, tai esine, jota etsit.",
    "osiot": [
     {
      "id": "paikat",
      "h2": "Valitse paikkakunta",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "Rovaniemi",
        "kappaleet": [
         "Kolme kauppakeskusta, veitsipaja ja poronnahkalaukkujen tekijät mahtuvat samaan kaupunkiin. Täällä hoituvat sekä tuliaiset että unohtuneet talvikengät."
        ],
        "linkki": "/fi/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "Joulupukin Pajakylä",
        "kappaleet": [
         "Kuusi kauppaa napapiirin tuntumassa. Kaksi niistä laittaa nimen lahjaan ilman lisämaksua."
        ],
        "linkki": "/fi/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "Levi",
        "kappaleet": [
         "Kaikki on kävelymatkan päässä. Puukot, untuvatakit, mökin ruoat ja säilytyspaikka laukuille löytyvät keskustasta."
        ],
        "linkki": "/fi/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "Ylläs",
        "kappaleet": [
         "Kaksi kylää, joista Äkäslompolo on ostospaikka. Yhden tien varrella on kolme osoitetta, joissa myydään käsityötä."
        ],
        "linkki": "/fi/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "Saariselkä",
        "kappaleet": [
         "Marjahilloa kylältä, lapaset tunturin laelta ja villapaita perhetilalta."
        ],
        "linkki": "/fi/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "Inari",
        "kappaleet": [
         "Pohjoisen vahvin paikka saamenkäsitöille ja koruille. Kahdessa liikkeessä koru tehdään samassa talossa."
        ],
        "linkki": "/fi/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "Muualla Lapissa pysähtymisen arvoiset",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Pentik-mäki, Posio",
        "kappaleet": [
         "Posiolla keramiikkatehtaan vieressä on myymälä, josta saa poistuvia malleja, koe-eriä ja kakkoslaatua. Vanhojen Pentik-astioiden keräilijä löytää 1970- ja 1980-lukujen kuppeja. Kahvikuppimuseoon pääsee ilmaiseksi, ja talosta toiseen kuljetaan lasikäytäviä pitkin. Se on riittävä syy ajaa Posiolle, vaikka astiakaappi olisi täynnä."
        ],
        "kortti": {
         "myy": "Keramiikkaa, koe-eriä ja vanhoja Pentik-astioita",
         "tekee": "Tekee itse viereisellä tehtaalla",
         "matka": "Posiolla keramiikkatehtaan vieressä",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "Hetan hopeapajasta saa perinteisiä Lapin koruja ja pajan omaa mallistoa. Samalla käynnillä koru korjataan tai kiillotetaan ja katsotaan museo, josta kerrotaan [pajasivulla](/fi/workshops/)."
        ],
        "kortti": {
         "myy": "Hopeakoruja, sarviriipuksia ja paikallisia neuleita",
         "tekee": "Tekee korut itse",
         "matka": "Hetan kylällä Enontekiöllä",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone, Enontekiö",
        "kappaleet": [
         "Samassa osoitteessa Hetta Silverin kanssa on vaatekauppa koko perheelle. Se ei ole tuliaisliike, mutta jos pipo unohtui matkan varrelle, täältä saa uuden. Merkkejä ovat esimerkiksi Luhta, Nanso ja Rukka."
        ],
        "kortti": {
         "myy": "Vaatteita ja asusteita koko perheelle",
         "tekee": "Myy muiden merkkejä",
         "matka": "Hetan kylällä Enontekiöllä",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki, Pello",
        "kappaleet": [
         "Rovaniemeltä Leville tai Ylläkselle ajava voi valita reitin Tornionjoen vartta. Pellossa neljän liikkeen talossa on Pentikiä, Marimekkoa, kalastusvälineitä ja paikallista käsityötä, ja Kauppahallissa Pellossa taottuja kokkiveitsiä. Auton saa lataukseen ostosten ajaksi."
        ],
        "kortti": {
         "myy": "Pentikiä, Marimekkoa, erävarusteita ja käsitöitä",
         "tekee": "Neljä liikettä, pääosin muiden töitä",
         "matka": "Pellossa Tornionjoen rannalla",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki, Salla",
        "kappaleet": [
         "Sallan taideseuran vapaaehtoiset pitävät taidekahvilaa, jossa on esillä ja myynnissä sallalaisten töitä. Kahvikupin ääressä saa itsekin tehdä käsitöitä. Ostopakkoa ei ole."
        ],
        "kortti": {
         "myy": "Sallalaisten taiteilijoiden töitä ja käsitöitä",
         "tekee": "Taideseuran jäsenten omia töitä",
         "matka": "Sallan kirkonkylällä",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "Etsi esineen mukaan",
      "kappaleet": [
       "[Puukko](/fi/puukko/) kannattaa kokeilla kädessä ennen ostoa, ja sivulla kerrotaan myös, miten se matkustaa lentokoneessa. Uusi [kuksa](/fi/kuksa/) otetaan käyttöön kahvilla. [Saamenkäsityön](/fi/sami-handicraft/) merkit selitetään omalla sivullaan, ja [taljojen ja sarvitöiden](/fi/reindeer-hides-and-antler/) sivulta saat hoito-ohjeen. Jos haluat nähdä tekijän työssä, aloita [pajoista](/fi/workshops/)."
      ]
     },
     {
      "id": "valinta",
      "h2": "Miten liikkeet on valittu",
      "kappaleet": [
       "Mukana on liikkeitä, joista löytyi tarkistettavaa tietoa yrityksen omalta tai paikkakunnan viralliselta sivulta. Kun valmistajaa ei kerrota, sanomme senkin. Emme ole käyneet jokaisessa liikkeessä itse. Aukioloajat vaihtuvat Lapissa kauden mukaan, joten jokaisen kohdalla on linkki liikkeen omiin aikoihin."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Jos matka on jo ohi tai laukku täynnä, [lahjaoppaista](https://laplandgifts.com/fi/gift-guides/) näet, mitä Lapista ja muualta Suomesta voi tilata kotiin.",
     "ankkuri": "lahjaoppaista",
     "osoite": "https://laplandgifts.com/fi/gift-guides/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Mitä Lapista kannattaa tuoda tuliaisiksi?",
      "vastaus": "Käyttöesine, jolla on tekijä. Puukko, kuksa, villalapaset tai hopeakoru kestävät vuosia, ja marjahillo ilahduttaa heti. Kysy aina, missä esine on tehty."
     },
     {
      "id": "k2",
      "kysymys": "Mistä tietää, onko matkamuisto tehty Lapissa?",
      "vastaus": "Kysy valmistajan nimi ja paikkakunta. Tällä sivustolla näet jokaisen liikkeen kohdalla, tekeekö se itse vai myykö muiden töitä."
     },
     {
      "id": "k3",
      "kysymys": "Missä Lapissa on parhaat ostosmahdollisuudet?",
      "vastaus": "Eniten kauppoja on Rovaniemellä. Suoraan tekijältä ostat helpoimmin Inarissa."
     }
    ]
   },
   "de": {
    "title": "Boutiquen und Handwerk in Lappland, Ort für Ort",
    "kuvaus": "Wo Sie in Lappland ein Messer, eine Kuksa, samisches Handwerk oder einen Wollpullover kaufen, wer selbst herstellt und wie Sie zum Laden kommen.",
    "h1": "Boutiquen und Handwerk in Lappland",
    "johdanto": "Dasselbe Souvenir wird in ganz Lappland verkauft, und den Laden der Menschen, die es wirklich herstellen, übersieht man leicht. Wir haben Geschäfte von Rovaniemi bis Inari zusammengestellt und sagen bei jedem, ob die Produkte aus eigener Herstellung stammen. Wählen Sie den Ort, an dem Sie gerade sind, oder den Gegenstand, den Sie suchen.",
    "osiot": [
     {
      "id": "paikat",
      "h2": "Ort auswählen",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "Rovaniemi",
        "kappaleet": [
         "Drei Einkaufszentren, eine Messerwerkstatt und die Macherinnen von Taschen aus Rentierleder, alles in einer Stadt. Hier finden Sie Mitbringsel und auch die Winterstiefel, die zu Hause geblieben sind."
        ],
        "linkki": "/de/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "Weihnachtsmanndorf",
        "kappaleet": [
         "Sechs Geschäfte dicht am Polarkreis. Zwei davon bringen ohne Aufpreis einen Namen auf Ihrem Geschenk an."
        ],
        "linkki": "/de/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "Levi",
        "kappaleet": [
         "Alles liegt in Gehweite. Messer, Daunenjacken, Lebensmittel und ein Platz für Ihr Gepäck finden sich im Zentrum."
        ],
        "linkki": "/de/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "Ylläs",
        "kappaleet": [
         "Zwei Dörfer, und zum Einkaufen fährt man nach Äkäslompolo. An einer einzigen Straße gibt es drei Adressen für Kunsthandwerk."
        ],
        "linkki": "/de/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "Saariselkä",
        "kappaleet": [
         "Beerenmarmelade aus dem Dorf, Fäustlinge vom Gipfel und ein Wollpullover vom Familienhof."
        ],
        "linkki": "/de/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "Inari",
        "kappaleet": [
         "Der beste Ort im Norden für samisches Handwerk und Schmuck. In zwei der Geschäfte entsteht der Schmuck im selben Haus."
        ],
        "linkki": "/de/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "Auch anderswo in Lappland lohnt sich ein Halt",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Pentik-Hügel, Posio",
        "kappaleet": [
         "Neben der Keramikfabrik in Posio liegt ein Laden mit auslaufenden Modellen, Probestücken und zweiter Wahl. Wer altes Pentik-Geschirr sammelt, findet Tassen aus den 1970er und 1980er Jahren. Das Kaffeetassenmuseum kostet keinen Eintritt, und verglaste Gänge führen von einem Haus zum nächsten. Das ist Grund genug für die Fahrt nach Posio, auch wenn der Schrank schon voll ist."
        ],
        "kortti": {
         "myy": "Keramik, Probestücke und altes Pentik-Geschirr",
         "tekee": "Eigene Herstellung in der Fabrik nebenan",
         "matka": "In Posio, neben der Keramikfabrik",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "Die Silberwerkstatt in Hetta verkauft traditionellen Schmuck aus Lappland und eigene Entwürfe. Hier wird Schmuck auch repariert und poliert, und es gibt ein kleines Museum, das wir auf der [Werkstattseite](/de/workshops/) beschreiben."
        ],
        "kortti": {
         "myy": "Silberschmuck, Geweihanhänger und Strickwaren aus der Region",
         "tekee": "Fertigt den Schmuck selbst",
         "matka": "Im Dorf Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone, Enontekiö",
        "kappaleet": [
         "Unter derselben Adresse wie Hetta Silver finden Sie ein Bekleidungsgeschäft für die ganze Familie. Souvenirs gibt es hier nicht, aber wenn Ihre Mütze unterwegs liegen geblieben ist, bekommen Sie eine neue. Zu den Marken gehören Luhta, Nanso und Rukka."
        ],
        "kortti": {
         "myy": "Kleidung und Accessoires für die ganze Familie",
         "tekee": "Verkauft andere Marken",
         "matka": "Im Dorf Hetta, Enontekiö",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki, Pello",
        "kappaleet": [
         "Wer von Rovaniemi nach Levi oder Ylläs fährt, kann die Strecke am Fluss Tornionjoki nehmen. In diesem Haus in Pello gibt es vier Geschäfte mit Pentik, Marimekko, Angelzubehör und Handwerk aus der Region, und in der Kauppahalli bekommen Sie in Pello geschmiedete Kochmesser. Während Sie einkaufen, können Sie Ihr Auto laden."
        ],
        "kortti": {
         "myy": "Pentik, Marimekko, Outdoorausrüstung und Handwerk",
         "tekee": "Vier Geschäfte, meist Arbeiten anderer Hersteller",
         "matka": "In Pello, am Fluss Tornionjoki",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki, Salla",
        "kappaleet": [
         "Dieses Kunstcafé führen Freiwillige des Kunstvereins von Salla. Werke von Künstlerinnen und Künstlern aus dem Ort sind ausgestellt und zu kaufen. Setzen Sie sich ruhig dazu und arbeiten Sie an der eigenen Handarbeit. Niemand erwartet, dass Sie etwas kaufen."
        ],
        "kortti": {
         "myy": "Kunst und Handwerk aus Salla",
         "tekee": "Arbeiten von Mitgliedern des Kunstvereins",
         "matka": "Im Dorf Salla",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "Nach Gegenstand suchen",
      "kappaleet": [
       "Nehmen Sie ein [Puukko](/de/puukko/) in die Hand, bevor Sie es kaufen, und lesen Sie, wie es für den Flug verpackt wird. Eine neue [Kuksa](/de/kuksa/) bereitet man mit Kaffee vor. Die Siegel für [samisches Handwerk](/de/sami-handicraft/) haben eine eigene Seite, und bei [Rentierfellen und Geweih](/de/reindeer-hides-and-antler/) finden Sie Pflegetipps. Wenn Sie bei der Arbeit zusehen möchten, beginnen Sie mit den [Werkstätten](/de/workshops/)."
      ]
     },
     {
      "id": "valinta",
      "h2": "So haben wir die Geschäfte ausgewählt",
      "kappaleet": [
       "Wir nennen nur Geschäfte, deren Angaben wir auf der eigenen Website oder auf der offiziellen Seite der Region prüfen konnten. Wenn ein Laden nicht verrät, wer seine Produkte herstellt, sagen wir auch das. Wir haben nicht jedes Geschäft selbst besucht. Die Öffnungszeiten wechseln in Lappland mit der Saison, deshalb führt jeder Eintrag zu den Zeiten des Geschäfts."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Ist die Reise schon vorbei oder der Koffer voll, zeigt [Lapland Gifts](https://laplandgifts.com/de/), was Sie aus Lappland und dem übrigen Finnland bestellen können.",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/de/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Was kann man aus Lappland mitbringen?",
      "vastaus": "Etwas Nützliches, bei dem man weiß, wer es gemacht hat. Ein Messer, eine Kuksa, Fäustlinge aus Wolle oder eine Silberbrosche halten viele Jahre, und über Beerenmarmelade freut man sich sofort. Fragen Sie immer, wo das Stück hergestellt wurde."
     },
     {
      "id": "k2",
      "kysymys": "Woran erkenne ich, ob ein Souvenir in Lappland hergestellt wurde?",
      "vastaus": "Fragen Sie nach dem Namen und dem Ort der Werkstatt. Auf dieser Website steht bei jedem Geschäft, ob es selbst herstellt oder Arbeiten anderer verkauft."
     },
     {
      "id": "k3",
      "kysymys": "Wo kann man in Lappland am besten einkaufen?",
      "vastaus": "Die meisten Geschäfte hat Rovaniemi. In Inari kaufen Sie am leichtesten direkt dort, wo das Stück entsteht."
     }
    ]
   },
   "ja": {
    "title": "ラップランドのお店と工芸品、町ごとの案内",
    "kuvaus": "プーッコナイフ、ククサ、サーミの手工芸品、ウールのセーターは、ラップランドのどこで買えるのか。自ら作る店、他の作り手の品を売る店、そして行き方をご案内します。",
    "h1": "ラップランドのお店と工芸品",
    "johdanto": "同じようなお土産はラップランドのあちこちで売られていますが、作り手本人の店は見過ごしてしまいがちです。ここではロヴァニエミからイナリまでのお店を集め、商品を自分たちで作っているかどうかを一軒ずつお伝えします。今いる町、または探している品物から選んでください。",
    "osiot": [
     {
      "id": "paikat",
      "h2": "町から選ぶ",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "ロヴァニエミ",
        "kappaleet": [
         "3つのショッピングセンター、ナイフ工房、トナカイ革のバッグの作り手が、ひとつの町にそろっています。お土産選びにも、忘れてきた冬靴の買い足しにも困りません。"
        ],
        "linkki": "/ja/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "サンタクロース村",
        "kappaleet": [
         "北極圏の境界線のそばに6軒のお店があります。そのうち2軒は、贈り物に無料で名前を入れてくれます。"
        ],
        "linkki": "/ja/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "レヴィ",
        "kappaleet": [
         "どこへでも歩いて行けます。ナイフ、ダウンジャケット、コテージ用の食料品、荷物の預け先まで、すべて中心部で見つかります。"
        ],
        "linkki": "/ja/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "ユッラス",
        "kappaleet": [
         "2つの村のうち、買い物をするならアカスロンポロです。1本の道沿いに、手工芸品を買える場所が3か所あります。"
        ],
        "linkki": "/ja/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "サーリセルカ",
        "kappaleet": [
         "村ではベリージャムを、フェル（なだらかな山）の頂上ではミトンを、家族経営の農場ではウールのセーターを。"
        ],
        "linkki": "/ja/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "イナリ",
        "kappaleet": [
         "北部でサーミの手工芸品とジュエリーを探すなら、いちばん充実している村です。2軒のお店では、ジュエリーを同じ建物の中で作っています。"
        ],
        "linkki": "/ja/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "ラップランドで立ち寄りたい、ほかの町のお店",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Pentikの丘、ポシオ",
        "kappaleet": [
         "ポシオの陶器工場の隣に、廃番品、試作品、B級品を扱うショップがあります。昔のPentikの食器を集めている方なら、1970年代や1980年代のカップに出会えます。コーヒーカップ博物館は入場無料で、建物どうしはガラスの回廊でつながっています。食器棚がもういっぱいでも、ポシオまで車を走らせる理由には十分です。"
        ],
        "kortti": {
         "myy": "陶器、試作品、昔のPentikの食器",
         "tekee": "隣の工場で自社製造",
         "matka": "ポシオ、陶器工場の隣",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver、エノンテキオ",
        "kappaleet": [
         "ヘッタの銀工房では、伝統的なラップランドのジュエリーと、工房オリジナルのコレクションを扱っています。ジュエリーの修理や磨きも頼めて、あわせて小さな博物館も見学できます。博物館については[工房のページ](/ja/workshops/)で紹介しています。"
        ],
        "kortti": {
         "myy": "シルバージュエリー、トナカイの角のペンダント、地元のニット",
         "tekee": "ジュエリーを自ら制作",
         "matka": "エノンテキオのヘッタ村",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone、エノンテキオ",
        "kappaleet": [
         "Hetta Silverと同じ住所にある、家族みんなの服がそろう洋服店です。お土産店ではありませんが、旅の途中でニット帽を置き忘れてきても、ここで新しいものが買えます。扱うブランドはLuhta、Nanso、Rukkaなどです。"
        ],
        "kortti": {
         "myy": "家族みんなの服と小物",
         "tekee": "他社ブランドを販売",
         "matka": "エノンテキオのヘッタ村",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki、ペッロ",
        "kappaleet": [
         "ロヴァニエミからレヴィやユッラスへ車で向かうなら、トルニオ川沿いのルートも選べます。ペッロにあるこの建物には4つの店が入り、Pentik、Marimekko、釣り具、地元の手工芸品が並びます。館内のKauppahalliでは、ペッロで鍛造されたシェフナイフを売っています。買い物中に電気自動車を充電することもできます。"
        ],
        "kortti": {
         "myy": "Pentik、Marimekko、アウトドア用品、手工芸品",
         "tekee": "4店舗、主に他の作り手の品",
         "matka": "ペッロ、トルニオ川のほとり",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki、サッラ",
        "kappaleet": [
         "サッラの美術協会のボランティアが運営するアートカフェで、地元の人たちの作品を展示、販売しています。コーヒーを片手に、自分の手仕事を進めることもできます。何も買わなくてもかまいません。"
        ],
        "kortti": {
         "myy": "サッラの作り手によるアートと手工芸品",
         "tekee": "地元の美術協会の会員の作品",
         "matka": "サッラ村",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "品物から探す",
      "kappaleet": [
       "フィンランドの小型ナイフ、[プーッコ（puukko）](/ja/puukko/)は、買う前に手に取ってみてください。飛行機での運び方も同じページで説明しています。木のカップ、[ククサ](/ja/kuksa/)は、コーヒーで下準備をしてから使い始めます。[サーミの手工芸品](/ja/sami-handicraft/)のマークの意味は専用のページで解説し、[トナカイの毛皮と角](/ja/reindeer-hides-and-antler/)のページにはお手入れ方法をまとめました。作り手が働く姿を見たい方は、[工房](/ja/workshops/)から始めましょう。"
      ]
     },
     {
      "id": "valinta",
      "h2": "掲載するお店の選び方",
      "kappaleet": [
       "会社の公式サイト、または地域の公式サイトで情報を確認できたお店を掲載しています。誰が作ったのか公表されていない場合は、そのこともお伝えします。すべてのお店を実際に訪れたわけではありません。ラップランドの営業時間は季節によって変わるため、それぞれのお店に、営業時間のページへのリンクを添えています。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "旅がもう終わった方、スーツケースがいっぱいの方は、[ギフトガイド](https://laplandgifts.com/ja/gift-guides/)をご覧ください。ラップランドやフィンランド各地から自宅に取り寄せられる品を紹介しています。",
     "ankkuri": "ギフトガイド",
     "osoite": "https://laplandgifts.com/ja/gift-guides/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "ラップランドのお土産には何がおすすめですか？",
      "vastaus": "作り手のわかる、使える品がおすすめです。プーッコ、ククサ、ウールのミトン、シルバージュエリーは何年も使えますし、ベリージャムはもらってすぐに喜ばれます。どこで作られたものか、必ず聞いてみてください。"
     },
     {
      "id": "k2",
      "kysymys": "ラップランドで作られたお土産かどうかは、どうすればわかりますか？",
      "vastaus": "作り手の名前と町を聞いてみてください。このサイトでは、自社で作っているのか、他の作り手の品を売っているのかを、お店ごとに記しています。"
     },
     {
      "id": "k3",
      "kysymys": "ラップランドで買い物にいちばん向いている町はどこですか？",
      "vastaus": "お店の数がいちばん多いのはロヴァニエミです。作り手から直接買うなら、イナリがいちばん手軽です。"
     }
    ]
   },
   "es": {
    "title": "Tiendas y artesanía de Laponia, pueblo a pueblo",
    "kuvaus": "Dónde comprar en Laponia un cuchillo, una kuksa, artesanía sami o un jersey de lana. Le decimos quién fabrica lo suyo, quién vende lo de otros y cómo llegar.",
    "h1": "Tiendas y artesanía de Laponia",
    "johdanto": "El mismo recuerdo se vende por toda Laponia, pero es fácil pasar de largo ante la tienda del propio artesano. Hemos reunido tiendas desde Rovaniemi hasta Inari y de cada una le decimos si hace ella misma sus productos. Elija más abajo la localidad en la que está o el objeto que busca.",
    "osiot": [
     {
      "id": "paikat",
      "h2": "Elija una localidad",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "Rovaniemi",
        "kappaleet": [
         "En una misma ciudad tiene tres centros comerciales, un taller de cuchillos y las artesanas que hacen los bolsos de cuero de reno. Sirve tanto para los regalos como para reponer las botas de invierno que se quedaron en casa."
        ],
        "linkki": "/es/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "Pueblo de Papá Noel",
        "kappaleet": [
         "Seis tiendas cerca del Círculo Polar Ártico. Dos de ellas ponen un nombre en el regalo sin coste adicional."
        ],
        "linkki": "/es/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "Levi",
        "kappaleet": [
         "A todo se llega andando. En el centro encontrará cuchillos, plumíferos, comida para la cabaña y un sitio donde dejar el equipaje."
        ],
        "linkki": "/es/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "Ylläs",
        "kappaleet": [
         "Son dos pueblos, y el de las compras es Äkäslompolo. En una misma calle hay tres direcciones donde se vende artesanía."
        ],
        "linkki": "/es/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "Saariselkä",
        "kappaleet": [
         "Mermelada de bayas del pueblo, manoplas de la cima del fell y un jersey de lana de una granja familiar."
        ],
        "linkki": "/es/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "Inari",
        "kappaleet": [
         "Es el punto fuerte del norte en artesanía sami y joyas. En dos de las tiendas, las joyas se hacen en el mismo edificio."
        ],
        "linkki": "/es/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "Otras paradas que merecen la pena en Laponia",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Colina Pentik, Posio",
        "kappaleet": [
         "En Posio, junto a la fábrica de cerámica, hay una tienda con modelos descatalogados, piezas de prueba y artículos de segunda calidad. Quien colecciona vajilla antigua de Pentik encontrará tazas de las décadas de 1970 y 1980. El museo de tazas de café es gratuito, y de un edificio a otro se pasa por corredores acristalados. Es motivo suficiente para ir en coche hasta Posio, aunque tenga el armario de la vajilla lleno."
        ],
        "kortti": {
         "myy": "Cerámica, piezas de prueba y vajilla antigua de Pentik",
         "tekee": "Se hace en la fábrica de al lado",
         "matka": "En Posio, junto a la fábrica de cerámica",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "Este taller de plata de Hetta vende joyas tradicionales de Laponia y su propia colección. En la misma visita le reparan o le pulen una joya y puede ver el museo, que describimos en la [página de talleres](/es/workshops/)."
        ],
        "kortti": {
         "myy": "Joyas de plata, colgantes de asta y prendas de punto locales",
         "tekee": "Hace sus propias joyas",
         "matka": "En el pueblo de Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone, Enontekiö",
        "kappaleet": [
         "En la misma dirección que Hetta Silver hay una tienda de ropa para toda la familia. No es una tienda de recuerdos, pero si se dejó el gorro por el camino, aquí encontrará otro. Entre las marcas están Luhta, Nanso y Rukka."
        ],
        "kortti": {
         "myy": "Ropa y accesorios para toda la familia",
         "tekee": "Vende otras marcas",
         "matka": "En el pueblo de Hetta, Enontekiö",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki, Pello",
        "kappaleet": [
         "Si va en coche de Rovaniemi a Levi o a Ylläs, puede elegir la ruta que sigue el río Tornionjoki. En Pello, una casa con cuatro tiendas reúne Pentik, Marimekko, artículos de pesca y artesanía local, y en su Kauppahalli se venden cuchillos de chef forjados en Pello. Puede dejar el coche cargando mientras compra."
        ],
        "kortti": {
         "myy": "Pentik, Marimekko, equipo de aire libre y artesanía",
         "tekee": "Cuatro tiendas, sobre todo trabajos de otros",
         "matka": "En Pello, a orillas del río Tornionjoki",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki, Salla",
        "kappaleet": [
         "Los voluntarios de la sociedad artística de Salla llevan este café de arte, donde se exponen y se venden obras de gente del lugar. Con un café delante, puede ponerse usted también a hacer manualidades. No hay obligación de comprar."
        ],
        "kortti": {
         "myy": "Arte y artesanía de autores de Salla",
         "tekee": "Obras de los miembros de la sociedad artística local",
         "matka": "En el pueblo de Salla",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "Busque por objeto",
      "kappaleet": [
       "Conviene probar en la mano el [puukko](/es/puukko/), el cuchillo finlandés, antes de comprarlo, y en su página le contamos también cómo viaja en avión. La [kuksa](/es/kuksa/), una taza de madera, se estrena con café. Los sellos de la [artesanía sami](/es/sami-handicraft/) se explican en su propia página, y en la de [pieles y asta de reno](/es/reindeer-hides-and-antler/) encontrará consejos de cuidado. Si quiere ver a los artesanos trabajando, empiece por los [talleres](/es/workshops/)."
      ]
     },
     {
      "id": "valinta",
      "h2": "Cómo hemos elegido las tiendas",
      "kappaleet": [
       "Aquí están las tiendas de las que encontramos datos comprobables en la web de la propia empresa o en la oficial de la localidad. Cuando no se indica quién fabrica los productos, también lo decimos. No hemos visitado en persona todas las tiendas. En Laponia los horarios cambian según la temporada, así que cada ficha enlaza con el horario de la propia tienda."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Si el viaje ya ha terminado o la maleta está llena, en estas [guías de regalos](https://laplandgifts.com/es/gift-guides/) verá qué se puede pedir a casa desde Laponia y el resto de Finlandia.",
     "ankkuri": "guías de regalos",
     "osoite": "https://laplandgifts.com/es/gift-guides/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Qué merece la pena traer de Laponia?",
      "vastaus": "Un objeto útil que tenga un artesano detrás. Un puukko, una kuksa, unas manoplas de lana o una joya de plata duran años, y la mermelada de bayas alegra al momento. Pregunte siempre dónde se ha hecho."
     },
     {
      "id": "k2",
      "kysymys": "¿Cómo sé si un recuerdo se ha hecho en Laponia?",
      "vastaus": "Pregunte el nombre del fabricante y la localidad. En este sitio, la ficha de cada tienda indica si hace sus propios productos o vende los de otros."
     },
     {
      "id": "k3",
      "kysymys": "¿Cuál es el mejor lugar de Laponia para ir de compras?",
      "vastaus": "Donde más tiendas hay es en Rovaniemi. Donde más fácil resulta comprar directamente al artesano es en Inari."
     }
    ]
   },
   "pt-BR": {
    "title": "Lojas e artesanato da Lapônia, cidade por cidade",
    "kuvaus": "Onde comprar faca, kuksa, artesanato sami ou suéter de lã na Lapônia. Contamos quem faz as próprias peças, quem vende as de outros e como chegar.",
    "h1": "Lojas e artesanato da Lapônia",
    "johdanto": "A mesma lembrança é vendida em toda a Lapônia, e é fácil nem notar a loja de quem faz as peças. Reunimos lojas de Rovaniemi a Inari e dizemos, em cada uma, se ela fabrica os próprios produtos. Escolha abaixo a cidade onde você está ou o objeto que procura.",
    "osiot": [
     {
      "id": "paikat",
      "h2": "Escolha a cidade",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "Rovaniemi",
        "kappaleet": [
         "Três shoppings, uma oficina de facas e as artesãs das bolsas de couro de rena, tudo na mesma cidade. Aqui você resolve tanto os presentes quanto as botas de inverno que ficaram em casa."
        ],
        "linkki": "/br/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "Vila do Papai Noel",
        "kappaleet": [
         "Seis lojas pertinho do Círculo Polar Ártico. Duas delas gravam o nome no presente sem custo extra."
        ],
        "linkki": "/br/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "Levi",
        "kappaleet": [
         "Dá para fazer tudo a pé. Facas, jaquetas de plumas, comida para o chalé e um guarda-volumes para as malas, tudo fica no centro."
        ],
        "linkki": "/br/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "Ylläs",
        "kappaleet": [
         "São duas vilas, e a das compras é Äkäslompolo. Na mesma rua, três endereços vendem artesanato."
        ],
        "linkki": "/br/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "Saariselkä",
        "kappaleet": [
         "Geleia de frutas silvestres na vila, luvas no topo do fell (montanha baixa e arredondada) e suéter de lã em uma fazenda familiar."
        ],
        "linkki": "/br/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "Inari",
        "kappaleet": [
         "É o ponto forte do norte em artesanato sami e joias. Em duas das lojas, a joia é feita no mesmo prédio."
        ],
        "linkki": "/br/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "Outras paradas que valem a pena na Lapônia",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Colina Pentik, Posio",
        "kappaleet": [
         "Em Posio, ao lado da fábrica de cerâmica, uma loja vende modelos fora de linha, itens de teste e peças de segunda linha. Quem coleciona louça Pentik antiga encontra xícaras das décadas de 1970 e 1980. O museu das xícaras de café é gratuito, e corredores de vidro ligam um prédio ao outro. É motivo suficiente para ir de carro até Posio, mesmo com o armário cheio de louça."
        ],
        "kortti": {
         "myy": "Cerâmica, peças de teste e louça Pentik antiga",
         "tekee": "Faz as peças na fábrica ao lado",
         "matka": "Em Posio, ao lado da fábrica de cerâmica",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "A oficina de prata de Hetta vende joias tradicionais da Lapônia e a coleção da casa. Na mesma visita, você pode mandar consertar ou polir uma joia e conhecer o museu, que descrevemos na [página das oficinas](/br/workshops/)."
        ],
        "kortti": {
         "myy": "Joias de prata, pingentes de chifre e malhas locais",
         "tekee": "Faz as próprias joias",
         "matka": "Na vila de Hetta, em Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone, Enontekiö",
        "kappaleet": [
         "No mesmo endereço da Hetta Silver há uma loja de roupas para toda a família. Não é loja de lembranças, mas, se o gorro ficou pelo caminho, aqui você compra outro. Entre as marcas estão Luhta, Nanso e Rukka."
        ],
        "kortti": {
         "myy": "Roupas e acessórios para toda a família",
         "tekee": "Vende outras marcas",
         "matka": "Na vila de Hetta, em Enontekiö",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki, Pello",
        "kappaleet": [
         "Quem vai de carro de Rovaniemi a Levi ou Ylläs pode escolher a rota que acompanha o rio Tornionjoki. Em Pello, uma casa com quatro lojas vende Pentik, Marimekko, artigos de pesca e artesanato local, e na Kauppahalli há facas de chef forjadas na própria Pello. Dá para recarregar o carro elétrico durante as compras."
        ],
        "kortti": {
         "myy": "Pentik, Marimekko, artigos outdoor e artesanato",
         "tekee": "Quatro lojas, com peças principalmente de outros fabricantes",
         "matka": "Em Pello, à beira do rio Tornionjoki",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki, Salla",
        "kappaleet": [
         "Voluntários da associação de arte de Salla cuidam deste café de arte, onde obras de artistas locais ficam expostas e à venda. Enquanto toma um café, você também pode fazer seu próprio artesanato. Ninguém é obrigado a comprar."
        ],
        "kortti": {
         "myy": "Obras e artesanato de artistas de Salla",
         "tekee": "Obras dos membros da associação de arte local",
         "matka": "Na vila de Salla",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "Procure pelo objeto",
      "kappaleet": [
       "Antes de comprar um [puukko](/br/puukko/), a faca finlandesa, segure-o na mão. Na página dele, explicamos também como transportá-lo de avião. A [kuksa](/br/kuksa/), caneca de madeira, é preparada com café antes do primeiro uso. Os selos do [artesanato sami](/br/sami-handicraft/) têm uma página própria, e a de [peles e chifre de rena](/br/reindeer-hides-and-antler/) ensina a cuidar das peças. Para ver artesãos trabalhando, comece pelas [oficinas](/br/workshops/)."
      ]
     },
     {
      "id": "valinta",
      "h2": "Como escolhemos as lojas",
      "kappaleet": [
       "Aqui estão lojas com informações que pudemos conferir no site da empresa ou no site oficial da região. Quando a loja não informa quem fabrica os produtos, dizemos isso também. Não visitamos todas as lojas pessoalmente. Na Lapônia, o horário de funcionamento muda com a temporada, por isso cada loja traz um link para os próprios horários."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Se a viagem já acabou ou a mala está cheia, estes [guias de presentes](https://laplandgifts.com/br/gift-guides/) mostram o que você pode encomendar da Lapônia e do resto da Finlândia e receber em casa.",
     "ankkuri": "guias de presentes",
     "osoite": "https://laplandgifts.com/br/gift-guides/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "O que vale a pena trazer da Lapônia?",
      "vastaus": "Um objeto útil, com um artesão por trás. Puukko, kuksa, luvas de lã ou uma joia de prata duram anos, e a geleia de frutas silvestres agrada na hora. Pergunte sempre onde a peça foi feita."
     },
     {
      "id": "k2",
      "kysymys": "Como saber se a lembrança foi feita na Lapônia?",
      "vastaus": "Pergunte o nome e a cidade de quem fez. Neste site, você vê em cada loja se ela faz as próprias peças ou vende as de outros."
     },
     {
      "id": "k3",
      "kysymys": "Qual é o melhor lugar para fazer compras na Lapônia?",
      "vastaus": "Rovaniemi tem o maior número de lojas. Em Inari é mais fácil comprar direto de quem faz."
     }
    ]
   },
   "zh-CN": {
    "title": "拉普兰精品店与手工艺品，按地点查找",
    "kuvaus": "去拉普兰，芬兰小刀、kuksa 木杯、萨米手工艺品和毛衣该在哪里买？我们告诉您哪家店自己动手做，哪家代卖别人的作品，以及怎么过去。",
    "h1": "拉普兰的精品店与手工艺品",
    "johdanto": "同样的纪念品，在拉普兰到处都有卖，制作者自己开的店却很容易错过。我们整理了从罗瓦涅米到伊纳里的店铺，并逐一说明店里的东西是不是自家做的。请在下面选择您所在的地方，或者您想找的物件。",
    "osiot": [
     {
      "id": "paikat",
      "h2": "选择地点",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "罗瓦涅米",
        "kappaleet": [
         "三家购物中心、一间制刀工坊，还有做驯鹿皮革包的人，都在同一座城市里。买礼物方便，忘带的冬靴也能在这里补买。"
        ],
        "linkki": "/cn/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "圣诞老人村",
        "kappaleet": [
         "北极圈标线附近有六家商店，其中两家可以在礼物上加名字，不另收费。"
        ],
        "linkki": "/cn/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "莱维",
        "kappaleet": [
         "去哪里走路都能到。小刀、羽绒服、度假木屋要备的食材和寄存行李的地方，在中心都能找到。"
        ],
        "linkki": "/cn/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "于拉斯",
        "kappaleet": [
         "这里有两个村子，购物要去阿卡斯隆波洛。同一条路上，有三个地方出售手工艺品。"
        ],
        "linkki": "/cn/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "萨利色尔卡",
        "kappaleet": [
         "莓果酱在村里买，连指手套在山丘顶上买，毛衣则来自一家家庭农场。"
        ],
        "linkki": "/cn/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "伊纳里",
        "kappaleet": [
         "说到萨米手工艺品和首饰，北部就数这里最强。其中两家店的首饰，就在店铺所在的房子里制作。"
        ],
        "linkki": "/cn/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "拉普兰其他值得停留的地方",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Pentik 山丘，波西奥",
        "kappaleet": [
         "波西奥的陶瓷工厂旁边有一家门店，出售停产款式、试制品和二等品。收藏 Pentik 老餐具的人，能在这里找到 1970 和 1980 年代的杯子。咖啡杯博物馆免费参观，几栋房子之间有玻璃走廊相连。就算家里的碗柜已经满了，光凭这些也值得开车去一趟波西奥。"
        ],
        "kortti": {
         "myy": "陶瓷、试制品和 Pentik 老餐具",
         "tekee": "在隔壁的自家工厂制作",
         "matka": "波西奥，陶瓷工厂旁边",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver，埃农泰基厄",
        "kappaleet": [
         "赫塔的这间银饰工坊出售传统拉普兰首饰和自家设计的款式。来一趟，可以顺便修理或抛光首饰，再看看那间小博物馆，详情见[工坊页面](/cn/workshops/)。"
        ],
        "kortti": {
         "myy": "银饰、驯鹿角吊坠和本地针织品",
         "tekee": "自家制作首饰",
         "matka": "埃农泰基厄的赫塔村",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone，埃农泰基厄",
        "kappaleet": [
         "这家服装店和 Hetta Silver 在同一个地址，全家人的衣服都有。它不是纪念品店，但如果您的毛线帽丢在了半路，可以在这里买一顶新的。品牌有 Luhta、Nanso 和 Rukka 等。"
        ],
        "kortti": {
         "myy": "全家人的服装和配饰",
         "tekee": "销售其他品牌",
         "matka": "埃农泰基厄的赫塔村",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki，佩洛",
        "kappaleet": [
         "从罗瓦涅米开车去莱维或于拉斯，可以选择沿托尔尼奥河走的路线。佩洛的这栋房子里有四家店，出售 Pentik、Marimekko、渔具和本地手工艺品，其中 Kauppahalli 还有在佩洛锻造的主厨刀。您购物的时候，车子可以在这里充电。"
        ],
        "kortti": {
         "myy": "Pentik、Marimekko、户外装备和手工艺品",
         "tekee": "四家店，以其他制作者的作品为主",
         "matka": "佩洛，托尔尼奥河畔",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki，萨拉",
        "kappaleet": [
         "萨拉艺术协会的志愿者经营着这家艺术咖啡馆，里面展示并出售当地人的作品。您可以点一杯咖啡坐下来，自己也动手做点手工。不买东西也没关系。"
        ],
        "kortti": {
         "myy": "萨拉本地人的艺术品和手工艺品",
         "tekee": "当地艺术协会会员的作品",
         "matka": "萨拉村内",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "按物件查找",
      "kappaleet": [
       "买[芬兰小刀 puukko](/cn/puukko/) 之前，先拿在手里试一试，那一页也写了怎么带它坐飞机。新的 [kuksa 木杯](/cn/kuksa/)要先用咖啡处理。[萨米手工艺品](/cn/sami-handicraft/)的标志有专门一页说明，[驯鹿毛皮和鹿角制品](/cn/reindeer-hides-and-antler/)那一页有保养方法。想看手艺人工作，就从[工坊](/cn/workshops/)开始。"
      ]
     },
     {
      "id": "valinta",
      "h2": "我们如何挑选店铺",
      "kappaleet": [
       "我们收录的店铺，在店家自己的网站或当地官方网站上都有可以核实的信息。如果店家没有说明东西是谁做的，我们也会注明。我们并没有亲自去过每一家店。拉普兰的营业时间随季节变化，所以每家店都附有链接，可以查看店家公布的时间。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "如果旅行已经结束，或者行李箱已经塞满，可以看看[礼物指南](https://laplandgifts.com/cn/gift-guides/)，里面介绍了拉普兰和芬兰其他地方可以订购到家的东西。",
     "ankkuri": "礼物指南",
     "osoite": "https://laplandgifts.com/cn/gift-guides/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "从拉普兰带什么礼物回家比较好？",
      "vastaus": "选一件用得上、又知道是谁做的东西。芬兰小刀、kuksa 木杯、羊毛连指手套和银饰能用很多年，莓果酱则马上就能让人开心。买之前都问一句，这是在哪里做的。"
     },
     {
      "id": "k2",
      "kysymys": "怎么知道纪念品是不是在拉普兰做的？",
      "vastaus": "问制作者的名字和所在的地方。在本网站上，每家店的介绍都写明东西是自家做的，还是代卖别人的作品。"
     },
     {
      "id": "k3",
      "kysymys": "在拉普兰，去哪里购物最合适？",
      "vastaus": "罗瓦涅米的商店最多。想直接向制作者购买，伊纳里最方便。"
     }
    ]
   },
   "ko": {
    "title": "라플란드 상점과 공예품, 마을별 안내",
    "kuvaus": "핀란드 기념품으로 푸코 나이프, 쿡사, 사미 공예품, 울 스웨터를 찾고 계신가요? 라플란드의 어느 가게가 직접 만들고 어느 가게가 다른 이의 작품을 파는지, 찾아가는 길까지 알려 드립니다.",
    "h1": "라플란드의 상점과 공예품",
    "johdanto": "똑같은 기념품은 라플란드 어디에서나 팔지만, 만든 사람이 직접 운영하는 가게는 모르고 지나치기 쉽습니다. 그래서 로바니에미부터 이나리까지 상점을 모으고, 가게마다 제품을 직접 만드는지 적어 두었습니다. 아래에서 지금 계신 마을이나 찾는 물건을 골라 보세요.",
    "osiot": [
     {
      "id": "paikat",
      "h2": "마을 고르기",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "로바니에미",
        "kappaleet": [
         "쇼핑센터 세 곳과 칼 공방, 순록 가죽 가방을 만드는 사람들이 한 도시에 모여 있습니다. 선물도, 집에 두고 온 겨울 신발도 여기서 해결됩니다."
        ],
        "linkki": "/kr/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "산타클로스 마을",
        "kappaleet": [
         "북극권 경계선 가까이에 상점 여섯 곳이 있습니다. 그중 두 곳은 선물에 이름을 무료로 새겨 줍니다."
        ],
        "linkki": "/kr/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "레비",
        "kappaleet": [
         "모든 곳이 걸어갈 수 있는 거리에 있습니다. 핀란드 칼 푸코(puukko)와 다운 재킷, 숙소에서 먹을 식료품, 짐 맡길 곳까지 중심가에 다 있습니다."
        ],
        "linkki": "/kr/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "윌래스",
        "kappaleet": [
         "마을이 두 곳인데, 쇼핑은 애캐슬롬폴로에서 합니다. 한 길을 따라 수공예품을 파는 곳이 세 군데 있습니다."
        ],
        "linkki": "/kr/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "사리셀카",
        "kappaleet": [
         "마을에서는 베리 잼을, 펠(완만한 산) 정상에서는 벙어리장갑을, 가족 농장에서는 울 스웨터를 살 수 있습니다."
        ],
        "linkki": "/kr/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "이나리",
        "kappaleet": [
         "북쪽에서 사미 공예품과 장신구를 찾는다면 이나리가 가장 든든합니다. 가게 두 곳은 같은 건물 안에서 장신구를 만듭니다."
        ],
        "linkki": "/kr/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "라플란드에서 들를 만한 다른 곳",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Pentik 언덕, 포시오",
        "kappaleet": [
         "포시오의 도자기 공장 옆에는 단종 모델과 시제품, B급 제품을 파는 매장이 있습니다. 오래된 Pentik 식기를 모으는 분이라면 1970년대와 1980년대 컵을 찾을 수 있습니다. 커피잔 박물관은 무료이고, 건물과 건물은 유리 통로로 이어집니다. 찬장이 이미 가득하더라도 포시오까지 차를 몰고 갈 이유로 충분합니다."
        ],
        "kortti": {
         "myy": "도자기, 시제품, 빈티지 Pentik 식기",
         "tekee": "바로 옆 공장에서 직접 제작",
         "matka": "포시오, 도자기 공장 옆",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, 에논테키외",
        "kappaleet": [
         "헤타의 은세공 공방에서는 전통적인 라플란드 장신구와 공방이 직접 디자인한 제품을 살 수 있습니다. 들른 김에 장신구를 수리하거나 광을 내고 박물관도 둘러보세요. 박물관 이야기는 [공방 페이지](/kr/workshops/)에 있습니다."
        ],
        "kortti": {
         "myy": "은 장신구, 순록 뿔 펜던트, 현지 니트",
         "tekee": "장신구를 직접 제작",
         "matka": "에논테키외의 헤타 마을",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone, 에논테키외",
        "kappaleet": [
         "Hetta Silver와 같은 주소에 온 가족을 위한 옷 가게가 있습니다. 기념품점은 아니지만, 오는 길 어딘가에 털모자를 두고 왔다면 여기서 새로 살 수 있습니다. 브랜드로는 Luhta, Nanso, Rukka 등이 있습니다."
        ],
        "kortti": {
         "myy": "온 가족을 위한 옷과 패션 소품",
         "tekee": "다른 브랜드 제품 판매",
         "matka": "에논테키외의 헤타 마을",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki, 펠로",
        "kappaleet": [
         "로바니에미에서 레비나 윌래스까지 차로 간다면 토르니오강을 따라가는 길을 고를 수 있습니다. 펠로에 있는 이 건물의 매장 네 곳에서는 Pentik과 Marimekko, 낚시 용품, 지역 수공예품을 팔고, 그 안의 Kauppahalli에는 펠로에서 벼린 셰프 나이프가 있습니다. 쇼핑하는 동안 전기차를 충전할 수 있습니다."
        ],
        "kortti": {
         "myy": "Pentik, Marimekko, 아웃도어 장비, 수공예품",
         "tekee": "매장 네 곳, 대부분 다른 제작자의 제품",
         "matka": "펠로, 토르니오강 옆",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki, 살라",
        "kappaleet": [
         "살라 미술 협회의 자원봉사자들이 꾸려 가는 아트 카페로, 살라 사람들의 작품을 전시하고 판매합니다. 커피 한 잔을 앞에 두고 직접 수공예를 해도 좋습니다. 꼭 사야 하는 것은 아닙니다."
        ],
        "kortti": {
         "myy": "살라 지역 작가들의 작품과 수공예품",
         "tekee": "지역 미술 협회 회원들의 작품",
         "matka": "살라 마을",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "물건으로 찾기",
      "kappaleet": [
       "[푸코 나이프](/kr/puukko/)는 사기 전에 손에 쥐어 보는 것이 좋고, 비행기로 가져가는 방법도 그 페이지에 있습니다. 새 [나무 컵 쿡사(kuksa)](/kr/kuksa/)는 커피로 길들입니다. [사미 공예](/kr/sami-handicraft/)의 마크는 따로 설명해 두었고, [순록 털가죽과 순록 뿔](/kr/reindeer-hides-and-antler/) 페이지에는 관리법이 있습니다. 만드는 사람이 일하는 모습을 보고 싶다면 [공방](/kr/workshops/)부터 살펴보세요."
      ]
     },
     {
      "id": "valinta",
      "h2": "상점을 고른 기준",
      "kappaleet": [
       "회사 홈페이지나 지역 공식 사이트에서 정보를 확인할 수 있는 상점을 실었습니다. 누가 만들었는지 밝히지 않는 곳은 그 점도 적었습니다. 모든 상점을 직접 가 본 것은 아닙니다. 라플란드의 영업시간은 계절에 따라 바뀌므로, 상점마다 영업시간을 확인할 수 있는 링크를 달았습니다."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "여행이 이미 끝났거나 가방이 꽉 찼다면, 라플란드와 핀란드 다른 지역에서 집으로 주문할 수 있는 물건을 [선물 가이드](https://laplandgifts.com/kr/gift-guides/)에서 찾아보세요.",
     "ankkuri": "선물 가이드",
     "osoite": "https://laplandgifts.com/kr/gift-guides/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "라플란드에서 어떤 기념품을 사 오면 좋을까요?",
      "vastaus": "만든 사람을 알 수 있는 생활용품이 좋습니다. 푸코 나이프나 쿡사, 울 벙어리장갑, 은 장신구는 여러 해 동안 쓸 수 있고, 베리 잼은 받는 사람을 바로 기쁘게 합니다. 어디에서 만들었는지 꼭 물어보세요."
     },
     {
      "id": "k2",
      "kysymys": "라플란드에서 만든 기념품인지 어떻게 알 수 있나요?",
      "vastaus": "만든 사람의 이름과 지역을 물어보세요. 이 사이트에는 상점마다 제품을 직접 만드는지, 다른 이의 작품을 파는지 나와 있습니다."
     },
     {
      "id": "k3",
      "kysymys": "라플란드에서 쇼핑하기 가장 좋은 곳은 어디인가요?",
      "vastaus": "상점은 로바니에미에 가장 많습니다. 만든 사람에게 직접 사려면 이나리가 가장 쉽습니다."
     }
    ]
   },
   "fr": {
    "title": "Boutiques et artisanat de Laponie, ville par ville",
    "kuvaus": "Où acheter en Laponie un couteau, une kuksa, de l’artisanat sâme ou un pull en laine. Qui fabrique, qui revend et comment s’y rendre.",
    "h1": "Boutiques et artisanat de Laponie",
    "johdanto": "Le même souvenir se vend partout en Laponie, et la boutique de la personne qui l’a fabriqué passe facilement inaperçue. Nous avons réuni des adresses de Rovaniemi à Inari et nous indiquons pour chacune si elle fabrique ses produits. Choisissez la ville où vous êtes, ou l’objet que vous cherchez.",
    "osiot": [
     {
      "id": "paikat",
      "h2": "Choisir une ville",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "Rovaniemi",
        "kappaleet": [
         "Trois centres commerciaux, un atelier de couteaux et les créatrices de sacs en cuir de renne, le tout dans une seule ville. On y trouve des cadeaux, mais aussi les bottes d’hiver oubliées à la maison."
        ],
        "linkki": "/fr/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "Village du Père Noël",
        "kappaleet": [
         "Six boutiques tout près du cercle polaire. Deux d’entre elles inscrivent un nom sur votre cadeau sans supplément."
        ],
        "linkki": "/fr/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "Levi",
        "kappaleet": [
         "Tout se fait à pied. Couteaux, doudounes, courses et consigne à bagages se trouvent dans le centre."
        ],
        "linkki": "/fr/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "Ylläs",
        "kappaleet": [
         "Deux villages, et c’est à Äkäslompolo que l’on fait ses achats. Trois adresses vendent de l’artisanat le long d’une même route."
        ],
        "linkki": "/fr/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "Saariselkä",
        "kappaleet": [
         "De la confiture de baies au village, des moufles au sommet et un pull en laine dans une ferme familiale."
        ],
        "linkki": "/fr/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "Inari",
        "kappaleet": [
         "La meilleure adresse du Nord pour l’artisanat et les bijoux sâmes. Dans deux des boutiques, les bijoux sont fabriqués sur place."
        ],
        "linkki": "/fr/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "D’autres arrêts qui valent le détour en Laponie",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Colline Pentik, Posio",
        "kappaleet": [
         "À Posio, à côté de l’usine de céramique, une boutique vend des fins de série, des essais et du second choix. Les amateurs de Pentik ancien y trouvent des tasses des années 1970 et 1980. Le musée de la tasse à café est gratuit, et des galeries vitrées relient les bâtiments. C’est une bonne raison d’aller jusqu’à Posio, même si vos placards sont pleins."
        ],
        "kortti": {
         "myy": "Céramique, essais et vaisselle Pentik ancienne",
         "tekee": "Fabriqué à l’usine voisine",
         "matka": "À Posio, à côté de l’usine de céramique",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "Cet atelier d’argenterie de Hetta vend des bijoux traditionnels de Laponie et ses propres créations. On y répare et on y polit aussi les bijoux, et il y a un petit musée, que nous décrivons sur la [page des ateliers](/fr/workshops/)."
        ],
        "kortti": {
         "myy": "Bijoux en argent, pendentifs en bois de renne et tricots locaux",
         "tekee": "Fabrique ses bijoux",
         "matka": "Au village de Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone, Enontekiö",
        "kappaleet": [
         "À la même adresse que Hetta Silver, un magasin de vêtements pour toute la famille. Ce n’est pas une boutique de souvenirs, mais si votre bonnet est resté quelque part en route, vous en trouverez un autre ici. Parmi les marques, Luhta, Nanso et Rukka."
        ],
        "kortti": {
         "myy": "Vêtements et accessoires pour toute la famille",
         "tekee": "Vend d’autres marques",
         "matka": "Au village de Hetta, Enontekiö",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki, Pello",
        "kappaleet": [
         "Si vous roulez de Rovaniemi à Levi ou à Ylläs, vous pouvez prendre la route qui longe la rivière Tornionjoki. À Pello, cette maison abrite quatre boutiques avec du Pentik, du Marimekko, du matériel de pêche et de l’artisanat local, et sa Kauppahalli vend des couteaux de cuisine forgés à Pello. Vous pouvez recharger votre voiture pendant vos achats."
        ],
        "kortti": {
         "myy": "Pentik, Marimekko, matériel de plein air et artisanat",
         "tekee": "Quatre boutiques, surtout d’autres fabricants",
         "matka": "À Pello, au bord de la rivière Tornionjoki",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki, Salla",
        "kappaleet": [
         "Des bénévoles de l’association artistique de Salla tiennent ce café d’art, où les œuvres d’artistes de la commune sont exposées et mises en vente. Vous pouvez vous asseoir et avancer votre propre ouvrage. Personne n’attend de vous que vous achetiez."
        ],
        "kortti": {
         "myy": "Art et artisanat de Salla",
         "tekee": "Œuvres des membres de l’association artistique",
         "matka": "Au village de Salla",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "Chercher par objet",
      "kappaleet": [
       "Prenez un [puukko](/fr/puukko/) en main avant de l’acheter, et lisez comment l’emballer pour l’avion. Une [kuksa](/fr/kuksa/) neuve se prépare au café. Les labels de l’[artisanat sâme](/fr/sami-handicraft/) ont leur page, et celle des [peaux et bois de renne](/fr/reindeer-hides-and-antler/) donne des conseils d’entretien. Pour voir le travail se faire, commencez par les [ateliers](/fr/workshops/)."
      ]
     },
     {
      "id": "valinta",
      "h2": "Comment nous avons choisi les boutiques",
      "kappaleet": [
       "Nous citons les boutiques dont nous avons pu vérifier les informations sur leur propre site ou sur le site officiel de la région. Quand une boutique ne dit pas qui fabrique ses produits, nous le signalons aussi. Nous n’avons pas visité chaque adresse nous-mêmes. En Laponie, les horaires changent avec la saison, c’est pourquoi chaque fiche renvoie aux horaires de la boutique."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Si votre voyage est terminé ou votre valise pleine, [Lapland Gifts](https://laplandgifts.com/fr/) montre ce que vous pouvez commander en Laponie et dans le reste de la Finlande.",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/fr/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Que rapporter de Laponie ?",
      "vastaus": "Un objet utile, dont on sait qui l’a fabriqué. Un couteau, une kuksa, des moufles en laine ou une broche en argent durent des années, et une confiture de baies fait plaisir tout de suite. Demandez toujours où l’objet a été fabriqué."
     },
     {
      "id": "k2",
      "kysymys": "Comment savoir si un souvenir a été fabriqué en Laponie ?",
      "vastaus": "Demandez le nom de l’atelier et sa ville. Sur ce site, chaque fiche précise si la boutique fabrique ses produits ou vend le travail d’autres personnes."
     },
     {
      "id": "k3",
      "kysymys": "Où faire ses achats en Laponie ?",
      "vastaus": "C’est à Rovaniemi qu’il y a le plus de boutiques. À Inari, il est plus facile d’acheter là où l’objet est fabriqué."
     }
    ]
   },
   "it": {
    "title": "Botteghe e artigianato della Lapponia, città per città",
    "kuvaus": "Dove comprare in Lapponia un coltello, una kuksa, artigianato sami o un maglione di lana. Chi produce, chi rivende e come arrivare al negozio.",
    "h1": "Botteghe e artigianato della Lapponia",
    "johdanto": "Lo stesso souvenir si vende in tutta la Lapponia, e il negozio di chi lo fa davvero passa facilmente inosservato. Abbiamo raccolto indirizzi da Rovaniemi a Inari e per ognuno diciamo se i prodotti sono di produzione propria. Scelga la località in cui si trova, oppure l’oggetto che cerca.",
    "osiot": [
     {
      "id": "paikat",
      "h2": "Scelga la località",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "Rovaniemi",
        "kappaleet": [
         "Tre centri commerciali, un laboratorio di coltelli e le creatrici di borse in pelle di renna, tutto in una sola città. Va bene per i regali e anche per gli stivali invernali rimasti a casa."
        ],
        "linkki": "/it/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "Villaggio di Babbo Natale",
        "kappaleet": [
         "Sei negozi vicinissimi al Circolo Polare. Due di questi mettono un nome sul regalo senza costi aggiuntivi."
        ],
        "linkki": "/it/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "Levi",
        "kappaleet": [
         "Si fa tutto a piedi. Coltelli, piumini, spesa e deposito bagagli sono in centro."
        ],
        "linkki": "/it/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "Ylläs",
        "kappaleet": [
         "Due villaggi, e per gli acquisti si va ad Äkäslompolo. Lungo una sola strada ci sono tre indirizzi per l’artigianato."
        ],
        "linkki": "/it/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "Saariselkä",
        "kappaleet": [
         "Marmellata di bacche in paese, muffole in cima al monte e un maglione di lana in una fattoria di famiglia."
        ],
        "linkki": "/it/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "Inari",
        "kappaleet": [
         "Il posto migliore del Nord per l’artigianato e i gioielli sami. In due dei negozi i gioielli nascono nello stesso edificio."
        ],
        "linkki": "/it/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "Altre soste che meritano in Lapponia",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Collina Pentik, Posio",
        "kappaleet": [
         "A Posio, accanto alla fabbrica di ceramica, c’è un negozio con fine serie, pezzi di prova e seconde scelte. Chi colleziona vecchie ceramiche Pentik trova tazze degli anni Settanta e Ottanta. Il museo delle tazze da caffè è gratuito, e corridoi di vetro collegano un edificio all’altro. È un buon motivo per arrivare fino a Posio, anche se la credenza è già piena."
        ],
        "kortti": {
         "myy": "Ceramica, pezzi di prova e vecchie stoviglie Pentik",
         "tekee": "Produzione propria nella fabbrica accanto",
         "matka": "A Posio, accanto alla fabbrica di ceramica",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "Questo laboratorio d’argento di Hetta vende gioielli tradizionali della Lapponia e creazioni proprie. Qui i gioielli si riparano e si lucidano, e c’è un piccolo museo che descriviamo nella [pagina dei laboratori](/it/workshops/)."
        ],
        "kortti": {
         "myy": "Gioielli d’argento, ciondoli in corno e maglieria locale",
         "tekee": "Fa da sé i gioielli",
         "matka": "Nel paese di Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone, Enontekiö",
        "kappaleet": [
         "Allo stesso indirizzo di Hetta Silver c’è un negozio di abbigliamento per tutta la famiglia. Non vende souvenir, ma se il berretto è rimasto da qualche parte lungo la strada, qui ne trova un altro. Tra i marchi ci sono Luhta, Nanso e Rukka."
        ],
        "kortti": {
         "myy": "Abbigliamento e accessori per tutta la famiglia",
         "tekee": "Vende altri marchi",
         "matka": "Nel paese di Hetta, Enontekiö",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki, Pello",
        "kappaleet": [
         "Chi guida da Rovaniemi a Levi o a Ylläs può scegliere la strada lungo il fiume Tornionjoki. Questa casa di Pello ospita quattro negozi con Pentik, Marimekko, articoli da pesca e artigianato locale, e la sua Kauppahalli vende coltelli da cucina forgiati a Pello. Mentre fa acquisti può ricaricare l’auto."
        ],
        "kortti": {
         "myy": "Pentik, Marimekko, attrezzatura outdoor e artigianato",
         "tekee": "Quattro negozi, per lo più lavori di altri",
         "matka": "A Pello, sul fiume Tornionjoki",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki, Salla",
        "kappaleet": [
         "Questo caffè d’arte è gestito dai volontari dell’associazione artistica di Salla, e le opere degli artisti del posto sono esposte e in vendita. Può sedersi e portare avanti un Suo lavoro a mano. Nessuno si aspetta che Lei compri."
        ],
        "kortti": {
         "myy": "Arte e artigianato di Salla",
         "tekee": "Opere dei membri dell’associazione artistica",
         "matka": "Nel paese di Salla",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "Cerchi per oggetto",
      "kappaleet": [
       "Prenda in mano un [puukko](/it/puukko/) prima di comprarlo e legga come imballarlo per il volo. Una [kuksa](/it/kuksa/) nuova si prepara con il caffè. I marchi dell’[artigianato sami](/it/sami-handicraft/) hanno una pagina propria, e quella su [pelli e corno di renna](/it/reindeer-hides-and-antler/) spiega come averne cura. Per vedere chi lavora, cominci dai [laboratori](/it/workshops/)."
      ]
     },
     {
      "id": "valinta",
      "h2": "Come abbiamo scelto i negozi",
      "kappaleet": [
       "Elenchiamo i negozi di cui abbiamo potuto verificare i dati sul loro sito o su quello ufficiale della zona. Se un negozio non dice chi fa i suoi prodotti, segnaliamo anche questo. Non abbiamo visitato di persona tutti i negozi. In Lapponia gli orari cambiano con la stagione, perciò ogni scheda rimanda agli orari del negozio."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Se il viaggio è finito o la valigia è piena, [Lapland Gifts](https://laplandgifts.com/it/) mostra che cosa può ordinare dalla Lapponia e dal resto della Finlandia.",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/it/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Che cosa portare a casa dalla Lapponia?",
      "vastaus": "Qualcosa di utile, di cui si sa chi l’ha fatto. Un coltello, una kuksa, un paio di muffole di lana o una spilla d’argento durano anni, e una marmellata di bacche fa piacere subito. Chieda sempre dove è stato fatto l’oggetto."
     },
     {
      "id": "k2",
      "kysymys": "Come si capisce se un souvenir è fatto in Lapponia?",
      "vastaus": "Chieda il nome del laboratorio e la località. Su questo sito ogni scheda dice se il negozio produce in proprio o vende il lavoro di altri."
     },
     {
      "id": "k3",
      "kysymys": "Dove fare acquisti in Lapponia?",
      "vastaus": "A Rovaniemi ci sono più negozi che altrove. A Inari è più facile comprare direttamente da chi produce."
     }
    ]
   },
   "nl": {
    "title": "Winkels en ambacht in Lapland, plaats voor plaats",
    "kuvaus": "Waar in Lapland koopt u een puukkomes, een kuksa, Sámi-ambacht of een wollen trui? Lees wie zelf maakt, wie werk van anderen verkoopt en hoe u er komt.",
    "h1": "Winkels en ambacht in Lapland",
    "johdanto": "Hetzelfde souvenir wordt in heel Lapland verkocht, maar de winkel van de maker zelf ziet u makkelijk over het hoofd. We hebben winkels van Rovaniemi tot Inari verzameld en vertellen bij elke winkel of die zijn producten zelf maakt. Kies hieronder de plaats waar u bent of het voorwerp dat u zoekt.",
    "osiot": [
     {
      "id": "paikat",
      "h2": "Kies een plaats",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "Rovaniemi",
        "kappaleet": [
         "Drie winkelcentra, een messenwerkplaats en de makers van tassen van rendierleer, allemaal in dezelfde stad. Hier slaagt u voor cadeaus en voor de winterschoenen die nog thuis staan."
        ],
        "linkki": "/nl/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "Kerstmandorp",
        "kappaleet": [
         "Zes winkels vlak bij de poolcirkel. Twee ervan zetten zonder meerprijs een naam op uw cadeau."
        ],
        "linkki": "/nl/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "Levi",
        "kappaleet": [
         "Alles ligt op loopafstand. Messen, donsjacks, boodschappen voor het huisje en een plek voor uw koffers vindt u in het centrum."
        ],
        "linkki": "/nl/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "Ylläs",
        "kappaleet": [
         "Twee dorpen, en om te winkelen gaat u naar Äkäslompolo. Aan één weg liggen daar drie adressen waar handwerk te koop is."
        ],
        "linkki": "/nl/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "Saariselkä",
        "kappaleet": [
         "Bessenjam uit het dorp, wanten van de bergtop en een wollen trui van een familieboerderij."
        ],
        "linkki": "/nl/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "Inari",
        "kappaleet": [
         "De sterkste plek in het noorden voor Sámi-ambacht en sieraden. Bij twee winkels worden de sieraden in hetzelfde gebouw gemaakt."
        ],
        "linkki": "/nl/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "Elders in Lapland een stop waard",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Pentik-heuvel, Posio",
        "kappaleet": [
         "Naast de keramiekfabriek in Posio staat een winkel met modellen die uit de collectie gaan, proefstukken en tweede keus. Verzamelaars van oud Pentik-servies vinden er kopjes uit de jaren 1970 en 1980. Het koffiekopjesmuseum is gratis, en door glazen gangen loopt u van het ene gebouw naar het andere. Dat is reden genoeg om naar Posio te rijden, ook als uw servieskast al vol staat."
        ],
        "kortti": {
         "myy": "Keramiek, proefstukken en vintage Pentik-servies",
         "tekee": "Zelf gemaakt in de fabriek ernaast",
         "matka": "In Posio, naast de keramiekfabriek",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "De zilverwerkplaats in Hetta verkoopt traditionele Laplandse sieraden en een eigen collectie. U kunt er ook een sieraad laten repareren of polijsten en het museum bekijken. Meer daarover leest u op onze [pagina over werkplaatsen](/nl/workshops/)."
        ],
        "kortti": {
         "myy": "Zilveren sieraden, hangers van gewei en lokaal breiwerk",
         "tekee": "Maakt de sieraden zelf",
         "matka": "In het dorp Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone, Enontekiö",
        "kappaleet": [
         "Op hetzelfde adres als Hetta Silver zit een kledingwinkel voor het hele gezin. Het is geen souvenirwinkel, maar als u onderweg uw muts bent kwijtgeraakt, vindt u hier een nieuwe. Er hangen onder meer Luhta, Nanso en Rukka."
        ],
        "kortti": {
         "myy": "Kleding en accessoires voor het hele gezin",
         "tekee": "Verkoopt andere merken",
         "matka": "In het dorp Hetta, Enontekiö",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki, Pello",
        "kappaleet": [
         "Wie van Rovaniemi naar Levi of Ylläs rijdt, kan de route langs de rivier Tornionjoki nemen. In Pello staat een pand met vier winkels, waar u Pentik, Marimekko, visspullen en lokaal handwerk vindt. De Kauppahalli verkoopt koksmessen die in Pello zijn gesmeed. Tijdens het winkelen kunt u uw auto opladen."
        ],
        "kortti": {
         "myy": "Pentik, Marimekko, outdoorspullen en handwerk",
         "tekee": "Vier winkels, vooral werk van anderen",
         "matka": "In Pello, aan de rivier Tornionjoki",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki, Salla",
        "kappaleet": [
         "Vrijwilligers van de kunstvereniging van Salla runnen een kunstcafé waar werk van makers uit Salla te zien en te koop is. Bij een kop koffie mag u er ook zelf handwerken. U hoeft niets te kopen."
        ],
        "kortti": {
         "myy": "Kunst en handwerk van makers uit Salla",
         "tekee": "Eigen werk van leden van de kunstvereniging",
         "matka": "In het dorp Salla",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "Zoek op voorwerp",
      "kappaleet": [
       "Neem een [puukko, een Fins mes](/nl/puukko/), in de hand voordat u hem koopt. Op die pagina leest u ook hoe u het mes inpakt voor de vlucht. Een nieuwe [kuksa, een houten beker](/nl/kuksa/), neemt u in gebruik met koffie. De keurmerken op [Sámi-ambacht](/nl/sami-handicraft/) worden op een eigen pagina uitgelegd, en op de pagina over [rendierhuiden en gewei](/nl/reindeer-hides-and-antler/) staan tips voor het onderhoud. Wilt u een maker aan het werk zien, begin dan bij de [werkplaatsen](/nl/workshops/)."
      ]
     },
     {
      "id": "valinta",
      "h2": "Hoe we de winkels hebben gekozen",
      "kappaleet": [
       "We noemen winkels waarvan we de gegevens konden controleren op de eigen website van het bedrijf of op de officiële website van de plaats. Vertelt een winkel niet wie de producten maakt, dan zeggen we dat ook. We zijn niet in elke winkel zelf geweest. De openingstijden wisselen in Lapland met het seizoen. Daarom staat bij elke winkel een link naar de tijden van de winkel zelf."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Is uw reis al voorbij of zit uw koffer vol? In deze [cadeaugidsen](https://laplandgifts.com/nl/gift-guides/) ziet u wat u uit Lapland en de rest van Finland kunt bestellen.",
     "ankkuri": "cadeaugidsen",
     "osoite": "https://laplandgifts.com/nl/gift-guides/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Welke souvenirs uit Lapland zijn de moeite waard?",
      "vastaus": "Een gebruiksvoorwerp met een maker erachter. Een puukkomes, een kuksa, een paar wollen wanten of een zilveren sieraad gaat jaren mee, en met bessenjam maakt u iemand meteen blij. Vraag altijd waar iets gemaakt is."
     },
     {
      "id": "k2",
      "kysymys": "Hoe weet ik of een souvenir in Lapland is gemaakt?",
      "vastaus": "Vraag naar de naam van de maker en de plaats. Op deze site ziet u bij elke winkel of die zelf maakt of werk van anderen verkoopt."
     },
     {
      "id": "k3",
      "kysymys": "Waar in Lapland kunt u het best winkelen?",
      "vastaus": "De meeste winkels vindt u in Rovaniemi. Rechtstreeks bij de maker koopt u het makkelijkst in Inari."
     }
    ]
   },
   "sv": {
    "title": "Butiker och hantverk i Lappland, ort för ort",
    "kuvaus": "Köp finsk kniv, kuksa, samiskt hantverk eller ylletröja i Lappland. Vi berättar vem som tillverkar själv, vem som säljer andras varor och hur du hittar dit.",
    "h1": "Butiker och hantverk i Lappland",
    "johdanto": "Samma souvenirer säljs överallt i Lappland, men hantverkarens egen butik är lätt att missa. Vi har samlat butiker från Rovaniemi till Enare och anger för varje butik om den tillverkar sina varor själv. Välj orten där du befinner dig eller föremålet du letar efter.",
    "osiot": [
     {
      "id": "paikat",
      "h2": "Välj ort",
      "paikat": [
       {
        "id": "/rovaniemi/",
        "h3": "Rovaniemi",
        "kappaleet": [
         "Tre köpcentrum, en knivverkstad och hantverkarna bakom väskor av renläder ryms i samma stad. Här ordnar du både presenter och vinterskorna som blev kvar hemma."
        ],
        "linkki": "/sv/rovaniemi/"
       },
       {
        "id": "/santa-claus-village/",
        "h3": "Santa Claus Village",
        "kappaleet": [
         "Sex butiker alldeles vid polcirkeln. Två av dem sätter ett namn på presenten utan extra kostnad."
        ],
        "linkki": "/sv/santa-claus-village/"
       },
       {
        "id": "/levi/",
        "h3": "Levi",
        "kappaleet": [
         "Allt ligger på gångavstånd. Knivar, dunjackor, mat till stugan och ett ställe att lämna väskorna på hittar du i centrum."
        ],
        "linkki": "/sv/levi/"
       },
       {
        "id": "/yllas/",
        "h3": "Ylläs",
        "kappaleet": [
         "Två byar, och det är i Äkäslompolo du handlar. Längs en och samma väg ligger tre adresser som säljer hantverk."
        ],
        "linkki": "/sv/yllas/"
       },
       {
        "id": "/saariselka/",
        "h3": "Saariselkä",
        "kappaleet": [
         "Bärsylt från byn, vantar från fjälltoppen och en ylletröja från en familjegård."
        ],
        "linkki": "/sv/saariselka/"
       },
       {
        "id": "/inari/",
        "h3": "Enare",
        "kappaleet": [
         "Här är utbudet av samiskt hantverk och smycken starkast i norr. I två av butikerna tillverkas smyckena i samma hus."
        ],
        "linkki": "/sv/inari/"
       }
      ]
     },
     {
      "id": "muualla",
      "h2": "Värt ett stopp på andra håll i Lappland",
      "paikat": [
       {
        "id": "pentik-posio",
        "h3": "Pentik-kullen, Posio",
        "kappaleet": [
         "Intill keramikfabriken i Posio finns en butik med utgående modeller, provexemplar och andrasortering. Samlar du på äldre Pentik hittar du koppar från 1970- och 1980-talet. Kaffekoppsmuseet är gratis, och mellan husen går du genom glasgångar. Det är skäl nog att köra till Posio, även om köksskåpen är fulla."
        ],
        "kortti": {
         "myy": "Keramik, provexemplar och äldre Pentik-serviser",
         "tekee": "Tillverkar själv i fabriken intill",
         "matka": "I Posio, intill keramikfabriken",
         "linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala",
         "aukiolo_linkki": "https://www.pentik.com/pages/posio-tehtaanmyymala"
        },
        "kuva": "kuvat/kortti-pentik-maki.jpg"
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "Silververkstaden i Hetta säljer traditionella smycken från Lappland och sin egen kollektion. Under samma besök kan du få ett smycke lagat eller polerat och se museet, som vi berättar om på [sidan om verkstäder](/sv/workshops/)."
        ],
        "kortti": {
         "myy": "Silversmycken, hängen av renhorn och lokalt stickat",
         "tekee": "Tillverkar sina egna smycken",
         "matka": "I byn Hetta i Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "mariellen-vaatehuone",
        "h3": "Mariellen Vaatehuone, Enontekiö",
        "kappaleet": [
         "På samma adress som Hetta Silver ligger en klädbutik för hela familjen. Det är ingen souvenirbutik, men har du tappat mössan på vägen hittar du en ny här. Bland märkena finns Luhta, Nanso och Rukka."
        ],
        "kortti": {
         "myy": "Kläder och accessoarer för hela familjen",
         "tekee": "Säljer andra märken",
         "matka": "I byn Hetta i Enontekiö",
         "linkki": "https://www.mariellenvaatehuone.fi",
         "aukiolo_linkki": "https://www.mariellenvaatehuone.fi/contact/"
        }
       },
       {
        "id": "vihrea-pysakki",
        "h3": "Vihreä Pysäkki, Pello",
        "kappaleet": [
         "Kör du från Rovaniemi till Levi eller Ylläs kan du välja vägen längs Torne älv. I Pello ligger ett hus med fyra butiker som säljer Pentik, Marimekko, fiskeutrustning och lokalt hantverk, och i Kauppahalli finns kockknivar som är smidda i Pello. Bilen kan du ladda medan du handlar."
        ],
        "kortti": {
         "myy": "Pentik, Marimekko, friluftsutrustning och hantverk",
         "tekee": "Fyra butiker, mest av andra tillverkare",
         "matka": "I Pello, vid Torne älv",
         "linkki": "https://vihreapysakki.fi",
         "aukiolo_linkki": "https://vihreapysakki.fi"
        }
       },
       {
        "id": "lyylin-salonki",
        "h3": "Lyylin Salonki, Salla",
        "kappaleet": [
         "Volontärer från Sallas konstförening driver ett konstkafé där verk av konstnärer från Salla visas och säljs. Slå dig gärna ner med en kopp kaffe och ett eget handarbete. Här råder inget köptvång."
        ],
        "kortti": {
         "myy": "Konst och hantverk av konstnärer från Salla",
         "tekee": "Egna verk av konstföreningens medlemmar",
         "matka": "I byn Salla",
         "linkki": "https://www.sallantaideseura.fi/lyylin-salonki",
         "aukiolo_linkki": "https://www.sallantaideseura.fi/lyylin-salonki"
        }
       }
      ]
     },
     {
      "id": "esineet",
      "h2": "Välj efter föremål",
      "kappaleet": [
       "Känn på en [puukko](/sv/puukko/), en finsk kniv, innan du köper den, och läs hur du packar den när du flyger. En ny [kuksa](/sv/kuksa/), en kåsa i trä, invigs med kaffe. Vad märkena på [samiskt hantverk](/sv/sami-handicraft/) betyder förklaras på en egen sida, och på sidan om [renskinn och hornslöjd](/sv/reindeer-hides-and-antler/) finns skötselråd. Vill du se hantverkare i arbete börjar du med [verkstäderna](/sv/workshops/)."
      ]
     },
     {
      "id": "valinta",
      "h2": "Så valde vi butikerna",
      "kappaleet": [
       "Vi har tagit med butiker där uppgifterna gick att kontrollera på företagets egen eller ortens officiella webbplats. När en butik inte uppger vem som tillverkar varorna säger vi det också. Vi har inte besökt alla butiker själva. Öppettiderna i Lappland växlar med säsongen, så vid varje butik finns en länk till dess egna tider."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Är resan redan över eller väskan full ser du i [presentguiderna](https://laplandgifts.com/sv/gift-guides/) vad du kan beställa hem från Lappland och resten av Finland.",
     "ankkuri": "presentguiderna",
     "osoite": "https://laplandgifts.com/sv/gift-guides/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Vad ska jag köpa med mig hem från Lappland?",
      "vastaus": "Något användbart som det finns en hantverkare bakom. En puukko, en kuksa, yllevantar eller ett silversmycke håller i många år, och bärsylt gör folk glada direkt. Fråga alltid var saken är gjord."
     },
     {
      "id": "k2",
      "kysymys": "Hur vet jag om en souvenir är gjord i Lappland?",
      "vastaus": "Fråga efter tillverkarens namn och ort. På den här webbplatsen står det vid varje butik om den tillverkar själv eller säljer andras arbeten."
     },
     {
      "id": "k3",
      "kysymys": "Var i Lappland är det bäst att shoppa?",
      "vastaus": "Flest butiker finns i Rovaniemi. Vill du köpa direkt av hantverkaren är det lättast i Enare."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/etusivu.jpg",
   "mob": "/images/store/etusivu-390.jpg",
   "alt": {
    "en": "Kuksa cups in a souvenir shop in Inari.",
    "fi": "Kuksia matkamuistoliikkeessä Inarissa.",
    "de": "Kuksas in einem Souvenirgeschäft in Inari.",
    "ja": "イナリのお土産店に並ぶククサ。",
    "es": "Kuksas en una tienda de recuerdos de Inari.",
    "pt-BR": "Kuksas em uma loja de lembranças em Inari.",
    "zh-CN": "伊纳里一家纪念品店里的 kuksa 木杯。",
    "ko": "이나리의 기념품점에 놓인 쿡사 컵.",
    "fr": "Des kuksas dans une boutique de souvenirs, à Inari.",
    "it": "Kuksa in un negozio di souvenir a Inari.",
    "nl": "Kuksabekers in een souvenirwinkel in Inari.",
    "sv": "Kuksor i en souvenirbutik i Enare."
   },
   "caption": {
    "en": "Kuksa cups in a souvenir shop in Inari.",
    "fi": "Kuksia matkamuistoliikkeessä Inarissa.",
    "de": "Kuksas in einem Souvenirgeschäft in Inari.",
    "ja": "イナリのお土産店に並ぶククサ。",
    "es": "Kuksas en una tienda de recuerdos de Inari.",
    "pt-BR": "Kuksas em uma loja de lembranças em Inari.",
    "zh-CN": "伊纳里一家纪念品店里的 kuksa 木杯。",
    "ko": "이나리의 기념품점에 놓인 쿡사 컵.",
    "fr": "Des kuksas dans une boutique de souvenirs, à Inari.",
    "it": "Kuksa in un negozio di souvenir a Inari.",
    "nl": "Kuksabekers in een souvenirwinkel in Inari.",
    "sv": "Kuksor i en souvenirbutik i Enare."
   },
   "tekija": "LaplandVibes",
   "lisenssi": "oma kuva",
   "lisenssin_osoite": null,
   "lahde": null
  },
  "inline": [],
  "cardImgs": {
   "kortti-pentik-maki.jpg": {
    "src": "/images/kortit/kortti-pentik-maki-1000.webp",
    "alt": {
     "en": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "fi": "Kahvikuppimuseon seinä Pentik-mäellä Posiolla.",
     "de": "Eine Wand im Kaffeetassenmuseum auf dem Pentik-Hügel in Posio.",
     "ja": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "es": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "pt-BR": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "zh-CN": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "ko": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "fr": "Un mur du musée de la tasse à café, sur la colline de Pentik, à Posio.",
     "it": "Una parete del museo delle tazzine da caffè sulla collina di Pentik, a Posio.",
     "nl": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "sv": "A wall of the coffee cup museum at Pentik Hill in Posio."
    },
    "caption": {
     "en": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "fi": "Kahvikuppimuseon seinä Pentik-mäellä Posiolla.",
     "de": "Eine Wand im Kaffeetassenmuseum auf dem Pentik-Hügel in Posio.",
     "ja": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "es": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "pt-BR": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "zh-CN": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "ko": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "fr": "Un mur du musée de la tasse à café, sur la colline de Pentik, à Posio.",
     "it": "Una parete del museo delle tazzine da caffè sulla collina di Pentik, a Posio.",
     "nl": "A wall of the coffee cup museum at Pentik Hill in Posio.",
     "sv": "A wall of the coffee cup museum at Pentik Hill in Posio."
    },
    "tekija": "LaplandVibes",
    "lisenssi": "oma kuva 10.10.2026",
    "lisenssin_osoite": null,
    "lahde": null
   }
  }
 },
 "rovaniemi": {
  "key": "rovaniemi",
  "slug": "rovaniemi",
  "path": "/rovaniemi/",
  "langs": {
   "en": {
    "title": "Rovaniemi shopping, from malls to craft workshops",
    "kuvaus": "Where to buy a knife from the workshop, a reindeer leather bag from its maker or the winter clothes you forgot. Nine places to shop in Rovaniemi.",
    "h1": "Where to shop in Rovaniemi",
    "johdanto": "In one day in Rovaniemi you can visit a knife workshop, an art museum shop and three shopping centres. This page tells you which shops sell things they make themselves, and where to go when your boots give up on you. The shops at Santa Claus Village have [their own page](/santa-claus-village/), because you take a bus to get there.",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "Three shops where you can name the maker",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Goldsmith Johannes Lauri opened a knife factory on Pohjolankatu in 1924, and knives are still made on the same street. The workshop turns out puukko knives, pocket knives and antler jewellery, and on working days you can watch before you buy. Your name goes on a kuksa cup at no extra cost. Even the mittens and socks have a maker, a local grandmother. The shop is in an old log house yard at Pohjolankatu 25, close to the centre."
        ],
        "kortti": {
         "myy": "Knives, kuksa cups and reindeer antler jewellery",
         "tekee": "Made in its own workshop",
         "matka": "Close to Rovaniemi city centre",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, the Wigel factory shop",
        "kappaleet": [
         "Come here for reindeer leather that can take daily use. Wigel’s bags, wallets and accessories are designed and made by a mother and daughter, Jaana and Taija Aikio. Jaana’s mother Anna Wigelius started the work in Utsjoki in 1984, and some of the patterns are still hers. The products carry the Sámi Made mark, which tells you that the maker is Sámi or a Sámi-owned company. The shelves also hold work by other small Finnish makers. You will find it at Valtakatu 24 in the centre."
        ],
        "kortti": {
         "myy": "Reindeer leather bags and wallets",
         "tekee": "Wigel makes its own leather goods",
         "matka": "Rovaniemi city centre",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini at Rinteenkulma",
        "kappaleet": [
         "Marttiini was founded in Rovaniemi in 1928. The city shop is not a workshop, but the range is wide and they engrave a name on the blade for free when you buy. Ask about factory seconds if the knife is for your own belt and not for wrapping. The shop is inside the Rinteenkulma shopping centre. Our [puukko page](/puukko/) covers how to choose one and how to pack it."
        ],
        "kortti": {
         "myy": "Puukko, leuku and kitchen knives",
         "tekee": "Its own knife brand, no workshop in the shop",
         "matka": "Rovaniemi city centre and Santa Claus Village",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "Gifts that do not look like souvenirs",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "The Korundi arts house has an art museum, and its shop sells work by northern designers. Kaima Design, Lila Design and Sointu Design are among them, so the gift comes with a name attached. See the exhibition first and shop on the way out. The address is Lapinkävijäntie 4, and the shop also opens on concert nights."
        ],
        "kortti": {
         "myy": "Northern design and art",
         "tekee": "Sells work by named designers",
         "matka": "In the Korundi arts house in Rovaniemi",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Tiinuska has sold gifts to the people of Rovaniemi since 1987. You will find cards, baby gifts, reindeer hides and Lapland dolls, and Tiinuska’s second shop sells nothing but Moomin. The products come from other makers, some of them Finnish craftspeople. It is on the ground floor of Sampokeskus, on the central square."
        ],
        "kortti": {
         "myy": "Gifts, cards, hides and Moomin products",
         "tekee": "Sells other makers’ products",
         "matka": "In Sampokeskus, on Rovaniemi’s central square",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "Taito Lappi shop",
        "kappaleet": [
         "A knitter will be happier with yarn than with finished mittens. The craft association Taito Lappi sells yarn, kits and patterns from the region, and runs its own weaving workshops in Rovaniemi and Pello. The shop has moved to Salmenperä 2, so do not trust an old map pin. Check the opening hours before you go, because it is open only part of the week and closes for a summer break in July."
        ],
        "kortti": {
         "myy": "Yarn, craft kits and patterns from the region",
         "tekee": "Partly, the association runs its own weaving workshops",
         "matka": "In Rovaniemi",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "The shopping centres are almost side by side",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "This is the place for holiday errands. A K-Supermarket, the Alko off-licence, a post office, Partioaitta and Intersport share one roof, with Marttiini for gifts. There are more than 30 shops. In the car park, the first hour is free while the centre is open. The address is Koskikatu 25."
        ],
        "kortti": {
         "myy": "More than 30 shops, including Marttiini and Partioaitta",
         "tekee": "Shopping centre",
         "matka": "Rovaniemi city centre",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "Head here if your suitcase did not make the flight. H&M, Lindex, KappAhl and Luhta Brand Store cover the clothes, and the Made In Suomi Shop sells things designed and made in Finland. Parking in the heated garage is free for two hours. Revontuli is next door to Rinteenkulma at Koskikatu 27 B."
        ],
        "kortti": {
         "myy": "Clothing chains and the Made In Suomi Shop",
         "tekee": "Shopping centre",
         "matka": "Rovaniemi city centre, next to Rinteenkulma",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Sampokeskus says that up to 40 per cent of its shops are local businesses. Marimekko and Pentik are here, and so is Tiinuska. The building stands on the central square and has entrances from several streets."
        ],
        "kortti": {
         "myy": "More than 30 shops and restaurants, including Marimekko and Pentik",
         "tekee": "Shopping centre",
         "matka": "On Rovaniemi’s central square",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "The number 8 bus to Santa Claus Village and the airport connections are explained in the [Rovaniemi transport guide](https://laplandtransport.com/city/rovaniemi/).",
     "ankkuri": "Rovaniemi transport guide",
     "osoite": "https://laplandtransport.com/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Is there a shopping mall in Rovaniemi?",
      "vastaus": "There are three, all in the centre. Rinteenkulma and Revontuli stand next to each other on Koskikatu, and Sampokeskus is on the central square."
     },
     {
      "id": "k2",
      "kysymys": "What should I buy in Rovaniemi?",
      "vastaus": "Buy something that is made in town. Lauri’s knives and antler jewellery come from its own workshop, and Wigel’s reindeer leather bags are made by hand in Rovaniemi."
     },
     {
      "id": "k3",
      "kysymys": "Where can I get winter clothes if my luggage is lost?",
      "vastaus": "Revontuli has several clothing chains, and Partioaitta and Intersport in Rinteenkulma sell outdoor gear."
     }
    ]
   },
   "fi": {
    "title": "Rovaniemen kaupat, kauppakeskukset ja käsityöpajat",
    "kuvaus": "Mistä Rovaniemeltä saa puukon suoraan pajasta, poronnahkalaukun tekijältään, lapaslangat tai unohtuneet talvivaatteet. Yhdeksän ostospaikkaa.",
    "h1": "Rovaniemen kaupat ja käsityöliikkeet",
    "johdanto": "Rovaniemellä pääsee samana päivänä veitsipajaan, taidemuseon kauppaan ja kolmeen kauppakeskukseen. Tältä sivulta näet, missä liikkeessä tavaran takana on oma tekijä ja mistä haet talvikengät, kun omat kastuivat. Joulupukin Pajakylän kaupat ovat [omalla sivullaan](/fi/santa-claus-village/), koska sinne lähdetään bussilla.",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "Kolme liikettä, joissa tuotteella on tekijä",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Kultaseppä Johannes Lauri perusti veitsitehtaan Pohjolankadulle vuonna 1924, ja samalla kadulla tehdään veitsiä yhä. Pajassa syntyy puukkoja, linkkuveitsiä ja poronsarvikoruja, ja arkipäivinä voit katsoa työtä ennen kuin ostat. Kuksaan saa nimen ilman lisämaksua. Lapaset ja sukat neuloo paikallinen isoäiti, joten nekään eivät tule tukusta. Liike on vanhassa hirsitalopihassa Pohjolankatu 25:ssä, keskustan tuntumassa."
        ],
        "kortti": {
         "myy": "Puukkoja, kuksia ja poronsarvikoruja",
         "tekee": "Tekee itse omassa pajassa",
         "matka": "Rovaniemen keskustan tuntumassa",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Wigelin tehtaanmyymälä",
        "kappaleet": [
         "Täältä ostetaan poronnahkaa, joka kestää käyttöä. Wigelin laukut, lompakot ja asusteet suunnittelevat ja tekevät äiti ja tytär, Jaana ja Taija Aikio. Työn aloitti Jaanan äiti Anna Wigelius Utsjoella vuonna 1984, ja osa kaavoista on yhä hänen. Tuotteilla on Sámi Made -merkki, joka kertoo, että valmistaja on saamelainen tai saamelaisomisteinen yritys. Hyllyissä on myös muiden suomalaisten pientekijöiden töitä. Liike on keskustassa osoitteessa Valtakatu 24."
        ],
        "kortti": {
         "myy": "Poronnahkaisia laukkuja ja lompakoita",
         "tekee": "Wigelin nahkatyöt tehdään itse",
         "matka": "Rovaniemen keskustassa",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini Rinteenkulmassa",
        "kappaleet": [
         "Marttiini perustettiin Rovaniemellä vuonna 1928. Keskustan myymälä ei ole paja, mutta valikoima on laaja ja terään kaiverretaan nimi oston yhteydessä ilmaiseksi. Kysy myös kakkoslaatua, jos puukko tulee omaan käyttöön eikä lahjapaperiin. Myymälä on kauppakeskus Rinteenkulmassa. Puukon valinnasta ja kuljettamisesta kerrotaan lisää [puukkosivulla](/fi/puukko/)."
        ],
        "kortti": {
         "myy": "Puukkoja, leukuja ja keittiöveitsiä",
         "tekee": "Oma veitsimerkki, ei pajaa myymälässä",
         "matka": "Rovaniemen keskustassa ja Joulupukin Pajakylässä",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "Lahja, joka ei näytä matkamuistolta",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "Korundin kulttuuritalossa on taidemuseo, ja sen kaupassa myydään pohjoisten suunnittelijoiden töitä. Mukana ovat esimerkiksi Kaima Design, Lila Design ja Sointu Design, eli saat lahjan mukana myös tekijän nimen. Käy ensin näyttelyssä ja vasta sitten kassalla. Osoite on Lapinkävijäntie 4, ja kauppa on auki myös konsertti-iltoina."
        ],
        "kortti": {
         "myy": "Pohjoista designia ja taidetta",
         "tekee": "Myy nimettyjen suunnittelijoiden töitä",
         "matka": "Korundin taidetalossa Rovaniemellä",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Tiinuska on myynyt lahjoja rovaniemeläisille vuodesta 1987. Valikoimassa on kortteja, vauvalahjoja, porontaljoja ja Lapin nukkeja, ja Tiinuskan toinen liike myy pelkkiä Muumi-tuotteita. Tavara on muiden tekemää, osa kotimaista käsityötä. Liike on Sampokeskuksen ensimmäisessä kerroksessa keskusaukiolla."
        ],
        "kortti": {
         "myy": "Lahjoja, kortteja, taljoja ja Muumi-tuotteita",
         "tekee": "Myy muiden tuotteita",
         "matka": "Sampokeskuksessa Rovaniemen keskusaukiolla",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "Taito Lapin myymälä",
        "kappaleet": [
         "Neuloja ilahtuu enemmän langasta kuin valmiista lapasesta. Käsityöyhdistys Taito Lappi myy lankoja, tarvikepaketteja ja peräpohjalaisia malleja, ja sillä on omat kutomot Rovaniemellä ja Pellossa. Myymälä on muuttanut osoitteeseen Salmenperä 2, joten älä luota vanhaan karttamerkintään. Tarkista aukiolo ennen lähtöä, sillä liike on auki vain osan viikosta ja pitää heinäkuussa kesätauon."
        ],
        "kortti": {
         "myy": "Lankoja, tarvikepaketteja ja peräpohjalaisia malleja",
         "tekee": "Osin itse, yhdistyksellä on omat kutomot",
         "matka": "Rovaniemellä",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "Kauppakeskukset seisovat lähes vierekkäin",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "Hoida täällä lomaviikon käytännön asiat. Saman katon alla ovat K-Supermarket, Alko, Posti, Partioaitta ja Intersport sekä tuliaisiin Marttiini. Liikkeitä on yli 30. Parkkitalossa ensimmäinen tunti on ilmainen kauppakeskuksen aukioloaikana. Osoite on Koskikatu 25."
        ],
        "kortti": {
         "myy": "Yli 30 liikettä, joukossa Marttiini ja Partioaitta",
         "tekee": "Kauppakeskus",
         "matka": "Rovaniemen keskustassa",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "Tänne kannattaa tulla, jos matkalaukku jäi matkalle. H&M, Lindex, KappAhl ja Luhta Brand Store hoitavat vaatteet, ja Made In Suomi Shop myy Suomessa suunniteltua ja valmistettua. Lämpimässä pysäköintihallissa saa seistä kaksi tuntia ilmaiseksi. Revontuli on Rinteenkulman naapurissa Koskikatu 27 B:ssä."
        ],
        "kortti": {
         "myy": "Vaateketjuja ja Made In Suomi Shop",
         "tekee": "Kauppakeskus",
         "matka": "Rovaniemen keskustassa Rinteenkulman vieressä",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Sampokeskus kertoo, että jopa 40 prosenttia sen liikkeistä on paikallisia yrityksiä. Marimekko ja Pentik ovat täällä, samoin Tiinuska. Talo on keskusaukion laidalla, ja sisään pääsee usealta kadulta."
        ],
        "kortti": {
         "myy": "Yli 30 liikettä ja ravintolaa, joukossa Marimekko ja Pentik",
         "tekee": "Kauppakeskus",
         "matka": "Rovaniemen keskusaukiolla",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Bussin 8 reitti keskustasta Pajakylään ja lentokentän kulkuyhteydet ovat [Rovaniemen liikenneoppaassa](https://laplandtransport.com/fi/city/rovaniemi/).",
     "ankkuri": "Rovaniemen liikenneoppaassa",
     "osoite": "https://laplandtransport.com/fi/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Onko Rovaniemellä kauppakeskus?",
      "vastaus": "Niitä on kolme, ja kaikki ovat keskustassa. Rinteenkulma ja Revontuli ovat vierekkäin Koskikadulla, ja Sampokeskus on keskusaukiolla."
     },
     {
      "id": "k2",
      "kysymys": "Mitä Rovaniemeltä kannattaa ostaa?",
      "vastaus": "Osta sellaista, mitä kaupungissa tehdään. Laurin puukot ja sarvikorut syntyvät omassa pajassa, ja Wigelin poronnahkalaukut tehdään käsin Rovaniemellä."
     },
     {
      "id": "k3",
      "kysymys": "Mistä saa talvivaatteita, jos matkatavarat katoavat?",
      "vastaus": "Revontulessa on useita vaateketjuja, ja ulkoiluvarusteet löytyvät Rinteenkulman Partioaitasta ja Intersportista."
     }
    ]
   },
   "de": {
    "title": "Shopping in Rovaniemi, vom Center bis zur Werkstatt",
    "kuvaus": "Wo Sie ein Messer aus der Werkstatt, eine Tasche aus Rentierleder oder vergessene Winterkleidung kaufen. Neun Adressen zum Einkaufen in Rovaniemi.",
    "h1": "Einkaufen in Rovaniemi",
    "johdanto": "An einem Tag schaffen Sie in Rovaniemi eine Messerwerkstatt, einen Museumsshop und drei Einkaufszentren. Hier lesen Sie, welche Geschäfte selbst herstellen und wohin Sie gehen, wenn die Schuhe aufgeben. Die Läden im Weihnachtsmanndorf haben eine [eigene Seite](/de/santa-claus-village/), denn dorthin fahren Sie mit dem Bus.",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "Drei Geschäfte, bei denen man weiß, wer dahintersteht",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Goldschmied Johannes Lauri eröffnete 1924 in der Pohjolankatu eine Messerfabrik, und bis heute entstehen in derselben Straße Messer. Die Werkstatt fertigt Puukkos, Taschenmesser und Geweihschmuck, und an Werktagen können Sie vor dem Kauf zusehen. Ihr Name kommt ohne Aufpreis auf die Kuksa. Sogar bei Fäustlingen und Socken weiß man, von wem sie sind, nämlich von einer Großmutter aus der Gegend. Der Laden liegt in einem alten Blockhaushof in der Pohjolankatu 25, nah am Zentrum."
        ],
        "kortti": {
         "myy": "Messer, Kuksas und Schmuck aus Rentiergeweih",
         "tekee": "Fertigt in der eigenen Werkstatt",
         "matka": "Nah am Zentrum von Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, der Werksladen von Wigel",
        "kappaleet": [
         "Hier bekommen Sie Rentierleder, das den Alltag aushält. Taschen, Geldbörsen und Accessoires von Wigel entwerfen und fertigen Mutter und Tochter, Jaana und Taija Aikio. Jaanas Mutter Anna Wigelius begann 1984 in Utsjoki, und einige Schnitte stammen noch von ihr. Die Produkte tragen das Siegel Sámi Made. Es besagt, dass sie von einer samischen Person oder einem Unternehmen in samischem Besitz stammen. Im Regal stehen auch Arbeiten anderer kleiner finnischer Hersteller. Sie finden den Laden in der Valtakatu 24 im Zentrum."
        ],
        "kortti": {
         "myy": "Taschen und Geldbörsen aus Rentierleder",
         "tekee": "Wigel fertigt die Lederwaren selbst",
         "matka": "Im Zentrum von Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini im Rinteenkulma",
        "kappaleet": [
         "Marttiini wurde 1928 in Rovaniemi gegründet. Der Laden in der Stadt ist keine Werkstatt, aber die Auswahl ist groß, und beim Kauf wird ein Name kostenlos in die Klinge graviert. Fragen Sie nach zweiter Wahl, wenn das Messer an den eigenen Gürtel soll und nicht ins Geschenkpapier. Der Laden befindet sich im Einkaufszentrum Rinteenkulma. Wie Sie ein Messer auswählen und verpacken, steht auf der [Puukko-Seite](/de/puukko/)."
        ],
        "kortti": {
         "myy": "Puukkos, Leukus und Küchenmesser",
         "tekee": "Eigene Messermarke, keine Werkstatt im Laden",
         "matka": "Zentrum von Rovaniemi und Weihnachtsmanndorf",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "Geschenke, die nicht nach Souvenir aussehen",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "Im Kulturhaus Korundi gibt es ein Kunstmuseum, und sein Shop verkauft Arbeiten von Designern aus dem Norden. Darunter sind Kaima Design, Lila Design und Sointu Design, das Geschenk hat also einen Namen. Sehen Sie sich zuerst die Ausstellung an und stöbern Sie danach. Die Adresse ist Lapinkävijäntie 4, und auch an Konzertabenden ist der Shop geöffnet."
        ],
        "kortti": {
         "myy": "Design und Kunst aus dem Norden",
         "tekee": "Verkauft Arbeiten namentlich genannter Designer",
         "matka": "Im Kulturhaus Korundi in Rovaniemi",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Bei Tiinuska kauft Rovaniemi seit 1987 seine Geschenke. Es gibt Karten, Babygeschenke, Rentierfelle und Lapplandpuppen, und im zweiten Laden von Tiinuska dreht sich alles um die Mumins. Die Produkte kommen von anderen Herstellern, einige davon aus finnischem Handwerk. Der Laden liegt im Erdgeschoss des Sampokeskus am zentralen Platz."
        ],
        "kortti": {
         "myy": "Geschenke, Karten, Felle und Mumin-Produkte",
         "tekee": "Verkauft Produkte anderer Hersteller",
         "matka": "Im Sampokeskus am zentralen Platz von Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "Laden von Taito Lappi",
        "kappaleet": [
         "Wer selbst strickt, freut sich mehr über Garn als über fertige Fäustlinge. Der Handwerksverein Taito Lappi verkauft Garne, Sets und Muster aus der Region und betreibt eigene Webstuben in Rovaniemi und Pello. Der Laden ist in die Salmenperä 2 umgezogen, verlassen Sie sich also nicht auf eine alte Kartenmarkierung. Prüfen Sie vorher die Öffnungszeiten, denn er hat nur an einigen Tagen der Woche geöffnet und macht im Juli Sommerpause."
        ],
        "kortti": {
         "myy": "Garne, Handarbeitssets und Muster aus der Region",
         "tekee": "Teilweise, der Verein betreibt eigene Webstuben",
         "matka": "In Rovaniemi",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "Die Einkaufszentren liegen fast nebeneinander",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "Hier erledigen Sie, was im Urlaub anfällt. Unter einem Dach sind ein K-Supermarket, das Spirituosengeschäft Alko, eine Post, Partioaitta und Intersport, dazu Marttiini für die Geschenke. Insgesamt sind es über 30 Geschäfte. Im Parkhaus ist die erste Stunde während der Öffnungszeiten des Centers kostenlos. Die Adresse ist Koskikatu 25."
        ],
        "kortti": {
         "myy": "Über 30 Geschäfte, darunter Marttiini und Partioaitta",
         "tekee": "Einkaufszentrum",
         "matka": "Im Zentrum von Rovaniemi",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "Kommen Sie hierher, wenn Ihr Koffer den Flug verpasst hat. Kleidung bekommen Sie bei H&M, Lindex, KappAhl und im Luhta Brand Store, und der Made In Suomi Shop verkauft Dinge, die in Finnland entworfen und hergestellt wurden. In der beheizten Garage parken Sie zwei Stunden kostenlos. Das Revontuli liegt direkt neben dem Rinteenkulma in der Koskikatu 27 B."
        ],
        "kortti": {
         "myy": "Modeketten und der Made In Suomi Shop",
         "tekee": "Einkaufszentrum",
         "matka": "Im Zentrum von Rovaniemi, neben dem Rinteenkulma",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Nach eigenen Angaben sind bis zu 40 Prozent der Geschäfte im Sampokeskus Betriebe aus der Region. Marimekko und Pentik sind hier, ebenso Tiinuska. Das Haus steht am zentralen Platz und hat Eingänge von mehreren Straßen."
        ],
        "kortti": {
         "myy": "Über 30 Geschäfte und Restaurants, darunter Marimekko und Pentik",
         "tekee": "Einkaufszentrum",
         "matka": "Am zentralen Platz von Rovaniemi",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Wie Sie mit dem Bus 8 ins Weihnachtsmanndorf und wie Sie zum Flughafen kommen, steht im [Verkehrsratgeber für Rovaniemi](https://laplandtransport.com/de/city/rovaniemi/).",
     "ankkuri": "Verkehrsratgeber für Rovaniemi",
     "osoite": "https://laplandtransport.com/de/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Gibt es in Rovaniemi ein Einkaufszentrum?",
      "vastaus": "Es gibt drei, alle im Zentrum. Rinteenkulma und Revontuli stehen nebeneinander an der Koskikatu, das Sampokeskus liegt am zentralen Platz."
     },
     {
      "id": "k2",
      "kysymys": "Was sollte man in Rovaniemi kaufen?",
      "vastaus": "Etwas, das in der Stadt hergestellt wird. Messer und Geweihschmuck von Lauri kommen aus der eigenen Werkstatt, und die Rentierledertaschen von Wigel werden in Rovaniemi von Hand gefertigt."
     },
     {
      "id": "k3",
      "kysymys": "Wo bekomme ich Winterkleidung, wenn mein Gepäck verloren gegangen ist?",
      "vastaus": "Im Revontuli gibt es mehrere Modeketten, und im Rinteenkulma verkaufen Partioaitta und Intersport Outdoorkleidung."
     }
    ]
   },
   "ja": {
    "title": "ロヴァニエミのお土産と買い物、商業施設から工房まで",
    "kuvaus": "ロヴァニエミで、工房直売のプーッコナイフ、作り手から買うトナカイ革のバッグ、ミトン用の毛糸、忘れてきた冬服はどこで買えるのか。買い物スポット9か所を紹介します。",
    "h1": "ロヴァニエミのお店と手工芸品店",
    "johdanto": "ロヴァニエミでは、ナイフ工房、美術館のショップ、3つのショッピングセンターを1日で回れます。このページを読めば、作り手のいる店はどこか、靴が濡れてしまったときに冬靴をどこで買えるかがわかります。サンタクロース村へはバスで向かうため、村のお店は[別のページ](/ja/santa-claus-village/)にまとめました。",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "作り手の顔が見える3つの店",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "1924年、金細工師のJohannes LauriがPohjolankatuにナイフ工場を開きました。ナイフは今も同じ通りで作られています。工房で生まれるのは、プーッコ（puukko、フィンランドの小型ナイフ）、折りたたみナイフ、トナカイの角のジュエリーです。平日なら、買う前に作業を見ることができます。ククサ（木のカップ）には追加料金なしで名前を入れてもらえます。ミトンと靴下も問屋から仕入れたものではなく、地元のおばあさんの手編みです。店は古い丸太造りの家が立つ敷地にあり、住所はPohjolankatu 25、中心部のすぐ近くです。"
        ],
        "kortti": {
         "myy": "ナイフ、ククサ、トナカイの角のジュエリー",
         "tekee": "自社工房で制作",
         "matka": "ロヴァニエミ中心部の近く",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop、Wigelの工場直営店",
        "kappaleet": [
         "長く使える丈夫なトナカイ革の品が見つかる店です。Wigelのバッグ、財布、小物は、Jaana AikioさんとTaija Aikioさんの母娘がデザインし、自分たちの手で作っています。1984年にウツヨキでこの仕事を始めたのは、Jaanaさんの母Anna Wigeliusさんです。型紙の一部は、今もAnnaさんのものを使っています。製品にはSámi Madeのマークが付いています。作り手がサーミの人、またはサーミが所有する会社であることを示すマークです。棚には、フィンランドのほかの小さな作り手の品も並びます。店は中心部のValtakatu 24にあります。"
        ],
        "kortti": {
         "myy": "トナカイ革のバッグと財布",
         "tekee": "Wigelの革製品は自社製",
         "matka": "ロヴァニエミ中心部",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "MarttiiniのRinteenkulma店",
        "kappaleet": [
         "Marttiiniは1928年にロヴァニエミで創業しました。中心部のこの店に工房はありませんが、品ぞろえは幅広く、購入時に無料で刃に名前を彫ってもらえます。贈り物ではなく自分で使うプーッコなら、B級品があるかも聞いてみましょう。店はショッピングセンターRinteenkulmaの中にあります。選び方と持ち運び方は[プーッコのページ](/ja/puukko/)で詳しく紹介しています。"
        ],
        "kortti": {
         "myy": "プーッコ、レウク、キッチンナイフ",
         "tekee": "自社のナイフブランド、店内に工房なし",
         "matka": "ロヴァニエミ中心部とサンタクロース村",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "お土産っぽくない贈り物",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "文化会館Korundiには美術館があり、そのショップでは北国のデザイナーの作品を販売しています。Kaima Design、Lila Design、Sointu Designなどがそろい、作り手の名前を添えて贈れる品が見つかります。まず展示を見て、買い物は最後にどうぞ。住所はLapinkävijäntie 4で、コンサートのある夜も開いています。"
        ],
        "kortti": {
         "myy": "北国のデザインとアート",
         "tekee": "名前のわかるデザイナーの作品を販売",
         "matka": "ロヴァニエミの文化会館Korundi内",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Tiinuskaは1987年から、ロヴァニエミの人たちに贈り物を売ってきた店です。カード、赤ちゃんへの贈り物、トナカイの毛皮、ラップランドの人形があり、Tiinuskaのもう一つの店はムーミングッズだけを扱っています。商品は他の作り手によるもので、一部はフィンランド国内の手工芸品です。店は中央広場に面したSampokeskusの1階にあります。"
        ],
        "kortti": {
         "myy": "ギフト、カード、トナカイの毛皮、ムーミングッズ",
         "tekee": "他の作り手の商品を販売",
         "matka": "ロヴァニエミ中央広場のSampokeskus内",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "Taito Lappiのショップ",
        "kappaleet": [
         "編み物が好きな人には、出来上がったミトンより毛糸のほうが喜ばれます。手工芸協会Taito Lappiは毛糸、手芸キット、この地方の図案を販売し、ロヴァニエミとペッロで織物工房も運営しています。店はSalmenperä 2に移転したので、古い地図の表示は当てにしないでください。営業は週の一部だけで、7月は夏休みに入ります。出かける前に営業時間を確かめましょう。"
        ],
        "kortti": {
         "myy": "毛糸、手芸キット、この地方の図案",
         "tekee": "一部は協会で制作、直営の織物工房あり",
         "matka": "ロヴァニエミ市内",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "ショッピングセンターはほぼ隣どうし",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "旅行中の用事は、ここでまとめて済ませましょう。K-Supermarket、国営の酒類販売店Alko、郵便局、PartioaittaとIntersportが一つ屋根の下にあり、お土産ならMarttiiniがあります。店の数は30以上です。駐車場は、センターの営業時間内なら最初の1時間が無料です。住所はKoskikatu 25です。"
        ],
        "kortti": {
         "myy": "MarttiiniやPartioaittaなど30店以上",
         "tekee": "ショッピングセンター",
         "matka": "ロヴァニエミ中心部",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "スーツケースが届かなかったときは、ここへ来ましょう。服はH&M、Lindex、KappAhl、Luhta Brand Storeでそろい、Made In Suomi Shopではフィンランドでデザイン、製造された品を売っています。暖房の入った屋内駐車場は2時間無料です。場所はRinteenkulmaの隣、Koskikatu 27 Bです。"
        ],
        "kortti": {
         "myy": "衣料品チェーンとMade In Suomi Shop",
         "tekee": "ショッピングセンター",
         "matka": "ロヴァニエミ中心部、Rinteenkulmaの隣",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Sampokeskusによると、入っている店の最大40パーセントが地元の会社だそうです。MarimekkoとPentik、そしてTiinuskaもここにあります。建物は中央広場に面していて、いくつかの通りから入れます。"
        ],
        "kortti": {
         "myy": "MarimekkoやPentikなど、店と飲食店が30以上",
         "tekee": "ショッピングセンター",
         "matka": "ロヴァニエミの中央広場",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "中心部からサンタクロース村へ向かう8番バスのルートと空港へのアクセスは、[ロヴァニエミの交通ガイド](https://laplandtransport.com/ja/city/rovaniemi/)で紹介しています。",
     "ankkuri": "ロヴァニエミの交通ガイド",
     "osoite": "https://laplandtransport.com/ja/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "ロヴァニエミにショッピングセンターはありますか？",
      "vastaus": "3つあり、どれも中心部にあります。RinteenkulmaとRevontuliはKoskikatuに並んで立ち、Sampokeskusは中央広場にあります。"
     },
     {
      "id": "k2",
      "kysymys": "ロヴァニエミのお土産は何がおすすめですか？",
      "vastaus": "この町で作られた品がおすすめです。Lauriのプーッコと角のジュエリーは自社の工房で生まれ、Wigelのトナカイ革のバッグはロヴァニエミで手作りされています。"
     },
     {
      "id": "k3",
      "kysymys": "荷物が届かないとき、冬服はどこで買えますか？",
      "vastaus": "Revontuliに衣料品チェーンがいくつか入っています。アウトドア用品はRinteenkulmaのPartioaittaとIntersportで買えます。"
     }
    ]
   },
   "es": {
    "title": "Qué comprar en Rovaniemi, centros comerciales y talleres",
    "kuvaus": "Dónde comprar en Rovaniemi un puukko en el mismo taller, un bolso de cuero de reno a quien lo hace, lana para tejer y ropa de invierno. Nueve direcciones.",
    "h1": "Tiendas y artesanía en Rovaniemi",
    "johdanto": "En Rovaniemi puede visitar en un mismo día un taller de cuchillos, la tienda de un museo de arte y tres centros comerciales. En esta página verá qué tiendas tienen su propio artesano y dónde comprar botas de invierno cuando las suyas se han mojado. Las tiendas del Pueblo de Papá Noel están en [su propia página](/es/santa-claus-village/), porque hasta allí se va en autobús.",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "Tres tiendas donde el producto tiene autor",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "El orfebre Johannes Lauri fundó una fábrica de cuchillos en Pohjolankatu en 1924, y en esa misma calle se siguen haciendo cuchillos. Del taller salen puukkos (cuchillos finlandeses), navajas y joyas de asta de reno, y en días laborables puede ver el trabajo antes de comprar. En la kuksa, la taza de madera, le ponen el nombre sin coste adicional. Las manoplas y los calcetines los teje una abuela de la zona, así que tampoco vienen de un mayorista. La tienda está en un patio de antiguas casas de troncos, en Pohjolankatu 25, cerca del centro."
        ],
        "kortti": {
         "myy": "Cuchillos, kuksas y joyas de asta de reno",
         "tekee": "Se hace en su propio taller",
         "matka": "Cerca del centro de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, la tienda de fábrica de Wigel",
        "kappaleet": [
         "Aquí se viene a por cuero de reno que aguanta el uso. Los bolsos, las carteras y los accesorios de Wigel los diseñan y los hacen madre e hija, Jaana y Taija Aikio. El trabajo lo empezó Anna Wigelius, la madre de Jaana, en Utsjoki en 1984, y algunos de los patrones siguen siendo suyos. Los productos llevan el sello Sámi Made, que indica que el fabricante es sami o una empresa de propiedad sami. En los estantes hay también trabajos de otros pequeños artesanos finlandeses. La tienda está en el centro, en Valtakatu 24."
        ],
        "kortti": {
         "myy": "Bolsos y carteras de cuero de reno",
         "tekee": "Wigel hace sus propios artículos de cuero",
         "matka": "En el centro de Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini en Rinteenkulma",
        "kappaleet": [
         "Marttiini se fundó en Rovaniemi en 1928. La tienda del centro no es un taller, pero el surtido es amplio y al comprar le graban gratis un nombre en la hoja. Pregunte también por los artículos de segunda calidad si el puukko es para usarlo usted y no para envolverlo. La tienda está en el centro comercial Rinteenkulma. En la [página del puukko](/es/puukko/) le contamos más sobre cómo elegirlo y cómo transportarlo."
        ],
        "kortti": {
         "myy": "Puukkos, leukus y cuchillos de cocina",
         "tekee": "Marca propia de cuchillos, sin taller en la tienda",
         "matka": "En el centro de Rovaniemi y en el Pueblo de Papá Noel",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "Regalos que no parecen souvenirs",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "La casa de la cultura Korundi alberga un museo de arte, y en su tienda se venden obras de diseñadores del norte. Entre ellos están Kaima Design, Lila Design y Sointu Design, así que el regalo viene con el nombre de su autor. Vea primero la exposición y pase después por caja. La dirección es Lapinkävijäntie 4, y la tienda abre también las noches de concierto."
        ],
        "kortti": {
         "myy": "Diseño y arte del norte",
         "tekee": "Vende obras con el nombre de su diseñador",
         "matka": "En la casa de la cultura Korundi, en Rovaniemi",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Tiinuska vende regalos a la gente de Rovaniemi desde 1987. Hay tarjetas, regalos para bebés, pieles de reno y muñecas de Laponia, y la segunda tienda de Tiinuska vende solo productos Moomin. Los artículos los hacen otros, y una parte es artesanía finlandesa. La tienda está en la planta baja de Sampokeskus, en la plaza central."
        ],
        "kortti": {
         "myy": "Regalos, tarjetas, pieles de reno y productos Moomin",
         "tekee": "Vende productos de otros",
         "matka": "En Sampokeskus, en la plaza central de Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "Tienda de Taito Lappi",
        "kappaleet": [
         "A quien teje le hará más ilusión la lana que unas manoplas ya hechas. La asociación de artesanía Taito Lappi vende lanas, kits de labores y patrones de la región, y tiene sus propios talleres de tejido en Rovaniemi y Pello. La tienda se ha trasladado a Salmenperä 2, así que no se fíe de un mapa antiguo. Compruebe el horario antes de salir, porque abre solo parte de la semana y en julio cierra por vacaciones."
        ],
        "kortti": {
         "myy": "Lanas, kits de labores y patrones de la región",
         "tekee": "En parte, con los talleres de tejido de la asociación",
         "matka": "En Rovaniemi",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "Los centros comerciales están casi pared con pared",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "Haga aquí los recados de la semana de vacaciones. Bajo el mismo techo están K-Supermarket, Alko (la tienda estatal de bebidas alcohólicas), la oficina de correos, Partioaitta e Intersport, además de Marttiini para los regalos. Hay más de 30 tiendas. En el aparcamiento, la primera hora es gratuita mientras el centro comercial está abierto. La dirección es Koskikatu 25."
        ],
        "kortti": {
         "myy": "Más de 30 tiendas, entre ellas Marttiini y Partioaitta",
         "tekee": "Centro comercial",
         "matka": "En el centro de Rovaniemi",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "Venga aquí si su maleta se quedó por el camino. De la ropa se encargan H&M, Lindex, KappAhl y Luhta Brand Store, y Made In Suomi Shop vende artículos diseñados y fabricados en Finlandia. En el garaje con calefacción se aparca gratis durante dos horas. Revontuli está al lado de Rinteenkulma, en Koskikatu 27 B."
        ],
        "kortti": {
         "myy": "Cadenas de ropa y Made In Suomi Shop",
         "tekee": "Centro comercial",
         "matka": "En el centro de Rovaniemi, junto a Rinteenkulma",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Sampokeskus dice que hasta el 40 por ciento de sus tiendas son empresas locales. Aquí están Marimekko y Pentik, y también Tiinuska. El edificio da a la plaza central y tiene entradas por varias calles."
        ],
        "kortti": {
         "myy": "Más de 30 tiendas y restaurantes, entre ellos Marimekko y Pentik",
         "tekee": "Centro comercial",
         "matka": "En la plaza central de Rovaniemi",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "El recorrido del autobús 8 del centro al Pueblo de Papá Noel y las conexiones con el aeropuerto están en la [guía de transporte de Rovaniemi](https://laplandtransport.com/es/city/rovaniemi/).",
     "ankkuri": "guía de transporte de Rovaniemi",
     "osoite": "https://laplandtransport.com/es/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Hay algún centro comercial en Rovaniemi?",
      "vastaus": "Hay tres, y todos están en el centro. Rinteenkulma y Revontuli están uno al lado del otro en Koskikatu, y Sampokeskus está en la plaza central."
     },
     {
      "id": "k2",
      "kysymys": "¿Qué comprar en Rovaniemi?",
      "vastaus": "Compre algo que se haga en la ciudad. Los puukkos y las joyas de asta de Lauri salen de su propio taller, y los bolsos de cuero de reno de Wigel se hacen a mano en Rovaniemi."
     },
     {
      "id": "k3",
      "kysymys": "¿Dónde comprar ropa de invierno si se pierde el equipaje?",
      "vastaus": "En Revontuli hay varias cadenas de ropa, y en Rinteenkulma encontrará equipo para el aire libre en Partioaitta e Intersport."
     }
    ]
   },
   "pt-BR": {
    "title": "Compras em Rovaniemi, dos shoppings às oficinas de artesanato",
    "kuvaus": "Onde comprar faca direto da oficina, bolsa de couro de rena com quem faz, lã para tricotar luvas ou roupas de inverno que faltaram. Nove lugares em Rovaniemi.",
    "h1": "Onde fazer compras em Rovaniemi",
    "johdanto": "Em Rovaniemi, dá para visitar no mesmo dia uma oficina de facas, a loja de um museu de arte e três shoppings. Esta página mostra quais lojas vendem peças feitas por elas mesmas e onde comprar botas de inverno quando as suas molharem. As lojas da Vila do Papai Noel têm [uma página só delas](/br/santa-claus-village/), porque até lá se vai de ônibus.",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "Três lojas onde você sabe quem fez",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Johannes Lauri, ourives, abriu uma fábrica de facas na rua Pohjolankatu em 1924, e ainda hoje são feitas facas na mesma rua. Da oficina saem puukkos (as facas finlandesas), canivetes e joias de chifre de rena, e nos dias úteis você pode ver o trabalho antes de comprar. Na kuksa, a caneca de madeira, eles gravam um nome sem custo extra. As luvas e as meias são tricotadas por uma avó da região, então nem elas vêm do atacado. A loja fica em um pátio de antigas casas de troncos, na Pohjolankatu 25, perto do centro."
        ],
        "kortti": {
         "myy": "Facas, kuksas e joias de chifre de rena",
         "tekee": "Faz as peças na própria oficina",
         "matka": "Perto do centro de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, loja de fábrica da Wigel",
        "kappaleet": [
         "Aqui se compra couro de rena que aguenta o uso diário. As bolsas, as carteiras e os acessórios da Wigel são criados e feitos por mãe e filha, Jaana e Taija Aikio. Quem começou o trabalho foi a mãe de Jaana, Anna Wigelius, em Utsjoki, em 1984, e parte dos moldes ainda é dela. Os produtos levam o selo Sámi Made, que indica que o fabricante é sami ou uma empresa de proprietários sami. As prateleiras também têm peças de outros pequenos produtores finlandeses. A loja fica no centro, na Valtakatu 24."
        ],
        "kortti": {
         "myy": "Bolsas e carteiras de couro de rena",
         "tekee": "A Wigel faz os próprios artigos de couro",
         "matka": "No centro de Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini no Rinteenkulma",
        "kappaleet": [
         "A Marttiini foi fundada em Rovaniemi em 1928. A loja do centro não é oficina, mas a variedade é grande e o nome é gravado na lâmina de graça na hora da compra. Pergunte também pelas peças de segunda linha, se a faca for para você, e não para presente. A loja fica no shopping Rinteenkulma. A [página do puukko](/br/puukko/) explica como escolher e como transportar a faca."
        ],
        "kortti": {
         "myy": "Puukkos, leukus e facas de cozinha",
         "tekee": "Marca própria de facas, sem oficina na loja",
         "matka": "No centro de Rovaniemi e na Vila do Papai Noel",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "Presentes que não têm cara de lembrancinha",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "O centro cultural Korundi abriga um museu de arte, e a loja do museu vende peças de designers do norte. Kaima Design, Lila Design e Sointu Design estão entre eles, então o presente já vem com o nome de quem criou. Veja primeiro a exposição e só depois passe no caixa. O endereço é Lapinkävijäntie 4, e a loja também abre em noites de concerto."
        ],
        "kortti": {
         "myy": "Design e arte do norte",
         "tekee": "Vende peças assinadas por designers",
         "matka": "No centro cultural Korundi, em Rovaniemi",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "A Tiinuska vende presentes aos moradores de Rovaniemi desde 1987. Há cartões, presentes para bebês, peles de rena e bonecas da Lapônia, e a segunda loja da Tiinuska só vende produtos Moomin. Os produtos são feitos por outros, e parte deles é artesanato finlandês. A loja fica no térreo do Sampokeskus, na praça central."
        ],
        "kortti": {
         "myy": "Presentes, cartões, peles de rena e produtos Moomin",
         "tekee": "Vende produtos de outros fabricantes",
         "matka": "No Sampokeskus, na praça central de Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "Loja da Taito Lappi",
        "kappaleet": [
         "Quem tricota fica mais feliz com um novelo do que com luvas prontas. A associação de artesanato Taito Lappi vende fios, kits e padrões da região, e tem tecelagens próprias em Rovaniemi e em Pello. A loja mudou para a Salmenperä 2, então não confie em marcações antigas no mapa. Confira o horário antes de sair, porque ela só abre em parte da semana e faz uma pausa de verão em julho."
        ],
        "kortti": {
         "myy": "Fios, kits de artesanato e padrões da região",
         "tekee": "Em parte, a associação tem tecelagens próprias",
         "matka": "Em Rovaniemi",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "Os shoppings ficam quase lado a lado",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "Resolva aqui a parte prática da semana de férias. Sob o mesmo teto estão um K-Supermarket, a Alko (loja estatal de bebidas alcoólicas), os correios, a Partioaitta e a Intersport, além da Marttiini para os presentes. São mais de 30 lojas. No estacionamento, a primeira hora é grátis enquanto o shopping está aberto. O endereço é Koskikatu 25."
        ],
        "kortti": {
         "myy": "Mais de 30 lojas, entre elas Marttiini e Partioaitta",
         "tekee": "Shopping center",
         "matka": "No centro de Rovaniemi",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "Venha para cá se a mala ficou pelo caminho. H&M, Lindex, KappAhl e Luhta Brand Store cuidam das roupas, e a Made In Suomi Shop vende produtos criados e fabricados na Finlândia. Na garagem aquecida, o carro fica duas horas de graça. O Revontuli é vizinho do Rinteenkulma, na Koskikatu 27 B."
        ],
        "kortti": {
         "myy": "Redes de roupas e a Made In Suomi Shop",
         "tekee": "Shopping center",
         "matka": "No centro de Rovaniemi, ao lado do Rinteenkulma",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "O Sampokeskus informa que até 40% de suas lojas são de empresas locais. Marimekko e Pentik estão aqui, assim como a Tiinuska. O prédio fica na praça central e tem entradas por várias ruas."
        ],
        "kortti": {
         "myy": "Mais de 30 lojas e restaurantes, entre eles Marimekko e Pentik",
         "tekee": "Shopping center",
         "matka": "Na praça central de Rovaniemi",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "O trajeto do ônibus 8, do centro à Vila do Papai Noel, e o transporte até o aeroporto estão no [guia de transporte de Rovaniemi](https://laplandtransport.com/br/city/rovaniemi/).",
     "ankkuri": "guia de transporte de Rovaniemi",
     "osoite": "https://laplandtransport.com/br/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Tem shopping em Rovaniemi?",
      "vastaus": "São três, todos no centro. O Rinteenkulma e o Revontuli ficam lado a lado na Koskikatu, e o Sampokeskus fica na praça central."
     },
     {
      "id": "k2",
      "kysymys": "O que comprar em Rovaniemi?",
      "vastaus": "Compre o que é feito na cidade. As facas e as joias de chifre da Lauri saem da própria oficina, e as bolsas de couro de rena da Wigel são feitas à mão em Rovaniemi."
     },
     {
      "id": "k3",
      "kysymys": "Onde comprar roupas de inverno se a mala for extraviada?",
      "vastaus": "O Revontuli tem várias redes de roupas, e a Partioaitta e a Intersport, no Rinteenkulma, vendem equipamento para atividades ao ar livre."
     }
    ]
   },
   "zh-CN": {
    "title": "在罗瓦涅米购物，从购物中心到手工坊",
    "kuvaus": "在罗瓦涅米，芬兰小刀可以直接在工坊买，驯鹿皮革包可以向制作者买，织手套的毛线和忘带的冬衣也都有地方买。本页介绍九个购物地点。",
    "h1": "罗瓦涅米的商店与手工艺品店",
    "johdanto": "在罗瓦涅米，一天之内就能逛完制刀工坊、美术馆商店和三家购物中心。本页告诉您哪些店的东西是自己做的，靴子湿透时又该去哪里买冬靴。圣诞老人村的商店有[单独的页面](/cn/santa-claus-village/)，因为去那里要坐公交车。",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "说得出制作者的三家店",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "1924 年，金匠 Johannes Lauri 在 Pohjolankatu 街开了一家制刀厂，如今这条街上仍在做刀。工坊制作芬兰小刀 puukko、折叠刀和驯鹿角首饰，工作日您可以先看手艺，再决定买什么。kuksa 木杯可以刻名字，不另收费。就连手套和袜子也不是批发来的，而是当地一位老奶奶织的。店铺在一个老原木房院子里，地址是 Pohjolankatu 25，离市中心不远。"
        ],
        "kortti": {
         "myy": "小刀、kuksa 木杯和驯鹿角首饰",
         "tekee": "在自家工坊制作",
         "matka": "罗瓦涅米市中心附近",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop，Wigel 工厂直营店",
        "kappaleet": [
         "想买经得起天天用的驯鹿皮革，就来这里。Wigel 的包、钱包和配饰由一对母女设计并制作，她们是 Jaana Aikio 和 Taija Aikio。1984 年，Jaana 的母亲 Anna Wigelius 在乌茨约基做起了这一行，有些版型至今还是她留下的。产品带有 Sámi Made 标志，说明制作方是萨米人或萨米人拥有的企业。货架上还有芬兰其他小型制作者的作品。店在市中心，地址是 Valtakatu 24。"
        ],
        "kortti": {
         "myy": "驯鹿皮革包和钱包",
         "tekee": "Wigel 自家制作皮具",
         "matka": "罗瓦涅米市中心",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Rinteenkulma 里的 Marttiini",
        "kappaleet": [
         "Marttiini 于 1928 年在罗瓦涅米创立。市中心这家门店不是工坊，但款式很多，购买时可以免费在刀身上刻名字。如果刀是自己用，不必包成礼物，不妨问问有没有二等品。门店在 Rinteenkulma 购物中心里。怎么挑选、怎么携带，[puukko 页面](/cn/puukko/)有更多介绍。"
        ],
        "kortti": {
         "myy": "puukko、leuku 和厨刀",
         "tekee": "自有刀具品牌，店内没有工坊",
         "matka": "罗瓦涅米市中心和圣诞老人村",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "看起来不像纪念品的礼物",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "Korundi 文化馆里有一座美术馆，馆内商店出售北方设计师的作品。其中有 Kaima Design、Lila Design 和 Sointu Design 等，送礼时连设计者的名字也能一并告诉对方。先看展览，再去收银台。地址是 Lapinkävijäntie 4，有音乐会的晚上，商店也开门。"
        ],
        "kortti": {
         "myy": "北方设计与艺术品",
         "tekee": "销售署名设计师的作品",
         "matka": "罗瓦涅米的 Korundi 文化馆内",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Tiinuska 从 1987 年起就为罗瓦涅米人供应礼品。店里有贺卡、婴儿礼物、驯鹿毛皮和拉普兰娃娃，Tiinuska 的另一家店只卖姆明产品。商品都由别人制作，其中一部分是芬兰本国的手工艺品。店铺在中心广场上的 Sampokeskus 一层。"
        ],
        "kortti": {
         "myy": "礼品、贺卡、驯鹿毛皮和姆明产品",
         "tekee": "销售其他制作者的产品",
         "matka": "罗瓦涅米中心广场的 Sampokeskus 内",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "Taito Lappi 门店",
        "kappaleet": [
         "对爱编织的人来说，毛线比现成的手套更讨喜。手工艺协会 Taito Lappi 出售毛线、材料包和本地区的图样，在罗瓦涅米和佩洛都有自己的织造工坊。门店已经搬到 Salmenperä 2，请别相信地图上的旧标记。出发前先查营业时间，因为它每周只开几天，七月还有一段夏季歇业。"
        ],
        "kortti": {
         "myy": "毛线、手工材料包和本地区的图样",
         "tekee": "部分自产，协会有自己的织造工坊",
         "matka": "罗瓦涅米",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "购物中心几乎紧挨着",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "假期里的各种琐事，都可以在这里办好。K-Supermarket、国营酒类商店 Alko、邮局、Partioaitta 和 Intersport 在同一屋檐下，买礼物可以去 Marttiini。店铺超过 30 家。购物中心营业期间，停车楼第一个小时免费。地址是 Koskikatu 25。"
        ],
        "kortti": {
         "myy": "超过 30 家店，包括 Marttiini 和 Partioaitta",
         "tekee": "购物中心",
         "matka": "罗瓦涅米市中心",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "行李箱没跟上航班时，就来这里。衣服有 H&M、Lindex、KappAhl 和 Luhta Brand Store，Made In Suomi Shop 则出售在芬兰设计和制造的产品。有暖气的室内停车场可以免费停两小时。Revontuli 就在 Rinteenkulma 隔壁，地址是 Koskikatu 27 B。"
        ],
        "kortti": {
         "myy": "连锁服装店和 Made In Suomi Shop",
         "tekee": "购物中心",
         "matka": "罗瓦涅米市中心，Rinteenkulma 旁边",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Sampokeskus 介绍说，商场里多达 40% 的店铺是本地企业。Marimekko 和 Pentik 在这里，Tiinuska 也在。大楼位于中心广场边上，好几条街都有入口。"
        ],
        "kortti": {
         "myy": "超过 30 家店铺和餐厅，包括 Marimekko 和 Pentik",
         "tekee": "购物中心",
         "matka": "罗瓦涅米中心广场",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "从市中心去圣诞老人村的 8 路公交，以及机场交通，请看[罗瓦涅米交通指南](https://laplandtransport.com/cn/city/rovaniemi/)。",
     "ankkuri": "罗瓦涅米交通指南",
     "osoite": "https://laplandtransport.com/cn/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "罗瓦涅米有购物中心吗？",
      "vastaus": "有三家，都在市中心。Rinteenkulma 和 Revontuli 在 Koskikatu 街上彼此相邻，Sampokeskus 在中心广场。"
     },
     {
      "id": "k2",
      "kysymys": "在罗瓦涅米买什么好？",
      "vastaus": "买在这座城市里做的东西。Lauri 的芬兰小刀和驯鹿角首饰出自自家工坊，Wigel 的驯鹿皮革包在罗瓦涅米手工制作。"
     },
     {
      "id": "k3",
      "kysymys": "行李丢了，去哪里买冬衣？",
      "vastaus": "Revontuli 有好几家连锁服装店，户外装备可以去 Rinteenkulma 里的 Partioaitta 和 Intersport 买。"
     }
    ]
   },
   "ko": {
    "title": "로바니에미 쇼핑, 쇼핑센터부터 수공예 공방까지",
    "kuvaus": "로바니에미 쇼핑 안내입니다. 공방에서 바로 사는 푸코 나이프, 만든 사람에게 사는 순록 가죽 가방, 장갑 뜨는 털실, 깜빡한 겨울옷까지 살 수 있는 아홉 곳을 소개합니다.",
    "h1": "로바니에미의 상점과 수공예품 가게",
    "johdanto": "로바니에미에서는 하루에 칼 공방과 미술관 상점, 쇼핑센터 세 곳을 모두 둘러볼 수 있습니다. 이 페이지에서는 어느 가게가 물건을 직접 만드는지, 신발이 젖었을 때 겨울 신발을 어디에서 사는지 알려 드립니다. 산타클로스 마을의 상점은 버스를 타고 가야 하므로 [별도 페이지](/kr/santa-claus-village/)에 정리했습니다.",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "만든 사람을 알 수 있는 가게 세 곳",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "금세공사 Johannes Lauri가 1924년 Pohjolankatu에 칼 공장을 세웠고, 같은 거리에서 지금도 칼을 만듭니다. 공방에서는 핀란드 칼 푸코(puukko)와 접이식 칼, 순록 뿔 장신구가 나오고, 평일에는 사기 전에 작업을 구경할 수 있습니다. 나무 컵 쿡사(kuksa)에는 이름을 무료로 새겨 줍니다. 벙어리장갑과 양말도 도매로 떼어 온 것이 아니라 이 지역 할머니가 뜬 것입니다. 가게는 시내에서 가까운 Pohjolankatu 25번지, 오래된 통나무집 마당에 있습니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 쿡사 컵, 순록 뿔 장신구",
         "tekee": "자체 공방에서 직접 제작",
         "matka": "로바니에미 시내 근처",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Wigel 공장 직영점",
        "kappaleet": [
         "오래 써도 튼튼한 순록 가죽 제품을 사는 곳입니다. Wigel의 가방과 지갑, 소품은 어머니와 딸인 Jaana와 Taija Aikio가 디자인하고 만듭니다. Jaana의 어머니 Anna Wigelius가 1984년 우츠요키에서 시작한 일로, 일부 패턴은 지금도 Anna의 것입니다. 제품에는 Sámi Made 마크가 있는데, 만든 이가 사미인이거나 사미인이 소유한 기업이라는 뜻입니다. 선반에는 핀란드의 다른 소규모 제작자들의 작품도 있습니다. 가게는 시내 Valtakatu 24번지에 있습니다."
        ],
        "kortti": {
         "myy": "순록 가죽 가방과 지갑",
         "tekee": "Wigel 가죽 제품은 직접 제작",
         "matka": "로바니에미 시내",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini Rinteenkulma점",
        "kappaleet": [
         "Marttiini는 1928년 로바니에미에서 시작된 브랜드입니다. 시내 매장은 공방이 아니지만 종류가 많고, 칼을 사면 칼날에 이름을 무료로 새겨 줍니다. 선물이 아니라 직접 쓸 푸코라면 B급 제품도 있는지 물어보세요. 매장은 쇼핑센터 Rinteenkulma 안에 있습니다. 푸코를 고르고 가져가는 방법은 [푸코 나이프 페이지](/kr/puukko/)에 자세히 나와 있습니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 레우쿠 칼, 주방 칼",
         "tekee": "자체 칼 브랜드, 매장에 공방은 없음",
         "matka": "로바니에미 시내와 산타클로스 마을",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "기념품 티가 나지 않는 선물",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "Korundi 문화센터에는 미술관이 있고, 그 상점에서 북쪽 지방 디자이너들의 작품을 팝니다. Kaima Design, Lila Design, Sointu Design 등이 있어서 선물과 함께 만든 사람의 이름도 전할 수 있습니다. 전시를 먼저 보고 계산대에는 나중에 들르세요. 주소는 Lapinkävijäntie 4번지이고, 콘서트가 있는 저녁에도 문을 엽니다."
        ],
        "kortti": {
         "myy": "북쪽 지방의 디자인과 예술 작품",
         "tekee": "디자이너의 이름을 건 작품 판매",
         "matka": "로바니에미 Korundi 문화센터 안",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Tiinuska는 1987년부터 로바니에미 사람들에게 선물을 팔아 왔습니다. 카드와 아기 선물, 순록 털가죽, 라플란드 인형이 있고, Tiinuska의 또 다른 매장에서는 무민 제품만 팝니다. 물건은 다른 제작자들이 만든 것이며, 일부는 핀란드 수공예품입니다. 가게는 중앙 광장의 Sampokeskus 1층에 있습니다."
        ],
        "kortti": {
         "myy": "선물, 카드, 순록 털가죽, 무민 제품",
         "tekee": "다른 제작자의 제품 판매",
         "matka": "로바니에미 중앙 광장의 Sampokeskus 안",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "Taito Lappi 매장",
        "kappaleet": [
         "뜨개질하는 사람에게는 완성된 장갑보다 실이 더 반가운 선물입니다. 공예 협회 Taito Lappi는 실과 재료 키트, 이 지역의 도안을 팔고, 로바니에미와 펠로에서 직조 공방을 직접 운영합니다. 매장이 Salmenperä 2번지로 옮겼으니 예전 지도 표시는 믿지 마세요. 일주일 중 며칠만 열고 7월에는 여름 휴무가 있으니, 가기 전에 영업시간을 확인하세요."
        ],
        "kortti": {
         "myy": "뜨개실, 공예 키트, 이 지역의 도안",
         "tekee": "일부 직접 제작, 협회가 직조 공방 운영",
         "matka": "로바니에미",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "거의 나란히 서 있는 쇼핑센터들",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "휴가 중에 생기는 볼일은 여기서 해결하세요. K-Supermarket, 국영 주류 판매점 Alko, 우체국, Partioaitta, Intersport가 한 지붕 아래 있고, 선물은 Marttiini에서 살 수 있습니다. 매장은 30곳이 넘습니다. 주차 건물은 쇼핑센터가 문을 연 시간에 처음 한 시간이 무료입니다. 주소는 Koskikatu 25번지입니다."
        ],
        "kortti": {
         "myy": "Marttiini, Partioaitta 등 30곳이 넘는 매장",
         "tekee": "쇼핑센터",
         "matka": "로바니에미 시내",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "여행 가방이 함께 도착하지 않았다면 이곳으로 오세요. 옷은 H&M, Lindex, KappAhl, Luhta Brand Store에서 살 수 있고, Made In Suomi Shop은 핀란드에서 디자인하고 만든 제품을 팝니다. 난방이 되는 실내 주차장은 두 시간 동안 무료입니다. Revontuli는 Rinteenkulma 바로 옆 Koskikatu 27 B에 있습니다."
        ],
        "kortti": {
         "myy": "의류 체인점과 Made In Suomi Shop",
         "tekee": "쇼핑센터",
         "matka": "로바니에미 시내, Rinteenkulma 바로 옆",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Sampokeskus는 입점 매장의 최대 40퍼센트가 지역 업체라고 밝힙니다. Marimekko와 Pentik이 이곳에 있고, Tiinuska도 여기 있습니다. 건물은 중앙 광장 가장자리에 있으며 여러 거리에서 들어갈 수 있습니다."
        ],
        "kortti": {
         "myy": "Marimekko, Pentik 등 30곳이 넘는 매장과 식당",
         "tekee": "쇼핑센터",
         "matka": "로바니에미 중앙 광장",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "시내에서 산타클로스 마을로 가는 8번 버스와 공항 교통편은 [로바니에미 교통 안내](https://laplandtransport.com/kr/city/rovaniemi/)에 나와 있습니다.",
     "ankkuri": "로바니에미 교통 안내",
     "osoite": "https://laplandtransport.com/kr/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "로바니에미에 쇼핑센터가 있나요?",
      "vastaus": "세 곳이 있고 모두 시내에 있습니다. Rinteenkulma와 Revontuli는 Koskikatu에 나란히 있고, Sampokeskus는 중앙 광장에 있습니다."
     },
     {
      "id": "k2",
      "kysymys": "로바니에미에서는 무엇을 사면 좋을까요?",
      "vastaus": "이 도시에서 만드는 물건을 사세요. Lauri의 푸코 나이프와 순록 뿔 장신구는 자체 공방에서 나오고, Wigel의 순록 가죽 가방은 로바니에미에서 손으로 만듭니다."
     },
     {
      "id": "k3",
      "kysymys": "수하물을 잃어버리면 겨울옷을 어디에서 살 수 있나요?",
      "vastaus": "Revontuli에 여러 의류 체인점이 있고, 아웃도어 용품은 Rinteenkulma의 Partioaitta와 Intersport에서 살 수 있습니다."
     }
    ]
   },
   "fr": {
    "title": "Shopping à Rovaniemi, des centres aux ateliers",
    "kuvaus": "Où acheter un couteau à l’atelier, un sac en cuir de renne ou les vêtements d’hiver oubliés. Neuf adresses pour faire vos achats à Rovaniemi.",
    "h1": "Où faire du shopping à Rovaniemi",
    "johdanto": "En une journée à Rovaniemi, vous pouvez voir un atelier de couteaux, la boutique d’un musée d’art et trois centres commerciaux. Cette page indique quelles boutiques fabriquent ce qu’elles vendent, et où aller quand vos chaussures vous lâchent. Celles du Village du Père Noël ont [leur propre page](/fr/santa-claus-village/), car on s’y rend en bus.",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "Trois boutiques où l’on sait qui fabrique",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "L’orfèvre Johannes Lauri a ouvert une fabrique de couteaux dans la rue Pohjolankatu en 1924, et on en fabrique toujours dans la même rue. L’atelier produit des puukkos, des couteaux de poche et des bijoux en bois de renne, et les jours ouvrés vous pouvez regarder avant d’acheter. Votre nom est gravé sur la kuksa sans supplément. Même les moufles et les chaussettes ont une origine connue, une grand-mère de la région. La boutique se trouve dans la cour d’une vieille maison en rondins, au 25 Pohjolankatu, près du centre."
        ],
        "kortti": {
         "myy": "Couteaux, kuksas et bijoux en bois de renne",
         "tekee": "Fabriqué dans son propre atelier",
         "matka": "Près du centre de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, la boutique d’usine de Wigel",
        "kappaleet": [
         "Venez ici pour un cuir de renne qui supporte l’usage quotidien. Les sacs, portefeuilles et accessoires Wigel sont dessinés et fabriqués par une mère et sa fille, Jaana et Taija Aikio. La mère de Jaana, Anna Wigelius, a commencé à Utsjoki en 1984, et certains patrons viennent encore d’elle. Les produits portent le label Sámi Made, qui indique qu’ils viennent d’une personne sâme ou d’une entreprise détenue par des Sâmes. Les rayons accueillent aussi d’autres petits fabricants finlandais. L’adresse est le 24 Valtakatu, dans le centre."
        ],
        "kortti": {
         "myy": "Sacs et portefeuilles en cuir de renne",
         "tekee": "Wigel fabrique sa maroquinerie",
         "matka": "Centre de Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini au Rinteenkulma",
        "kappaleet": [
         "Marttiini a été fondé à Rovaniemi en 1928. La boutique du centre-ville n’est pas un atelier, mais le choix est large et un nom est gravé gratuitement sur la lame à l’achat. Demandez les seconds choix si le couteau est pour votre propre ceinture et non pour un paquet cadeau. La boutique est dans le centre commercial Rinteenkulma. Notre [page sur le puukko](/fr/puukko/) explique comment le choisir et l’emballer."
        ],
        "kortti": {
         "myy": "Puukkos, leukus et couteaux de cuisine",
         "tekee": "Sa propre marque de couteaux, pas d’atelier en boutique",
         "matka": "Centre de Rovaniemi et Village du Père Noël",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "Des cadeaux qui n’ont pas l’air de souvenirs",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "La maison de la culture Korundi abrite un musée d’art, et sa boutique vend le travail de designers du Nord. On y trouve Kaima Design, Lila Design et Sointu Design, le cadeau vient donc avec un nom. Voyez d’abord l’exposition, puis faites un tour à la boutique. L’adresse est Lapinkävijäntie 4, et la boutique ouvre aussi les soirs de concert."
        ],
        "kortti": {
         "myy": "Design et art du Nord",
         "tekee": "Vend le travail de designers cités par leur nom",
         "matka": "Dans la maison de la culture Korundi, à Rovaniemi",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Tiinuska vend des cadeaux aux habitants de Rovaniemi depuis 1987. Vous y trouverez des cartes, des cadeaux de naissance, des peaux de renne et des poupées de Laponie, et la deuxième boutique de Tiinuska est entièrement consacrée aux Moomins. Les produits viennent d’autres fabricants, dont des artisans finlandais. Elle est au rez-de-chaussée du Sampokeskus, sur la place centrale."
        ],
        "kortti": {
         "myy": "Cadeaux, cartes, peaux et produits Moomin",
         "tekee": "Vend les produits d’autres fabricants",
         "matka": "Au Sampokeskus, sur la place centrale de Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "La boutique Taito Lappi",
        "kappaleet": [
         "Quelqu’un qui tricote préfère la laine aux moufles toutes faites. L’association artisanale Taito Lappi vend des fils, des kits et des modèles de la région, et tient ses propres ateliers de tissage à Rovaniemi et à Pello. La boutique a déménagé à Salmenperä 2, ne vous fiez donc pas à un ancien repère sur la carte. Vérifiez les horaires avant de venir, car elle n’ouvre que certains jours de la semaine et ferme en juillet pour les vacances d’été."
        ],
        "kortti": {
         "myy": "Fils, kits et modèles de la région",
         "tekee": "En partie, l’association a ses propres ateliers de tissage",
         "matka": "À Rovaniemi",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "Des centres commerciaux presque côte à côte",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "C’est l’endroit des courses de vacances. Un K-Supermarket, le magasin d’alcools Alko, un bureau de poste, Partioaitta et Intersport sont sous le même toit, avec Marttiini pour les cadeaux. Il y a plus de 30 boutiques. Au parking, la première heure est gratuite pendant les heures d’ouverture du centre. L’adresse est le 25 Koskikatu."
        ],
        "kortti": {
         "myy": "Plus de 30 boutiques, dont Marttiini et Partioaitta",
         "tekee": "Centre commercial",
         "matka": "Centre de Rovaniemi",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "Venez ici si votre valise a manqué l’avion. H&M, Lindex, KappAhl et Luhta Brand Store s’occupent des vêtements, et le Made In Suomi Shop vend des objets conçus et fabriqués en Finlande. Le parking chauffé est gratuit pendant deux heures. Revontuli est juste à côté de Rinteenkulma, au 27 B Koskikatu."
        ],
        "kortti": {
         "myy": "Chaînes de vêtements et Made In Suomi Shop",
         "tekee": "Centre commercial",
         "matka": "Centre de Rovaniemi, à côté de Rinteenkulma",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Selon Sampokeskus, jusqu’à 40 pour cent de ses boutiques sont des entreprises locales. Marimekko et Pentik y sont, tout comme Tiinuska. Le bâtiment donne sur la place centrale et a des entrées dans plusieurs rues."
        ],
        "kortti": {
         "myy": "Plus de 30 boutiques et restaurants, dont Marimekko et Pentik",
         "tekee": "Centre commercial",
         "matka": "Sur la place centrale de Rovaniemi",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Le bus 8 vers le Village du Père Noël et les liaisons avec l’aéroport sont expliqués dans le [guide des transports de Rovaniemi](https://laplandtransport.com/fr/city/rovaniemi/).",
     "ankkuri": "guide des transports de Rovaniemi",
     "osoite": "https://laplandtransport.com/fr/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Y a-t-il un centre commercial à Rovaniemi ?",
      "vastaus": "Il y en a trois, tous dans le centre. Rinteenkulma et Revontuli sont côte à côte dans la rue Koskikatu, et Sampokeskus est sur la place centrale."
     },
     {
      "id": "k2",
      "kysymys": "Qu’acheter à Rovaniemi ?",
      "vastaus": "Un objet fabriqué en ville. Les couteaux et les bijoux en bois de renne de Lauri sortent de son propre atelier, et les sacs en cuir de renne Wigel sont faits à la main à Rovaniemi."
     },
     {
      "id": "k3",
      "kysymys": "Où trouver des vêtements d’hiver si mes bagages sont perdus ?",
      "vastaus": "Revontuli réunit plusieurs chaînes de vêtements, et Partioaitta et Intersport, au Rinteenkulma, vendent des tenues de plein air."
     }
    ]
   },
   "it": {
    "title": "Shopping a Rovaniemi, dai centri ai laboratori",
    "kuvaus": "Dove comprare un coltello in laboratorio, una borsa in pelle di renna o i vestiti invernali dimenticati. Nove indirizzi per gli acquisti a Rovaniemi.",
    "h1": "Dove fare shopping a Rovaniemi",
    "johdanto": "In un giorno a Rovaniemi può vedere un laboratorio di coltelli, il negozio di un museo d’arte e tre centri commerciali. Questa pagina dice quali negozi vendono cose fatte da loro e dove andare quando gli stivali La abbandonano. I negozi del Villaggio di Babbo Natale hanno [una pagina propria](/it/santa-claus-village/), perché ci si va in autobus.",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "Tre negozi in cui si sa chi c’è dietro",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "L’orafo Johannes Lauri aprì una fabbrica di coltelli in Pohjolankatu nel 1924, e nella stessa via si fanno coltelli ancora oggi. Dal laboratorio escono puukko, coltellini tascabili e gioielli in corno di renna, e nei giorni lavorativi può guardare prima di comprare. Il Suo nome finisce sulla kuksa senza costi aggiuntivi. Persino di muffole e calze si sa chi le fa, una nonna del posto. Il negozio è nel cortile di una vecchia casa di tronchi, in Pohjolankatu 25, vicino al centro."
        ],
        "kortti": {
         "myy": "Coltelli, kuksa e gioielli in corno di renna",
         "tekee": "Produce nel proprio laboratorio",
         "matka": "Vicino al centro di Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, lo spaccio di Wigel",
        "kappaleet": [
         "Venga qui per una pelle di renna che regge l’uso quotidiano. Borse, portafogli e accessori Wigel sono disegnati e cuciti da madre e figlia, Jaana e Taija Aikio. La madre di Jaana, Anna Wigelius, cominciò a Utsjoki nel 1984, e alcuni modelli sono ancora suoi. I prodotti portano il marchio Sámi Made, che indica una persona sami o un’azienda di proprietà sami. Sugli scaffali ci sono anche altri piccoli produttori finlandesi. Lo trova in Valtakatu 24, in centro."
        ],
        "kortti": {
         "myy": "Borse e portafogli in pelle di renna",
         "tekee": "Wigel fa da sé i prodotti in pelle",
         "matka": "Nel centro di Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini al Rinteenkulma",
        "kappaleet": [
         "Marttiini è nata a Rovaniemi nel 1928. Il negozio in città non è un laboratorio, ma la scelta è ampia e all’acquisto incidono gratis un nome sulla lama. Chieda le seconde scelte se il coltello è per la Sua cintura e non per un pacco regalo. Il negozio è nel centro commerciale Rinteenkulma. Come sceglierlo e come imballarlo lo spiega la nostra [pagina sul puukko](/it/puukko/)."
        ],
        "kortti": {
         "myy": "Puukko, leuku e coltelli da cucina",
         "tekee": "Marchio proprio di coltelli, nessun laboratorio in negozio",
         "matka": "Centro di Rovaniemi e Villaggio di Babbo Natale",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "Regali che non sembrano souvenir",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "La casa della cultura Korundi ospita un museo d’arte, e il suo negozio vende il lavoro di designer del Nord. Ci sono Kaima Design, Lila Design e Sointu Design, quindi il regalo ha un nome. Veda prima la mostra e poi faccia un giro in negozio. L’indirizzo è Lapinkävijäntie 4, e il negozio apre anche nelle sere di concerto."
        ],
        "kortti": {
         "myy": "Design e arte del Nord",
         "tekee": "Vende lavori di designer citati per nome",
         "matka": "Nella casa della cultura Korundi, a Rovaniemi",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Tiinuska vende regali agli abitanti di Rovaniemi dal 1987. Trova biglietti, regali per neonati, pelli di renna e bambole della Lapponia, e il secondo negozio di Tiinuska è tutto dedicato ai Mumin. I prodotti sono di altri, in parte di artigiani finlandesi. È al piano terra del Sampokeskus, sulla piazza centrale."
        ],
        "kortti": {
         "myy": "Regali, biglietti, pelli e prodotti dei Mumin",
         "tekee": "Vende prodotti di altri",
         "matka": "Al Sampokeskus, sulla piazza centrale di Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "Il negozio Taito Lappi",
        "kappaleet": [
         "Chi lavora a maglia preferisce il filato alle muffole già fatte. L’associazione artigiana Taito Lappi vende filati, kit e modelli della zona e gestisce i propri laboratori di tessitura a Rovaniemi e a Pello. Il negozio si è trasferito a Salmenperä 2, quindi non si fidi di un vecchio segnaposto sulla mappa. Controlli gli orari prima di andare, perché apre solo alcuni giorni della settimana e a luglio chiude per la pausa estiva."
        ],
        "kortti": {
         "myy": "Filati, kit e modelli della zona",
         "tekee": "In parte, l’associazione ha laboratori di tessitura propri",
         "matka": "A Rovaniemi",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "I centri commerciali sono quasi uno accanto all’altro",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "È il posto per le commissioni in vacanza. Sotto lo stesso tetto ci sono un K-Supermarket, il negozio di alcolici Alko, un ufficio postale, Partioaitta e Intersport, con Marttiini per i regali. I negozi sono più di 30. Al parcheggio la prima ora è gratuita durante l’orario di apertura del centro. L’indirizzo è Koskikatu 25."
        ],
        "kortti": {
         "myy": "Più di 30 negozi, tra cui Marttiini e Partioaitta",
         "tekee": "Centro commerciale",
         "matka": "Nel centro di Rovaniemi",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "Venga qui se la valigia ha perso il volo. Per i vestiti ci sono H&M, Lindex, KappAhl e Luhta Brand Store, e il Made In Suomi Shop vende oggetti ideati e fatti in Finlandia. Il garage riscaldato è gratuito per due ore. Revontuli è accanto a Rinteenkulma, in Koskikatu 27 B."
        ],
        "kortti": {
         "myy": "Catene di abbigliamento e Made In Suomi Shop",
         "tekee": "Centro commerciale",
         "matka": "Nel centro di Rovaniemi, accanto a Rinteenkulma",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Secondo Sampokeskus, fino al 40 per cento dei suoi negozi è di aziende locali. Ci sono Marimekko e Pentik, e anche Tiinuska. L’edificio si affaccia sulla piazza centrale e ha ingressi da più strade."
        ],
        "kortti": {
         "myy": "Più di 30 negozi e ristoranti, tra cui Marimekko e Pentik",
         "tekee": "Centro commerciale",
         "matka": "Sulla piazza centrale di Rovaniemi",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "L’autobus 8 per il Villaggio di Babbo Natale e i collegamenti con l’aeroporto sono spiegati nella [guida ai trasporti di Rovaniemi](https://laplandtransport.com/it/city/rovaniemi/).",
     "ankkuri": "guida ai trasporti di Rovaniemi",
     "osoite": "https://laplandtransport.com/it/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "C’è un centro commerciale a Rovaniemi?",
      "vastaus": "Ce ne sono tre, tutti in centro. Rinteenkulma e Revontuli sono uno accanto all’altro in Koskikatu, e Sampokeskus è sulla piazza centrale."
     },
     {
      "id": "k2",
      "kysymys": "Che cosa comprare a Rovaniemi?",
      "vastaus": "Qualcosa che si fa in città. I coltelli e i gioielli in corno di Lauri escono dal suo laboratorio, e le borse in pelle di renna Wigel sono fatte a mano a Rovaniemi."
     },
     {
      "id": "k3",
      "kysymys": "Dove trovo vestiti invernali se il bagaglio è andato perso?",
      "vastaus": "A Revontuli ci sono diverse catene di abbigliamento, e al Rinteenkulma Partioaitta e Intersport vendono capi per l’aria aperta."
     }
    ]
   },
   "nl": {
    "title": "Winkels in Rovaniemi, van winkelcentrum tot werkplaats",
    "kuvaus": "Winkels in Rovaniemi voor een puukkomes uit de werkplaats, een rendierleren tas van de maker, garen voor wanten of vergeten winterkleding. Negen adressen.",
    "h1": "Winkels en ambacht in Rovaniemi",
    "johdanto": "In Rovaniemi bezoekt u op één dag een messenwerkplaats, de winkel van een kunstmuseum en drie winkelcentra. Op deze pagina ziet u in welke winkels een eigen maker achter het product staat, en waar u winterschoenen haalt als de uwe nat zijn geworden. De winkels in het Kerstmandorp hebben [een eigen pagina](/nl/santa-claus-village/), want daar gaat u met de bus naartoe.",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "Drie winkels met een maker achter het product",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Goudsmid Johannes Lauri begon in 1924 een messenfabriek aan de Pohjolankatu, en in diezelfde straat worden nog steeds messen gemaakt. In de werkplaats ontstaan puukko’s (Finse messen), zakmessen en sieraden van rendiergewei, en op werkdagen kunt u meekijken voordat u koopt. Op een kuksa, een houten beker, komt uw naam zonder meerprijs. De wanten en sokken breit een oma uit de buurt, dus ook die komen niet van de groothandel. De winkel staat op een erf met oude blokhuizen op Pohjolankatu 25, vlak bij het centrum."
        ],
        "kortti": {
         "myy": "Messen, kuksa’s en sieraden van rendiergewei",
         "tekee": "Zelf gemaakt in de eigen werkplaats",
         "matka": "Vlak bij het centrum van Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, de fabriekswinkel van Wigel",
        "kappaleet": [
         "Hier koopt u rendierleer dat dagelijks gebruik aankan. De tassen, portemonnees en accessoires van Wigel worden ontworpen en gemaakt door een moeder en dochter, Jaana en Taija Aikio. Jaana’s moeder Anna Wigelius begon ermee in Utsjoki in 1984, en een deel van de patronen is nog van haar. De producten dragen het keurmerk Sámi Made. Dat betekent dat de maker Sámi is of een bedrijf in Sámi-handen. In de schappen ligt ook werk van andere kleine Finse makers. De winkel zit in het centrum, op Valtakatu 24."
        ],
        "kortti": {
         "myy": "Tassen en portemonnees van rendierleer",
         "tekee": "Wigel maakt zijn leerwerk zelf",
         "matka": "In het centrum van Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini in Rinteenkulma",
        "kappaleet": [
         "Marttiini werd in 1928 opgericht in Rovaniemi. De winkel in het centrum is geen werkplaats, maar het assortiment is groot en bij aankoop wordt er gratis een naam in het lemmet gegraveerd. Vraag ook naar tweede keus als de puukko voor uzelf is en niet in cadeaupapier hoeft. De winkel zit in winkelcentrum Rinteenkulma. Hoe u een puukko kiest en vervoert, leest u op onze [puukkopagina](/nl/puukko/)."
        ],
        "kortti": {
         "myy": "Puukko’s, leuku’s en keukenmessen",
         "tekee": "Eigen messenmerk, geen werkplaats in de winkel",
         "matka": "In het centrum van Rovaniemi en in het Kerstmandorp",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "Een cadeau dat niet op een souvenir lijkt",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "In cultuurhuis Korundi zit een kunstmuseum, en de winkel daarvan verkoopt werk van ontwerpers uit het noorden, zoals Kaima Design, Lila Design en Sointu Design. Bij uw cadeau krijgt u dus ook de naam van de maker. Ga eerst naar de tentoonstelling en dan pas naar de kassa. Het adres is Lapinkävijäntie 4, en de winkel is ook op concertavonden open."
        ],
        "kortti": {
         "myy": "Design en kunst uit het noorden",
         "tekee": "Verkoopt werk van met naam genoemde ontwerpers",
         "matka": "In cultuurhuis Korundi in Rovaniemi",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Tiinuska verkoopt sinds 1987 cadeaus aan de inwoners van Rovaniemi. U vindt er kaarten, babycadeaus, rendierhuiden en Laplandse poppen, en de tweede winkel van Tiinuska verkoopt alleen Moominproducten. Alles is door anderen gemaakt, en een deel daarvan is Fins handwerk. De winkel zit op de begane grond van Sampokeskus, aan het centrale plein."
        ],
        "kortti": {
         "myy": "Cadeaus, kaarten, rendierhuiden en Moominproducten",
         "tekee": "Verkoopt producten van anderen",
         "matka": "In Sampokeskus, aan het centrale plein van Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "De winkel van Taito Lappi",
        "kappaleet": [
         "Wie zelf breit, is blijer met garen dan met kant-en-klare wanten. Ambachtsvereniging Taito Lappi verkoopt garen, handwerkpakketten en patronen uit de streek, en heeft eigen weefateliers in Rovaniemi en Pello. De winkel is verhuisd naar Salmenperä 2, dus vertrouw niet op een oude kaart. Bekijk de openingstijden voordat u op pad gaat, want de winkel is maar een deel van de week open en houdt in juli zomerpauze."
        ],
        "kortti": {
         "myy": "Garen, handwerkpakketten en patronen uit de streek",
         "tekee": "Deels, de vereniging heeft eigen weefateliers",
         "matka": "In Rovaniemi",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "Winkelcentra bijna naast elkaar",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "Regel hier de praktische zaken van uw vakantieweek. Onder één dak vindt u K-Supermarket, Alko (de staatswinkel voor alcohol), een postkantoor, Partioaitta en Intersport, en voor cadeaus Marttiini. Er zijn ruim 30 winkels. In de parkeergarage is het eerste uur gratis zolang het winkelcentrum open is. Het adres is Koskikatu 25."
        ],
        "kortti": {
         "myy": "Ruim 30 winkels, waaronder Marttiini en Partioaitta",
         "tekee": "Winkelcentrum",
         "matka": "In het centrum van Rovaniemi",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "Hier moet u zijn als uw koffer onderweg is achtergebleven. Bij H&M, Lindex, KappAhl en Luhta Brand Store vindt u kleding, en de Made In Suomi Shop verkoopt wat in Finland is ontworpen en gemaakt. In de verwarmde parkeergarage staat u twee uur gratis. Revontuli ligt naast Rinteenkulma, op Koskikatu 27 B."
        ],
        "kortti": {
         "myy": "Kledingketens en de Made In Suomi Shop",
         "tekee": "Winkelcentrum",
         "matka": "In het centrum van Rovaniemi, naast Rinteenkulma",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Volgens Sampokeskus zelf is tot 40 procent van de winkels een lokaal bedrijf. Marimekko en Pentik zitten hier, en Tiinuska ook. Het gebouw staat aan het centrale plein en heeft ingangen aan verschillende straten."
        ],
        "kortti": {
         "myy": "Ruim 30 winkels en restaurants, waaronder Marimekko en Pentik",
         "tekee": "Winkelcentrum",
         "matka": "Aan het centrale plein van Rovaniemi",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "De route van bus 8 van het centrum naar het Kerstmandorp en de verbindingen met het vliegveld staan in de [vervoersgids voor Rovaniemi](https://laplandtransport.com/nl/city/rovaniemi/).",
     "ankkuri": "vervoersgids voor Rovaniemi",
     "osoite": "https://laplandtransport.com/nl/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Is er een winkelcentrum in Rovaniemi?",
      "vastaus": "Er zijn er drie, en ze liggen allemaal in het centrum. Rinteenkulma en Revontuli staan naast elkaar aan de Koskikatu, en Sampokeskus staat aan het centrale plein."
     },
     {
      "id": "k2",
      "kysymys": "Wat is de moeite waard om in Rovaniemi te kopen?",
      "vastaus": "Koop iets wat in de stad wordt gemaakt. De puukko’s en de sieraden van gewei van Lauri komen uit de eigen werkplaats, en de tassen van rendierleer van Wigel worden met de hand gemaakt in Rovaniemi."
     },
     {
      "id": "k3",
      "kysymys": "Waar koop ik winterkleding als mijn bagage zoek is?",
      "vastaus": "In Revontuli zitten meerdere kledingketens. Outdooruitrusting vindt u bij Partioaitta en Intersport in Rinteenkulma."
     }
    ]
   },
   "sv": {
    "title": "Shopping i Rovaniemi, från köpcentrum till verkstäder",
    "kuvaus": "Köp en kniv direkt från verkstaden, en renlädersväska av hantverkaren, garn till vantar eller vinterkläderna du glömde. Nio ställen för shopping i Rovaniemi.",
    "h1": "Butiker och hantverk i Rovaniemi",
    "johdanto": "I Rovaniemi hinner du med en knivverkstad, ett konstmuseums butik och tre köpcentrum på samma dag. Här ser du i vilka butiker det finns en egen tillverkare bakom varorna och var du köper vinterskor när dina egna har blivit blöta. Butikerna i Santa Claus Village har [en egen sida](/sv/santa-claus-village/), eftersom du tar bussen dit.",
    "osiot": [
     {
      "id": "tekijat",
      "h2": "Tre butiker där du vet vem som tillverkar",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Guldsmeden Johannes Lauri grundade en knivfabrik på Pohjolankatu 1924, och på samma gata görs det fortfarande knivar. I verkstaden tillverkas finska puukkoknivar, fällknivar och smycken av renhorn, och på vardagar kan du se på arbetet innan du köper. På en kuksa, en kåsa i trä, får du ditt namn utan extra kostnad. Vantarna och sockorna stickas av en mormor i trakten, så inte heller de kommer från någon grossist. Butiken ligger på en gammal gård med timmerhus på Pohjolankatu 25, nära centrum."
        ],
        "kortti": {
         "myy": "Knivar, kuksor och smycken av renhorn",
         "tekee": "Tillverkar själv i egen verkstad",
         "matka": "Nära centrum i Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Wigels fabriksbutik",
        "kappaleet": [
         "Hit går du för renläder som tål att användas. Wigels väskor, plånböcker och accessoarer formges och tillverkas av mor och dotter, Jaana och Taija Aikio. Det var Jaanas mor Anna Wigelius som började i Utsjoki 1984, och en del av mönstren är fortfarande hennes. Produkterna har märket Sámi Made, som visar att tillverkaren är same eller ett samiskägt företag. På hyllorna finns också arbeten av andra små finska tillverkare. Butiken ligger i centrum, på Valtakatu 24."
        ],
        "kortti": {
         "myy": "Väskor och plånböcker av renläder",
         "tekee": "Wigel tillverkar sina egna lädervaror",
         "matka": "I centrala Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini i Rinteenkulma",
        "kappaleet": [
         "Marttiini grundades i Rovaniemi 1928. Butiken i centrum är ingen verkstad, men urvalet är stort och du får ett namn graverat på bladet gratis när du köper. Fråga också efter andrasortering om kniven är till dig själv och inte ska slås in i presentpapper. Butiken ligger i köpcentret Rinteenkulma. Mer om hur du väljer kniv och får med den hem läser du på [puukkosidan](/sv/puukko/)."
        ],
        "kortti": {
         "myy": "Puukko-, leuku- och köksknivar",
         "tekee": "Eget knivmärke, ingen verkstad i butiken",
         "matka": "I centrala Rovaniemi och i Santa Claus Village",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjat",
      "h2": "Presenter som inte ser ut som souvenirer",
      "paikat": [
       {
        "id": "korundi-shop",
        "h3": "Korundi Shop",
        "kappaleet": [
         "I kulturhuset Korundi finns ett konstmuseum, och museibutiken säljer arbeten av formgivare från norr. Bland dem finns Kaima Design, Lila Design och Sointu Design, så med presenten följer också namnet på den som har gjort den. Se utställningen först och gå till kassan sedan. Adressen är Lapinkävijäntie 4, och butiken har öppet även på konsertkvällar."
        ],
        "kortti": {
         "myy": "Design och konst från norr",
         "tekee": "Säljer arbeten av namngivna formgivare",
         "matka": "I konsthuset Korundi i Rovaniemi",
         "linkki": "https://korundi.fi/fi/kavijalle/korundi-shop",
         "aukiolo_linkki": "https://korundi.fi/fi/korundista/aukioloajat"
        }
       },
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska",
        "kappaleet": [
         "Tiinuska har sålt presenter till Rovaniemiborna sedan 1987. Här finns kort, babypresenter, renskinn och Lapplandsdockor, och Tiinuskas andra butik säljer bara Mumin. Varorna är gjorda av andra, en del av dem är finskt hantverk. Butiken ligger på bottenvåningen i Sampokeskus vid det centrala torget."
        ],
        "kortti": {
         "myy": "Presenter, kort, renskinn och Muminprodukter",
         "tekee": "Säljer andra tillverkares produkter",
         "matka": "I Sampokeskus vid Rovaniemis centrala torg",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "taito-lappi",
        "h3": "Butiken Taito Lappi",
        "kappaleet": [
         "Den som stickar blir gladare av garn än av färdiga vantar. Hantverksföreningen Taito Lappi säljer garn, materialsatser och mönster från trakten och har egna vävstugor i Rovaniemi och Pello. Butiken har flyttat till Salmenperä 2, så lita inte på gamla kartmarkeringar. Kontrollera öppettiderna innan du går dit, för butiken har bara öppet en del av veckan och är sommarstängd i juli."
        ],
        "kortti": {
         "myy": "Garn, materialsatser och mönster från trakten",
         "tekee": "Delvis, föreningen har egna vävstugor",
         "matka": "I Rovaniemi",
         "linkki": "https://www.taitolappi.fi",
         "aukiolo_linkki": "https://www.taitolappi.fi/pages/taito-lapin-myymala-etusivu"
        }
       }
      ]
     },
     {
      "id": "kauppakeskukset",
      "h2": "Köpcentrumen ligger nästan vägg i vägg",
      "paikat": [
       {
        "id": "rinteenkulma",
        "h3": "Rinteenkulma",
        "kappaleet": [
         "Här klarar du av semesterveckans praktiska ärenden. Under samma tak ligger K-Supermarket, den statliga alkoholbutiken Alko, posten, Partioaitta och Intersport, och för presenterna finns Marttiini. Sammanlagt finns här över 30 butiker. I parkeringshuset är första timmen gratis när köpcentret har öppet. Adressen är Koskikatu 25."
        ],
        "kortti": {
         "myy": "Över 30 butiker, bland andra Marttiini och Partioaitta",
         "tekee": "Köpcentrum",
         "matka": "I centrala Rovaniemi",
         "linkki": "https://rinteenkulma.fi",
         "aukiolo_linkki": "https://rinteenkulma.fi/info/"
        }
       },
       {
        "id": "revontuli",
        "h3": "Revontuli",
        "kappaleet": [
         "Hit går du om resväskan inte kom fram. H&M, Lindex, KappAhl och Luhta Brand Store står för kläderna, och Made In Suomi Shop säljer sådant som är formgivet och tillverkat i Finland. I det uppvärmda garaget parkerar du gratis i två timmar. Revontuli ligger granne med Rinteenkulma, på Koskikatu 27 B."
        ],
        "kortti": {
         "myy": "Klädkedjor och Made In Suomi Shop",
         "tekee": "Köpcentrum",
         "matka": "I centrala Rovaniemi, intill Rinteenkulma",
         "linkki": "https://www.kauppakeskusrevontuli.fi",
         "aukiolo_linkki": "https://www.kauppakeskusrevontuli.fi/myymalat-ja-aukioloajat/"
        }
       },
       {
        "id": "sampokeskus",
        "h3": "Sampokeskus",
        "kappaleet": [
         "Sampokeskus uppger att upp till 40 procent av butikerna är lokala företag. Här finns Marimekko och Pentik, och även Tiinuska. Huset ligger vid det centrala torget och har ingångar från flera gator."
        ],
        "kortti": {
         "myy": "Över 30 butiker och restauranger, bland andra Marimekko och Pentik",
         "tekee": "Köpcentrum",
         "matka": "Vid Rovaniemis centrala torg",
         "linkki": "https://sampokeskus.fi",
         "aukiolo_linkki": "https://sampokeskus.fi/info/aukioloajat/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Hur buss 8 går från centrum till Santa Claus Village och hur du tar dig till flygplatsen ser du i [transportguiden för Rovaniemi](https://laplandtransport.com/sv/city/rovaniemi/).",
     "ankkuri": "transportguiden för Rovaniemi",
     "osoite": "https://laplandtransport.com/sv/city/rovaniemi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Finns det något köpcentrum i Rovaniemi?",
      "vastaus": "Det finns tre, och alla ligger i centrum. Rinteenkulma och Revontuli ligger bredvid varandra på Koskikatu, och Sampokeskus vid det centrala torget."
     },
     {
      "id": "k2",
      "kysymys": "Vad ska jag köpa i Rovaniemi?",
      "vastaus": "Köp något som tillverkas i staden. Lauris knivar och hornsmycken görs i den egna verkstaden, och Wigels renlädersväskor görs för hand i Rovaniemi."
     },
     {
      "id": "k3",
      "kysymys": "Var hittar jag vinterkläder om bagaget kommer bort?",
      "vastaus": "I Revontuli finns flera klädkedjor, och friluftsutrustning hittar du hos Partioaitta och Intersport i Rinteenkulma."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/rovaniemi.jpg",
   "mob": "/images/store/rovaniemi-390.jpg",
   "alt": {
    "en": "The Lumberjack’s Candle Bridge in Rovaniemi on a winter evening.",
    "fi": "Jätkänkynttilän silta Rovaniemellä talvi-iltana.",
    "de": "Die Jätkänkynttilä-Brücke in Rovaniemi an einem Winterabend.",
    "ja": "冬の夜のロヴァニエミ、Jätkänkynttilä橋（木こりのろうそく橋）。",
    "es": "El puente Jätkänkynttilä de Rovaniemi una tarde de invierno.",
    "pt-BR": "A ponte Jätkänkynttilä (Vela do Lenhador), em Rovaniemi, em uma noite de inverno.",
    "zh-CN": "冬日傍晚，罗瓦涅米的伐木工蜡烛桥。",
    "ko": "겨울 저녁 로바니에미의 Jätkänkynttilä 다리(벌목꾼의 촛불 다리).",
    "fr": "Le pont Jätkänkynttilä, à Rovaniemi, un soir d’hiver.",
    "it": "Il ponte Jätkänkynttilä a Rovaniemi, in una sera d’inverno.",
    "nl": "De Jätkänkynttilä-brug in Rovaniemi op een winteravond.",
    "sv": "Bron Jätkänkynttilä i Rovaniemi en vinterkväll."
   },
   "caption": {
    "en": "The Lumberjack’s Candle Bridge in Rovaniemi on a winter evening.",
    "fi": "Jätkänkynttilän silta Rovaniemellä talvi-iltana.",
    "de": "Die Jätkänkynttilä-Brücke in Rovaniemi an einem Winterabend.",
    "ja": "冬の夜のロヴァニエミ、Jätkänkynttilä橋（木こりのろうそく橋）。",
    "es": "El puente Jätkänkynttilä de Rovaniemi una tarde de invierno.",
    "pt-BR": "A ponte Jätkänkynttilä (Vela do Lenhador), em Rovaniemi, em uma noite de inverno.",
    "zh-CN": "冬日傍晚，罗瓦涅米的伐木工蜡烛桥。",
    "ko": "겨울 저녁 로바니에미의 Jätkänkynttilä 다리(벌목꾼의 촛불 다리).",
    "fr": "Le pont Jätkänkynttilä, à Rovaniemi, un soir d’hiver.",
    "it": "Il ponte Jätkänkynttilä a Rovaniemi, in una sera d’inverno.",
    "nl": "De Jätkänkynttilä-brug in Rovaniemi op een winteravond.",
    "sv": "Bron Jätkänkynttilä i Rovaniemi en vinterkväll."
   },
   "tekija": "Sadenäyttely",
   "lisenssi": "CC BY-SA 4.0",
   "lahde": "https://commons.wikimedia.org/wiki/File:Jätkänkynttilä-silta.jpg",
   "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "inline": [],
  "cardImgs": {
   "kortti-marttiini.jpg": {
    "src": "/images/kortit/kortti-marttiini-1000.webp",
    "alt": {
     "en": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fi": "Marttiinin puukko ja fileointiveitsi tuppineen.",
     "de": "Ein Puukko und ein Filetiermesser von Marttiini mit ihren Scheiden.",
     "ja": "A Marttiini puukko and a filleting knife with their sheaths.",
     "es": "A Marttiini puukko and a filleting knife with their sheaths.",
     "pt-BR": "A Marttiini puukko and a filleting knife with their sheaths.",
     "zh-CN": "A Marttiini puukko and a filleting knife with their sheaths.",
     "ko": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fr": "Un puukko et un couteau à fileter de Marttiini, avec leurs étuis.",
     "it": "Un puukko e un coltello per sfilettare di Marttiini, con i foderi.",
     "nl": "A Marttiini puukko and a filleting knife with their sheaths.",
     "sv": "A Marttiini puukko and a filleting knife with their sheaths."
    },
    "caption": {
     "en": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fi": "Marttiinin puukko ja fileointiveitsi tuppineen.",
     "de": "Ein Puukko und ein Filetiermesser von Marttiini mit ihren Scheiden.",
     "ja": "A Marttiini puukko and a filleting knife with their sheaths.",
     "es": "A Marttiini puukko and a filleting knife with their sheaths.",
     "pt-BR": "A Marttiini puukko and a filleting knife with their sheaths.",
     "zh-CN": "A Marttiini puukko and a filleting knife with their sheaths.",
     "ko": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fr": "Un puukko et un couteau à fileter de Marttiini, avec leurs étuis.",
     "it": "Un puukko e un coltello per sfilettare di Marttiini, con i foderi.",
     "nl": "A Marttiini puukko and a filleting knife with their sheaths.",
     "sv": "A Marttiini puukko and a filleting knife with their sheaths."
    },
    "tekija": "Kuroczynski",
    "lisenssi": "CC BY-SA 4.0",
    "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/4.0/",
    "lahde": "https://commons.wikimedia.org/wiki/File:„IMG_5221%22_Puukko_and_fish_filleting_knife_with_sheath_by_J._Marttiini.jpg"
   }
  }
 },
 "pajakyla": {
  "key": "pajakyla",
  "slug": "santa-claus-village",
  "path": "/santa-claus-village/",
  "langs": {
   "en": {
    "title": "Santa Claus Village shops and what to buy in them",
    "kuvaus": "Which Santa Claus Village shops engrave names for free, who makes their own products and where to get an Arctic Circle certificate. Six shops, one walk.",
    "h1": "The shops at Santa Claus Village",
    "johdanto": "The same reindeer, knives and soft toys turn up on shelf after shelf at Santa Claus Village. It helps to know in advance which two shops engrave names and whose antler work is the seller’s own. Here are six shops with one good reason to visit each, all on the same short walk.",
    "osiot": [
     {
      "id": "nimi",
      "h2": "Pick up a gift with a name on it",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "Start here if you want something small that did not come from a factory. Markku Valkama makes key rings, jewellery and bottle openers from reindeer antler in a workshop in Rovaniemi, and engraves a name by hand at no extra charge. On a kuksa cup the name is burned into the wood, also for free. Most of the small items cost about 20 euros or less in the online shop. The shop is in the Roosevelt Cottage beside the Arctic Circle line. Built in 1950, it is the oldest building in the village."
        ],
        "kortti": {
         "myy": "Antler jewellery, key rings and kuksa cups",
         "tekee": "Makes its own antler products",
         "matka": "In Santa Claus Village, next to the Arctic Circle line",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini at the Arctic Circle",
        "kappaleet": [
         "If the person on your list fishes, hunts or cooks, walk over to Marttiini. A name is engraved on the blade for free when you buy, and the shop does gift wrapping too. It is near Santa’s Main Post Office. The brand has another shop in the centre of Rovaniemi, so you do not have to choose a knife with frozen fingers."
        ],
        "kortti": {
         "myy": "Puukko, leuku and kitchen knives",
         "tekee": "Its own knife brand, no workshop in the shop",
         "matka": "Rovaniemi city centre and Santa Claus Village",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "Two shops share the Gift House",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "The northern lights are the theme here. They run through the range, next to jewellery, antler items and Lapland dolls. Most of it is made by others, and part is the company’s own. The shop has been at the Arctic Circle since 2009 and sits in Santa’s Gift House in the middle of the village."
        ],
        "kortti": {
         "myy": "Northern lights gifts, jewellery and antler items",
         "tekee": "Mostly other makers’ work",
         "matka": "In Santa’s Gift House, in the middle of the village",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "The same building also has the full traditional range, with knives, kuksa cups, leather goods and things to eat. The company says it has made souvenirs for 40 years, but not everything on the shelves is its own. Ask who made it if that matters to you. With the two shops this close, comparing prices takes a minute."
        ],
        "kortti": {
         "myy": "Souvenirs, knives, kuksa cups and leather goods",
         "tekee": "Partly its own, partly other makers’ products",
         "matka": "In Santa’s Gift House, in the middle of the village",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "From Santa straight to the shop",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa’s Gift Shop",
        "kappaleet": [
         "Families often end up here. Meeting Santa is free, and in the shop the reindeer Viti and the husky Sisu wait as soft toys. You can also get an Arctic Circle certificate, a reindeer hide or fan gear of the local football club, FC Santa Claus. Do not confuse it with the larger Christmas House Shop in the same yard."
        ],
        "kortti": {
         "myy": "Soft toys, hides and Arctic Circle certificates",
         "tekee": "Sells other makers’ products",
         "matka": "In Santa Claus Village, beside the bus stop",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "Ceramics from Posio under a ceiling of seeds",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "Look up as soon as you step in. The ceiling is covered by Riding the Wind, a work by Anu Pentik made of hundreds of ceramic seeds. The tableware is made at the factory in Posio, so the mug really does come from Lapland. Textiles and home items change with the season. The address is Joulumaantie 1."
        ],
        "kortti": {
         "myy": "Ceramics made in Posio, and textiles",
         "tekee": "Its own brand, ceramics made in Posio",
         "matka": "In Santa Claus Village",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "Getting there by bus",
      "kappaleet": [
       "Local bus 8 and the airport bus both stop beside Christmas House. The airport bus links the railway station, the city centre, the village and the airport, and it does not take cash. If you drive, there is free parking in front of Christmas House. For shops in town, see our [Rovaniemi page](/rovaniemi/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Santa’s office, the main post office and the other sights are covered in this [guide to Santa Claus Village](https://laplandchristmas.com/santa-village/).",
     "ankkuri": "guide to Santa Claus Village",
     "osoite": "https://laplandchristmas.com/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "What is free in Santa Claus Village?",
      "vastaus": "Meeting Santa at Christmas House is free, while the photo costs money. Crossing the Arctic Circle line is free too, but the certificate is not."
     },
     {
      "id": "k2",
      "kysymys": "Where can I get a souvenir engraved with a name?",
      "vastaus": "Rovaniemi Souvenirs Shop engraves antler and burns names into kuksa cups. Marttiini engraves knife blades. Neither charges for it."
     },
     {
      "id": "k3",
      "kysymys": "How do I get to Santa Claus Village from Rovaniemi?",
      "vastaus": "Take bus 8 or the airport bus. Both stop beside Christmas House."
     }
    ]
   },
   "fi": {
    "title": "Joulupukin Pajakylän kaupat ja mitä niistä kannattaa ostaa",
    "kuvaus": "Missä Pajakylän kaupassa nimi kaiverretaan ilmaiseksi, kuka tekee tuotteensa itse ja mistä saa napapiiritodistuksen. Kuusi kauppaa ja ohje perille.",
    "h1": "Joulupukin Pajakylän kaupat",
    "johdanto": "Pajakylän kauppojen hyllyillä toistuvat samat porot, puukot ja pehmolelut. Siksi on hyvä tietää etukäteen, mitkä kaksi liikettä kaivertavat nimen ja kenen sarvityöt ovat tekijän omia. Kuudella kaupalla on kullakin yksi syy poiketa, ja ne kaikki mahtuvat samalle kävelylle.",
    "osiot": [
     {
      "id": "nimi",
      "h2": "Hae lahja, johon tulee nimi",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "Aloita tästä, jos etsit pientä tuliaista, joka ei ole tehdastavaraa. Markku Valkama tekee poronsarvesta avaimenperiä, koruja ja pullonavaajia omalla verstaallaan Rovaniemellä ja kaivertaa niihin nimen käsin ilman lisähintaa. Kuksaan nimi poltetaan, sekin ilmaiseksi. Useimmat pikkuesineet maksavat verkkokaupassa enintään noin 20 euroa. Liike on Rooseveltin majassa napapiirin viivan vieressä. Maja on vuodelta 1950 ja kylän vanhin rakennus."
        ],
        "kortti": {
         "myy": "Poronsarvikoruja, avaimenperiä ja kuksia",
         "tekee": "Tekee sarvityöt itse",
         "matka": "Pajakylässä napapiirin viivan vieressä",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini Napapiirillä",
        "kappaleet": [
         "Kun lahjan saaja kalastaa, metsästää tai laittaa ruokaa, kävele Marttiinille. Nimi kaiverretaan terään oston yhteydessä ilmaiseksi, ja liikkeessä paketoidaan lahjat. Myymälä on Joulupukin pääpostin lähellä. Saman merkin toinen kauppa on Rovaniemen keskustassa, joten puukkoa ei tarvitse päättää kylmissään."
        ],
        "kortti": {
         "myy": "Puukkoja, leukuja ja keittiöveitsiä",
         "tekee": "Oma veitsimerkki, ei pajaa myymälässä",
         "matka": "Rovaniemen keskustassa ja Joulupukin Pajakylässä",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "Lahjatalossa on kaksi kauppaa samassa osoitteessa",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "Revontulet ovat tämän kaupan aihe. Niitä löytyy tuotteesta toiseen, ja rinnalla on koruja, poronsarvitöitä ja Lapin nukkeja. Pääosa on muiden valmistamaa, osa yrityksen omia tuotteita. Kauppa on ollut napapiirillä vuodesta 2009, ja se on Joulupukin Lahjatalossa keskellä kylää."
        ],
        "kortti": {
         "myy": "Revontuliaiheisia lahjoja, koruja ja poronsarvitöitä",
         "tekee": "Pääosin muiden töitä",
         "matka": "Joulupukin Lahjatalossa Pajakylän keskellä",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "Samasta talosta saa myös koko perinteisen valikoiman, puukot, kuksat, nahkatuotteet ja herkut. Yritys kertoo valmistaneensa matkamuistoja 40 vuotta, mutta kaikki hyllyllä oleva ei ole sen omaa. Kysy siis valmistajaa, jos sillä on sinulle väliä. Koska kaupat ovat naapureita, hinnat on helppo verrata ennen ostoa."
        ],
        "kortti": {
         "myy": "Matkamuistoja, puukkoja, kuksia ja nahkatuotteita",
         "tekee": "Osin omia, osin muiden tuotteita",
         "matka": "Joulupukin Lahjatalossa Pajakylän keskellä",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "Joulupukin luota suoraan kauppaan",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa’s Gift Shop",
        "kappaleet": [
         "Lapsiperheen reitti kulkee usein tästä. Joulupukin tapaaminen on ilmainen, ja kaupassa odottavat Viti-poro ja Sisu-husky pehmoleluina. Täältä saa napapiirin ylitystodistuksen, taljoja ja jalkapalloseura FC Santa Clausin fanituotteita. Älä sekoita tätä isompaan Christmas House Shopiin, joka on samassa pihassa."
        ],
        "kortti": {
         "myy": "Pehmoleluja, taljoja ja napapiiritodistuksia",
         "tekee": "Myy muiden tuotteita",
         "matka": "Pajakylässä bussipysäkin vieressä",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "Keramiikkaa Posiolta, ja katto täynnä siemeniä",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Napapiiri",
        "kappaleet": [
         "Nosta katse heti ovella. Myymälän kattoa peittää Anu Pentikin teos Riding the Wind, jossa on satoja keraamisia siemeniä. Astiat tehdään Posion tehtaalla, joten muki on oikeasti kotoisin Lapista. Tekstiilit ja sisustustavarat vaihtuvat vuodenajan mukaan. Osoite on Joulumaantie 1."
        ],
        "kortti": {
         "myy": "Posiolla tehtyä keramiikkaa ja tekstiilejä",
         "tekee": "Oma merkki, keramiikka tehdään Posiolla",
         "matka": "Joulupukin Pajakylässä",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "Bussilla perille",
      "kappaleet": [
       "Paikallisbussin linja 8 ja lentokenttäbussi pysähtyvät Christmas Housen vieressä. Lentokenttäbussi yhdistää rautatieaseman, keskustan, Pajakylän ja lentoaseman, eikä siinä käy käteinen. Omalla autolla pääsee Christmas Housen eteen ilmaiselle pysäköintipaikalle. Keskustan liikkeet löydät [Rovaniemen ostossivulta](/fi/rovaniemi/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Joulupukin toimisto, pääposti ja muut käyntikohteet on koottu [Pajakylän oppaaseen](https://laplandchristmas.com/fi/santa-village/).",
     "ankkuri": "Pajakylän oppaaseen",
     "osoite": "https://laplandchristmas.com/fi/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Mikä Joulupukin Pajakylässä on ilmaista?",
      "vastaus": "Joulupukin tapaaminen Christmas Housessa on ilmainen, valokuva maksaa. Napapiirin viivan saa ylittää maksutta, mutta todistus on maksullinen."
     },
     {
      "id": "k2",
      "kysymys": "Mistä Pajakylästä saa tuliaisen, johon kaiverretaan nimi?",
      "vastaus": "Rovaniemi Souvenirs Shop kaivertaa poronsarveen ja polttaa nimen kuksaan. Marttiini kaivertaa puukon terään. Kumpikaan ei veloita siitä."
     },
     {
      "id": "k3",
      "kysymys": "Miten Pajakylään pääsee Rovaniemen keskustasta?",
      "vastaus": "Bussilla 8 tai lentokenttäbussilla. Molempien pysäkki on Christmas Housen vieressä."
     }
    ]
   },
   "de": {
    "title": "Weihnachtsmanndorf, die Shops und was sich lohnt",
    "kuvaus": "Welche Shops im Weihnachtsmanndorf Namen kostenlos gravieren, wer selbst herstellt und wo es die Polarkreis-Urkunde gibt. Sechs Läden, ein Spaziergang.",
    "h1": "Die Shops im Weihnachtsmanndorf",
    "johdanto": "Rentiere, Messer und Kuscheltiere stehen im Weihnachtsmanndorf in einem Regal nach dem anderen. Gut, wenn man vorher weiß, welche zwei Läden Namen gravieren und wer Geweih selbst verarbeitet. Hier sind sechs Shops mit je einem guten Grund für den Besuch, alle auf demselben kurzen Rundgang.",
    "osiot": [
     {
      "id": "nimi",
      "h2": "Ein Geschenk mit Namen mitnehmen",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "Beginnen Sie hier, wenn Sie etwas Kleines suchen, das nicht aus der Fabrik kommt. Markku Valkama fertigt in einer Werkstatt in Rovaniemi Schlüsselanhänger, Schmuck und Flaschenöffner aus Rentiergeweih und graviert Namen ohne Aufpreis von Hand. Auf der Kuksa wird der Name ins Holz gebrannt, ebenfalls kostenlos. Die meisten kleinen Stücke kosten im Onlineshop etwa 20 Euro oder weniger. Der Laden ist in der Roosevelt-Hütte neben der Polarkreislinie. Sie wurde 1950 gebaut und ist das älteste Gebäude im Dorf."
        ],
        "kortti": {
         "myy": "Geweihschmuck, Schlüsselanhänger und Kuksas",
         "tekee": "Fertigt die Geweihprodukte selbst",
         "matka": "Im Weihnachtsmanndorf, neben der Polarkreislinie",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini am Polarkreis",
        "kappaleet": [
         "Steht jemand auf Ihrer Liste, der angelt, jagt oder kocht, gehen Sie zu Marttiini. Beim Kauf wird ein Name kostenlos in die Klinge graviert, und eingepackt wird das Geschenk auch. Der Laden liegt nahe am Hauptpostamt des Weihnachtsmanns. Die Marke hat ein weiteres Geschäft im Zentrum von Rovaniemi, Sie müssen das Messer also nicht mit kalten Fingern aussuchen."
        ],
        "kortti": {
         "myy": "Puukkos, Leukus und Küchenmesser",
         "tekee": "Eigene Messermarke, keine Werkstatt im Laden",
         "matka": "Zentrum von Rovaniemi und Weihnachtsmanndorf",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "Zwei Läden teilen sich das Geschenkehaus",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "Hier geht es um Polarlichter. Sie ziehen sich durch das ganze Sortiment, daneben gibt es Schmuck, Geweihprodukte und Lapplandpuppen. Das meiste stammt von anderen, ein Teil aus eigener Herstellung. Den Laden gibt es am Polarkreis seit 2009, er liegt im Geschenkehaus mitten im Dorf."
        ],
        "kortti": {
         "myy": "Polarlicht-Geschenke, Schmuck und Geweihprodukte",
         "tekee": "Meist Arbeiten anderer Hersteller",
         "matka": "Im Geschenkehaus mitten im Dorf",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "Im selben Gebäude finden Sie auch das ganze klassische Sortiment mit Messern, Kuksas, Lederwaren und Essbarem. Das Unternehmen gibt an, seit 40 Jahren Souvenirs herzustellen, doch nicht alles im Regal ist aus eigener Produktion. Fragen Sie nach, wenn Ihnen das wichtig ist. Weil die beiden Läden so nah beieinander sind, dauert ein Preisvergleich nur eine Minute."
        ],
        "kortti": {
         "myy": "Souvenirs, Messer, Kuksas und Lederwaren",
         "tekee": "Teils eigene, teils fremde Produkte",
         "matka": "Im Geschenkehaus mitten im Dorf",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "Vom Weihnachtsmann direkt in den Laden",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa’s Gift Shop",
        "kappaleet": [
         "Familien landen oft hier. Der Besuch beim Weihnachtsmann ist kostenlos, und im Laden warten das Rentier Viti und der Husky Sisu als Kuscheltiere. Es gibt auch die Polarkreis-Urkunde, Rentierfelle und Fanartikel des örtlichen Fußballvereins FC Santa Claus. Verwechseln Sie ihn nicht mit dem größeren Christmas House Shop auf demselben Hof."
        ],
        "kortti": {
         "myy": "Kuscheltiere, Felle und Polarkreis-Urkunden",
         "tekee": "Verkauft Produkte anderer Hersteller",
         "matka": "Im Weihnachtsmanndorf, neben der Bushaltestelle",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "Keramik aus Posio unter einer Decke aus Samen",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "Schauen Sie gleich beim Eintreten nach oben. An der Decke hängt das Werk Riding the Wind von Anu Pentik aus Hunderten von Keramiksamen. Das Geschirr entsteht in der Fabrik in Posio, die Tasse kommt also wirklich aus Lappland. Textilien und Wohnaccessoires wechseln mit der Jahreszeit. Die Adresse ist Joulumaantie 1."
        ],
        "kortti": {
         "myy": "In Posio gefertigte Keramik und Textilien",
         "tekee": "Eigene Marke, Keramik aus Posio",
         "matka": "Im Weihnachtsmanndorf",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "Anreise mit dem Bus",
      "kappaleet": [
       "Der Stadtbus 8 und der Flughafenbus halten beide neben dem Christmas House. Der Flughafenbus verbindet den Bahnhof, das Zentrum, das Dorf und den Flughafen, Bargeld wird nicht angenommen. Mit dem Auto parken Sie vor dem Christmas House kostenlos. Geschäfte in der Stadt finden Sie auf unserer [Rovaniemi-Seite](/de/rovaniemi/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Das Büro des Weihnachtsmanns, das Hauptpostamt und alles Weitere beschreibt dieser [Ratgeber zum Weihnachtsmanndorf](https://laplandchristmas.com/de/santa-village/).",
     "ankkuri": "Ratgeber zum Weihnachtsmanndorf",
     "osoite": "https://laplandchristmas.com/de/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Was ist im Weihnachtsmanndorf kostenlos?",
      "vastaus": "Der Besuch beim Weihnachtsmann im Christmas House ist kostenlos, das Foto kostet etwas. Auch das Überqueren des Polarkreises ist gratis, die Urkunde nicht."
     },
     {
      "id": "k2",
      "kysymys": "Wo bekomme ich ein Souvenir mit Namensgravur?",
      "vastaus": "Der Rovaniemi Souvenirs Shop graviert Geweih und brennt Namen in Kuksas ein. Marttiini graviert Messerklingen. Beide verlangen dafür nichts."
     },
     {
      "id": "k3",
      "kysymys": "Wie komme ich von Rovaniemi zum Weihnachtsmanndorf?",
      "vastaus": "Nehmen Sie den Bus 8 oder den Flughafenbus. Beide halten neben dem Christmas House."
     }
    ]
   },
   "ja": {
    "title": "サンタクロース村のお土産、どの店で何を買うか",
    "kuvaus": "無料で名前を彫ってくれる店、商品を自ら作る店、北極圏到達証明書を買える店はどこか。サンタクロース村のお店6軒と、村への行き方をご案内します。",
    "h1": "サンタクロース村のお店",
    "johdanto": "サンタクロース村では、どの店の棚にも同じようなトナカイ、ナイフ、ぬいぐるみが並びます。だからこそ、名前を彫ってくれる2軒と、角細工を自分で作っている店を先に知っておくと便利です。ここでは6軒について、立ち寄りたい理由を一つずつ挙げました。どの店も一度の散歩で回れます。",
    "osiot": [
     {
      "id": "nimi",
      "h2": "名前入りの贈り物を買う",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "工場製ではない小さなお土産を探しているなら、まずここへ。Markku Valkamaさんはロヴァニエミの自分の工房で、トナカイの角からキーホルダー、ジュエリー、栓抜きを作り、追加料金なしで名前を手彫りしてくれます。木のカップ、ククサには名前を焼き付けます。こちらも無料です。小物の多くは、オンラインショップで高くても20ユーロほどです。店は北極圏の境界線の隣、ルーズベルトコテージの中にあります。1950年に建てられた、村でいちばん古い建物です。"
        ],
        "kortti": {
         "myy": "トナカイの角のジュエリー、キーホルダー、ククサ",
         "tekee": "角細工を自ら制作",
         "matka": "サンタクロース村、北極圏の境界線の隣",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "北極圏のMarttiini",
        "kappaleet": [
         "贈る相手が釣りや狩り、料理をする人なら、Marttiiniへ行ってみましょう。購入時に無料で刃に名前を彫ってもらえ、ギフト包装もしてくれます。店はサンタクロース中央郵便局の近くです。同じブランドの店がロヴァニエミ中心部にもあるので、寒さに震えながらナイフを決める必要はありません。"
        ],
        "kortti": {
         "myy": "プーッコ、レウク、キッチンナイフ",
         "tekee": "自社のナイフブランド、店内に工房なし",
         "matka": "ロヴァニエミ中心部とサンタクロース村",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "ギフトハウスには店が2軒",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "この店のテーマはオーロラです。オーロラをあしらった品が次々に現れ、ジュエリー、角細工、ラップランドの人形も並びます。大部分は他社製で、一部は自社の商品です。店は2009年から北極圏で営業していて、村の中央にあるサンタクロースのギフトハウスに入っています。"
        ],
        "kortti": {
         "myy": "オーロラ柄のギフト、ジュエリー、トナカイの角細工",
         "tekee": "主に他の作り手の品",
         "matka": "村の中央、サンタクロースのギフトハウス内",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "同じ建物には、ナイフ、ククサ、革製品、食べ物といった定番のお土産がひととおりそろう店もあります。会社の説明では、お土産を作って40年になるそうです。ただし、店頭の品がすべて自社製というわけではありません。気になる方は、誰が作ったものか聞いてみてください。2軒は隣どうしなので、買う前に値段を比べるのも簡単です。"
        ],
        "kortti": {
         "myy": "お土産、ナイフ、ククサ、革製品",
         "tekee": "一部は自社製、一部は他の作り手の品",
         "matka": "村の中央、サンタクロースのギフトハウス内",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "サンタクロースに会ったら、そのままお店へ",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House、Santa’s Gift Shop",
        "kappaleet": [
         "子ども連れの家族がよく立ち寄る場所です。サンタクロースに会うのは無料で、ショップではトナカイのVitiとハスキー犬のSisuがぬいぐるみになって待っています。北極圏到達証明書、トナカイの毛皮、サッカークラブFC Santa Clausの応援グッズもここで買えます。同じ敷地には、もっと大きなChristmas House Shopもあります。間違えないようにしましょう。"
        ],
        "kortti": {
         "myy": "ぬいぐるみ、トナカイの毛皮、北極圏到達証明書",
         "tekee": "他の作り手の商品を販売",
         "matka": "サンタクロース村、バス停の隣",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "天井いっぱいの種と、ポシオの陶器",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "店に入ったら、まず上を見てください。天井を覆っているのは、何百もの陶製の種でできたAnu Pentikの作品「Riding the Wind」です。食器はポシオの工場で作られているので、マグカップはラップランド生まれです。テキスタイルとインテリア用品は季節ごとに入れ替わります。住所はJoulumaantie 1です。"
        ],
        "kortti": {
         "myy": "ポシオ製の陶器、テキスタイル",
         "tekee": "自社ブランド、陶器はポシオ製",
         "matka": "サンタクロース村",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "バスで行くには",
      "kappaleet": [
       "路線バスの8番と空港バスは、どちらもChristmas Houseのそばに停まります。空港バスは鉄道駅、中心部、サンタクロース村、空港を結び、現金は使えません。車なら、Christmas Houseの前に無料の駐車場があります。中心部のお店は[ロヴァニエミのページ](/ja/rovaniemi/)で紹介しています。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "サンタクロースのオフィス、中央郵便局などの見どころは、[サンタクロース村ガイド](https://laplandchristmas.com/ja/santa-village/)にまとめてあります。",
     "ankkuri": "サンタクロース村ガイド",
     "osoite": "https://laplandchristmas.com/ja/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "サンタクロース村では何が無料ですか？",
      "vastaus": "Christmas Houseでサンタクロースに会うのは無料で、写真は有料です。北極圏の境界線を越えるのも無料ですが、証明書は有料です。"
     },
     {
      "id": "k2",
      "kysymys": "名前を入れてもらえるお土産は、村のどこで買えますか？",
      "vastaus": "Rovaniemi Souvenirs Shopは、トナカイの角に名前を彫り、ククサには焼き付けてくれます。Marttiiniはナイフの刃に彫ってくれます。どちらも無料です。"
     },
     {
      "id": "k3",
      "kysymys": "ロヴァニエミ中心部からサンタクロース村へは、どう行けばいいですか？",
      "vastaus": "8番バスか空港バスを利用します。どちらもバス停はChristmas Houseのそばです。"
     }
    ]
   },
   "es": {
    "title": "Tiendas del Pueblo de Papá Noel y qué comprar en ellas",
    "kuvaus": "Qué tiendas del Pueblo de Papá Noel graban nombres gratis, quién hace sus productos y dónde hay certificados del Círculo Polar. Seis tiendas y cómo llegar.",
    "h1": "Las tiendas del Pueblo de Papá Noel",
    "johdanto": "En los estantes del Pueblo de Papá Noel se repiten los mismos renos, cuchillos y peluches. Por eso conviene saber de antemano qué dos tiendas graban nombres y quién vende piezas de asta hechas por su propia mano. Cada una de las seis tiendas tiene un motivo para entrar, y todas caben en el mismo paseo.",
    "osiot": [
     {
      "id": "nimi",
      "h2": "Llévese un regalo con nombre",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "Empiece por aquí si busca un detalle pequeño que no sea de fábrica. Markku Valkama hace llaveros, joyas y abrebotellas de asta de reno en su propio taller de Rovaniemi y graba en ellos un nombre a mano sin coste adicional. En la kuksa, la taza de madera, el nombre se marca a fuego, también gratis. En la tienda online, la mayoría de los objetos pequeños cuestan como mucho unos 20 euros. La tienda está en la Cabaña de Roosevelt, junto a la línea del Círculo Polar. La cabaña es de 1950 y es el edificio más antiguo del pueblo."
        ],
        "kortti": {
         "myy": "Joyas de asta de reno, llaveros y kuksas",
         "tekee": "Hace sus propias piezas de asta",
         "matka": "En el Pueblo de Papá Noel, junto a la línea del Círculo Polar",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini en el Círculo Polar",
        "kappaleet": [
         "Si el regalo es para alguien que pesca, caza o cocina, acérquese a Marttiini. Al comprar le graban gratis el nombre en la hoja, y en la tienda también envuelven los regalos. Está cerca de la oficina de correos principal de Papá Noel. La misma marca tiene otra tienda en el centro de Rovaniemi, así que no hace falta elegir el puukko, el cuchillo finlandés, pasando frío."
        ],
        "kortti": {
         "myy": "Puukkos, leukus y cuchillos de cocina",
         "tekee": "Marca propia de cuchillos, sin taller en la tienda",
         "matka": "En el centro de Rovaniemi y en el Pueblo de Papá Noel",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "La Casa de Regalos reúne dos tiendas",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "El tema de esta tienda son las auroras boreales. Aparecen en un producto tras otro, junto a joyas, piezas de asta de reno y muñecas de Laponia. La mayor parte la fabrican otros y el resto son productos de la propia empresa. La tienda está en el Círculo Polar desde 2009, dentro de la Casa de Regalos de Papá Noel, en medio del pueblo."
        ],
        "kortti": {
         "myy": "Regalos de auroras boreales, joyas y piezas de asta",
         "tekee": "Sobre todo trabajos de otros",
         "matka": "En la Casa de Regalos de Papá Noel, en medio del pueblo",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "En la misma casa encontrará también todo el surtido tradicional, con puukkos, kuksas, artículos de cuero y cosas ricas para comer. La empresa dice que lleva 40 años fabricando recuerdos, pero no todo lo que hay en los estantes es suyo. Pregunte quién es el fabricante si eso le importa. Como las dos tiendas son vecinas, es fácil comparar precios antes de comprar."
        ],
        "kortti": {
         "myy": "Recuerdos, cuchillos, kuksas y artículos de cuero",
         "tekee": "En parte productos propios, en parte de otros",
         "matka": "En la Casa de Regalos de Papá Noel, en medio del pueblo",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "De Papá Noel directo a la tienda",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa’s Gift Shop",
        "kappaleet": [
         "Las familias con niños suelen pasar por aquí. Ver a Papá Noel es gratis, y en la tienda esperan el reno Viti y el husky Sisu en versión peluche. También encontrará el certificado del Círculo Polar, pieles de reno y artículos del club de fútbol FC Santa Claus. No la confunda con Christmas House Shop, que es más grande y está en el mismo patio."
        ],
        "kortti": {
         "myy": "Peluches, pieles de reno y certificados del Círculo Polar",
         "tekee": "Vende productos de otros",
         "matka": "En el Pueblo de Papá Noel, junto a la parada del autobús",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "Cerámica de Posio bajo un techo de semillas",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "Levante la vista nada más entrar. El techo de la tienda lo cubre Riding the Wind, una obra de Anu Pentik con cientos de semillas de cerámica. La vajilla se hace en la fábrica de Posio, así que la taza viene de Laponia. Los textiles y los artículos de decoración cambian con la estación. La dirección es Joulumaantie 1."
        ],
        "kortti": {
         "myy": "Cerámica hecha en Posio y textiles",
         "tekee": "Marca propia, con cerámica hecha en Posio",
         "matka": "En el Pueblo de Papá Noel",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "Cómo llegar en autobús",
      "kappaleet": [
       "La línea 8 del autobús urbano y el autobús del aeropuerto paran junto a Christmas House. El autobús del aeropuerto une la estación de tren, el centro, el Pueblo de Papá Noel y el aeropuerto, y no admite pago en efectivo. Si va en coche, puede aparcar gratis delante de Christmas House. Las tiendas del centro están en la [página de compras en Rovaniemi](/es/rovaniemi/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "La oficina de Papá Noel, la oficina de correos principal y los demás sitios de interés están reunidos en la [guía del Pueblo de Papá Noel](https://laplandchristmas.com/es/santa-village/).",
     "ankkuri": "guía del Pueblo de Papá Noel",
     "osoite": "https://laplandchristmas.com/es/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Qué es gratis en el Pueblo de Papá Noel?",
      "vastaus": "Ver a Papá Noel en Christmas House es gratis, pero la foto se paga. Cruzar la línea del Círculo Polar no cuesta nada, aunque el certificado sí es de pago."
     },
     {
      "id": "k2",
      "kysymys": "¿Dónde comprar un recuerdo con el nombre grabado?",
      "vastaus": "Rovaniemi Souvenirs Shop graba el nombre en asta de reno y lo marca a fuego en las kuksas. Marttiini lo graba en la hoja del puukko. Ninguna de las dos tiendas cobra por ello."
     },
     {
      "id": "k3",
      "kysymys": "¿Cómo ir de Rovaniemi al Pueblo de Papá Noel?",
      "vastaus": "En el autobús 8 o en el autobús del aeropuerto. Los dos paran junto a Christmas House."
     }
    ]
   },
   "pt-BR": {
    "title": "Lojas da Vila do Papai Noel e o que comprar em cada uma",
    "kuvaus": "Quais lojas da Vila do Papai Noel gravam nomes de graça, quem faz as próprias peças e onde pegar o certificado do Círculo Polar. Seis lojas e como chegar.",
    "h1": "As lojas da Vila do Papai Noel",
    "johdanto": "As mesmas renas, facas e pelúcias se repetem nas prateleiras da Vila do Papai Noel. Por isso é bom saber de antemão quais são as duas lojas que gravam nomes e em qual loja as peças de chifre são feitas por quem vende. Cada uma das seis lojas tem um motivo para você entrar, e todas cabem no mesmo passeio a pé.",
    "osiot": [
     {
      "id": "nimi",
      "h2": "Leve um presente com nome gravado",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "Comece aqui se você procura uma lembrança pequena que não seja de fábrica. Markku Valkama faz chaveiros, joias e abridores de garrafa de chifre de rena na própria oficina, em Rovaniemi, e grava o nome à mão sem cobrar a mais. Na kuksa, a caneca de madeira, o nome é gravado a fogo, também de graça. Na loja online, a maioria das peças pequenas custa uns 20 euros ou menos. A loja fica na Cabana Roosevelt, ao lado da linha do Círculo Polar. A cabana é de 1950 e é a construção mais antiga da vila."
        ],
        "kortti": {
         "myy": "Joias de chifre de rena, chaveiros e kuksas",
         "tekee": "Faz as próprias peças de chifre",
         "matka": "Na Vila do Papai Noel, junto à linha do Círculo Polar",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini no Círculo Polar Ártico",
        "kappaleet": [
         "Se o presente é para alguém que pesca, caça ou cozinha, vá até a Marttiini. O nome é gravado na lâmina de graça na hora da compra, e a loja também embrulha para presente. Ela fica perto do Correio Principal do Papai Noel. A marca tem outra loja no centro de Rovaniemi, então você não precisa escolher o puukko, a faca finlandesa, passando frio."
        ],
        "kortti": {
         "myy": "Puukkos, leukus e facas de cozinha",
         "tekee": "Marca própria de facas, sem oficina na loja",
         "matka": "No centro de Rovaniemi e na Vila do Papai Noel",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "Duas lojas na mesma Casa de Presentes",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "A aurora boreal é o tema desta loja. Ela aparece em um produto atrás do outro, ao lado de joias, peças de chifre de rena e bonecas da Lapônia. A maior parte dos produtos é de outros fabricantes, e uma parte é da própria empresa. A loja está no Círculo Polar desde 2009 e fica na Casa de Presentes do Papai Noel, no meio da vila."
        ],
        "kortti": {
         "myy": "Presentes com a aurora boreal, joias e peças de chifre de rena",
         "tekee": "Principalmente peças de outros fabricantes",
         "matka": "Na Casa de Presentes do Papai Noel, no meio da vila",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "Na mesma casa você encontra também toda a linha tradicional, com facas, kuksas, artigos de couro e quitutes. A empresa diz que fabrica lembranças há 40 anos, mas nem tudo nas prateleiras é dela. Pergunte quem fabricou, se isso for importante para você. Como as lojas são vizinhas, é fácil comparar os preços antes de comprar."
        ],
        "kortti": {
         "myy": "Lembranças, facas, kuksas e artigos de couro",
         "tekee": "Parte é própria, parte é de outros fabricantes",
         "matka": "Na Casa de Presentes do Papai Noel, no meio da vila",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "Do Papai Noel direto para a loja",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa’s Gift Shop",
        "kappaleet": [
         "O passeio das famílias com crianças costuma passar por aqui. O encontro com o Papai Noel é gratuito, e na loja a rena Viti e o husky Sisu esperam em versão de pelúcia. Aqui você consegue também o certificado do Círculo Polar, peles de rena e produtos do time de futebol FC Santa Claus. Não confunda esta loja com a Christmas House Shop, que é maior e fica no mesmo pátio."
        ],
        "kortti": {
         "myy": "Bichos de pelúcia, peles de rena e certificados do Círculo Polar",
         "tekee": "Vende produtos de outros fabricantes",
         "matka": "Na Vila do Papai Noel, ao lado do ponto de ônibus",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "Cerâmica de Posio e um teto cheio de sementes",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "Olhe para cima assim que entrar. O teto da loja é coberto por Riding the Wind, obra de Anu Pentik com centenas de sementes de cerâmica. A louça é feita na fábrica de Posio, então a caneca vem da Lapônia. Os têxteis e os objetos de decoração mudam conforme a estação. O endereço é Joulumaantie 1."
        ],
        "kortti": {
         "myy": "Cerâmica feita em Posio, além de têxteis",
         "tekee": "Marca própria, cerâmica feita em Posio",
         "matka": "Na Vila do Papai Noel",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "Como chegar de ônibus",
      "kappaleet": [
       "O ônibus local da linha 8 e o ônibus do aeroporto param ao lado da Christmas House. O do aeroporto liga a estação de trem, o centro, a Vila do Papai Noel e o aeroporto, e não aceita dinheiro em espécie. Quem vai de carro tem estacionamento gratuito em frente à Christmas House. As lojas do centro estão na [página de compras em Rovaniemi](/br/rovaniemi/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "O escritório do Papai Noel, o correio principal e as outras atrações estão neste [guia da Vila do Papai Noel](https://laplandchristmas.com/br/santa-village/).",
     "ankkuri": "guia da Vila do Papai Noel",
     "osoite": "https://laplandchristmas.com/br/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "O que é de graça na Vila do Papai Noel?",
      "vastaus": "O encontro com o Papai Noel na Christmas House é gratuito, mas a foto é paga. Cruzar a linha do Círculo Polar também não custa nada, só o certificado é cobrado."
     },
     {
      "id": "k2",
      "kysymys": "Onde comprar uma lembrança com nome gravado?",
      "vastaus": "A Rovaniemi Souvenirs Shop grava nomes no chifre de rena e, a fogo, na kuksa. A Marttiini grava na lâmina da faca. Nenhuma das duas cobra por isso."
     },
     {
      "id": "k3",
      "kysymys": "Como ir do centro de Rovaniemi à Vila do Papai Noel?",
      "vastaus": "Com o ônibus 8 ou o ônibus do aeroporto. Os dois param ao lado da Christmas House."
     }
    ]
   },
   "zh-CN": {
    "title": "圣诞老人村有哪些商店，值得买什么",
    "kuvaus": "圣诞老人村里，哪几家店可以免费刻名字，哪家的东西是自己做的，北极圈证书又在哪里买？本页介绍六家商店，并说明怎么过去。",
    "h1": "圣诞老人村的商店",
    "johdanto": "在圣诞老人村，同样的驯鹿、小刀和毛绒玩具，在一家家店的货架上反复出现。所以不妨先弄清楚，哪两家店会刻名字，哪家的鹿角制品是店主自己做的。这六家店各有一个值得进去的理由，走一圈就能全部逛到。",
    "osiot": [
     {
      "id": "nimi",
      "h2": "买一份带名字的礼物",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "想找一份不是工厂货的小礼物，就从这里开始。Markku Valkama 在罗瓦涅米自己的工坊里，用驯鹿角做钥匙扣、首饰和开瓶器，还会亲手刻上名字，不另收费。kuksa 木杯上的名字是烙上去的，也免费。网店里的小物件，大多在 20 欧元左右或以下。店铺在罗斯福小屋里，就在北极圈标线旁边。小屋建于 1950 年，是村里最老的建筑。"
        ],
        "kortti": {
         "myy": "驯鹿角首饰、钥匙扣和 kuksa 木杯",
         "tekee": "自家制作驯鹿角制品",
         "matka": "圣诞老人村，北极圈标线旁边",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini 北极圈店",
        "kappaleet": [
         "如果收礼的人喜欢钓鱼、打猎或下厨，就去 Marttiini 看看。购买时可以免费在刀身上刻名字，店里也提供礼品包装。门店在圣诞老人总邮局附近。这个品牌在罗瓦涅米市中心还有一家店，所以不必冻着手匆忙决定买哪把芬兰小刀 puukko。"
        ],
        "kortti": {
         "myy": "puukko、leuku 和厨刀",
         "tekee": "自有刀具品牌，店内没有工坊",
         "matka": "罗瓦涅米市中心和圣诞老人村",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "同在礼品屋里的两家商店",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "这家店的主题是北极光。一件件商品上都有它的身影，旁边还有首饰、驯鹿角制品和拉普兰娃娃。大部分由别人制作，一部分是公司自己的产品。店铺从 2009 年起就开在北极圈，位于村子中央的圣诞老人礼品屋里。"
        ],
        "kortti": {
         "myy": "北极光主题礼品、首饰和驯鹿角制品",
         "tekee": "以其他制作者的作品为主",
         "matka": "圣诞老人村中央的圣诞老人礼品屋内",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "同一栋房子里，传统纪念品也很齐全，芬兰小刀、kuksa 木杯、皮具和美食都有。公司说自己做纪念品已有 40 年，但货架上的东西并不都是自家的。如果您在意这一点，就问问是谁做的。两家店紧挨着，买之前很容易比较价格。"
        ],
        "kortti": {
         "myy": "纪念品、小刀、kuksa 木杯和皮具",
         "tekee": "一部分自产，一部分来自其他制作者",
         "matka": "圣诞老人村中央的圣诞老人礼品屋内",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "见完圣诞老人，直接进店",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House，Santa’s Gift Shop",
        "kappaleet": [
         "带孩子的家庭常常会走到这里。见圣诞老人是免费的，店里还有驯鹿 Viti 和哈士奇 Sisu 的毛绒玩具在等着。这里能买到北极圈证书、驯鹿毛皮，还有足球俱乐部 FC Santa Claus 的球迷用品。请不要把它和同一个院子里更大的 Christmas House Shop 弄混。"
        ],
        "kortti": {
         "myy": "毛绒玩具、驯鹿毛皮和北极圈证书",
         "tekee": "销售其他制作者的产品",
         "matka": "圣诞老人村，公交站旁边",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "波西奥的陶瓷，满天花板的种子",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "一进门就抬头看看。铺满天花板的是 Anu Pentik 的作品 Riding the Wind，由几百颗陶瓷种子组成。餐具在波西奥的工厂制作，所以您买到的马克杯就来自拉普兰。纺织品和家居用品随季节更换。地址是 Joulumaantie 1。"
        ],
        "kortti": {
         "myy": "波西奥制作的陶瓷，还有纺织品",
         "tekee": "自有品牌，陶瓷在波西奥制作",
         "matka": "圣诞老人村内",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "坐公交前往",
      "kappaleet": [
       "8 路公交和机场巴士都停在 Christmas House 旁边。机场巴士连接火车站、市中心、圣诞老人村和机场，不收现金。自驾的话，Christmas House 门前有免费停车场。市中心的商店，请看[罗瓦涅米购物页面](/cn/rovaniemi/)。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "圣诞老人办公室、总邮局和其他景点，都收在[圣诞老人村指南](https://laplandchristmas.com/cn/santa-village/)里。",
     "ankkuri": "圣诞老人村指南",
     "osoite": "https://laplandchristmas.com/cn/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "圣诞老人村里哪些是免费的？",
      "vastaus": "在 Christmas House 见圣诞老人免费，照片要收费。跨过北极圈标线不用花钱，但证书要付费。"
     },
     {
      "id": "k2",
      "kysymys": "圣诞老人村哪里能买到刻名字的纪念品？",
      "vastaus": "Rovaniemi Souvenirs Shop 可以在驯鹿角上刻名字，也可以把名字烙在 kuksa 木杯上。Marttiini 在小刀的刀身上刻字。两家都不收费。"
     },
     {
      "id": "k3",
      "kysymys": "从罗瓦涅米市中心怎么去圣诞老人村？",
      "vastaus": "坐 8 路公交或机场巴士。两趟车都停在 Christmas House 旁边。"
     }
    ]
   },
   "ko": {
    "title": "산타클로스 마을 상점과 사 올 만한 선물",
    "kuvaus": "산타클로스 마을에서 이름을 무료로 새겨 주는 상점, 제품을 직접 만드는 상점, 북극권 통과 증명서를 받는 곳을 알려 드립니다. 상점 여섯 곳과 찾아가는 길 안내입니다.",
    "h1": "산타클로스 마을의 상점",
    "johdanto": "산타클로스 마을에서는 똑같은 순록과 푸코(puukko) 나이프, 봉제 인형이 선반마다 되풀이됩니다. 그래서 어느 두 가게가 이름을 새겨 주는지, 어느 가게가 순록 뿔 공예품을 직접 만드는지 미리 알아 두면 좋습니다. 상점 여섯 곳마다 들를 이유가 하나씩 있고, 모두 한 번의 산책으로 돌아볼 수 있습니다.",
    "osiot": [
     {
      "id": "nimi",
      "h2": "이름을 새긴 선물 사기",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "공장에서 찍어 낸 것이 아닌 작은 기념품을 찾는다면 여기서 시작하세요. Markku Valkama는 로바니에미에 있는 자기 공방에서 순록 뿔로 열쇠고리와 장신구, 병따개를 만들고, 추가 요금 없이 손으로 이름을 새겨 줍니다. 나무 컵 쿡사(kuksa)에는 나무를 태워 이름을 넣는데, 이것도 무료입니다. 작은 물건은 대부분 온라인 상점에서 약 20유로 이하입니다. 가게는 북극권 경계선 옆 루스벨트 오두막에 있습니다. 1950년에 지은 이 오두막은 마을에서 가장 오래된 건물입니다."
        ],
        "kortti": {
         "myy": "순록 뿔 장신구, 열쇠고리, 쿡사 컵",
         "tekee": "순록 뿔 제품을 직접 제작",
         "matka": "산타클로스 마을, 북극권 경계선 옆",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini 북극권 매장",
        "kappaleet": [
         "선물받을 사람이 낚시나 사냥, 요리를 즐긴다면 Marttiini로 가 보세요. 칼을 사면 칼날에 이름을 무료로 새겨 주고, 선물 포장도 해 줍니다. 매장은 산타클로스 중앙우체국 근처에 있습니다. 같은 브랜드의 다른 매장이 로바니에미 시내에도 있으니, 추위에 떨며 푸코를 고르지 않아도 됩니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 레우쿠 칼, 주방 칼",
         "tekee": "자체 칼 브랜드, 매장에 공방은 없음",
         "matka": "로바니에미 시내와 산타클로스 마을",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "산타클로스 선물의 집에 있는 두 상점",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "이 가게의 주제는 오로라입니다. 여러 제품에 오로라가 담겨 있고, 그 옆에 장신구와 순록 뿔 공예품, 라플란드 인형이 있습니다. 대부분은 다른 제작자의 제품이고 일부는 회사의 자체 제품입니다. 2009년부터 북극권에서 영업해 왔으며, 마을 한가운데 산타클로스 선물의 집(Santa’s Gift House)에 있습니다."
        ],
        "kortti": {
         "myy": "오로라 테마 선물, 장신구, 순록 뿔 공예품",
         "tekee": "대부분 다른 제작자의 제품",
         "matka": "마을 한가운데 산타클로스 선물의 집 안",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "같은 건물에 푸코 나이프와 쿡사, 가죽 제품, 먹거리 같은 전통적인 기념품도 두루 있습니다. 회사는 40년 동안 기념품을 만들어 왔다고 하지만, 선반에 있는 것이 모두 자체 제품은 아닙니다. 그 점이 중요하다면 누가 만들었는지 물어보세요. 두 가게가 이웃해 있어서 사기 전에 가격을 비교하기 쉽습니다."
        ],
        "kortti": {
         "myy": "기념품, 푸코 나이프, 쿡사 컵, 가죽 제품",
         "tekee": "일부는 자체 제품, 일부는 다른 제작자의 제품",
         "matka": "마을 한가운데 산타클로스 선물의 집 안",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "산타클로스를 만나고 바로 상점으로",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa’s Gift Shop",
        "kappaleet": [
         "아이와 함께 온 가족은 이곳을 자주 지나게 됩니다. 산타클로스를 만나는 것은 무료이고, 상점에서는 순록 Viti와 허스키 Sisu가 봉제 인형이 되어 기다립니다. 북극권 통과 증명서와 순록 털가죽, 축구팀 FC Santa Claus의 응원 용품도 살 수 있습니다. 같은 마당에 있는 더 큰 Christmas House Shop과 헷갈리지 마세요."
        ],
        "kortti": {
         "myy": "봉제 인형, 순록 털가죽, 북극권 통과 증명서",
         "tekee": "다른 제작자의 제품 판매",
         "matka": "산타클로스 마을, 버스 정류장 옆",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "포시오 도자기와 씨앗으로 가득한 천장",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "문에 들어서면 바로 고개를 들어 보세요. 매장 천장을 덮은 것은 도자기 씨앗 수백 개로 이루어진 Anu Pentik의 작품 Riding the Wind입니다. 식기는 포시오 공장에서 만드니, 머그잔은 라플란드에서 온 것입니다. 패브릭 제품과 인테리어 소품은 계절마다 바뀝니다. 주소는 Joulumaantie 1번지입니다."
        ],
        "kortti": {
         "myy": "포시오에서 만든 도자기, 그리고 패브릭 제품",
         "tekee": "자체 브랜드, 도자기는 포시오에서 제작",
         "matka": "산타클로스 마을",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "버스로 가는 길",
      "kappaleet": [
       "시내버스 8번과 공항버스는 Christmas House 옆에 섭니다. 공항버스는 기차역과 시내, 산타클로스 마을, 공항을 이으며 현금은 받지 않습니다. 차로 온다면 Christmas House 앞 무료 주차장을 이용할 수 있습니다. 시내 상점은 [로바니에미 쇼핑 페이지](/kr/rovaniemi/)에서 찾아보세요."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "산타클로스 집무실과 중앙우체국, 그 밖의 볼거리는 [산타클로스 마을 안내](https://laplandchristmas.com/kr/santa-village/)에 모아 두었습니다.",
     "ankkuri": "산타클로스 마을 안내",
     "osoite": "https://laplandchristmas.com/kr/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "산타클로스 마을에서 무료인 것은 무엇인가요?",
      "vastaus": "Christmas House에서 산타클로스를 만나는 것은 무료이고, 사진은 유료입니다. 북극권 경계선도 무료로 넘을 수 있지만 증명서는 돈을 내야 합니다."
     },
     {
      "id": "k2",
      "kysymys": "산타클로스 마을 어디에서 이름을 새긴 기념품을 살 수 있나요?",
      "vastaus": "Rovaniemi Souvenirs Shop은 순록 뿔에 이름을 새기고, 쿡사에는 나무를 태워 이름을 넣습니다. Marttiini는 푸코 칼날에 새겨 줍니다. 두 곳 모두 따로 돈을 받지 않습니다."
     },
     {
      "id": "k3",
      "kysymys": "로바니에미 시내에서 산타클로스 마을까지 어떻게 가나요?",
      "vastaus": "8번 버스나 공항버스를 타세요. 두 버스 모두 Christmas House 옆에 섭니다."
     }
    ]
   },
   "fr": {
    "title": "Village du Père Noël, les boutiques et quoi acheter",
    "kuvaus": "Quelles boutiques du Village du Père Noël gravent un nom gratuitement, qui fabrique ses produits et où trouver le certificat du cercle polaire.",
    "h1": "Les boutiques du Village du Père Noël",
    "johdanto": "Au Village du Père Noël, les mêmes rennes, couteaux et peluches reviennent de rayon en rayon. Mieux vaut savoir à l’avance quelles sont les deux boutiques qui gravent un nom et laquelle travaille elle-même le bois de renne. Voici six boutiques, avec une bonne raison d’entrer dans chacune, toutes sur la même petite promenade.",
    "osiot": [
     {
      "id": "nimi",
      "h2": "Un cadeau avec un nom dessus",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "Commencez ici si vous voulez un petit objet qui ne sort pas d’une usine. Dans un atelier de Rovaniemi, Markku Valkama fabrique des porte-clés, des bijoux et des décapsuleurs en bois de renne, et grave un nom à la main sans supplément. Sur une kuksa, le nom est pyrogravé dans le bois, gratuitement aussi. Dans la boutique en ligne, la plupart des petits objets coûtent environ 20 euros ou moins. La boutique est dans la cabane Roosevelt, à côté de la ligne du cercle polaire. Construite en 1950, c’est le plus ancien bâtiment du village."
        ],
        "kortti": {
         "myy": "Bijoux en bois de renne, porte-clés et kuksas",
         "tekee": "Fabrique ses objets en bois de renne",
         "matka": "Au Village du Père Noël, à côté de la ligne du cercle polaire",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini au cercle polaire",
        "kappaleet": [
         "Si votre liste compte quelqu’un qui pêche, chasse ou cuisine, passez chez Marttiini. Un nom est gravé gratuitement sur la lame à l’achat, et la boutique fait aussi les paquets cadeaux. Elle est près du bureau de poste principal du Père Noël. La marque a une autre boutique dans le centre de Rovaniemi, vous n’êtes donc pas obligé de choisir un couteau avec les doigts gelés."
        ],
        "kortti": {
         "myy": "Puukkos, leukus et couteaux de cuisine",
         "tekee": "Sa propre marque de couteaux, pas d’atelier en boutique",
         "matka": "Centre de Rovaniemi et Village du Père Noël",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "Deux boutiques dans la maison des cadeaux",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "Ici, le thème, ce sont les aurores boréales. On les retrouve dans toute la gamme, avec des bijoux, des objets en bois de renne et des poupées de Laponie. La plupart des articles viennent d’autres fabricants, une partie est de la maison. La boutique est au cercle polaire depuis 2009, dans la maison des cadeaux, au milieu du village."
        ],
        "kortti": {
         "myy": "Cadeaux sur le thème des aurores, bijoux et bois de renne",
         "tekee": "Surtout d’autres fabricants",
         "matka": "Dans la maison des cadeaux, au milieu du village",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "Le même bâtiment propose aussi toute la gamme classique, avec des couteaux, des kuksas, de la maroquinerie et des produits à manger. L’entreprise dit fabriquer des souvenirs depuis 40 ans, mais tout ce qui est en rayon n’est pas d’elle. Demandez qui l’a fait si cela compte pour vous. Les deux boutiques sont si proches que comparer les prix prend une minute."
        ],
        "kortti": {
         "myy": "Souvenirs, couteaux, kuksas et maroquinerie",
         "tekee": "En partie ses produits, en partie ceux d’autres fabricants",
         "matka": "Dans la maison des cadeaux, au milieu du village",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "Du Père Noël à la boutique",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa’s Gift Shop",
        "kappaleet": [
         "Les familles finissent souvent ici. Rencontrer le Père Noël est gratuit, et dans la boutique le renne Viti et le husky Sisu attendent en peluche. On y trouve aussi le certificat du cercle polaire, des peaux de renne et des articles du club de football local, le FC Santa Claus. Ne la confondez pas avec la Christmas House Shop, plus grande, dans la même cour."
        ],
        "kortti": {
         "myy": "Peluches, peaux et certificats du cercle polaire",
         "tekee": "Vend les produits d’autres fabricants",
         "matka": "Au Village du Père Noël, à côté de l’arrêt de bus",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "De la céramique de Posio sous un plafond de graines",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "Levez les yeux dès l’entrée. Le plafond est couvert par Riding the Wind, une œuvre d’Anu Pentik faite de centaines de graines en céramique. La vaisselle est fabriquée à l’usine de Posio, la tasse vient donc vraiment de Laponie. Les textiles et les objets pour la maison changent avec les saisons. L’adresse est Joulumaantie 1."
        ],
        "kortti": {
         "myy": "Céramique fabriquée à Posio et textiles",
         "tekee": "Sa propre marque, céramique fabriquée à Posio",
         "matka": "Au Village du Père Noël",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "Y aller en bus",
      "kappaleet": [
       "Le bus local 8 et le bus de l’aéroport s’arrêtent tous deux à côté de Christmas House. Le bus de l’aéroport relie la gare, le centre-ville, le village et l’aéroport, et il n’accepte pas les espèces. En voiture, le parking devant Christmas House est gratuit. Pour les boutiques en ville, voyez notre [page Rovaniemi](/fr/rovaniemi/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Le bureau du Père Noël, la poste principale et tout le reste sont présentés dans ce [guide du Village du Père Noël](https://laplandchristmas.com/fr/santa-village/).",
     "ankkuri": "guide du Village du Père Noël",
     "osoite": "https://laplandchristmas.com/fr/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Qu’est-ce qui est gratuit au Village du Père Noël ?",
      "vastaus": "Rencontrer le Père Noël à Christmas House est gratuit, mais la photo est payante. Franchir la ligne du cercle polaire est gratuit aussi, pas le certificat."
     },
     {
      "id": "k2",
      "kysymys": "Où faire graver un nom sur un souvenir ?",
      "vastaus": "Rovaniemi Souvenirs Shop grave le bois de renne et pyrograve les kuksas. Marttiini grave les lames de couteau. Aucun des deux ne fait payer ce service."
     },
     {
      "id": "k3",
      "kysymys": "Comment aller de Rovaniemi au Village du Père Noël ?",
      "vastaus": "Prenez le bus 8 ou le bus de l’aéroport. Les deux s’arrêtent à côté de Christmas House."
     }
    ]
   },
   "it": {
    "title": "Villaggio di Babbo Natale, i negozi e cosa comprare",
    "kuvaus": "Quali negozi del Villaggio di Babbo Natale incidono i nomi gratis, chi produce in proprio e dove si trova il certificato del Circolo Polare.",
    "h1": "I negozi del Villaggio di Babbo Natale",
    "johdanto": "Al Villaggio di Babbo Natale le stesse renne, gli stessi coltelli e gli stessi peluche tornano di scaffale in scaffale. Conviene sapere prima quali sono i due negozi che incidono i nomi e chi lavora il corno di renna in proprio. Ecco sei negozi con un buon motivo per entrare in ognuno, tutti lungo la stessa breve passeggiata.",
    "osiot": [
     {
      "id": "nimi",
      "h2": "Un regalo con il nome sopra",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "Cominci da qui se vuole qualcosa di piccolo che non esce da una fabbrica. In un laboratorio di Rovaniemi Markku Valkama fa portachiavi, gioielli e apribottiglie in corno di renna, e incide un nome a mano senza costi aggiuntivi. Sulla kuksa il nome è inciso a fuoco nel legno, sempre gratis. Nel negozio online la maggior parte dei piccoli oggetti costa circa 20 euro o meno. Il negozio è nella capanna Roosevelt, accanto alla linea del Circolo Polare. Costruita nel 1950, è l’edificio più vecchio del villaggio."
        ],
        "kortti": {
         "myy": "Gioielli in corno, portachiavi e kuksa",
         "tekee": "Fa da sé gli oggetti in corno",
         "matka": "Al Villaggio di Babbo Natale, accanto alla linea del Circolo Polare",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini al Circolo Polare",
        "kappaleet": [
         "Se nella Sua lista c’è qualcuno che pesca, caccia o cucina, passi da Marttiini. All’acquisto incidono gratis un nome sulla lama, e il negozio fa anche pacchi regalo. È vicino all’ufficio postale principale di Babbo Natale. Il marchio ha un altro negozio nel centro di Rovaniemi, quindi non è obbligatorio scegliere il coltello con le dita gelate."
        ],
        "kortti": {
         "myy": "Puukko, leuku e coltelli da cucina",
         "tekee": "Marchio proprio di coltelli, nessun laboratorio in negozio",
         "matka": "Centro di Rovaniemi e Villaggio di Babbo Natale",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "Due negozi nella casa dei regali",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "Qui il tema è l’aurora boreale. La si ritrova in tutto l’assortimento, insieme a gioielli, oggetti in corno e bambole della Lapponia. Quasi tutto è fatto da altri, una parte è dell’azienda. Il negozio è al Circolo Polare dal 2009 e si trova nella casa dei regali, in mezzo al villaggio."
        ],
        "kortti": {
         "myy": "Regali a tema aurora, gioielli e oggetti in corno",
         "tekee": "Per lo più lavori di altri",
         "matka": "Nella casa dei regali, in mezzo al villaggio",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "Nello stesso edificio trova anche tutta la gamma classica, con coltelli, kuksa, articoli in pelle e cose da mangiare. L’azienda dice di fare souvenir da 40 anni, ma non tutto quello che c’è sugli scaffali è suo. Se per Lei è importante, chieda chi l’ha fatto. I due negozi sono così vicini che confrontare i prezzi richiede un minuto."
        ],
        "kortti": {
         "myy": "Souvenir, coltelli, kuksa e articoli in pelle",
         "tekee": "In parte prodotti propri, in parte di altri",
         "matka": "Nella casa dei regali, in mezzo al villaggio",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "Da Babbo Natale dritti in negozio",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa’s Gift Shop",
        "kappaleet": [
         "Le famiglie finiscono spesso qui. Incontrare Babbo Natale è gratis, e in negozio aspettano i peluche della renna Viti e dell’husky Sisu. Ci sono anche il certificato del Circolo Polare, le pelli di renna e gli articoli della squadra di calcio locale, l’FC Santa Claus. Non lo confonda con il più grande Christmas House Shop, nello stesso cortile."
        ],
        "kortti": {
         "myy": "Peluche, pelli e certificati del Circolo Polare",
         "tekee": "Vende prodotti di altri",
         "matka": "Al Villaggio di Babbo Natale, accanto alla fermata dell’autobus",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "Ceramica di Posio sotto un soffitto di semi",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "Alzi gli occhi appena entra. Il soffitto è coperto da Riding the Wind, un’opera di Anu Pentik fatta di centinaia di semi di ceramica. Le stoviglie nascono nella fabbrica di Posio, quindi la tazza viene davvero dalla Lapponia. Tessili e oggetti per la casa cambiano con la stagione. L’indirizzo è Joulumaantie 1."
        ],
        "kortti": {
         "myy": "Ceramica fatta a Posio e tessili",
         "tekee": "Marchio proprio, ceramica fatta a Posio",
         "matka": "Al Villaggio di Babbo Natale",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "Come arrivare in autobus",
      "kappaleet": [
       "L’autobus locale 8 e quello dell’aeroporto fermano entrambi accanto a Christmas House. Quello dell’aeroporto collega la stazione, il centro, il villaggio e l’aeroporto, e non accetta contanti. Se arriva in auto, davanti a Christmas House il parcheggio è gratuito. Per i negozi in città c’è la nostra [pagina su Rovaniemi](/it/rovaniemi/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "L’ufficio di Babbo Natale, la posta principale e tutto il resto sono in questa [guida al Villaggio di Babbo Natale](https://laplandchristmas.com/it/santa-village/).",
     "ankkuri": "guida al Villaggio di Babbo Natale",
     "osoite": "https://laplandchristmas.com/it/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Che cosa è gratis al Villaggio di Babbo Natale?",
      "vastaus": "Incontrare Babbo Natale a Christmas House è gratis, la foto invece si paga. Anche attraversare la linea del Circolo Polare è gratis, il certificato no."
     },
     {
      "id": "k2",
      "kysymys": "Dove far incidere un nome su un souvenir?",
      "vastaus": "Rovaniemi Souvenirs Shop incide il corno e marchia a fuoco i nomi sulle kuksa. Marttiini incide le lame dei coltelli. Nessuno dei due lo fa pagare."
     },
     {
      "id": "k3",
      "kysymys": "Come si arriva da Rovaniemi al Villaggio di Babbo Natale?",
      "vastaus": "Prenda l’autobus 8 o quello dell’aeroporto. Entrambi fermano accanto a Christmas House."
     }
    ]
   },
   "nl": {
    "title": "Winkels in het Kerstmandorp en wat u er kunt kopen",
    "kuvaus": "Welke winkels in het Kerstmandorp graveren gratis een naam, wie maakt zelf en waar krijgt u een poolcirkelcertificaat? Zes winkels en hoe u er komt.",
    "h1": "De winkels in het Kerstmandorp",
    "johdanto": "In de winkels van het Kerstmandorp ziet u steeds weer dezelfde rendieren, messen en knuffels. Daarom is het handig om vooraf te weten welke twee winkels een naam graveren en wie de producten van gewei zelf maakt. Bij elk van de zes winkels is er één goede reden om binnen te lopen, en ze passen allemaal in dezelfde wandeling.",
    "osiot": [
     {
      "id": "nimi",
      "h2": "Haal een cadeau met een naam erop",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "Begin hier als u een klein cadeau zoekt dat niet uit een fabriek komt. Markku Valkama maakt in de eigen werkplaats in Rovaniemi sleutelhangers, sieraden en flesopeners van rendiergewei en graveert er met de hand een naam in, zonder meerprijs. In een kuksa, een houten beker, wordt de naam gebrand, ook gratis. De meeste kleine artikelen kosten in de webwinkel hooguit zo’n 20 euro. De winkel zit in het Roosevelthuisje naast de poolcirkellijn. Dat huisje stamt uit 1950 en is het oudste gebouw van het dorp."
        ],
        "kortti": {
         "myy": "Sieraden van gewei, sleutelhangers en kuksa’s",
         "tekee": "Maakt de producten van gewei zelf",
         "matka": "In het Kerstmandorp, naast de poolcirkellijn",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini op de poolcirkel",
        "kappaleet": [
         "Loop naar Marttiini als het cadeau voor iemand is die vist, jaagt of kookt. Bij aankoop wordt er gratis een naam in het lemmet gegraveerd, en de winkel pakt cadeaus in. Marttiini zit dicht bij het hoofdpostkantoor van de Kerstman. Het merk heeft nog een winkel in het centrum van Rovaniemi, dus u hoeft uw puukko, een Fins mes, niet met koude vingers te kiezen."
        ],
        "kortti": {
         "myy": "Puukko’s, leuku’s en keukenmessen",
         "tekee": "Eigen messenmerk, geen werkplaats in de winkel",
         "matka": "In het centrum van Rovaniemi en in het Kerstmandorp",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "Twee winkels in het Cadeauhuis",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "Het noorderlicht is het thema van deze winkel. U ziet het op het ene product na het andere, naast sieraden, producten van gewei en Laplandse poppen. Het meeste is door anderen gemaakt, een deel is van het bedrijf zelf. De winkel zit sinds 2009 op de poolcirkel, in het Cadeauhuis van de Kerstman midden in het dorp."
        ],
        "kortti": {
         "myy": "Noorderlichtcadeaus, sieraden en producten van gewei",
         "tekee": "Vooral werk van anderen",
         "matka": "In het Cadeauhuis van de Kerstman, midden in het dorp",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "In hetzelfde huis vindt u ook het hele traditionele assortiment, met messen, kuksa’s, leerwerk en lekkers. Het bedrijf zegt al 40 jaar souvenirs te maken, maar niet alles in de schappen is eigen werk. Vraag dus wie iets heeft gemaakt als dat voor u belangrijk is. Omdat de winkels buren zijn, vergelijkt u de prijzen makkelijk voordat u koopt."
        ],
        "kortti": {
         "myy": "Souvenirs, messen, kuksa’s en leerwerk",
         "tekee": "Deels eigen producten, deels van anderen",
         "matka": "In het Cadeauhuis van de Kerstman, midden in het dorp",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "Van de Kerstman zo de winkel in",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa’s Gift Shop",
        "kappaleet": [
         "Gezinnen met kinderen komen vaak hier terecht. De Kerstman ontmoeten is gratis, en in de winkel wachten rendier Viti en husky Sisu als knuffel. U vindt hier ook het poolcirkelcertificaat, rendierhuiden en fanartikelen van voetbalclub FC Santa Claus. Verwar deze winkel niet met de grotere Christmas House Shop op hetzelfde terrein."
        ],
        "kortti": {
         "myy": "Knuffels, rendierhuiden en poolcirkelcertificaten",
         "tekee": "Verkoopt producten van anderen",
         "matka": "In het Kerstmandorp, naast de bushalte",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "Keramiek uit Posio onder een plafond vol zaden",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "Kijk meteen bij de deur omhoog. Het plafond van de winkel is bedekt met Riding the Wind, een werk van Anu Pentik met honderden keramische zaden. Het servies wordt gemaakt in de fabriek in Posio, dus de mok komt uit Lapland. Textiel en woonaccessoires wisselen met het seizoen. Het adres is Joulumaantie 1."
        ],
        "kortti": {
         "myy": "Keramiek uit de fabriek in Posio, en textiel",
         "tekee": "Eigen merk, keramiek gemaakt in Posio",
         "matka": "In het Kerstmandorp",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "Met de bus ernaartoe",
      "kappaleet": [
       "Stadsbus 8 en de luchthavenbus stoppen naast Christmas House. De luchthavenbus verbindt het treinstation, het centrum, het Kerstmandorp en het vliegveld, en contant betalen kan er niet. Met de auto parkeert u gratis voor Christmas House. De winkels in het centrum vindt u op onze [pagina over Rovaniemi](/nl/rovaniemi/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Het kantoor van de Kerstman, het hoofdpostkantoor en de andere bezienswaardigheden staan in deze [gids voor het Kerstmandorp](https://laplandchristmas.com/nl/santa-village/).",
     "ankkuri": "gids voor het Kerstmandorp",
     "osoite": "https://laplandchristmas.com/nl/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Wat is gratis in het Kerstmandorp?",
      "vastaus": "De Kerstman ontmoeten in Christmas House is gratis, maar de foto kost geld. Over de poolcirkellijn stappen is ook gratis, maar voor het certificaat betaalt u."
     },
     {
      "id": "k2",
      "kysymys": "Waar in het Kerstmandorp koop ik een souvenir met een naam erin?",
      "vastaus": "Rovaniemi Souvenirs Shop graveert in rendiergewei en brandt de naam in een kuksa. Marttiini graveert in het lemmet van een puukko. Geen van beide rekent er iets voor."
     },
     {
      "id": "k3",
      "kysymys": "Hoe kom ik vanuit het centrum van Rovaniemi in het Kerstmandorp?",
      "vastaus": "Met bus 8 of met de luchthavenbus. Beide stoppen naast Christmas House."
     }
    ]
   },
   "sv": {
    "title": "Butikerna i Santa Claus Village och vad du ska köpa där",
    "kuvaus": "Vilka butiker i Santa Claus Village som graverar namn gratis, vem som tillverkar själv och var du får ett polcirkelcertifikat. Sex butiker och vägen dit.",
    "h1": "Butikerna i Santa Claus Village",
    "johdanto": "På hyllorna i Santa Claus Village återkommer samma renar, knivar och gosedjur. Därför är det bra att veta i förväg vilka två butiker som graverar namn och var hornslöjden är säljarens egen. Här är sex butiker med varsitt gott skäl att titta in, och alla ryms på samma promenad.",
    "osiot": [
     {
      "id": "nimi",
      "h2": "Hämta en present med namn på",
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop",
        "kappaleet": [
         "Börja här om du letar efter en liten present som inte är fabriksgjord. Markku Valkama gör nyckelringar, smycken och flasköppnare av renhorn i sin egen verkstad i Rovaniemi och graverar in namn för hand utan extra kostnad. På en kuksa, en kåsa i trä, bränns namnet in, också det gratis. De flesta småsaker kostar högst omkring 20 euro i webbutiken. Butiken ligger i Rooseveltstugan intill polcirkelns linje. Stugan är från 1950 och är byns äldsta byggnad."
        ],
        "kortti": {
         "myy": "Smycken av renhorn, nyckelringar och kuksor",
         "tekee": "Tillverkar sin egen hornslöjd",
         "matka": "I Santa Claus Village, intill polcirkelns linje",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "marttiini",
        "h3": "Marttiini vid polcirkeln",
        "kappaleet": [
         "Är presenten till någon som fiskar, jagar eller lagar mat går du till Marttiini. Namnet graveras på bladet gratis när du köper, och butiken slår in presenter. Den ligger nära jultomtens huvudpostkontor. Märket har en butik till i centrala Rovaniemi, så du behöver inte välja kniv med frusna fingrar."
        ],
        "kortti": {
         "myy": "Puukko-, leuku- och köksknivar",
         "tekee": "Eget knivmärke, ingen verkstad i butiken",
         "matka": "I centrala Rovaniemi och i Santa Claus Village",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lahjatalo",
      "h2": "Två butiker delar på presenthuset",
      "paikat": [
       {
        "id": "piece-of-lapland",
        "h3": "Piece of Lapland",
        "kappaleet": [
         "Norrskenet är temat här. Det återkommer på produkt efter produkt, och intill finns smycken, hornslöjd och Lapplandsdockor. Det mesta är tillverkat av andra, en del är företagets egna produkter. Butiken har funnits vid polcirkeln sedan 2009 och ligger i Jultomtens presenthus mitt i byn."
        ],
        "kortti": {
         "myy": "Presenter med norrskenstema, smycken och hornslöjd",
         "tekee": "Mest av andra tillverkare",
         "matka": "I Jultomtens presenthus, mitt i byn",
         "linkki": "https://pieceoflapland.fi",
         "aukiolo_linkki": "https://pieceoflapland.fi/contact-piece-of-lapland/"
        }
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop",
        "kappaleet": [
         "I samma hus finns också hela det traditionella utbudet, med knivar, kuksor, lädervaror och godsaker. Företaget uppger att det har tillverkat souvenirer i 40 år, men allt på hyllorna är inte dess eget. Fråga alltså vem som har gjort saken om det är viktigt för dig. Eftersom butikerna är grannar är det lätt att jämföra priserna innan du köper."
        ],
        "kortti": {
         "myy": "Souvenirer, knivar, kuksor och lädervaror",
         "tekee": "Delvis egna, delvis andras produkter",
         "matka": "I Jultomtens presenthus, mitt i byn",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     },
     {
      "id": "pukki",
      "h2": "Från jultomten rakt in i butiken",
      "paikat": [
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa’s Gift Shop",
        "kappaleet": [
         "Barnfamiljer hamnar ofta här. Att träffa jultomten är gratis, och i butiken väntar renen Viti och huskyn Sisu som gosedjur. Här finns också polcirkelcertifikat, renskinn och supporterprylar från fotbollsklubben FC Santa Claus. Blanda inte ihop butiken med den större Christmas House Shop på samma gård."
        ],
        "kortti": {
         "myy": "Gosedjur, renskinn och polcirkelcertifikat",
         "tekee": "Säljer andra tillverkares produkter",
         "matka": "I Santa Claus Village, vid busshållplatsen",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       }
      ]
     },
     {
      "id": "keramiikka",
      "h2": "Keramik från Posio och ett tak fullt av frön",
      "paikat": [
       {
        "id": "pentik-napapiiri",
        "h3": "Pentik Arctic Circle",
        "kappaleet": [
         "Titta upp redan i dörren. Taket täcks av Anu Pentiks verk Riding the Wind, med hundratals frön i keramik. Serviserna tillverkas i fabriken i Posio, så muggen kommer från Lappland. Textilier och inredning växlar med årstiderna. Adressen är Joulumaantie 1."
        ],
        "kortti": {
         "myy": "Keramik tillverkad i Posio och textilier",
         "tekee": "Eget märke, keramiken tillverkas i Posio",
         "matka": "I Santa Claus Village",
         "linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri",
         "aukiolo_linkki": "https://www.pentik.com/pages/rovaniemi-napapiiri"
        }
       }
      ]
     },
     {
      "id": "perille",
      "h2": "Ta bussen hit",
      "kappaleet": [
       "Lokalbuss 8 och flygbussen stannar båda intill Christmas House. Flygbussen går mellan järnvägsstationen, centrum, Santa Claus Village och flygplatsen, och ombord kan du inte betala kontant. Kommer du med egen bil finns det gratis parkering framför Christmas House. Butikerna i centrum hittar du på [shoppingsidan för Rovaniemi](/sv/rovaniemi/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Jultomtens kontor, huvudpostkontoret och de andra besöksmålen finns samlade i [guiden till Santa Claus Village](https://laplandchristmas.com/sv/santa-village/).",
     "ankkuri": "guiden till Santa Claus Village",
     "osoite": "https://laplandchristmas.com/sv/santa-village/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Vad är gratis i Santa Claus Village?",
      "vastaus": "Det är gratis att träffa jultomten i Christmas House, men fotot kostar. Det kostar inget att gå över polcirkelns linje, men certifikatet får du betala för."
     },
     {
      "id": "k2",
      "kysymys": "Var i Santa Claus Village får jag namn på en present?",
      "vastaus": "Rovaniemi Souvenirs Shop graverar i renhorn och bränner in namnet i kuksor. Marttiini graverar på knivblad. Ingen av dem tar betalt för det."
     },
     {
      "id": "k3",
      "kysymys": "Hur tar jag mig till Santa Claus Village från Rovaniemi?",
      "vastaus": "Med buss 8 eller flygbussen. Båda stannar intill Christmas House."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/pajakyla.jpg",
   "mob": "/images/store/pajakyla-390.jpg",
   "alt": {
    "en": "The lit main building of Santa Claus Village behind snowy spruces.",
    "fi": "Joulupukin Pajakylän valaistu päärakennus lumisten kuusien takana.",
    "de": "Das beleuchtete Hauptgebäude des Weihnachtsmanndorfs hinter verschneiten Fichten.",
    "ja": "雪をかぶったトウヒの向こうに明かりがともる、サンタクロース村の中心の建物。",
    "es": "El edificio principal del Pueblo de Papá Noel, iluminado, detrás de unos abetos nevados.",
    "pt-BR": "O prédio principal iluminado da Vila do Papai Noel, atrás de abetos cobertos de neve.",
    "zh-CN": "白雪覆盖的云杉后面，圣诞老人村主楼亮着灯。",
    "ko": "눈 덮인 가문비나무 뒤로 불을 밝힌 산타클로스 마을의 본관 건물.",
    "fr": "Le bâtiment principal du Village du Père Noël, illuminé derrière des sapins enneigés.",
    "it": "L’edificio principale del Villaggio di Babbo Natale, illuminato dietro gli abeti innevati.",
    "nl": "Het verlichte hoofdgebouw van het Kerstmandorp achter besneeuwde sparren.",
    "sv": "Den upplysta huvudbyggnaden i Santa Claus Village bakom snötäckta granar."
   },
   "caption": {
    "en": "The lit main building of Santa Claus Village behind snowy spruces.",
    "fi": "Joulupukin Pajakylän valaistu päärakennus lumisten kuusien takana.",
    "de": "Das beleuchtete Hauptgebäude des Weihnachtsmanndorfs hinter verschneiten Fichten.",
    "ja": "雪をかぶったトウヒの向こうに明かりがともる、サンタクロース村の中心の建物。",
    "es": "El edificio principal del Pueblo de Papá Noel, iluminado, detrás de unos abetos nevados.",
    "pt-BR": "O prédio principal iluminado da Vila do Papai Noel, atrás de abetos cobertos de neve.",
    "zh-CN": "白雪覆盖的云杉后面，圣诞老人村主楼亮着灯。",
    "ko": "눈 덮인 가문비나무 뒤로 불을 밝힌 산타클로스 마을의 본관 건물.",
    "fr": "Le bâtiment principal du Village du Père Noël, illuminé derrière des sapins enneigés.",
    "it": "L’edificio principale del Villaggio di Babbo Natale, illuminato dietro gli abeti innevati.",
    "nl": "Het verlichte hoofdgebouw van het Kerstmandorp achter besneeuwde sparren.",
    "sv": "Den upplysta huvudbyggnaden i Santa Claus Village bakom snötäckta granar."
   },
   "tekija": "Floppyjb",
   "lisenssi": "CC BY-SA 4.0",
   "lahde": "https://commons.wikimedia.org/wiki/File:Santa_Claus_Village.jpg",
   "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "inline": [],
  "cardImgs": {
   "kortti-marttiini.jpg": {
    "src": "/images/kortit/kortti-marttiini-1000.webp",
    "alt": {
     "en": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fi": "Marttiinin puukko ja fileointiveitsi tuppineen.",
     "de": "Ein Puukko und ein Filetiermesser von Marttiini mit ihren Scheiden.",
     "ja": "A Marttiini puukko and a filleting knife with their sheaths.",
     "es": "A Marttiini puukko and a filleting knife with their sheaths.",
     "pt-BR": "A Marttiini puukko and a filleting knife with their sheaths.",
     "zh-CN": "A Marttiini puukko and a filleting knife with their sheaths.",
     "ko": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fr": "Un puukko et un couteau à fileter de Marttiini, avec leurs étuis.",
     "it": "Un puukko e un coltello per sfilettare di Marttiini, con i foderi.",
     "nl": "A Marttiini puukko and a filleting knife with their sheaths.",
     "sv": "A Marttiini puukko and a filleting knife with their sheaths."
    },
    "caption": {
     "en": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fi": "Marttiinin puukko ja fileointiveitsi tuppineen.",
     "de": "Ein Puukko und ein Filetiermesser von Marttiini mit ihren Scheiden.",
     "ja": "A Marttiini puukko and a filleting knife with their sheaths.",
     "es": "A Marttiini puukko and a filleting knife with their sheaths.",
     "pt-BR": "A Marttiini puukko and a filleting knife with their sheaths.",
     "zh-CN": "A Marttiini puukko and a filleting knife with their sheaths.",
     "ko": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fr": "Un puukko et un couteau à fileter de Marttiini, avec leurs étuis.",
     "it": "Un puukko e un coltello per sfilettare di Marttiini, con i foderi.",
     "nl": "A Marttiini puukko and a filleting knife with their sheaths.",
     "sv": "A Marttiini puukko and a filleting knife with their sheaths."
    },
    "tekija": "Kuroczynski",
    "lisenssi": "CC BY-SA 4.0",
    "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/4.0/",
    "lahde": "https://commons.wikimedia.org/wiki/File:„IMG_5221%22_Puukko_and_fish_filleting_knife_with_sheath_by_J._Marttiini.jpg"
   }
  }
 },
 "levi": {
  "key": "levi",
  "slug": "levi",
  "path": "/levi/",
  "langs": {
   "en": {
    "title": "Shops in Levi for souvenirs, clothes and groceries",
    "kuvaus": "Where in Levi to find a warm coat, an engraved gift, groceries for the cabin and a place to leave your bags on the last day. Five shops in the village.",
    "h1": "Levi shops, from arrival to the last day",
    "johdanto": "The shops in Levi are within walking distance of each other, so you do not need to set aside a day. We list them in the order you are likely to need them, a coat and food first, then clothes for the evening and gifts at the end. Levi has few craft shops, and we say plainly where the maker is known.",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "Arrival day, when the cold wins",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "Most people find out on the first evening that their coat is too thin. Lumi Shop sells down jackets and bedding by the Finnish brand Joutsen, with gifts and souvenirs on the side. It is on Levintie, between the Design Hotel Levi reception and Classic Pizza."
        ],
        "kortti": {
         "myy": "Joutsen down jackets and souvenirs",
         "tekee": "Sells other brands",
         "matka": "Next to Design Hotel Levi",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "Groceries and Alko",
        "kappaleet": [
         "Stock the cabin at K-Supermarket LeviMarket or S-market, both in the centre. Alko, the state-run shop for wine and spirits, is in the same building as S-market on Leviraitti. Bring your ID. The Levi Alko checks everyone who looks under 30, including every member of a group."
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "Something other than ski trousers",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "Fabe comes to the rescue when dinner calls for something smarter than a base layer. It is an ordinary clothes shop for women and men, for evenings out and everyday wear, and it does not pretend to sell souvenirs. You will find it at Hiihtäjänkuja 10."
        ],
        "kortti": {
         "myy": "Clothes for evenings out and everyday wear",
         "tekee": "Sells other brands",
         "matka": "Central Levi",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko, Aarikka, Pentik and Shepherd in one shop, along with home textiles and clothes. Lisbet comes from Ylitornio, where it has a second shop. For a Finnish design gift, this is the easiest stop in Levi. The address is Keskuskuja 2 B."
        ],
        "kortti": {
         "myy": "Marimekko, Aarikka, Pentik and home textiles",
         "tekee": "Sells other brands",
         "matka": "Central Levi",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "Last day, gifts and luggage",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "If you buy one souvenir in Levi, buy it here. Wood Jewel makes its knives, kuksa cups and antler items in its own workshop in Kolari, and engraves a name on a knife blade for free. The materials are Finnish curly birch, dyed laminated birch and reindeer antler. The cheapest items cost less than five euros. The shop also sells silver jewellery, hides and sauna textiles from other makers, so ask if you want one of their own pieces. It is on the pedestrian street at Torikuja 4 B."
        ],
        "kortti": {
         "myy": "Knives, kuksa cups and antler items",
         "tekee": "Made in its own workshop in Kolari",
         "matka": "On the pedestrian street in central Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "Santa’s Post Office and Shop",
        "kappaleet": [
         "Write a card here and it gets Santa’s special postmark and goes into a red magic letterbox. The shop has Christmas things, souvenirs and local handicrafts all year. The most practical reason to stop is the luggage storage, for the day when you check out in the morning and fly at night. The address is Leviraitti 26."
        ],
        "kortti": {
         "myy": "Postcards, Christmas items and souvenirs",
         "tekee": "Sells other makers’ work",
         "matka": "Central Levi",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Once you are packed, the [Levi transport guide](https://laplandtransport.com/city/levi/) has the buses to Kittilä airport and to the train in Kolari.",
     "ankkuri": "Levi transport guide",
     "osoite": "https://laplandtransport.com/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Is there a supermarket in Levi?",
      "vastaus": "Yes, K-Supermarket LeviMarket and S-market are both in the centre. Opening hours are on the [Levi tourism website](https://www.levi.fi/en/info/openinghours/shops/)."
     },
     {
      "id": "k2",
      "kysymys": "Are there souvenir shops in Levi?",
      "vastaus": "Yes. Wood Jewel sells knives, kuksa cups and antler items from its own workshop in Kolari. Santa’s Post Office stocks work by local makers."
     },
     {
      "id": "k3",
      "kysymys": "Where can I leave my luggage on the last day?",
      "vastaus": "Santa’s Post Office on Leviraitti has luggage storage. Ask the shop for the price and hours."
     }
    ]
   },
   "fi": {
    "title": "Levin kaupat, tuliaiset ja ruokaostokset",
    "kuvaus": "Mistä Leviltä saa lämpimän takin, tuliaisen nimikaiverruksella, ruokaa mökille ja säilytyspaikan laukuille lähtöpäivänä. Viisi liikettä keskustasta.",
    "h1": "Levin kaupat loman alusta lähtöpäivään",
    "johdanto": "Levin liikkeet ovat kävelymatkan päässä toisistaan, joten ostoksille ei tarvitse varata päivää. Tässä ne ovat siinä järjestyksessä kuin lomalla niitä tarvitsee, ensin puuttuva takki ja ruoka, sitten illan vaatteet ja lopuksi tuliaiset. Käsityöliikkeitä Levillä on vähän, ja kerromme suoraan, missä niistä tekijä on tiedossa.",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "Saapumispäivänä kylmä yllättää",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "Oma takki osoittautuu ohueksi yleensä ensimmäisenä iltana. Lumi Shop myy suomalaisen Joutsenin untuvatakkeja ja vuodevaatteita, ja samalla hyllystä löytyy lahjoja ja matkamuistoja. Se on Levintiellä Design Hotel Levin vastaanoton ja Classic Pizzan välissä."
        ],
        "kortti": {
         "myy": "Joutsenin untuvatakkeja ja matkamuistoja",
         "tekee": "Myy muiden merkkejä",
         "matka": "Design Hotel Levin vieressä",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "Ruokakaupat ja Alko",
        "kappaleet": [
         "Mökin jääkaappi täyttyy K-Supermarket LeviMarketissa tai S-marketissa, jotka ovat molemmat keskustassa. Alko on S-marketin kanssa samassa talossa Leviraitilla. Ota henkilötodistus mukaan, sillä Levin Alkossa ikä tarkistetaan kaikilta alle 30-vuotiailta näyttäviltä, myös koko seurueelta."
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "Muutakin kuin toppahousut",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "Kun illallinen kaipaa siistimpää paitaa kuin kerrasto, Fabe pelastaa. Se on tavallinen vaatekauppa naisille ja miehille, juhlaan ja arkeen, eikä yritäkään olla tuliaisliike. Löydät sen osoitteesta Hiihtäjänkuja 10."
        ],
        "kortti": {
         "myy": "Vaatteita juhlaan ja arkeen",
         "tekee": "Myy muiden merkkejä",
         "matka": "Levin keskustassa",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko, Aarikka, Pentik ja Shepherd samassa liikkeessä, ja lisäksi kodin tekstiilejä ja vaatteita. Lisbet tulee Ylitorniolta, jossa sillä on toinen kauppa. Tämä on Levin helpoin paikka ostaa suomalaista designia lahjaksi. Osoite on Keskuskuja 2 B."
        ],
        "kortti": {
         "myy": "Marimekkoa, Aarikkaa, Pentikiä ja kodin tekstiilejä",
         "tekee": "Myy muiden merkkejä",
         "matka": "Levin keskustassa",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "Viimeisenä päivänä tuliaiset ja laukut",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "Jos ostat Leviltä yhden tuliaisen, osta se täältä. Wood Jewelin puukot, kuksat ja poronsarviesineet tehdään yrityksen omalla verstaalla Kolarissa, ja puukon terään saa nimen ilmaiseksi. Raaka-aineet ovat suomalaista visakoivua, värjättyä viilukoivua ja poronsarvea. Halvimmat tuotteet maksavat alle viisi euroa. Myynnissä on myös muiden tekemiä hopeakoruja, taljoja ja saunatekstiilejä, joten kysy, jos haluat juuri heidän omaansa. Liike on kävelykadulla osoitteessa Torikuja 4 B."
        ],
        "kortti": {
         "myy": "Puukkoja, kuksia ja poronsarvitöitä",
         "tekee": "Tekee itse Kolarin verstaalla",
         "matka": "Levin keskustan kävelykadulla",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "Joulupukin Postikonttori ja Puoti",
        "kappaleet": [
         "Kirjoita kortti täällä, niin se saa Joulupukin erikoisleiman ja lähtee punaisesta taikapostilaatikosta. Puodissa on joulutavaraa, matkamuistoja ja paikallisia käsitöitä ympäri vuoden. Käytännöllisin syy poiketa on matkatavarasäilytys, kun huone pitää luovuttaa aamulla ja lento lähtee illalla. Osoite on Leviraitti 26."
        ],
        "kortti": {
         "myy": "Postikortteja, joulutuotteita ja matkamuistoja",
         "tekee": "Myy muiden töitä",
         "matka": "Levin keskustassa",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Kun ostokset on pakattu, bussit Kittilän kentälle ja Kolarin junalle löytyvät [Levin liikenneoppaasta](https://laplandtransport.com/fi/city/levi/).",
     "ankkuri": "Levin liikenneoppaasta",
     "osoite": "https://laplandtransport.com/fi/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Onko Levillä ruokakauppa?",
      "vastaus": "On, keskustassa on K-Supermarket LeviMarket ja S-market. Molempien ajat näet [Levin matkailusivulta](https://www.levi.fi/info/aukioloajat/kaupat/)."
     },
     {
      "id": "k2",
      "kysymys": "Saako Leviltä käsintehtyjä tuliaisia?",
      "vastaus": "Saa. Wood Jewel tekee puukkonsa, kuksansa ja sarvityönsä itse Kolarissa ja myy ne Levin keskustassa. Joulupukin Postikonttorissa on lisäksi paikallisten tekijöiden töitä."
     },
     {
      "id": "k3",
      "kysymys": "Minne laukut voi jättää lähtöpäivänä?",
      "vastaus": "Joulupukin Postikonttorissa Leviraitilla on matkatavarasäilytys. Tarkista hinta ja aukiolo liikkeestä."
     }
    ]
   },
   "de": {
    "title": "Shops in Levi für Souvenirs, Kleidung und Lebensmittel",
    "kuvaus": "Wo Sie in Levi eine warme Jacke, ein graviertes Geschenk, Lebensmittel für die Hütte und einen Platz für das Gepäck am letzten Tag finden.",
    "h1": "Einkaufen in Levi, vom ersten bis zum letzten Tag",
    "johdanto": "Die Geschäfte in Levi liegen in Gehweite voneinander, einen ganzen Tag brauchen Sie also nicht. Wir nennen sie in der Reihenfolge, in der man sie meist braucht. Zuerst Jacke und Essen, dann Kleidung für den Abend und am Ende die Geschenke. Handwerksläden gibt es in Levi wenige, und wir sagen offen, wo man weiß, wer etwas gemacht hat.",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "Der Anreisetag, wenn die Kälte gewinnt",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "Dass die Jacke zu dünn ist, merken die meisten am ersten Abend. Der Lumi Shop verkauft Daunenjacken und Bettwaren der finnischen Marke Joutsen, dazu Geschenke und Souvenirs. Er liegt an der Levintie zwischen der Rezeption des Design Hotel Levi und Classic Pizza."
        ],
        "kortti": {
         "myy": "Daunenjacken von Joutsen und Souvenirs",
         "tekee": "Verkauft andere Marken",
         "matka": "Neben dem Design Hotel Levi",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "Lebensmittel und Alko",
        "kappaleet": [
         "Für die Hütte kaufen Sie bei K-Supermarket LeviMarket oder S-market ein, beide im Zentrum. Alko, das staatliche Geschäft für Wein und Spirituosen, ist im selben Gebäude wie S-market an der Leviraitti. Nehmen Sie einen Ausweis mit. Alko in Levi kontrolliert alle, die jünger als 30 aussehen, und in Gruppen jede Person."
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "Etwas anderes als die Skihose",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "Fabe ist die Rettung, wenn das Abendessen mehr verlangt als Skiunterwäsche. Es ist ein ganz normales Modegeschäft für Damen und Herren, für den Abend und den Alltag, und gibt sich nicht als Souvenirladen aus. Sie finden es in der Hiihtäjänkuja 10."
        ],
        "kortti": {
         "myy": "Kleidung für Abend und Alltag",
         "tekee": "Verkauft andere Marken",
         "matka": "Im Zentrum von Levi",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko, Aarikka, Pentik und Shepherd in einem Laden, dazu Heimtextilien und Kleidung. Lisbet kommt aus Ylitornio, wo es ein zweites Geschäft gibt. Für ein finnisches Designgeschenk ist das die einfachste Adresse in Levi. Sie lautet Keskuskuja 2 B."
        ],
        "kortti": {
         "myy": "Marimekko, Aarikka, Pentik und Heimtextilien",
         "tekee": "Verkauft andere Marken",
         "matka": "Im Zentrum von Levi",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "Der letzte Tag, Geschenke und Gepäck",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "Wenn Sie in Levi nur ein Souvenir kaufen, dann hier. Wood Jewel fertigt Messer, Kuksas und Geweihprodukte in der eigenen Werkstatt in Kolari und graviert kostenlos einen Namen in die Messerklinge. Verarbeitet werden finnische Maserbirke, gefärbtes Schichtholz aus Birke und Rentiergeweih. Die günstigsten Stücke kosten weniger als fünf Euro. Im Laden gibt es auch Silberschmuck, Felle und Saunatextilien von anderen Herstellern, fragen Sie also nach, wenn Sie ein eigenes Stück des Hauses möchten. Der Laden liegt in der Fußgängerzone, Torikuja 4 B."
        ],
        "kortti": {
         "myy": "Messer, Kuksas und Geweihprodukte",
         "tekee": "Fertigt in der eigenen Werkstatt in Kolari",
         "matka": "In der Fußgängerzone im Zentrum von Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "Santas Postamt und Shop",
        "kappaleet": [
         "Schreiben Sie hier eine Karte, dann bekommt sie den Sonderstempel des Weihnachtsmanns und kommt in den roten Zauberbriefkasten. Weihnachtliches, Souvenirs und Handwerk aus der Region gibt es das ganze Jahr. Der praktischste Grund für einen Halt ist die Gepäckaufbewahrung, wenn Sie morgens auschecken und erst abends fliegen. Die Adresse ist Leviraitti 26."
        ],
        "kortti": {
         "myy": "Postkarten, Weihnachtsartikel und Souvenirs",
         "tekee": "Verkauft Arbeiten anderer Hersteller",
         "matka": "Im Zentrum von Levi",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Ist alles gepackt, finden Sie im [Verkehrsratgeber für Levi](https://laplandtransport.com/de/city/levi/) die Busse zum Flughafen Kittilä und zum Zug in Kolari.",
     "ankkuri": "Verkehrsratgeber für Levi",
     "osoite": "https://laplandtransport.com/de/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Gibt es in Levi einen Supermarkt?",
      "vastaus": "Ja, K-Supermarket LeviMarket und S-market liegen beide im Zentrum. Die Öffnungszeiten stehen auf der [Tourismusseite von Levi](https://www.levi.fi/en/info/openinghours/shops/) auf Englisch."
     },
     {
      "id": "k2",
      "kysymys": "Gibt es in Levi Souvenirläden?",
      "vastaus": "Ja. Wood Jewel verkauft Messer, Kuksas und Geweihprodukte aus der eigenen Werkstatt in Kolari. In Santas Postamt gibt es Arbeiten aus der Region."
     },
     {
      "id": "k3",
      "kysymys": "Wo kann ich am letzten Tag mein Gepäck lassen?",
      "vastaus": "Santas Postamt an der Leviraitti hat eine Gepäckaufbewahrung. Fragen Sie dort nach Preis und Zeiten."
     }
    ]
   },
   "ja": {
    "title": "レヴィのお店、お土産から服、食料品まで",
    "kuvaus": "レヴィで暖かいコート、名前入りのお土産、コテージ用の食料品はどこで買えるのか。出発日に荷物を預けられる場所も含めて、中心部のお店5軒を紹介します。",
    "h1": "レヴィのお店、到着日から出発日まで",
    "johdanto": "レヴィのお店は歩いて回れる範囲に集まっているので、買い物のために一日空ける必要はありません。ここでは、旅先で必要になる順に紹介します。まず足りないコートと食料品、次に夜の服、最後にお土産です。レヴィには手工芸品の店が少ないため、作り手がわかる店はどこかもはっきりお伝えします。",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "到着した日、寒さに驚いたら",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "持ってきたコートが薄すぎたと気づくのは、たいてい最初の夜です。Lumi Shopでは、フィンランドのブランドJoutsenのダウンジャケットと寝具を扱い、ギフトやお土産も一緒に並んでいます。場所はLevintie沿い、Design Hotel LeviのフロントとClassic Pizzaの間です。"
        ],
        "kortti": {
         "myy": "Joutsenのダウンジャケットとお土産",
         "tekee": "他社ブランドを販売",
         "matka": "Design Hotel Leviの隣",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "食料品店とAlko",
        "kappaleet": [
         "コテージの冷蔵庫に入れる食料は、K-Supermarket LeviMarketかS-marketで買えます。どちらも中心部にあります。国営の酒類販売店Alkoは、LeviraittiのS-marketと同じ建物に入っています。身分証明書をお持ちください。レヴィのAlkoでは、30歳未満に見える人は全員、グループの場合は同行者も全員、年齢を確認されます。"
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "スキーウェア以外の服も",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "ベースレイヤーよりきちんとした服で夕食に出かけたいとき、頼りになるのがFabeです。よそ行きから普段着まで、女性と男性の服をそろえたごく普通の洋服店で、お土産店のふりもしていません。住所はHiihtäjänkuja 10です。"
        ],
        "kortti": {
         "myy": "お出かけ着と普段着",
         "tekee": "他社ブランドを販売",
         "matka": "レヴィ中心部",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko、Aarikka、Pentik、Shepherdが1軒にそろい、ホームテキスタイルや服もあります。Lisbetはユリトルニオから来た店で、そちらにも店舗があります。レヴィでフィンランドデザインの贈り物を買うなら、ここがいちばん手軽です。住所はKeskuskuja 2 Bです。"
        ],
        "kortti": {
         "myy": "Marimekko、Aarikka、Pentik、ホームテキスタイル",
         "tekee": "他社ブランドを販売",
         "matka": "レヴィ中心部",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "最終日はお土産と荷物の預け先",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "レヴィでお土産を一つだけ買うなら、ここにしましょう。Wood Jewelのプーッコ（puukko、フィンランドの小型ナイフ）、ククサ（木のカップ）、トナカイの角の品は、コラリにある自社工房で作られています。プーッコの刃には無料で名前を入れてもらえます。材料は、フィンランド産のカーリーバーチ（縮れ杢の白樺）、染色した積層バーチ、トナカイの角です。いちばん安い品は5ユーロもしません。他の作り手によるシルバージュエリー、毛皮、サウナ用テキスタイルも置いているので、自社製の品が欲しいときは店員に聞いてください。店は歩行者専用通りのTorikuja 4 Bにあります。"
        ],
        "kortti": {
         "myy": "ナイフ、ククサ、トナカイの角細工",
         "tekee": "コラリの自社工房で制作",
         "matka": "レヴィ中心部の歩行者専用通り",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "サンタクロースの郵便局とショップ",
        "kappaleet": [
         "ここでカードを書くと、サンタクロースの特別な消印が押され、赤い魔法のポストから旅立ちます。ショップには、クリスマス用品、お土産、地元の手工芸品が一年中そろっています。立ち寄るいちばん実用的な理由は、荷物の預かりです。朝に部屋を出て、飛行機は夜という日に助かります。住所はLeviraitti 26です。"
        ],
        "kortti": {
         "myy": "ポストカード、クリスマス用品、お土産",
         "tekee": "他の作り手の作品を販売",
         "matka": "レヴィ中心部",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "荷造りが済んだら、キッティラ空港やコラリの列車へ向かうバスを[レヴィの交通ガイド](https://laplandtransport.com/ja/city/levi/)で調べましょう。",
     "ankkuri": "レヴィの交通ガイド",
     "osoite": "https://laplandtransport.com/ja/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "レヴィにスーパーはありますか？",
      "vastaus": "はい。中心部にK-Supermarket LeviMarketとS-marketがあります。営業時間は[レヴィの観光サイト](https://www.levi.fi/en/info/openinghours/shops/)で確認できます。"
     },
     {
      "id": "k2",
      "kysymys": "レヴィで手作りのお土産は買えますか？",
      "vastaus": "はい。Wood Jewelはプーッコ、ククサ、角細工をコラリの自社工房で作り、レヴィ中心部で販売しています。サンタクロースの郵便局にも、地元の作り手の作品があります。"
     },
     {
      "id": "k3",
      "kysymys": "出発日に荷物を預けられる場所はありますか？",
      "vastaus": "Leviraittiにあるサンタクロースの郵便局で荷物を預けられます。料金と営業時間はお店に確認してください。"
     }
    ]
   },
   "es": {
    "title": "Tiendas en Levi para recuerdos, ropa y comida",
    "kuvaus": "Dónde comprar en Levi ropa de abrigo, un regalo con nombre grabado y comida para la cabaña, y dónde dejar las maletas el último día. Cinco tiendas del centro.",
    "h1": "Tiendas de Levi, del primer día al último",
    "johdanto": "En Levi se va andando de una tienda a otra, así que no hace falta reservar un día entero para las compras. Las presentamos en el orden en que suelen hacer falta durante las vacaciones, primero el abrigo que falta y la comida, luego la ropa para la noche y al final los regalos. En Levi hay pocas tiendas de artesanía, y decimos claramente en cuáles se sabe quién es el artesano.",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "El día de llegada, cuando sorprende el frío",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "Que el abrigo es demasiado fino se suele descubrir la primera noche. Lumi Shop vende plumíferos y ropa de cama de la marca finlandesa Joutsen, y en los mismos estantes hay regalos y recuerdos. Está en Levintie, entre la recepción de Design Hotel Levi y Classic Pizza."
        ],
        "kortti": {
         "myy": "Plumíferos de Joutsen y recuerdos",
         "tekee": "Vende otras marcas",
         "matka": "Junto a Design Hotel Levi",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "Supermercados y Alko",
        "kappaleet": [
         "La nevera de la cabaña se llena en K-Supermarket LeviMarket o en S-market, los dos en el centro. Alko, la tienda estatal de bebidas alcohólicas, comparte edificio con S-market en Leviraitti. Lleve un documento de identidad, porque en el Alko de Levi comprueban la edad de todo el que aparente menos de 30 años, y también la de todo su grupo."
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "Algo más que pantalones de esquí",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "Cuando la cena pide algo más elegante que la ropa térmica, Fabe le saca del apuro. Es una tienda de ropa normal para mujer y hombre, de fiesta y de diario, y no pretende ser una tienda de recuerdos. La encontrará en Hiihtäjänkuja 10."
        ],
        "kortti": {
         "myy": "Ropa de fiesta y de diario",
         "tekee": "Vende otras marcas",
         "matka": "En el centro de Levi",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko, Aarikka, Pentik y Shepherd en una misma tienda, además de textiles para el hogar y ropa. Lisbet viene de Ylitornio, donde tiene otra tienda. Es el sitio más fácil de Levi para comprar un regalo de diseño finlandés. La dirección es Keskuskuja 2 B."
        ],
        "kortti": {
         "myy": "Marimekko, Aarikka, Pentik y textiles para el hogar",
         "tekee": "Vende otras marcas",
         "matka": "En el centro de Levi",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "El último día, regalos y maletas",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "Si compra un solo recuerdo en Levi, que sea aquí. Los puukkos (cuchillos finlandeses), las kuksas (tazas de madera) y los objetos de asta de reno de Wood Jewel se hacen en el taller de la empresa en Kolari, y en la hoja del puukko le graban un nombre gratis. Los materiales son abedul rizado finlandés, láminas de abedul teñidas y asta de reno. Los artículos más baratos cuestan menos de cinco euros. También se venden joyas de plata, pieles de reno y textiles para la sauna hechos por otros, así que pregunte si quiere una pieza de la casa. La tienda está en la calle peatonal, en Torikuja 4 B."
        ],
        "kortti": {
         "myy": "Cuchillos, kuksas y piezas de asta de reno",
         "tekee": "Se hace en su propio taller de Kolari",
         "matka": "En la calle peatonal del centro de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "Oficina de Correos y Tienda de Papá Noel",
        "kappaleet": [
         "La postal que escriba aquí llevará el matasellos especial de Papá Noel y saldrá de un buzón mágico rojo. La tienda tiene artículos navideños, recuerdos y artesanía local todo el año. El motivo más práctico para entrar es la consigna de equipaje, para cuando hay que dejar la habitación por la mañana y el vuelo sale por la noche. La dirección es Leviraitti 26."
        ],
        "kortti": {
         "myy": "Postales, artículos navideños y recuerdos",
         "tekee": "Vende trabajos de otros",
         "matka": "En el centro de Levi",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Con las compras ya en la maleta, encontrará los autobuses al aeropuerto de Kittilä y al tren de Kolari en la [guía de transporte de Levi](https://laplandtransport.com/es/city/levi/).",
     "ankkuri": "guía de transporte de Levi",
     "osoite": "https://laplandtransport.com/es/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Hay supermercado en Levi?",
      "vastaus": "Sí, en el centro están K-Supermarket LeviMarket y S-market. El horario de los dos figura en la [web de turismo de Levi](https://www.levi.fi/en/info/openinghours/shops/)."
     },
     {
      "id": "k2",
      "kysymys": "¿Se venden en Levi recuerdos hechos a mano?",
      "vastaus": "Sí. Wood Jewel hace sus propios puukkos, kuksas y piezas de asta en Kolari y los vende en el centro de Levi. Además, en la Oficina de Correos de Papá Noel hay trabajos de artesanos locales."
     },
     {
      "id": "k3",
      "kysymys": "¿Dónde dejar las maletas el último día?",
      "vastaus": "La Oficina de Correos de Papá Noel, en Leviraitti, tiene consigna de equipaje. Consulte el precio y el horario en la tienda."
     }
    ]
   },
   "pt-BR": {
    "title": "Lojas em Levi para lembranças, roupas e mercado",
    "kuvaus": "Onde achar em Levi um casaco quente, um presente com nome gravado, comida para o chalé e um lugar para as malas no último dia. Cinco lojas no centro.",
    "h1": "Lojas em Levi, da chegada ao último dia",
    "johdanto": "Em Levi, dá para ir a pé de uma loja à outra, então você não precisa reservar um dia para as compras. Elas aparecem aqui na ordem em que fazem falta nas férias, primeiro o casaco esquecido e a comida, depois a roupa para a noite e, por fim, os presentes. Levi tem poucas lojas de artesanato, e dizemos claramente em quais delas se sabe quem fez a peça.",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "No dia da chegada, o frio surpreende",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "Em geral, é na primeira noite que você descobre que seu casaco é fino demais. A Lumi Shop vende jaquetas de plumas e roupa de cama da marca finlandesa Joutsen, além de presentes e lembranças. Fica na Levintie, entre a recepção do Design Hotel Levi e a Classic Pizza."
        ],
        "kortti": {
         "myy": "Jaquetas de plumas Joutsen e lembranças",
         "tekee": "Vende outras marcas",
         "matka": "Ao lado do Design Hotel Levi",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "Supermercados e Alko",
        "kappaleet": [
         "Para encher a geladeira do chalé, vá ao K-Supermarket LeviMarket ou ao S-market, os dois no centro. A Alko, loja estatal de bebidas alcoólicas, fica no mesmo prédio do S-market, na Leviraitti. Leve um documento de identidade, porque a Alko de Levi confere a idade de todos que aparentam menos de 30 anos, e a do grupo inteiro também."
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "Algo além da calça de esqui",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "Quando o jantar pede algo mais arrumado que a segunda pele, a Fabe salva a noite. É uma loja de roupas comum, feminina e masculina, para festa e para o dia a dia, e nem tenta ser loja de lembranças. O endereço é Hiihtäjänkuja 10."
        ],
        "kortti": {
         "myy": "Roupas para festa e para o dia a dia",
         "tekee": "Vende outras marcas",
         "matka": "No centro de Levi",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko, Aarikka, Pentik e Shepherd na mesma loja, além de têxteis para a casa e roupas. A Lisbet vem de Ylitornio, onde tem outra loja. É o lugar mais fácil de Levi para comprar design finlandês de presente. O endereço é Keskuskuja 2 B."
        ],
        "kortti": {
         "myy": "Marimekko, Aarikka, Pentik e têxteis para a casa",
         "tekee": "Vende outras marcas",
         "matka": "No centro de Levi",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "No último dia, presentes e malas",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "Se for comprar só uma lembrança em Levi, compre aqui. A Wood Jewel faz puukkos (facas finlandesas), kuksas (canecas de madeira) e peças de chifre de rena na própria oficina, em Kolari, e grava de graça um nome na lâmina do puukko. Os materiais são bétula finlandesa de veio ondulado, bétula laminada tingida e chifre de rena. Os produtos mais baratos custam menos de cinco euros. A loja também vende joias de prata, peles de rena e têxteis para sauna feitos por outros, então pergunte se quiser uma peça da casa. Fica no calçadão, na Torikuja 4 B."
        ],
        "kortti": {
         "myy": "Facas, kuksas e peças de chifre de rena",
         "tekee": "Faz as peças na própria oficina, em Kolari",
         "matka": "No calçadão do centro de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "Correio e Loja do Papai Noel",
        "kappaleet": [
         "Escreva um cartão aqui e coloque na caixa de correio vermelha e mágica. Ele segue viagem com o carimbo especial do Papai Noel. A loja tem artigos de Natal, lembranças e artesanato local o ano todo. O motivo mais prático para entrar é o guarda-volumes, para o dia em que você precisa deixar o quarto de manhã e o voo só sai à noite. O endereço é Leviraitti 26."
        ],
        "kortti": {
         "myy": "Cartões-postais, artigos de Natal e lembranças",
         "tekee": "Vende peças de outros artesãos",
         "matka": "No centro de Levi",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Com as compras na mala, veja no [guia de transporte de Levi](https://laplandtransport.com/br/city/levi/) os ônibus para o aeroporto de Kittilä e para o trem em Kolari.",
     "ankkuri": "guia de transporte de Levi",
     "osoite": "https://laplandtransport.com/br/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Tem supermercado em Levi?",
      "vastaus": "Sim, o K-Supermarket LeviMarket e o S-market ficam no centro. O horário dos dois está no [site de turismo de Levi](https://www.levi.fi/en/info/openinghours/shops/)."
     },
     {
      "id": "k2",
      "kysymys": "Dá para comprar lembranças feitas à mão em Levi?",
      "vastaus": "Sim. A Wood Jewel faz as próprias facas, kuksas e peças de chifre em Kolari e vende tudo no centro de Levi. O Correio do Papai Noel também tem peças de artesãos locais."
     },
     {
      "id": "k3",
      "kysymys": "Onde deixar as malas no último dia?",
      "vastaus": "O Correio do Papai Noel, na Leviraitti, tem guarda-volumes. Confira o preço e o horário na loja."
     }
    ]
   },
   "zh-CN": {
    "title": "莱维购物，纪念品、服装和食品超市",
    "kuvaus": "在莱维，去哪里买保暖外套、可以刻名字的礼物和度假木屋要备的食材，离开那天行李又寄存在哪里？本页介绍中心区的五家店。",
    "h1": "莱维的商店，从抵达到离开",
    "johdanto": "莱维的店铺之间走路就能到，不用专门留出一天来购物。我们按假期里用得上的顺序介绍，先是缺的外套和食物，再是晚上穿的衣服，最后是礼物。莱维的手工艺品店不多，哪几家说得出制作者，我们会直接告诉您。",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "抵达当天，冷得出乎意料",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "大家往往第一天晚上就发现，自己的外套太薄了。Lumi Shop 出售芬兰品牌 Joutsen 的羽绒服和床品，也有礼品和纪念品。店在 Levintie 路上，夹在 Design Hotel Levi 的前台和 Classic Pizza 之间。"
        ],
        "kortti": {
         "myy": "Joutsen 羽绒服和纪念品",
         "tekee": "销售其他品牌",
         "matka": "Design Hotel Levi 旁边",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "食品超市和 Alko",
        "kappaleet": [
         "想把度假木屋的冰箱填满，可以去 K-Supermarket LeviMarket 或 S-market，两家都在中心区。国营酒类商店 Alko 在 Leviraitti 街上，和 S-market 同一栋楼。请带上身份证件，因为莱维的 Alko 会查验每一位看起来不到 30 岁的人，同行的人也都要查。"
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "除了滑雪裤，还有别的",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "晚餐要穿得比保暖内衣体面些，Fabe 就能救急。这是一家普通的男女服装店，正式场合和日常穿的都有，也没打算当纪念品店。地址是 Hiihtäjänkuja 10。"
        ],
        "kortti": {
         "myy": "正式场合和日常穿的服装",
         "tekee": "销售其他品牌",
         "matka": "莱维中心",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko、Aarikka、Pentik 和 Shepherd 都在同一家店里，另外还有家用纺织品和服装。Lisbet 是于利托尔尼奥的商家，在当地还有一家店。在莱维想买芬兰设计送人，来这里最省事。地址是 Keskuskuja 2 B。"
        ],
        "kortti": {
         "myy": "Marimekko、Aarikka、Pentik 和家用纺织品",
         "tekee": "销售其他品牌",
         "matka": "莱维中心",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "最后一天，买礼物、存行李",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "如果在莱维只买一件纪念品，就在这里买。Wood Jewel 的芬兰小刀 puukko、kuksa 木杯和驯鹿角制品，都在公司位于科拉里的工坊里制作，刀身可以免费刻名字。材料是芬兰的卷纹桦木、染色层压桦木和驯鹿角。最便宜的商品不到五欧元。店里也卖别人做的银饰、驯鹿毛皮和桑拿用纺织品，如果您想要他们自家做的，请问一声。店在步行街上，地址是 Torikuja 4 B。"
        ],
        "kortti": {
         "myy": "小刀、kuksa 木杯和驯鹿角制品",
         "tekee": "在科拉里的自家工坊制作",
         "matka": "莱维中心的步行街上",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "圣诞老人邮局与商店",
        "kappaleet": [
         "在这里写一张明信片，会盖上圣诞老人的专用邮戳，再从红色的魔法信箱寄出。店里全年都有圣诞用品、纪念品和本地手工艺品。来这里最实用的理由是行李寄存，早上要退房、晚上才起飞的那天正好用得上。地址是 Leviraitti 26。"
        ],
        "kortti": {
         "myy": "明信片、圣诞用品和纪念品",
         "tekee": "销售其他制作者的作品",
         "matka": "莱维中心",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "东西收拾好以后，去基蒂莱机场和科拉里火车站的巴士，请看[莱维交通指南](https://laplandtransport.com/cn/city/levi/)。",
     "ankkuri": "莱维交通指南",
     "osoite": "https://laplandtransport.com/cn/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "莱维有超市吗？",
      "vastaus": "有，中心区有 K-Supermarket LeviMarket 和 S-market。两家的营业时间请看[莱维旅游网站](https://www.levi.fi/en/info/openinghours/shops/)。"
     },
     {
      "id": "k2",
      "kysymys": "在莱维能买到手工做的纪念品吗？",
      "vastaus": "能。Wood Jewel 在科拉里自己制作芬兰小刀、kuksa 木杯和驯鹿角制品，在莱维中心出售。圣诞老人邮局还有本地制作者的作品。"
     },
     {
      "id": "k3",
      "kysymys": "离开那天，行李可以寄存在哪里？",
      "vastaus": "Leviraitti 街上的圣诞老人邮局可以寄存行李。价格和营业时间请向店里确认。"
     }
    ]
   },
   "ko": {
    "title": "레비 쇼핑, 기념품부터 장보기까지",
    "kuvaus": "레비에서 따뜻한 재킷, 이름을 새긴 선물, 숙소에서 먹을 식료품, 떠나는 날 짐 맡길 곳을 찾고 계신가요? 중심가의 상점 다섯 곳을 안내합니다.",
    "h1": "레비의 상점, 도착부터 떠나는 날까지",
    "johdanto": "레비의 상점들은 서로 걸어갈 수 있는 거리에 있어서 쇼핑하는 날을 따로 잡지 않아도 됩니다. 여기서는 휴가 중에 필요해지는 순서대로 소개합니다. 먼저 미처 챙기지 못한 재킷과 먹을거리, 다음은 저녁에 입을 옷, 마지막이 기념품입니다. 레비에는 수공예품 가게가 많지 않으니, 만든 사람을 알 수 있는 곳이 어디인지 분명히 적어 두었습니다.",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "도착한 날, 추위에 놀랐다면",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "가져온 재킷이 얇다는 사실은 대개 첫날 저녁에 드러납니다. Lumi Shop은 핀란드 브랜드 Joutsen의 다운 재킷과 침구를 팔고, 선물과 기념품도 함께 갖추고 있습니다. 가게는 Levintie에 있는 Design Hotel Levi 프런트와 Classic Pizza 사이에 있습니다."
        ],
        "kortti": {
         "myy": "Joutsen 다운 재킷과 기념품",
         "tekee": "다른 브랜드 제품 판매",
         "matka": "Design Hotel Levi 옆",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "식료품점과 Alko",
        "kappaleet": [
         "숙소 냉장고는 중심가에 있는 K-Supermarket LeviMarket이나 S-market에서 채우면 됩니다. 국영 주류 판매점 Alko는 Leviraitti에 있고 S-market과 같은 건물입니다. 신분증을 챙기세요. 레비의 Alko에서는 30세가 안 되어 보이는 사람은 모두 나이를 확인하며, 일행도 전원 확인합니다."
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "스키 바지 말고 다른 옷",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "저녁 식사 자리에 내의보다 단정한 옷이 필요할 때 Fabe가 구해 줍니다. 여성복과 남성복을 파는 평범한 옷 가게로, 특별한 날의 옷부터 평상복까지 있고 기념품점인 척하지 않습니다. 주소는 Hiihtäjänkuja 10번지입니다."
        ],
        "kortti": {
         "myy": "특별한 날의 옷과 평상복",
         "tekee": "다른 브랜드 제품 판매",
         "matka": "레비 중심가",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko, Aarikka, Pentik, Shepherd를 한 매장에서 만날 수 있고, 홈 패브릭과 옷도 있습니다. Lisbet은 윌리토르니오에서 온 가게로, 그곳에도 매장이 하나 더 있습니다. 레비에서 핀란드 디자인 제품을 선물로 사기에 가장 편한 곳입니다. 주소는 Keskuskuja 2 B입니다."
        ],
        "kortti": {
         "myy": "Marimekko, Aarikka, Pentik, 홈 패브릭",
         "tekee": "다른 브랜드 제품 판매",
         "matka": "레비 중심가",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "마지막 날, 기념품과 짐",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "레비에서 기념품을 하나만 산다면 여기서 사세요. Wood Jewel의 푸코(puukko) 나이프와 나무 컵 쿡사(kuksa), 순록 뿔 제품은 콜라리에 있는 자체 공방에서 만들고, 푸코 칼날에는 이름을 무료로 새겨 줍니다. 재료는 핀란드산 컬리버치(물결무늬 자작나무)와 물들인 적층 자작나무, 순록 뿔입니다. 가장 싼 제품은 5유로가 안 됩니다. 다른 제작자가 만든 은 장신구와 털가죽, 사우나용 패브릭도 팔고 있으니, 이 회사가 만든 것을 원한다면 물어보세요. 가게는 보행자 거리의 Torikuja 4 B에 있습니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 쿡사 컵, 순록 뿔 공예품",
         "tekee": "콜라리의 자체 공방에서 직접 제작",
         "matka": "레비 중심가의 보행자 거리",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "산타클로스 우체국과 상점",
        "kappaleet": [
         "여기서 엽서를 쓰면 산타클로스의 특별 소인이 찍혀 빨간 마법 우체통에서 출발합니다. 상점에는 크리스마스 용품과 기념품, 지역 수공예품이 일 년 내내 있습니다. 이곳에 들를 가장 실용적인 이유는 짐 보관 서비스로, 아침에 방을 비우고 저녁 비행기를 타는 날에 요긴합니다. 주소는 Leviraitti 26번지입니다."
        ],
        "kortti": {
         "myy": "엽서, 크리스마스 용품, 기념품",
         "tekee": "다른 제작자의 작품 판매",
         "matka": "레비 중심가",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "짐을 다 쌌다면 키틸래 공항과 콜라리 기차역으로 가는 버스를 [레비 교통 안내](https://laplandtransport.com/kr/city/levi/)에서 찾아보세요.",
     "ankkuri": "레비 교통 안내",
     "osoite": "https://laplandtransport.com/kr/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "레비에 슈퍼마켓이 있나요?",
      "vastaus": "네, 중심가에 K-Supermarket LeviMarket과 S-market이 있습니다. 두 곳의 영업시간은 [레비 관광 홈페이지](https://www.levi.fi/en/info/openinghours/shops/)에서 볼 수 있습니다."
     },
     {
      "id": "k2",
      "kysymys": "레비에서 손으로 만든 기념품을 살 수 있나요?",
      "vastaus": "네. Wood Jewel은 푸코와 쿡사, 순록 뿔 공예품을 콜라리에서 직접 만들어 레비 중심가에서 팝니다. 산타클로스 우체국에는 지역 제작자들의 작품도 있습니다."
     },
     {
      "id": "k3",
      "kysymys": "떠나는 날 짐은 어디에 맡길 수 있나요?",
      "vastaus": "Leviraitti에 있는 산타클로스 우체국에 짐 보관 서비스가 있습니다. 요금과 영업시간은 가게에 확인하세요."
     }
    ]
   },
   "fr": {
    "title": "Boutiques à Levi, souvenirs, vêtements et courses",
    "kuvaus": "Où trouver à Levi un manteau chaud, un cadeau gravé, de quoi remplir le frigo du chalet et une consigne pour vos bagages le dernier jour.",
    "h1": "Boutiques à Levi, de l’arrivée au départ",
    "johdanto": "À Levi, tout se fait à pied, inutile donc d’y consacrer une journée. Nous citons les boutiques dans l’ordre où l’on en a en général besoin. D’abord un manteau et des courses, puis une tenue pour le soir, et les cadeaux à la fin. Levi compte peu de boutiques d’artisanat, et nous disons clairement où l’on sait qui a fabriqué l’objet.",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "Le jour de l’arrivée, quand le froid gagne",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "La plupart des gens découvrent le premier soir que leur manteau est trop fin. Lumi Shop vend les doudounes et la literie de la marque finlandaise Joutsen, avec des cadeaux et des souvenirs. La boutique est sur Levintie, entre la réception du Design Hotel Levi et Classic Pizza."
        ],
        "kortti": {
         "myy": "Doudounes Joutsen et souvenirs",
         "tekee": "Vend d’autres marques",
         "matka": "À côté du Design Hotel Levi",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "Courses et Alko",
        "kappaleet": [
         "Pour le chalet, faites vos courses au K-Supermarket LeviMarket ou au S-market, tous deux dans le centre. Alko, le magasin d’État pour le vin et les spiritueux, est dans le même bâtiment que S-market, sur Leviraitti. Prenez une pièce d’identité. L’Alko de Levi contrôle toute personne qui paraît avoir moins de 30 ans, et dans un groupe, tout le monde."
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "Autre chose qu’un pantalon de ski",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "Fabe vous sauve quand le dîner demande mieux qu’un sous-vêtement technique. C’est un magasin de vêtements ordinaire, pour femmes et hommes, pour les sorties et pour tous les jours, et il ne prétend pas vendre des souvenirs. Il est au 10 Hiihtäjänkuja."
        ],
        "kortti": {
         "myy": "Vêtements de sortie et de tous les jours",
         "tekee": "Vend d’autres marques",
         "matka": "Centre de Levi",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko, Aarikka, Pentik et Shepherd dans une seule boutique, avec du linge de maison et des vêtements. Lisbet vient d’Ylitornio, où se trouve une deuxième boutique. Pour un cadeau de design finlandais, c’est l’arrêt le plus simple à Levi. L’adresse est Keskuskuja 2 B."
        ],
        "kortti": {
         "myy": "Marimekko, Aarikka, Pentik et linge de maison",
         "tekee": "Vend d’autres marques",
         "matka": "Centre de Levi",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "Le dernier jour, cadeaux et bagages",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "Si vous n’achetez qu’un souvenir à Levi, achetez-le ici. Wood Jewel fabrique ses couteaux, ses kuksas et ses objets en bois de renne dans son atelier de Kolari, et grave gratuitement un nom sur la lame. Les matières sont le bouleau madré finlandais, le bouleau lamellé teinté et le bois de renne. Les articles les moins chers coûtent moins de cinq euros. La boutique vend aussi des bijoux en argent, des peaux et du linge de sauna d’autres fabricants, demandez donc si vous voulez une pièce de la maison. Elle est dans la rue piétonne, à Torikuja 4 B."
        ],
        "kortti": {
         "myy": "Couteaux, kuksas et objets en bois de renne",
         "tekee": "Fabriqué dans son atelier de Kolari",
         "matka": "Dans la rue piétonne, au centre de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "La poste et boutique du Père Noël",
        "kappaleet": [
         "Écrivez une carte ici, elle recevra le cachet spécial du Père Noël et partira dans une boîte aux lettres magique, toute rouge. La boutique vend toute l’année des articles de Noël, des souvenirs et de l’artisanat local. La raison la plus pratique de s’y arrêter est la consigne à bagages, le jour où l’on rend les clés le matin et où l’on décolle le soir. L’adresse est Leviraitti 26."
        ],
        "kortti": {
         "myy": "Cartes postales, articles de Noël et souvenirs",
         "tekee": "Vend le travail d’autres fabricants",
         "matka": "Centre de Levi",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Une fois les valises bouclées, le [guide des transports de Levi](https://laplandtransport.com/fr/city/levi/) indique les bus vers l’aéroport de Kittilä et vers le train à Kolari.",
     "ankkuri": "guide des transports de Levi",
     "osoite": "https://laplandtransport.com/fr/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Y a-t-il un supermarché à Levi ?",
      "vastaus": "Oui, K-Supermarket LeviMarket et S-market sont tous deux dans le centre. Les horaires sont sur le [site touristique de Levi](https://www.levi.fi/en/info/openinghours/shops/), en anglais."
     },
     {
      "id": "k2",
      "kysymys": "Y a-t-il des boutiques de souvenirs à Levi ?",
      "vastaus": "Oui. Wood Jewel vend des couteaux, des kuksas et des objets en bois de renne sortis de son atelier de Kolari. La poste du Père Noël propose des créations locales."
     },
     {
      "id": "k3",
      "kysymys": "Où laisser ses bagages le dernier jour ?",
      "vastaus": "La poste du Père Noël, sur Leviraitti, a une consigne à bagages. Demandez-lui le prix et les horaires."
     }
    ]
   },
   "it": {
    "title": "Negozi a Levi, souvenir, abbigliamento e spesa",
    "kuvaus": "Dove trovare a Levi una giacca calda, un regalo inciso, la spesa per lo chalet e un posto in cui lasciare i bagagli l’ultimo giorno.",
    "h1": "Negozi a Levi, dall’arrivo all’ultimo giorno",
    "johdanto": "A Levi i negozi si raggiungono a piedi l’uno dall’altro, quindi non serve dedicarci una giornata. Li elenchiamo nell’ordine in cui di solito servono. Prima la giacca e la spesa, poi qualcosa da mettere la sera e alla fine i regali. A Levi i negozi di artigianato sono pochi, e diciamo chiaramente dove si sa chi ha fatto l’oggetto.",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "Il giorno dell’arrivo, quando vince il freddo",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "Che la giacca è troppo leggera lo si scopre di solito la prima sera. Lumi Shop vende piumini e biancheria da letto del marchio finlandese Joutsen, insieme a regali e souvenir. È in Levintie, tra la reception del Design Hotel Levi e Classic Pizza."
        ],
        "kortti": {
         "myy": "Piumini Joutsen e souvenir",
         "tekee": "Vende altri marchi",
         "matka": "Accanto al Design Hotel Levi",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "Spesa e Alko",
        "kappaleet": [
         "Per lo chalet faccia la spesa al K-Supermarket LeviMarket o all’S-market, entrambi in centro. Alko, il negozio statale di vino e superalcolici, è nello stesso edificio dell’S-market, in Leviraitti. Porti un documento. L’Alko di Levi controlla chiunque dimostri meno di 30 anni, e nei gruppi controlla tutti."
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "Qualcosa di diverso dai pantaloni da sci",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "Fabe La salva quando la cena richiede qualcosa di meglio della maglia termica. È un normale negozio di abbigliamento da donna e da uomo, per la sera e per tutti i giorni, e non finge di vendere souvenir. Lo trova in Hiihtäjänkuja 10."
        ],
        "kortti": {
         "myy": "Abbigliamento per la sera e per tutti i giorni",
         "tekee": "Vende altri marchi",
         "matka": "Nel centro di Levi",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko, Aarikka, Pentik e Shepherd in un solo negozio, con tessili per la casa e abbigliamento. Lisbet viene da Ylitornio, dove c’è un secondo negozio. Per un regalo di design finlandese è la sosta più semplice di Levi. L’indirizzo è Keskuskuja 2 B."
        ],
        "kortti": {
         "myy": "Marimekko, Aarikka, Pentik e tessili per la casa",
         "tekee": "Vende altri marchi",
         "matka": "Nel centro di Levi",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "L’ultimo giorno, regali e bagagli",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "Se a Levi compra un solo souvenir, lo compri qui. Wood Jewel fa coltelli, kuksa e oggetti in corno nel proprio laboratorio di Kolari, e incide gratis un nome sulla lama. I materiali sono betulla marezzata finlandese, betulla lamellare colorata e corno di renna. Gli articoli più economici costano meno di cinque euro. Il negozio vende anche gioielli d’argento, pelli e tessili da sauna di altri produttori, quindi chieda se vuole un pezzo della casa. È nella via pedonale, in Torikuja 4 B."
        ],
        "kortti": {
         "myy": "Coltelli, kuksa e oggetti in corno",
         "tekee": "Produce nel proprio laboratorio di Kolari",
         "matka": "Nella via pedonale, nel centro di Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "Ufficio postale e negozio di Babbo Natale",
        "kappaleet": [
         "Scriva qui una cartolina, riceverà il timbro speciale di Babbo Natale e finirà in una cassetta magica rossa. Il negozio ha tutto l’anno articoli natalizi, souvenir e artigianato locale. Il motivo più pratico per fermarsi è il deposito bagagli, per il giorno in cui si lascia la camera al mattino e si vola la sera. L’indirizzo è Leviraitti 26."
        ],
        "kortti": {
         "myy": "Cartoline, articoli natalizi e souvenir",
         "tekee": "Vende lavori di altri",
         "matka": "Nel centro di Levi",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "A valigie chiuse, la [guida ai trasporti di Levi](https://laplandtransport.com/it/city/levi/) indica gli autobus per l’aeroporto di Kittilä e per il treno a Kolari.",
     "ankkuri": "guida ai trasporti di Levi",
     "osoite": "https://laplandtransport.com/it/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "C’è un supermercato a Levi?",
      "vastaus": "Sì, K-Supermarket LeviMarket e S-market sono entrambi in centro. Gli orari sono sul [sito turistico di Levi](https://www.levi.fi/en/info/openinghours/shops/), in inglese."
     },
     {
      "id": "k2",
      "kysymys": "Ci sono negozi di souvenir a Levi?",
      "vastaus": "Sì. Wood Jewel vende coltelli, kuksa e oggetti in corno del proprio laboratorio di Kolari. L’ufficio postale di Babbo Natale ha lavori di artigiani locali."
     },
     {
      "id": "k3",
      "kysymys": "Dove lasciare i bagagli l’ultimo giorno?",
      "vastaus": "L’ufficio postale di Babbo Natale, in Leviraitti, ha un deposito bagagli. Chieda lì prezzo e orari."
     }
    ]
   },
   "nl": {
    "title": "Winkels in Levi voor souvenirs, kleding en boodschappen",
    "kuvaus": "Waar vindt u in Levi een warme jas, een cadeau met naam, boodschappen voor uw huisje en bagageopslag op de laatste dag? Vijf winkels in het centrum.",
    "h1": "Winkels in Levi, van aankomst tot vertrek",
    "johdanto": "De winkels in Levi liggen op loopafstand van elkaar, dus u hoeft er geen hele dag voor uit te trekken. We zetten ze in de volgorde waarin u ze op vakantie nodig hebt, eerst de jas die ontbreekt en het eten, dan kleding voor de avond en tot slot de cadeaus. Levi heeft weinig ambachtswinkels, en we zeggen duidelijk waar de maker bekend is.",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "Op de aankomstdag verrast de kou",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "Dat uw jas te dun is, merkt u meestal op de eerste avond. Lumi Shop verkoopt donsjacks en beddengoed van het Finse merk Joutsen, en in dezelfde schappen liggen cadeaus en souvenirs. De winkel zit aan de Levintie, tussen de receptie van Design Hotel Levi en Classic Pizza."
        ],
        "kortti": {
         "myy": "Donsjacks van Joutsen en souvenirs",
         "tekee": "Verkoopt andere merken",
         "matka": "Naast Design Hotel Levi",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "Supermarkten en Alko",
        "kappaleet": [
         "De koelkast in uw huisje vult u bij K-Supermarket LeviMarket of S-market, allebei in het centrum. Alko, de staatswinkel voor alcohol, zit in hetzelfde gebouw als S-market aan de Leviraitti. Neem uw identiteitsbewijs mee. Alko in Levi controleert de leeftijd van iedereen die jonger dan 30 lijkt, en dat geldt voor het hele gezelschap."
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "Eens iets anders dan een skibroek",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "Fabe redt u als het diner om een netter shirt vraagt dan uw thermokleding. Het is een gewone kledingwinkel voor dames en heren, voor feestjes en voor elke dag, en wil ook geen souvenirwinkel zijn. U vindt Fabe op Hiihtäjänkuja 10."
        ],
        "kortti": {
         "myy": "Kleding voor feestjes en voor elke dag",
         "tekee": "Verkoopt andere merken",
         "matka": "In het centrum van Levi",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko, Aarikka, Pentik en Shepherd in één winkel, met daarnaast woontextiel en kleding. Lisbet komt uit Ylitornio, waar de andere winkel zit. Nergens in Levi koopt u makkelijker Fins design als cadeau. Het adres is Keskuskuja 2 B."
        ],
        "kortti": {
         "myy": "Marimekko, Aarikka, Pentik en woontextiel",
         "tekee": "Verkoopt andere merken",
         "matka": "In het centrum van Levi",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "De laatste dag, cadeaus en koffers",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "Koopt u in Levi maar één souvenir, koop het dan hier. Wood Jewel maakt puukko’s (Finse messen), kuksa’s (houten bekers) en producten van rendiergewei in de eigen werkplaats in Kolari, en in het lemmet van een puukko komt gratis een naam. De materialen zijn Fins maserberkenhout, gekleurd gelamineerd berkenhout en rendiergewei. De goedkoopste artikelen kosten minder dan vijf euro. De winkel verkoopt ook zilveren sieraden, rendierhuiden en saunatextiel van anderen, dus vraag ernaar als u iets van Wood Jewel zelf wilt. U vindt de winkel aan de voetgangersstraat, op Torikuja 4 B."
        ],
        "kortti": {
         "myy": "Messen, kuksa’s en producten van gewei",
         "tekee": "Zelf gemaakt in de werkplaats in Kolari",
         "matka": "Aan de voetgangersstraat in het centrum van Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "Postkantoor en Winkel van de Kerstman",
        "kappaleet": [
         "Schrijf hier een kaart, dan krijgt die het speciale poststempel van de Kerstman en vertrekt hij uit de rode toverbrievenbus. De winkel heeft het hele jaar kerstspullen, souvenirs en lokaal handwerk. De meest praktische reden om langs te gaan is de bagageopslag, voor de dag dat u ’s ochtends uw kamer uit moet en pas ’s avonds vliegt. Het adres is Leviraitti 26."
        ],
        "kortti": {
         "myy": "Ansichtkaarten, kerstartikelen en souvenirs",
         "tekee": "Verkoopt werk van anderen",
         "matka": "In het centrum van Levi",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Zijn de souvenirs ingepakt? De bussen naar het vliegveld van Kittilä en naar de trein in Kolari staan in de [vervoersgids voor Levi](https://laplandtransport.com/nl/city/levi/).",
     "ankkuri": "vervoersgids voor Levi",
     "osoite": "https://laplandtransport.com/nl/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Is er een supermarkt in Levi?",
      "vastaus": "Ja, in het centrum zitten K-Supermarket LeviMarket en S-market. De openingstijden van beide staan op de [toeristische website van Levi](https://www.levi.fi/en/info/openinghours/shops/)."
     },
     {
      "id": "k2",
      "kysymys": "Kan ik in Levi handgemaakte souvenirs kopen?",
      "vastaus": "Ja. Wood Jewel maakt puukko’s, kuksa’s en producten van gewei zelf in Kolari en verkoopt ze in het centrum van Levi. In het Postkantoor van de Kerstman ligt ook werk van lokale makers."
     },
     {
      "id": "k3",
      "kysymys": "Waar laat ik mijn bagage op de laatste dag?",
      "vastaus": "Het Postkantoor van de Kerstman aan de Leviraitti heeft bagageopslag. Vraag in de winkel naar de prijs en de openingstijden."
     }
    ]
   },
   "sv": {
    "title": "Butiker i Levi för presenter, kläder och matinköp",
    "kuvaus": "Var i Levi du hittar en varm jacka, en present med namngravyr, mat till stugan och bagageförvaring på avresedagen. Fem butiker i centrum.",
    "h1": "Butiker i Levi, från ankomst till avresa",
    "johdanto": "Butikerna i Levi ligger på gångavstånd från varandra, så du behöver inte avsätta en hel dag för shopping. Här kommer de i den ordning du behöver dem på semestern, först jackan som saknas och maten, sedan kläder för kvällen och till sist presenterna. Hantverksbutikerna är få i Levi, och vi säger rakt ut var det är känt vem som tillverkar.",
    "osiot": [
     {
      "id": "saapuminen",
      "h2": "Ankomstdagen, när kylan överraskar",
      "paikat": [
       {
        "id": "lumi-shop-levi",
        "h3": "Lumi Shop",
        "kappaleet": [
         "Att jackan är för tunn märker man oftast redan första kvällen. Lumi Shop säljer dunjackor och sängkläder från finska Joutsen, och på hyllorna finns även presenter och souvenirer. Butiken ligger på Levintie, mellan receptionen till Design Hotel Levi och Classic Pizza."
        ],
        "kortti": {
         "myy": "Dunjackor från Joutsen och souvenirer",
         "tekee": "Säljer andra märken",
         "matka": "Intill Design Hotel Levi",
         "linkki": "https://www.levi.fi/en/services/lumi-shop/",
         "aukiolo_linkki": "https://www.levi.fi/en/services/lumi-shop/"
        }
       },
       {
        "id": "ruoka",
        "h3": "Mataffärer och Alko",
        "kappaleet": [
         "Stugans kylskåp fyller du på K-Supermarket LeviMarket eller S-market, som båda ligger i centrum. Alko, den statliga alkoholbutiken, finns i samma hus som S-market på Leviraitti. Ta med legitimation, för på Alko i Levi kontrolleras åldern på alla som ser ut att vara under 30 år, och även på alla i sällskapet."
        ]
       }
      ]
     },
     {
      "id": "vaatteet",
      "h2": "Något annat än täckbyxor",
      "paikat": [
       {
        "id": "fabe-levi",
        "h3": "Fabe Levi",
        "kappaleet": [
         "När middagen kräver något finare än underställ kommer Fabe till undsättning. Det är en vanlig klädbutik för dam och herr, till fest och vardag, och den försöker inte ens vara en souvenirbutik. Du hittar den på Hiihtäjänkuja 10."
        ],
        "kortti": {
         "myy": "Kläder till fest och vardag",
         "tekee": "Säljer andra märken",
         "matka": "I centrala Levi",
         "linkki": "https://www.fabe.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       },
       {
        "id": "lisbet-levi",
        "h3": "Lisbet Levi",
        "kappaleet": [
         "Marimekko, Aarikka, Pentik och Shepherd i samma butik, och dessutom hemtextilier och kläder. Lisbet kommer från Ylitornio, där det finns en butik till. I Levi är det här det enklaste stället att köpa finsk design som present. Adressen är Keskuskuja 2 B."
        ],
        "kortti": {
         "myy": "Marimekko, Aarikka, Pentik och hemtextilier",
         "tekee": "Säljer andra märken",
         "matka": "I centrala Levi",
         "linkki": "https://www.lisbetmuoti.fi",
         "aukiolo_linkki": "https://www.levi.fi/en/info/openinghours/shops/"
        }
       }
      ]
     },
     {
      "id": "lahto",
      "h2": "Sista dagen, presenter och väskor",
      "paikat": [
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel",
        "kappaleet": [
         "Ska du köpa en enda present i Levi, köp den hos Wood Jewel. Deras finska puukkoknivar, kuksor (kåsor i trä) och saker av renhorn görs i den egna verkstaden i Kolari, och på knivbladet får du ett namn gratis. Materialen är finsk masurbjörk, färgad laminerad björk och renhorn. De billigaste sakerna kostar under fem euro. Här säljs också silversmycken, renskinn och bastutextilier från andra tillverkare, så fråga om du vill ha något som de har gjort själva. Butiken ligger på gågatan, på Torikuja 4 B."
        ],
        "kortti": {
         "myy": "Knivar, kuksor och hornslöjd",
         "tekee": "Tillverkar själv i verkstaden i Kolari",
         "matka": "På gågatan i centrala Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "joulupukin-postikonttori-levi",
        "h3": "Jultomtens postkontor och butik",
        "kappaleet": [
         "Skriv ett kort här, så får det jultomtens specialstämpel och skickas från en röd magisk brevlåda. Butiken har julsaker, souvenirer och lokalt hantverk året runt. Det mest praktiska skälet att titta in är bagageförvaringen, när rummet ska lämnas på morgonen och flyget går på kvällen. Adressen är Leviraitti 26."
        ],
        "kortti": {
         "myy": "Vykort, julsaker och souvenirer",
         "tekee": "Säljer andras arbeten",
         "matka": "I centrala Levi",
         "linkki": "https://www.santaspostofficelevi.fi",
         "aukiolo_linkki": "https://www.santaspostofficelevi.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "När inköpen är packade hittar du bussarna till flygplatsen i Kittilä och till tåget i Kolari i [transportguiden för Levi](https://laplandtransport.com/sv/city/levi/).",
     "ankkuri": "transportguiden för Levi",
     "osoite": "https://laplandtransport.com/sv/city/levi/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Finns det någon mataffär i Levi?",
      "vastaus": "Ja, i centrum ligger K-Supermarket LeviMarket och S-market. Öppettiderna för båda finns på [Levis turistsida](https://www.levi.fi/en/info/openinghours/shops/)."
     },
     {
      "id": "k2",
      "kysymys": "Kan jag köpa handgjorda presenter i Levi?",
      "vastaus": "Ja. Wood Jewel tillverkar själv sina knivar, kuksor och hornföremål i Kolari och säljer dem i centrala Levi. På Jultomtens postkontor finns dessutom arbeten av lokala hantverkare."
     },
     {
      "id": "k3",
      "kysymys": "Var kan jag lämna väskorna på avresedagen?",
      "vastaus": "Jultomtens postkontor på Leviraitti har bagageförvaring. Fråga i butiken om pris och öppettider."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/levi.jpg",
   "mob": "/images/store/levi-390.jpg",
   "alt": {
    "en": "Levi village centre in the evening, with shops and people on a snowy street.",
    "fi": "Levin keskusta iltavalossa, liikkeet ja kävelijöitä lumisella kadulla.",
    "de": "Das Zentrum von Levi am Abend, mit Geschäften und Spaziergängern auf der verschneiten Straße.",
    "ja": "夕方の明かりに照らされたレヴィ中心部、雪の通りに並ぶ店と歩く人たち。",
    "es": "El centro de Levi al anochecer, con tiendas y gente en una calle nevada.",
    "pt-BR": "O centro de Levi à luz do fim do dia, com lojas e pedestres em uma rua coberta de neve.",
    "zh-CN": "暮色中的莱维中心，积雪的街上有店铺和行人。",
    "ko": "저녁 불빛 속 레비 중심가, 눈 덮인 거리의 상점과 행인들.",
    "fr": "Le centre de Levi le soir, avec ses boutiques et des passants dans la rue enneigée.",
    "it": "Il centro di Levi di sera, con i negozi e i passanti sulla strada innevata.",
    "nl": "Het centrum van Levi in het avondlicht, met winkels en wandelaars in een besneeuwde straat.",
    "sv": "Levis centrum i kvällsljus, med butiker och folk på en snöig gata."
   },
   "caption": {
    "en": "Levi village centre in the evening, with shops and people on a snowy street.",
    "fi": "Levin keskusta iltavalossa, liikkeet ja kävelijöitä lumisella kadulla.",
    "de": "Das Zentrum von Levi am Abend, mit Geschäften und Spaziergängern auf der verschneiten Straße.",
    "ja": "夕方の明かりに照らされたレヴィ中心部、雪の通りに並ぶ店と歩く人たち。",
    "es": "El centro de Levi al anochecer, con tiendas y gente en una calle nevada.",
    "pt-BR": "O centro de Levi à luz do fim do dia, com lojas e pedestres em uma rua coberta de neve.",
    "zh-CN": "暮色中的莱维中心，积雪的街上有店铺和行人。",
    "ko": "저녁 불빛 속 레비 중심가, 눈 덮인 거리의 상점과 행인들.",
    "fr": "Le centre de Levi le soir, avec ses boutiques et des passants dans la rue enneigée.",
    "it": "Il centro di Levi di sera, con i negozi e i passanti sulla strada innevata.",
    "nl": "Het centrum van Levi in het avondlicht, met winkels en wandelaars in een besneeuwde straat.",
    "sv": "Levis centrum i kvällsljus, med butiker och folk på en snöig gata."
   },
   "tekija": "Arkke",
   "lisenssi": "CC BY 4.0",
   "lahde": "https://commons.wikimedia.org/wiki/File:Levi_Center_1.jpg",
   "lisenssin_osoite": "https://creativecommons.org/licenses/by/4.0/"
  },
  "inline": [],
  "cardImgs": {
   "kortti-wood-jewel.jpg": {
    "src": "/images/kortit/kortti-wood-jewel-1000.webp",
    "alt": {
     "en": "The Wood Jewel shop window in Levi.",
     "fi": "Wood Jewelin näyteikkuna Levillä.",
     "de": "Das Schaufenster von Wood Jewel in Levi.",
     "ja": "The Wood Jewel shop window in Levi.",
     "es": "The Wood Jewel shop window in Levi.",
     "pt-BR": "The Wood Jewel shop window in Levi.",
     "zh-CN": "The Wood Jewel shop window in Levi.",
     "ko": "The Wood Jewel shop window in Levi.",
     "fr": "La vitrine de Wood Jewel à Levi.",
     "it": "La vetrina di Wood Jewel a Levi.",
     "nl": "The Wood Jewel shop window in Levi.",
     "sv": "The Wood Jewel shop window in Levi."
    },
    "caption": {
     "en": "The Wood Jewel shop window in Levi.",
     "fi": "Wood Jewelin näyteikkuna Levillä.",
     "de": "Das Schaufenster von Wood Jewel in Levi.",
     "ja": "The Wood Jewel shop window in Levi.",
     "es": "The Wood Jewel shop window in Levi.",
     "pt-BR": "The Wood Jewel shop window in Levi.",
     "zh-CN": "The Wood Jewel shop window in Levi.",
     "ko": "The Wood Jewel shop window in Levi.",
     "fr": "La vitrine de Wood Jewel à Levi.",
     "it": "La vetrina di Wood Jewel a Levi.",
     "nl": "The Wood Jewel shop window in Levi.",
     "sv": "The Wood Jewel shop window in Levi."
    },
    "tekija": "LaplandVibes",
    "lisenssi": "oma kuva 14.10.2026",
    "lisenssin_osoite": null,
    "lahde": null
   }
  }
 },
 "yllas": {
  "key": "yllas",
  "slug": "yllas",
  "path": "/yllas/",
  "langs": {
   "en": {
    "title": "Ylläs shops in Äkäslompolo and Ylläsjärvi",
    "kuvaus": "Ylläs has two villages, each with its own shops. Where to find handicrafts, a lamp made of old pine, groceries and gifts without driving round the fell.",
    "h1": "Ylläs shops, village by village",
    "johdanto": "Before you go shopping, check which village you are staying in. Äkäslompolo and Ylläsjärvi lie on opposite sides of the fell, and most of the craft shops are in Äkäslompolo. This page shows what each village sells and when it is worth crossing to the other side.",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "Tunturintie in Äkäslompolo is the shopping street",
      "kappaleet": [
       "Three addresses sit along one road, at numbers 6, 16 and 22. Park once and walk the rest."
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki, Tunturintie 6",
        "kappaleet": [
         "In 1970 Maila Alatalo started selling homemade handicrafts, reindeer antlers and hides in the yard of the childhood home, in March and April. Two years later a building was moved to the site, and today the second generation runs the shop. It calls itself the largest of its kind in Ylläs. Look for one-off pieces in weathered pine, bone, antler and glass, or get mittens and slippers for the same evening. It stands at the village junction."
        ],
        "kortti": {
         "myy": "Wood, antler and leather crafts, jewellery and knitwear",
         "tekee": "Mostly other makers’ handicrafts",
         "matka": "At the Äkäslompolo junction",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel, Tunturintie 16",
        "kappaleet": [
         "A knife from here has not travelled far. It is made at the Wood Jewel workshop in Kolari, the municipality Äkäslompolo belongs to. The company makes about 50,000 knives a year and engraves a name on the blade for free. If you arrive through Kolari by train or car, there is another shop close to the workshop on Jokijalantie."
        ],
        "kortti": {
         "myy": "Knives, kuksa cups and antler items",
         "tekee": "Made in its own workshop in Kolari",
         "matka": "In Äkäslompolo village",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Tunturintie 22",
        "kappaleet": [
         "Some of the most unusual craft work in Ylläs is shown in a café. Vesa Kaulanen from Äkäslompolo makes table lamps, wall lights and candle holders from kelo, pine that has dried and turned grey standing up, and from reindeer antler. Now and then a beaver has helped with the wood. You can order a lamp or a cabin name sign to your own measurements. The sales exhibition is at Cafe & Kitchen Well. Call before a long drive, because only finished pieces are on show."
        ],
        "kortti": {
         "myy": "Lamps and candle holders in weathered pine and antler",
         "tekee": "Handmade in Äkäslompolo",
         "matka": "On display in a café in Äkäslompolo village",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "Groceries and Alko in one stop",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Jounin Kauppa on Sannanrannantie is the hub of the village. Besides groceries it has food from small local producers, a cheese counter, a section of Lapland products and the 25-seat Kota Bistro. Alko, the state-run shop for wine and spirits, is in the same building, and there is a visitor information point in the hall. On a busy changeover day you can fill your basket online and just collect it."
        ],
        "kortti": {
         "myy": "Groceries, small producers’ food and souvenirs",
         "tekee": "Sells other makers’ products",
         "matka": "In the centre of Äkäslompolo",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "On the Ylläsjärvi side",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "If you are staying in Ylläsjärvi, you can buy your gifts without circling the fell. Ylläspuoti sells souvenirs and handicrafts by the lake at Tirroniementie 2, and it stocks UniKelo lamps too. The products are made by others. For food, the village has K-Market Eelin kauppa, and there is a smaller grocery shop at the ski resort."
        ],
        "kortti": {
         "myy": "Souvenirs and handicrafts",
         "tekee": "Sells other makers’ work",
         "matka": "In Ylläsjärvi village",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "Between the villages without a car",
      "kappaleet": [
       "The ski bus runs from Äkäslompolo and Ylläsjärvi to the fell and round to the other side. Check the timetable before a shopping trip."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Details of the ski bus, the airport bus and the bus from Kolari station are in the [Ylläs transport guide](https://laplandtransport.com/city/yllas/).",
     "ankkuri": "Ylläs transport guide",
     "osoite": "https://laplandtransport.com/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Which grocery shops are there in Ylläs?",
      "vastaus": "Äkäslompolo has K-Market Jounin Kauppa and Ylläsjärvi village has K-Market Eelin kauppa. The ski resort in Ylläsjärvi also has a smaller grocery shop."
     },
     {
      "id": "k2",
      "kysymys": "What does Jounin Kauppa sell?",
      "vastaus": "Groceries, speciality cheeses, food from small producers, Lapland products, souvenirs, clothes and household goods. You can also eat at its Kota Bistro."
     },
     {
      "id": "k3",
      "kysymys": "Is there an Alko in Ylläs?",
      "vastaus": "Yes, in Äkäslompolo, in the same building as K-Market Jounin Kauppa."
     }
    ]
   },
   "fi": {
    "title": "Ylläksen kaupat Äkäslompolossa ja Ylläsjärvellä",
    "kuvaus": "Ylläksellä on kaksi kylää ja kummallakin omat kauppansa. Mistä saat käsityöt, kelolampun, mökin ruoat ja tuliaiset ilman turhaa ajoa tunturin ympäri.",
    "h1": "Ylläksen kaupat kylä kerrallaan",
    "johdanto": "Ennen kuin lähdet ostoksille, katso kummassa kylässä asut. Äkäslompolo ja Ylläsjärvi ovat tunturin eri puolilla, ja useimmat käsityöliikkeet ovat Äkäslompolossa. Tästä näet, mitä kummassakin kylässä myydään ja milloin tunturin toiselle puolelle kannattaa lähteä.",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "Äkäslompolon Tunturintie on Ylläksen ostoskatu",
      "kappaleet": [
       "Kolme osoitetta on saman tien varrella, numeroissa 6, 16 ja 22. Voit siis jättää auton yhteen paikkaan ja kävellä loput."
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki, Tunturintie 6",
        "kappaleet": [
         "Maila Alatalo alkoi vuonna 1970 myydä käsitöitään, poronsarvia ja taljoja synnyinkotinsa pihalla maalis- ja huhtikuussa. Kaksi vuotta myöhemmin paikalle siirrettiin rakennus, ja nyt kauppaa pitää jo toinen sukupolvi. Se kutsuu itseään lajissaan Ylläksen suurimmaksi. Hae täältä kelosta, luusta, sarvesta ja lasista tehtyjä esineitä, jotka ovat tekijöidensä yksittäiskappaleita, tai lapaset ja tossut vielä samalle illalle. Kauppa on kylän risteyksessä."
        ],
        "kortti": {
         "myy": "Puu-, sarvi- ja nahkatöitä, koruja ja neuleita",
         "tekee": "Pääosin muiden käsityötä",
         "matka": "Äkäslompolon risteyksessä",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel, Tunturintie 16",
        "kappaleet": [
         "Täältä ostettu puukko on kulkenut lyhyen matkan. Se tehdään Kolarin verstaalla, eli samassa kunnassa kuin Äkäslompolo. Yritys valmistaa vuodessa noin 50 000 puukkoa, ja niiden terään saa nimen ilmaiseksi. Jos tulet junalla tai autolla Kolarin kautta, verstaan lähellä Jokijalantiellä on toinen myymälä."
        ],
        "kortti": {
         "myy": "Puukkoja, kuksia ja poronsarvitöitä",
         "tekee": "Tekee itse Kolarin verstaalla",
         "matka": "Äkäslompolon kylällä",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Tunturintie 22",
        "kappaleet": [
         "Osa Ylläksen omaperäisimmistä käsitöistä on esillä kahvilassa. Äkäslompololainen Vesa Kaulanen tekee pöytälamppuja, seinävaloja ja kynttilänjalkoja kelosta ja poronsarvesta, ja joissakin puissa on ollut apulaisena majava. Mökin nimikyltin tai lampun voi tilata omilla mitoilla. Myyntinäyttely on Cafe & Kitchen Wellissä. Soita ennen kuin ajat kaukaa, sillä esillä on vain se, mitä juuri nyt on valmiina."
        ],
        "kortti": {
         "myy": "Valaisimia ja kynttilänjalkoja kelosta ja sarvesta",
         "tekee": "Tekee itse Äkäslompolossa",
         "matka": "Esillä kahvilassa Äkäslompolon kylällä",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "Ruokaostokset ja Alko samalla käynnillä",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Jounin Kauppa on kylän keskipiste Sannanrannantiellä. Ruokahyllyjen lisäksi siellä on paikallisten pientuottajien tuotteita, juustotiski, Lappi-tuotteiden osasto ja 25-paikkainen Kota Bistro. Alko on samassa talossa, ja aulassa on matkailijan infopiste. Kiireisenä vaihtopäivänä voit koota ostoskorin etukäteen verkossa ja vain noutaa sen."
        ],
        "kortti": {
         "myy": "Ruokaa, pientuottajien herkkuja ja matkamuistoja",
         "tekee": "Myy muiden tuotteita",
         "matka": "Äkäslompolon keskustassa",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "Ylläsjärven puolella",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "Ylläsjärvellä asuvan ei tarvitse kiertää tunturia tuliaisten takia. Ylläspuoti myy matkamuistoja ja käsitöitä järven rannalla osoitteessa Tirroniementie 2, ja siellä on myös UniKelon lamppuja. Tavara on muiden tekemää. Kylän ruokakauppa on K-Market Eelin kauppa, ja pienempi kauppa on hiihtokeskuksessa."
        ],
        "kortti": {
         "myy": "Matkamuistoja ja käsitöitä",
         "tekee": "Myy muiden töitä",
         "matka": "Ylläsjärven kylällä",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "Kylien väli ilman autoa",
      "kappaleet": [
       "Skibussi ajaa Äkäslompolosta ja Ylläsjärveltä tunturiin ja sen toiselle puolelle. Katso aikataulu ennen ostosreissua."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Skibussin, kenttäbussin ja Kolarin junabussin tiedot löydät [Ylläksen liikenneoppaasta](https://laplandtransport.com/fi/city/yllas/).",
     "ankkuri": "Ylläksen liikenneoppaasta",
     "osoite": "https://laplandtransport.com/fi/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Mitkä ruokakaupat Ylläksellä on?",
      "vastaus": "Äkäslompolossa on K-Market Jounin Kauppa ja Ylläsjärven kylällä K-Market Eelin kauppa. Lisäksi Ylläsjärven hiihtokeskuksessa on pienempi ruokakauppa."
     },
     {
      "id": "k2",
      "kysymys": "Mitä Jounin Kaupassa myydään?",
      "vastaus": "Ruokaa, erikoisjuustoja, pientuottajien herkkuja, Lappi-tuotteita, matkamuistoja, vaatteita ja kodin käyttötavaraa. Kota Bistrossa voi syödä."
     },
     {
      "id": "k3",
      "kysymys": "Onko Ylläksellä Alko?",
      "vastaus": "On, Äkäslompolossa K-Market Jounin Kaupan yhteydessä."
     }
    ]
   },
   "de": {
    "title": "Shops in Ylläs, Äkäslompolo und Ylläsjärvi",
    "kuvaus": "Ylläs hat zwei Dörfer mit eigenen Geschäften. Wo Sie Kunsthandwerk, eine Lampe aus altem Kiefernholz und Lebensmittel finden, ohne das Fjell zu umrunden.",
    "h1": "Einkaufen in Ylläs, Dorf für Dorf",
    "johdanto": "Schauen Sie vor dem Einkaufen nach, in welchem Dorf Sie wohnen. Äkäslompolo und Ylläsjärvi liegen auf verschiedenen Seiten des Fjells, und die meisten Handwerksläden sind in Äkäslompolo. Hier lesen Sie, was es in welchem Dorf gibt und wann sich die Fahrt auf die andere Seite lohnt.",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "Die Einkaufsstraße ist die Tunturintie in Äkäslompolo",
      "kappaleet": [
       "Drei Adressen liegen an derselben Straße, Hausnummer 6, 16 und 22. Parken Sie einmal und gehen Sie den Rest zu Fuß."
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki, Tunturintie 6",
        "kappaleet": [
         "1970 begann Maila Alatalo im Hof des Elternhauses, jeweils im März und April selbst gemachtes Handwerk, Rentiergeweihe und Felle zu verkaufen. Zwei Jahre später wurde ein Haus dorthin versetzt, und heute führt die zweite Generation das Geschäft. Es bezeichnet sich als das größte seiner Art in Ylläs. Suchen Sie nach Einzelstücken aus Kelo-Holz, Knochen, Geweih und Glas, oder nehmen Sie Fäustlinge und Hausschuhe gleich für den Abend mit. Der Laden steht an der Dorfkreuzung."
        ],
        "kortti": {
         "myy": "Handwerk aus Holz, Geweih und Leder, Schmuck und Strickwaren",
         "tekee": "Meist Handwerk anderer Hersteller",
         "matka": "An der Kreuzung in Äkäslompolo",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel, Tunturintie 16",
        "kappaleet": [
         "Ein Messer von hier hat keine lange Reise hinter sich. Es entsteht in der Werkstatt von Wood Jewel in Kolari, der Gemeinde, zu der Äkäslompolo gehört. Das Unternehmen fertigt rund 50.000 Messer im Jahr und graviert kostenlos einen Namen in die Klinge. Wer mit Zug oder Auto über Kolari anreist, findet nahe der Werkstatt an der Jokijalantie einen weiteren Laden."
        ],
        "kortti": {
         "myy": "Messer, Kuksas und Geweihprodukte",
         "tekee": "Fertigt in der eigenen Werkstatt in Kolari",
         "matka": "Im Dorf Äkäslompolo",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Tunturintie 22",
        "kappaleet": [
         "Einige der ungewöhnlichsten Handwerksstücke in Ylläs stehen in einem Café. Vesa Kaulanen aus Äkäslompolo fertigt Tischlampen, Wandleuchten und Kerzenhalter aus Rentiergeweih und aus Kelo, also aus Kiefern, die im Stehen getrocknet und grau geworden sind. Manchmal hat ein Biber am Holz mitgearbeitet. Eine Lampe oder ein Namensschild für die Hütte können Sie nach Maß bestellen. Die Verkaufsausstellung ist im Cafe & Kitchen Well. Rufen Sie vor einer längeren Fahrt an, denn dort stehen nur fertige Stücke."
        ],
        "kortti": {
         "myy": "Lampen und Kerzenhalter aus Kelo-Holz und Geweih",
         "tekee": "In Äkäslompolo von Hand gefertigt",
         "matka": "Ausgestellt in einem Café im Dorf Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "Lebensmittel und Alko unter einem Dach",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Jounin Kauppa an der Sannanrannantie ist der Mittelpunkt des Dorfes. Neben dem üblichen Sortiment gibt es Lebensmittel kleiner Erzeuger, eine Käsetheke, eine Abteilung mit Produkten aus Lappland und das Kota Bistro mit 25 Plätzen. Alko, das staatliche Geschäft für Wein und Spirituosen, ist im selben Gebäude, und in der Halle gibt es eine Touristeninformation. An vollen An- und Abreisetagen füllen Sie den Korb online und holen ihn nur noch ab."
        ],
        "kortti": {
         "myy": "Lebensmittel, Produkte kleiner Erzeuger und Souvenirs",
         "tekee": "Verkauft Produkte anderer Hersteller",
         "matka": "Im Zentrum von Äkäslompolo",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "Auf der Seite von Ylläsjärvi",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "Wer in Ylläsjärvi wohnt, bekommt Mitbringsel, ohne um das Fjell zu fahren. Ylläspuoti verkauft am Seeufer in der Tirroniementie 2 Souvenirs und Handwerk, auch die Lampen von UniKelo. Die Produkte stammen von anderen Herstellern. Lebensmittel gibt es im Dorf bei K-Market Eelin kauppa, und im Skigebiet ist ein kleinerer Lebensmittelladen."
        ],
        "kortti": {
         "myy": "Souvenirs und Handwerk",
         "tekee": "Verkauft Arbeiten anderer Hersteller",
         "matka": "Im Dorf Ylläsjärvi",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "Ohne Auto von Dorf zu Dorf",
      "kappaleet": [
       "Der Skibus fährt von Äkäslompolo und Ylläsjärvi zum Fjell und weiter auf die andere Seite. Sehen Sie vor dem Einkaufen in den Fahrplan."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Alles zu Skibus, Flughafenbus und dem Bus vom Bahnhof Kolari steht im [Verkehrsratgeber für Ylläs](https://laplandtransport.com/de/city/yllas/).",
     "ankkuri": "Verkehrsratgeber für Ylläs",
     "osoite": "https://laplandtransport.com/de/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Welche Lebensmittelgeschäfte gibt es in Ylläs?",
      "vastaus": "In Äkäslompolo gibt es K-Market Jounin Kauppa und im Dorf Ylläsjärvi K-Market Eelin kauppa. Auch im Skigebiet von Ylläsjärvi ist ein kleinerer Lebensmittelladen."
     },
     {
      "id": "k2",
      "kysymys": "Was verkauft Jounin Kauppa?",
      "vastaus": "Lebensmittel, Käsespezialitäten, Produkte kleiner Erzeuger, Waren aus Lappland, Souvenirs, Kleidung und Haushaltswaren. Im Kota Bistro können Sie auch essen."
     },
     {
      "id": "k3",
      "kysymys": "Gibt es in Ylläs ein Alko?",
      "vastaus": "Ja, in Äkäslompolo, im selben Gebäude wie K-Market Jounin Kauppa."
     }
    ]
   },
   "ja": {
    "title": "ユッラスのお店、アカスロンポロとユッラスヤルヴィ",
    "kuvaus": "ユッラスには2つの村があり、それぞれにお店があります。フェルをぐるりと回らなくても、手工芸品、立ち枯れの松のランプ、コテージ用の食料品、お土産が買える場所を紹介します。",
    "h1": "ユッラスのお店を村ごとに案内",
    "johdanto": "買い物に出かける前に、どちらの村に泊まっているかを確かめましょう。アカスロンポロとユッラスヤルヴィはフェル（なだらかな山）をはさんで反対側にあり、手工芸品の店はほとんどがアカスロンポロにあります。このページでは、それぞれの村で買えるものと、フェルの向こう側まで出かけたほうがよいのはどんなときかを紹介します。",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "買い物はアカスロンポロのTunturintieで",
      "kappaleet": [
       "お店は3か所、同じ道沿いの6番、16番、22番にあります。車を一度停めれば、あとは歩いて回れます。"
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki、Tunturintie 6",
        "kappaleet": [
         "Maila Alataloさんは1970年、生家の庭先で、手作りの工芸品、トナカイの角、毛皮を3月と4月に売り始めました。2年後にはその場所に建物が移され、今は2代目が店を営んでいます。同じ種類の店としてはユッラスで最大だと、自ら名乗っています。ケロ（立ち枯れて灰色になった松）、骨、角、ガラスでできた作り手の一点ものを探すもよし、その夜から使うミトンや室内履きを買うもよし。店は村の交差点にあります。"
        ],
        "kortti": {
         "myy": "木、角、革の工芸品、ジュエリー、ニット",
         "tekee": "主に他の作り手の手工芸品",
         "matka": "アカスロンポロの交差点",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel、Tunturintie 16",
        "kappaleet": [
         "ここで買うプーッコ（puukko、フィンランドの小型ナイフ）は、遠くから運ばれてきたものではありません。アカスロンポロと同じ自治体、コラリの工房で作られています。会社は年間約5万本のプーッコを作り、刃には無料で名前を入れてくれます。列車や車でコラリを通るなら、工房に近いJokijalantieにも店があります。"
        ],
        "kortti": {
         "myy": "ナイフ、ククサ、トナカイの角細工",
         "tekee": "コラリの自社工房で制作",
         "matka": "アカスロンポロ村",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo、Tunturintie 22",
        "kappaleet": [
         "ユッラスでもとりわけ個性的な手工芸品の一部は、カフェに展示されています。アカスロンポロのVesa Kaulanenさんは、ケロとトナカイの角で卓上ランプ、壁掛け照明、燭台を作っています。なかには、ビーバーが木の加工を手伝ったものもあります。コテージの表札やランプは、好みの寸法で注文できます。展示販売の会場はCafe & Kitchen Wellです。並んでいるのは今できあがっている品だけなので、遠くから行くときは先に電話をしましょう。"
        ],
        "kortti": {
         "myy": "ケロ（立ち枯れた松）と角の照明や燭台",
         "tekee": "アカスロンポロで手作り",
         "matka": "アカスロンポロ村のカフェに展示",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "食料品とAlkoを一度に",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Sannanrannantieに立つJounin Kauppaは、村の中心的な存在です。食料品のほか、地元の小さな生産者の商品、チーズ売り場、ラップランド製品のコーナー、25席のKota Bistroがあります。同じ建物に国営の酒類販売店Alkoが入り、ロビーには旅行者向けの案内所もあります。宿泊客が入れ替わる忙しい日は、オンラインで先に買い物を済ませ、受け取るだけにすることもできます。"
        ],
        "kortti": {
         "myy": "食料品、小規模生産者の食品、お土産",
         "tekee": "他の作り手の商品を販売",
         "matka": "アカスロンポロの中心部",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "ユッラスヤルヴィ側では",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "ユッラスヤルヴィに泊まっているなら、お土産のためにフェルを回り込む必要はありません。Ylläspuotiは湖のほとりのTirroniementie 2にある店で、お土産と手工芸品を売っています。UniKeloのランプもあります。商品は他の作り手によるものです。村の食料品店はK-Market Eelin kauppaで、スキー場にも小さめの店があります。"
        ],
        "kortti": {
         "myy": "お土産と手工芸品",
         "tekee": "他の作り手の作品を販売",
         "matka": "ユッラスヤルヴィ村",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "車なしで村の間を移動する",
      "kappaleet": [
       "スキーバスは、アカスロンポロとユッラスヤルヴィからフェルへ、さらにその反対側まで走っています。買い物に出る前に時刻表を確認しましょう。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "スキーバス、空港バス、コラリ駅からのバスの情報は、[ユッラスの交通ガイド](https://laplandtransport.com/ja/city/yllas/)にあります。",
     "ankkuri": "ユッラスの交通ガイド",
     "osoite": "https://laplandtransport.com/ja/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "ユッラスにはどんな食料品店がありますか？",
      "vastaus": "アカスロンポロにはK-Market Jounin Kauppa、ユッラスヤルヴィ村にはK-Market Eelin kauppaがあります。ユッラスヤルヴィのスキー場にも、小さめの食料品店があります。"
     },
     {
      "id": "k2",
      "kysymys": "Jounin Kauppaでは何を売っていますか？",
      "vastaus": "食料品、スペシャルティチーズ、小さな生産者のおいしいもの、ラップランド製品、お土産、服、日用品です。Kota Bistroで食事もできます。"
     },
     {
      "id": "k3",
      "kysymys": "ユッラスにAlkoはありますか？",
      "vastaus": "はい、アカスロンポロのK-Market Jounin Kauppaと同じ建物にあります。"
     }
    ]
   },
   "es": {
    "title": "Tiendas de Ylläs en Äkäslompolo y Ylläsjärvi",
    "kuvaus": "Ylläs tiene dos pueblos y cada uno sus propias tiendas. Dónde comprar artesanía, una lámpara de pino viejo, comida y regalos sin rodear el fell en balde.",
    "h1": "Las tiendas de Ylläs, pueblo a pueblo",
    "johdanto": "Antes de salir de compras, mire en qué pueblo se aloja. Äkäslompolo y Ylläsjärvi están en lados opuestos del fell, el monte bajo y redondeado de Laponia, y la mayoría de las tiendas de artesanía están en Äkäslompolo. Aquí verá qué se vende en cada pueblo y cuándo merece la pena pasar al otro lado.",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "Tunturintie, en Äkäslompolo, es la calle comercial de Ylläs",
      "kappaleet": [
       "Hay tres direcciones en la misma calle, en los números 6, 16 y 22. Puede dejar el coche en un sitio y hacer el resto a pie."
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki, Tunturintie 6",
        "kappaleet": [
         "En 1970, Maila Alatalo empezó a vender su artesanía, astas de reno y pieles en el patio de su casa natal, en marzo y abril. Dos años después se trasladó allí un edificio, y hoy la tienda la lleva ya la segunda generación. Se presenta como la más grande de Ylläs en su género. Busque aquí objetos de kelo (pino seco y gris que murió en pie), hueso, asta y vidrio, hechos de uno en uno por sus autores, o unas manoplas y unas zapatillas de casa para esa misma noche. La tienda está en el cruce del pueblo."
        ],
        "kortti": {
         "myy": "Piezas de madera, asta y cuero, joyas y prendas de punto",
         "tekee": "Sobre todo artesanía de otros",
         "matka": "En el cruce de Äkäslompolo",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel, Tunturintie 16",
        "kappaleet": [
         "El puukko (cuchillo finlandés) que compre aquí habrá hecho un viaje corto. Se fabrica en el taller de Kolari, en el mismo municipio que Äkäslompolo. La empresa hace unos 50.000 puukkos al año y graba gratis un nombre en la hoja. Si llega por Kolari en tren o en coche, hay otra tienda cerca del taller, en Jokijalantie."
        ],
        "kortti": {
         "myy": "Cuchillos, kuksas y piezas de asta de reno",
         "tekee": "Se hace en su propio taller de Kolari",
         "matka": "En el pueblo de Äkäslompolo",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Tunturintie 22",
        "kappaleet": [
         "Parte de la artesanía más original de Ylläs se expone en un café. Vesa Kaulanen, de Äkäslompolo, hace lámparas de mesa, apliques y portavelas de kelo y asta de reno, y con algunas maderas le ha echado una mano un castor. Puede encargar a medida una lámpara o el cartel con el nombre de su cabaña. La exposición con venta está en Cafe & Kitchen Well. Llame antes de venir desde lejos, porque solo se expone lo que está terminado en ese momento."
        ],
        "kortti": {
         "myy": "Lámparas y portavelas de kelo y asta de reno",
         "tekee": "Se hace a mano en Äkäslompolo",
         "matka": "Expuesto en un café del pueblo de Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "La compra y Alko en una sola parada",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Jounin Kauppa, en Sannanrannantie, es el centro de la vida del pueblo. Además de alimentación tiene artículos de pequeños productores locales, un mostrador de quesos, una sección de productos de Laponia y el Kota Bistro, de 25 plazas. En el mismo edificio está Alko, la tienda estatal de bebidas alcohólicas, y en el vestíbulo hay un punto de información para viajeros. En los ajetreados días de cambio de huéspedes, puede hacer la compra por internet de antemano y pasar solo a recogerla."
        ],
        "kortti": {
         "myy": "Comida, delicias de pequeños productores y recuerdos",
         "tekee": "Vende productos de otros",
         "matka": "En el centro de Äkäslompolo",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "En el lado de Ylläsjärvi",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "Si se aloja en Ylläsjärvi, no tiene que rodear el fell para comprar regalos. Ylläspuoti vende recuerdos y artesanía a orillas del lago, en Tirroniementie 2, y también tiene lámparas de UniKelo. Los productos los hacen otros. El supermercado del pueblo es K-Market Eelin kauppa, y hay una tienda más pequeña en la estación de esquí."
        ],
        "kortti": {
         "myy": "Recuerdos y artesanía",
         "tekee": "Vende trabajos de otros",
         "matka": "En el pueblo de Ylläsjärvi",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "De un pueblo a otro sin coche",
      "kappaleet": [
       "El esquibús va de Äkäslompolo y de Ylläsjärvi al fell y al otro lado. Mire el horario antes de salir de compras."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Los datos del esquibús, del autobús del aeropuerto y del autobús de la estación de Kolari están en la [guía de transporte de Ylläs](https://laplandtransport.com/es/city/yllas/).",
     "ankkuri": "guía de transporte de Ylläs",
     "osoite": "https://laplandtransport.com/es/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Qué supermercados hay en Ylläs?",
      "vastaus": "En Äkäslompolo está K-Market Jounin Kauppa y en el pueblo de Ylläsjärvi, K-Market Eelin kauppa. Además, la estación de esquí de Ylläsjärvi tiene una tienda de alimentación más pequeña."
     },
     {
      "id": "k2",
      "kysymys": "¿Qué se vende en Jounin Kauppa?",
      "vastaus": "Alimentación, quesos especiales, delicias de pequeños productores, productos de Laponia, recuerdos, ropa y artículos para el hogar. En el Kota Bistro se puede comer."
     },
     {
      "id": "k3",
      "kysymys": "¿Hay tienda Alko en Ylläs?",
      "vastaus": "Sí, en Äkäslompolo, en el mismo edificio que K-Market Jounin Kauppa."
     }
    ]
   },
   "pt-BR": {
    "title": "Lojas em Ylläs, nas vilas de Äkäslompolo e Ylläsjärvi",
    "kuvaus": "Ylläs tem duas vilas, cada uma com as próprias lojas. Onde achar artesanato, luminária de pinho kelo, comida e lembranças sem dar a volta no fell à toa.",
    "h1": "As lojas de Ylläs, vila por vila",
    "johdanto": "Antes de sair para as compras, veja em qual vila fica a sua hospedagem. Äkäslompolo e Ylläsjärvi estão em lados opostos do fell (montanha baixa e arredondada), e a maioria das lojas de artesanato está em Äkäslompolo. Aqui você vê o que cada vila vende e quando vale a pena ir até o outro lado.",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "A rua das compras é a Tunturintie, em Äkäslompolo",
      "kappaleet": [
       "São três endereços na mesma rua, nos números 6, 16 e 22. Dá para deixar o carro em um só lugar e fazer o resto a pé."
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki, Tunturintie 6",
        "kappaleet": [
         "Em 1970, Maila Alatalo começou a vender no quintal da casa onde nasceu, nos meses de março e abril, seu artesanato, chifres de rena e peles. Dois anos depois, uma construção foi transferida para o local, e hoje quem cuida da loja é a segunda geração. A loja diz ser a maior do gênero em Ylläs. Procure aqui peças de pinho kelo, osso, chifre e vidro, feitas uma a uma por seus autores, ou luvas e pantufas para usar na mesma noite. A loja fica no cruzamento da vila."
        ],
        "kortti": {
         "myy": "Artesanato em madeira, chifre e couro, joias e malhas",
         "tekee": "Principalmente artesanato feito por outros",
         "matka": "No cruzamento de Äkäslompolo",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel, Tunturintie 16",
        "kappaleet": [
         "O puukko (faca finlandesa) comprado aqui viajou pouco. Ele é feito na oficina de Kolari, município a que Äkäslompolo também pertence. A empresa fabrica cerca de 50.000 puukkos por ano e grava um nome na lâmina de graça. Se você chega de trem ou de carro por Kolari, há outra loja perto da oficina, na Jokijalantie."
        ],
        "kortti": {
         "myy": "Facas, kuksas e peças de chifre de rena",
         "tekee": "Faz as peças na própria oficina, em Kolari",
         "matka": "Na vila de Äkäslompolo",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Tunturintie 22",
        "kappaleet": [
         "Parte do artesanato mais original de Ylläs está exposta em um café. Vesa Kaulanen, de Äkäslompolo, faz abajures, luminárias de parede e castiçais de chifre de rena e de kelo, o pinheiro que secou em pé e ficou cinza. Em algumas das madeiras, um castor deu uma mãozinha. Dá para encomendar sob medida uma luminária ou a placa com o nome do chalé. A exposição, com peças à venda, fica no Cafe & Kitchen Well. Ligue antes de vir de longe, porque só fica exposto o que está pronto no momento."
        ],
        "kortti": {
         "myy": "Luminárias e castiçais de pinho kelo e chifre de rena",
         "tekee": "Faz as peças em Äkäslompolo",
         "matka": "Em exposição em um café na vila de Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "Mercado e Alko em uma parada só",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "O Jounin Kauppa, na Sannanrannantie, é o coração da vila. Além dos alimentos, tem produtos de pequenos produtores locais, balcão de queijos, uma seção de produtos da Lapônia e o Kota Bistro, com 25 lugares. A Alko, loja estatal de bebidas alcoólicas, fica no mesmo prédio, e no saguão há um ponto de informações turísticas. No corre-corre do dia de troca de hóspedes, você pode montar a cesta pela internet e só passar para buscar."
        ],
        "kortti": {
         "myy": "Alimentos, quitutes de pequenos produtores e lembranças",
         "tekee": "Vende produtos de outros fabricantes",
         "matka": "No centro de Äkäslompolo",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "Do lado de Ylläsjärvi",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "Quem fica em Ylläsjärvi não precisa dar a volta no fell por causa das lembranças. A Ylläspuoti vende lembranças e artesanato à beira do lago, na Tirroniementie 2, e também tem luminárias da UniKelo. As peças são feitas por outros. O mercado da vila é o K-Market Eelin kauppa, e há um menor na estação de esqui."
        ],
        "kortti": {
         "myy": "Lembranças e artesanato",
         "tekee": "Vende peças de outros artesãos",
         "matka": "Na vila de Ylläsjärvi",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "De uma vila à outra sem carro",
      "kappaleet": [
       "O ônibus de esqui sai de Äkäslompolo e de Ylläsjärvi, vai até o fell e segue para o outro lado. Veja o horário antes de sair para as compras."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "As informações sobre o ônibus de esqui, o ônibus do aeroporto e o ônibus da estação de trem de Kolari estão no [guia de transporte de Ylläs](https://laplandtransport.com/br/city/yllas/).",
     "ankkuri": "guia de transporte de Ylläs",
     "osoite": "https://laplandtransport.com/br/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Quais mercados há em Ylläs?",
      "vastaus": "Em Äkäslompolo fica o K-Market Jounin Kauppa, e na vila de Ylläsjärvi, o K-Market Eelin kauppa. A estação de esqui de Ylläsjärvi também tem um mercado menor."
     },
     {
      "id": "k2",
      "kysymys": "O que o Jounin Kauppa vende?",
      "vastaus": "Alimentos, queijos especiais, quitutes de pequenos produtores, produtos da Lapônia, lembranças, roupas e utilidades domésticas. No Kota Bistro, dá para comer."
     },
     {
      "id": "k3",
      "kysymys": "Tem Alko em Ylläs?",
      "vastaus": "Sim, em Äkäslompolo, no mesmo prédio do K-Market Jounin Kauppa."
     }
    ]
   },
   "zh-CN": {
    "title": "于拉斯的商店，阿卡斯隆波洛与于拉斯耶尔维",
    "kuvaus": "于拉斯有两个村子，各有自己的商店。手工艺品、枯松木灯具、度假木屋的食材和礼物分别在哪里买，先看这一页，就不用绕着山丘白跑。",
    "h1": "于拉斯的商店，一村一村逛",
    "johdanto": "出门购物之前，先看看您住在哪个村子。阿卡斯隆波洛和于拉斯耶尔维分别在山丘的两侧，手工艺品店大多在阿卡斯隆波洛。本页告诉您每个村子卖什么，以及什么时候值得去山丘的另一边。",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "Tunturintie，于拉斯的购物街",
      "kappaleet": [
       "三个地址都在阿卡斯隆波洛的同一条路上，门牌是 6 号、16 号和 22 号。车停在一处，其余的走路就到。"
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki，Tunturintie 6",
        "kappaleet": [
         "1970 年的三月和四月，Maila Alatalo 开始在自己出生的老家院子里，卖自制的手工艺品、驯鹿角和驯鹿毛皮。两年后，院子里迁来了一栋房子，如今店铺已由第二代经营。店家自称是于拉斯同类店铺中最大的一家。您可以在这里找用 kelo（站着枯干发灰的松木）、骨头、鹿角和玻璃做的物件，每样只做一件，也可以买一副连指手套和一双便鞋，当晚就穿上。店就在村子的路口。"
        ],
        "kortti": {
         "myy": "木器、鹿角制品、皮具、首饰和针织品",
         "tekee": "以其他制作者的手工艺品为主",
         "matka": "阿卡斯隆波洛的路口",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel，Tunturintie 16",
        "kappaleet": [
         "在这里买的芬兰小刀 puukko，没走多远的路。它在科拉里的工坊制作，而阿卡斯隆波洛就属于科拉里市镇。公司每年制作约 5 万把小刀，刀身可以免费刻名字。如果您坐火车或开车途经科拉里，工坊附近的 Jokijalantie 路上还有一家门店。"
        ],
        "kortti": {
         "myy": "小刀、kuksa 木杯和驯鹿角制品",
         "tekee": "在科拉里的自家工坊制作",
         "matka": "阿卡斯隆波洛村内",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo，Tunturintie 22",
        "kappaleet": [
         "于拉斯最别致的手工艺品，有一部分陈列在咖啡馆里。阿卡斯隆波洛的 Vesa Kaulanen 用 kelo 枯松木和驯鹿角制作台灯、壁灯和烛台，有些木料还有河狸帮过忙。灯具和木屋名牌可以按您要的尺寸定做。展销设在 Cafe & Kitchen Well。从远处开车来之前，请先打电话，因为展出的只有眼下做好的成品。"
        ],
        "kortti": {
         "myy": "kelo 枯松木和驯鹿角做的灯具、烛台",
         "tekee": "在阿卡斯隆波洛亲手制作",
         "matka": "陈列在阿卡斯隆波洛村的咖啡馆里",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "买食品、去 Alko，一趟就够",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Jounin Kauppa 在 Sannanrannantie 路上，是村子的中心。除了食品货架，还有本地小型生产商的产品、奶酪柜台、拉普兰特产区和有 25 个座位的 Kota Bistro。国营酒类商店 Alko 在同一栋楼里，大厅还有游客信息点。度假屋换客的日子人多，可以提前在网上选好商品，到店直接取走。"
        ],
        "kortti": {
         "myy": "食品杂货、小型生产商的美食和纪念品",
         "tekee": "销售其他制作者的产品",
         "matka": "阿卡斯隆波洛中心",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "于拉斯耶尔维这一侧",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "住在于拉斯耶尔维，不必为了买礼物绕过山丘。Ylläspuoti 在湖边出售纪念品和手工艺品，地址是 Tirroniementie 2，店里也有 UniKelo 的灯。商品都由别人制作。村里的食品店是 K-Market Eelin kauppa，滑雪中心还有一家小一些的商店。"
        ],
        "kortti": {
         "myy": "纪念品和手工艺品",
         "tekee": "销售其他制作者的作品",
         "matka": "于拉斯耶尔维村内",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "没有车，怎么往返两村",
      "kappaleet": [
       "滑雪巴士从阿卡斯隆波洛和于拉斯耶尔维开往山丘，也开到山丘的另一侧。出门购物前，请先看时刻表。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "滑雪巴士、机场巴士和科拉里火车站接驳巴士的信息，请看[于拉斯交通指南](https://laplandtransport.com/cn/city/yllas/)。",
     "ankkuri": "于拉斯交通指南",
     "osoite": "https://laplandtransport.com/cn/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "于拉斯有哪些食品店？",
      "vastaus": "阿卡斯隆波洛有 K-Market Jounin Kauppa，于拉斯耶尔维村里有 K-Market Eelin kauppa。另外，于拉斯耶尔维的滑雪中心还有一家较小的食品店。"
     },
     {
      "id": "k2",
      "kysymys": "Jounin Kauppa 卖什么？",
      "vastaus": "食品、特色奶酪、小型生产商的美食、拉普兰特产、纪念品、衣服和家居日用品。还可以在 Kota Bistro 用餐。"
     },
     {
      "id": "k3",
      "kysymys": "于拉斯有 Alko 吗？",
      "vastaus": "有，在阿卡斯隆波洛，和 K-Market Jounin Kauppa 在同一栋楼里。"
     }
    ]
   },
   "ko": {
    "title": "윌래스 상점, 애캐슬롬폴로와 윌래스예르비",
    "kuvaus": "윌래스에는 마을이 두 곳 있고 상점도 따로 있습니다. 펠을 빙 돌지 않고 수공예품과 켈로 소나무 조명, 숙소에서 먹을 식료품, 기념품을 살 수 있는 곳을 알려 드립니다.",
    "h1": "윌래스의 상점, 마을별로 보기",
    "johdanto": "쇼핑하러 나서기 전에 지금 묵는 곳이 어느 마을인지 확인하세요. 애캐슬롬폴로와 윌래스예르비는 펠(완만한 산)을 사이에 두고 반대편에 있고, 수공예품 가게는 대부분 애캐슬롬폴로에 있습니다. 이 페이지에서는 마을마다 무엇을 파는지, 언제 펠 반대편까지 갈 만한지 알려 드립니다.",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "윌래스의 쇼핑 거리, 애캐슬롬폴로 Tunturintie",
      "kappaleet": [
       "세 곳이 한 길을 따라 6번지, 16번지, 22번지에 있습니다. 차는 한 곳에 세워 두고 나머지는 걸어서 다니면 됩니다."
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki, Tunturintie 6",
        "kappaleet": [
         "Maila Alatalo는 1970년, 태어난 집 마당에서 직접 만든 수공예품과 순록 뿔, 털가죽을 팔기 시작했습니다. 3월과 4월의 일이었습니다. 두 해 뒤 그 자리에 건물을 옮겨 왔고, 지금은 다음 세대가 가게를 이어 가고 있습니다. 같은 종류의 가게로는 윌래스에서 가장 크다고 스스로 소개합니다. 켈로(선 채로 말라 잿빛이 된 소나무)와 뼈, 뿔, 유리로 하나씩만 만든 작품을 찾아보거나, 당장 오늘 저녁에 쓸 벙어리장갑과 실내화를 사 보세요. 가게는 마을 교차로에 있습니다."
        ],
        "kortti": {
         "myy": "나무, 뿔, 가죽 공예품과 장신구, 니트",
         "tekee": "대부분 다른 제작자의 수공예품",
         "matka": "애캐슬롬폴로 교차로",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel, Tunturintie 16",
        "kappaleet": [
         "여기서 산 핀란드 칼 푸코(puukko)는 먼 길을 온 물건이 아닙니다. 애캐슬롬폴로가 속한 지자체인 콜라리의 공방에서 만듭니다. 이 회사는 한 해에 푸코를 약 5만 자루 만들며, 칼날에 이름을 무료로 새겨 줍니다. 기차나 자동차로 콜라리를 거쳐 온다면 공방 근처 Jokijalantie에도 매장이 하나 더 있습니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 쿡사 컵, 순록 뿔 공예품",
         "tekee": "콜라리의 자체 공방에서 직접 제작",
         "matka": "애캐슬롬폴로 마을",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Tunturintie 22",
        "kappaleet": [
         "윌래스에서 손꼽히게 개성 있는 수공예품 일부는 카페에 전시되어 있습니다. 애캐슬롬폴로에 사는 Vesa Kaulanen은 켈로와 순록 뿔로 탁상 조명과 벽 조명, 촛대를 만드는데, 어떤 나무는 비버가 거들기도 했습니다. 오두막 문패나 조명은 원하는 치수로 주문할 수 있습니다. 작품은 Cafe & Kitchen Well에서 전시하며 판매합니다. 지금 완성된 것만 볼 수 있으니, 멀리서 차로 온다면 먼저 전화하세요."
        ],
        "kortti": {
         "myy": "켈로 소나무와 순록 뿔로 만든 조명, 촛대",
         "tekee": "애캐슬롬폴로에서 직접 제작",
         "matka": "애캐슬롬폴로 마을의 카페에 전시",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "장보기와 Alko를 한 번에",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Sannanrannantie에 있는 Jounin Kauppa는 마을의 중심입니다. 식료품 외에도 지역 소규모 생산자의 제품과 치즈 코너, 라플란드 제품 코너, 25석 규모의 Kota Bistro가 있습니다. 국영 주류 판매점 Alko가 같은 건물에 있고, 로비에는 여행자 안내소가 있습니다. 숙소 손님이 바뀌어 붐비는 날에는 온라인으로 미리 장바구니를 채워 두고 찾아가기만 하면 됩니다."
        ],
        "kortti": {
         "myy": "식료품, 소규모 생산자의 먹거리, 기념품",
         "tekee": "다른 제작자의 제품 판매",
         "matka": "애캐슬롬폴로 중심가",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "윌래스예르비 쪽",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "윌래스예르비에 묵는다면 기념품 때문에 펠을 돌아갈 필요가 없습니다. Ylläspuoti는 호숫가 Tirroniementie 2번지에서 기념품과 수공예품을 팔고, UniKelo의 조명도 있습니다. 물건은 다른 제작자가 만든 것입니다. 마을의 식료품점은 K-Market Eelin kauppa이고, 스키 리조트에도 더 작은 식료품점이 있습니다."
        ],
        "kortti": {
         "myy": "기념품과 수공예품",
         "tekee": "다른 제작자의 작품 판매",
         "matka": "윌래스예르비 마을",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "차 없이 두 마을 오가기",
      "kappaleet": [
       "스키 버스는 애캐슬롬폴로와 윌래스예르비에서 펠까지, 그리고 펠 반대편까지 운행합니다. 쇼핑하러 가기 전에 시간표를 확인하세요."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "스키 버스와 공항버스, 콜라리역 버스 정보는 [윌래스 교통 안내](https://laplandtransport.com/kr/city/yllas/)에 있습니다.",
     "ankkuri": "윌래스 교통 안내",
     "osoite": "https://laplandtransport.com/kr/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "윌래스에는 어떤 식료품점이 있나요?",
      "vastaus": "애캐슬롬폴로에는 K-Market Jounin Kauppa가, 윌래스예르비 마을에는 K-Market Eelin kauppa가 있습니다. 윌래스예르비의 스키 리조트에도 더 작은 식료품점이 있습니다."
     },
     {
      "id": "k2",
      "kysymys": "Jounin Kauppa에서는 무엇을 파나요?",
      "vastaus": "식료품과 특색 있는 치즈, 소규모 생산자의 먹거리, 라플란드 제품, 기념품, 옷, 생활용품을 팝니다. Kota Bistro에서 식사도 할 수 있습니다."
     },
     {
      "id": "k3",
      "kysymys": "윌래스에 Alko가 있나요?",
      "vastaus": "네, 애캐슬롬폴로의 K-Market Jounin Kauppa와 같은 건물에 있습니다."
     }
    ]
   },
   "fr": {
    "title": "Boutiques à Ylläs, Äkäslompolo et Ylläsjärvi",
    "kuvaus": "Ylläs a deux villages, chacun avec ses boutiques. Où trouver de l’artisanat, une lampe en vieux pin et des courses sans faire le tour du mont.",
    "h1": "Boutiques à Ylläs, village par village",
    "johdanto": "Avant d’aller faire vos achats, vérifiez dans quel village vous logez. Äkäslompolo et Ylläsjärvi sont de part et d’autre du mont, et la plupart des boutiques d’artisanat sont à Äkäslompolo. Cette page montre ce que l’on trouve dans chaque village et quand il vaut la peine de passer de l’autre côté.",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "À Äkäslompolo, la rue des boutiques est Tunturintie",
      "kappaleet": [
       "Trois adresses se suivent sur la même route, aux numéros 6, 16 et 22. Garez-vous une fois et faites le reste à pied."
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki, Tunturintie 6",
        "kappaleet": [
         "En 1970, Maila Alatalo s’est mise à vendre en mars et en avril des objets faits maison, des bois de renne et des peaux dans la cour de la maison familiale. Deux ans plus tard, un bâtiment y a été déplacé, et c’est aujourd’hui la deuxième génération qui tient la boutique. Elle se présente comme la plus grande du genre à Ylläs. Cherchez les pièces uniques en bois de kelo, en os, en bois de renne et en verre, ou prenez des moufles et des chaussons pour le soir même. Elle est au carrefour du village."
        ],
        "kortti": {
         "myy": "Objets en bois, en bois de renne et en cuir, bijoux et tricots",
         "tekee": "Surtout l’artisanat d’autres fabricants",
         "matka": "Au carrefour d’Äkäslompolo",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel, Tunturintie 16",
        "kappaleet": [
         "Un couteau acheté ici n’a pas beaucoup voyagé. Il est fabriqué à l’atelier Wood Jewel de Kolari, la commune dont fait partie Äkäslompolo. L’entreprise fabrique environ 50 000 couteaux par an et grave gratuitement un nom sur la lame. Si vous arrivez par Kolari, en train ou en voiture, il y a une autre boutique près de l’atelier, sur Jokijalantie."
        ],
        "kortti": {
         "myy": "Couteaux, kuksas et objets en bois de renne",
         "tekee": "Fabriqué dans son atelier de Kolari",
         "matka": "Au village d’Äkäslompolo",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Tunturintie 22",
        "kappaleet": [
         "Parmi les objets artisanaux les plus insolites d’Ylläs, certains sont exposés dans un café. À Äkäslompolo, Vesa Kaulanen fabrique des lampes de table, des appliques et des bougeoirs en bois de renne et en kelo, du pin séché et devenu gris sur pied. De temps en temps, un castor a aidé à travailler le bois. Vous pouvez commander une lampe ou une plaque au nom de votre chalet, à vos mesures. L’exposition-vente est au Cafe & Kitchen Well. Appelez avant un long trajet, car seules des pièces terminées sont exposées."
        ],
        "kortti": {
         "myy": "Lampes et bougeoirs en kelo et en bois de renne",
         "tekee": "Fait à la main à Äkäslompolo",
         "matka": "Exposé dans un café du village d’Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "Courses et Alko au même endroit",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Jounin Kauppa, sur Sannanrannantie, est le cœur du village. En plus des courses, on y trouve les produits de petits producteurs, un rayon fromage à la coupe, un rayon de produits de Laponie et le Kota Bistro, avec 25 places. Alko, le magasin d’État pour le vin et les spiritueux, est dans le même bâtiment, et il y a un point d’information touristique dans le hall. Les jours d’arrivée et de départ, quand il y a du monde, remplissez votre panier en ligne et passez simplement le prendre."
        ],
        "kortti": {
         "myy": "Courses, produits de petits producteurs et souvenirs",
         "tekee": "Vend les produits d’autres fabricants",
         "matka": "Au centre d’Äkäslompolo",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "Du côté d’Ylläsjärvi",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "Si vous logez à Ylläsjärvi, vous pouvez acheter vos cadeaux sans faire le tour du mont. Au bord du lac, au 2 Tirroniementie, Ylläspuoti vend des souvenirs et de l’artisanat, ainsi que les lampes d’UniKelo. Les produits viennent d’autres fabricants. Pour les courses, le village a le K-Market Eelin kauppa, et il y a une épicerie plus petite à la station de ski."
        ],
        "kortti": {
         "myy": "Souvenirs et artisanat",
         "tekee": "Vend le travail d’autres fabricants",
         "matka": "Au village d’Ylläsjärvi",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "D’un village à l’autre sans voiture",
      "kappaleet": [
       "Le ski-bus part d’Äkäslompolo et d’Ylläsjärvi vers les pistes et passe de l’autre côté du mont. Regardez les horaires avant de partir faire vos achats."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Le ski-bus, le bus de l’aéroport et celui de la gare de Kolari sont détaillés dans le [guide des transports d’Ylläs](https://laplandtransport.com/fr/city/yllas/).",
     "ankkuri": "guide des transports d’Ylläs",
     "osoite": "https://laplandtransport.com/fr/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Quels supermarchés y a-t-il à Ylläs ?",
      "vastaus": "Äkäslompolo a le K-Market Jounin Kauppa et le village d’Ylläsjärvi le K-Market Eelin kauppa. La station de ski d’Ylläsjärvi a aussi une épicerie plus petite."
     },
     {
      "id": "k2",
      "kysymys": "Que vend Jounin Kauppa ?",
      "vastaus": "Des courses, des fromages, des produits de petits producteurs, des spécialités de Laponie, des souvenirs, des vêtements et des articles pour la maison. On peut aussi manger au Kota Bistro."
     },
     {
      "id": "k3",
      "kysymys": "Y a-t-il un Alko à Ylläs ?",
      "vastaus": "Oui, à Äkäslompolo, dans le même bâtiment que le K-Market Jounin Kauppa."
     }
    ]
   },
   "it": {
    "title": "Negozi a Ylläs, Äkäslompolo e Ylläsjärvi",
    "kuvaus": "Ylläs ha due villaggi, ognuno con i suoi negozi. Dove trovare artigianato, una lampada di vecchio pino e la spesa senza fare il giro del monte.",
    "h1": "Negozi a Ylläs, villaggio per villaggio",
    "johdanto": "Prima di andare per negozi controlli in quale villaggio alloggia. Äkäslompolo e Ylläsjärvi sono ai lati opposti del monte, e quasi tutti i negozi di artigianato sono ad Äkäslompolo. Questa pagina mostra che cosa si trova in ogni villaggio e quando conviene passare dall’altra parte.",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "La via dei negozi è Tunturintie, ad Äkäslompolo",
      "kappaleet": [
       "Tre indirizzi sono sulla stessa strada, ai numeri 6, 16 e 22. Parcheggi una volta e faccia il resto a piedi."
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki, Tunturintie 6",
        "kappaleet": [
         "Nel 1970 Maila Alatalo cominciò a vendere, a marzo e ad aprile, artigianato fatto in casa, corna di renna e pelli nel cortile della casa di famiglia. Due anni dopo vi fu trasferito un edificio, e oggi il negozio è della seconda generazione. Si definisce il più grande del suo genere a Ylläs. Cerchi i pezzi unici in legno di kelo, osso, corno e vetro, oppure prenda muffole e pantofole per la sera stessa. È all’incrocio del villaggio."
        ],
        "kortti": {
         "myy": "Artigianato in legno, corno e pelle, gioielli e maglieria",
         "tekee": "Per lo più artigianato di altri",
         "matka": "All’incrocio di Äkäslompolo",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel, Tunturintie 16",
        "kappaleet": [
         "Un coltello comprato qui non ha fatto molta strada. Nasce nel laboratorio Wood Jewel di Kolari, il comune di cui fa parte Äkäslompolo. L’azienda fa circa 50.000 coltelli l’anno e incide gratis un nome sulla lama. Se arriva passando da Kolari, in treno o in auto, c’è un altro negozio vicino al laboratorio, in Jokijalantie."
        ],
        "kortti": {
         "myy": "Coltelli, kuksa e oggetti in corno",
         "tekee": "Produce nel proprio laboratorio di Kolari",
         "matka": "Nel villaggio di Äkäslompolo",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Tunturintie 22",
        "kappaleet": [
         "Alcuni degli oggetti artigianali più insoliti di Ylläs sono esposti in un caffè. Ad Äkäslompolo Vesa Kaulanen fa lampade da tavolo, applique e portacandele in corno di renna e in kelo, cioè pino seccato e ingrigito in piedi. Ogni tanto al legno ha lavorato anche un castoro. Può ordinare su misura una lampada o una targa con il nome dello chalet. La mostra con vendita è al Cafe & Kitchen Well. Telefoni prima di un viaggio lungo, perché ci sono solo pezzi finiti."
        ],
        "kortti": {
         "myy": "Lampade e portacandele in kelo e corno",
         "tekee": "Fatto a mano ad Äkäslompolo",
         "matka": "Esposto in un caffè del villaggio di Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "Spesa e Alko in una sola sosta",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Jounin Kauppa, in Sannanrannantie, è il cuore del villaggio. Oltre alla spesa di tutti i giorni ha prodotti di piccoli produttori, un banco dei formaggi, un reparto di prodotti della Lapponia e il Kota Bistro da 25 posti. Alko, il negozio statale di vino e superalcolici, è nello stesso edificio, e nell’atrio c’è un punto di informazioni turistiche. Nei giorni affollati di arrivi e partenze può riempire il carrello online e passare solo a ritirarlo."
        ],
        "kortti": {
         "myy": "Alimentari, prodotti di piccoli produttori e souvenir",
         "tekee": "Vende prodotti di altri",
         "matka": "Nel centro di Äkäslompolo",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "Dalla parte di Ylläsjärvi",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "Chi alloggia a Ylläsjärvi può comprare i regali senza fare il giro del monte. In riva al lago, in Tirroniementie 2, Ylläspuoti vende souvenir e artigianato, e tiene anche le lampade di UniKelo. I prodotti sono fatti da altri. Per la spesa il villaggio ha il K-Market Eelin kauppa, e alla stazione sciistica c’è un negozio di alimentari più piccolo."
        ],
        "kortti": {
         "myy": "Souvenir e artigianato",
         "tekee": "Vende lavori di altri",
         "matka": "Nel villaggio di Ylläsjärvi",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "Da un villaggio all’altro senza auto",
      "kappaleet": [
       "Lo skibus va da Äkäslompolo e da Ylläsjärvi alle piste e poi dall’altra parte del monte. Controlli gli orari prima di un giro di acquisti."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Lo skibus, l’autobus dell’aeroporto e quello dalla stazione di Kolari sono nella [guida ai trasporti di Ylläs](https://laplandtransport.com/it/city/yllas/).",
     "ankkuri": "guida ai trasporti di Ylläs",
     "osoite": "https://laplandtransport.com/it/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Quali supermercati ci sono a Ylläs?",
      "vastaus": "Äkäslompolo ha il K-Market Jounin Kauppa e il villaggio di Ylläsjärvi il K-Market Eelin kauppa. Anche alla stazione sciistica di Ylläsjärvi c’è un negozio di alimentari più piccolo."
     },
     {
      "id": "k2",
      "kysymys": "Che cosa vende Jounin Kauppa?",
      "vastaus": "Alimentari, formaggi particolari, prodotti di piccoli produttori, specialità della Lapponia, souvenir, abbigliamento e articoli per la casa. Al Kota Bistro si può anche mangiare."
     },
     {
      "id": "k3",
      "kysymys": "C’è un Alko a Ylläs?",
      "vastaus": "Sì, ad Äkäslompolo, nello stesso edificio del K-Market Jounin Kauppa."
     }
    ]
   },
   "nl": {
    "title": "Winkels in Ylläs, van Äkäslompolo tot Ylläsjärvi",
    "kuvaus": "Ylläs heeft twee dorpen met elk eigen winkels. Lees waar u handwerk, een lamp van oud dennenhout, boodschappen en cadeaus vindt zonder om de berg te rijden.",
    "h1": "Winkels in Ylläs, dorp voor dorp",
    "johdanto": "Kijk voordat u gaat winkelen in welk dorp u logeert. Äkäslompolo en Ylläsjärvi liggen aan weerskanten van de fjäll, een lage, ronde berg, en de meeste ambachtswinkels zitten in Äkäslompolo. Op deze pagina ziet u wat er in elk dorp te koop is en wanneer het loont om naar de andere kant te gaan.",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "De Tunturintie in Äkäslompolo is de winkelstraat",
      "kappaleet": [
       "Drie adressen liggen aan dezelfde weg, op nummer 6, 16 en 22. U kunt de auto dus op één plek laten staan en de rest lopen."
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki, Tunturintie 6",
        "kappaleet": [
         "Maila Alatalo begon in 1970 op het erf van het ouderlijk huis eigen handwerk, rendiergeweien en rendierhuiden te verkopen, in maart en april. Twee jaar later werd er een gebouw naartoe verplaatst, en inmiddels runt de tweede generatie de winkel. Die noemt zichzelf de grootste van Ylläs in zijn soort. Hier vindt u voorwerpen van kelo (staand gedroogd, grijs dennenhout), bot, gewei en glas waarvan er telkens maar één is gemaakt, of wanten en sloffen voor dezelfde avond nog. De winkel staat bij de kruising in het dorp."
        ],
        "kortti": {
         "myy": "Hout-, gewei- en leerwerk, sieraden en breiwerk",
         "tekee": "Vooral handwerk van anderen",
         "matka": "Bij de kruising in Äkäslompolo",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel, Tunturintie 16",
        "kappaleet": [
         "Een puukko (een Fins mes) die u hier koopt, heeft geen lange reis achter de rug. Hij komt uit de werkplaats in Kolari, de gemeente waar ook Äkäslompolo bij hoort. Het bedrijf maakt zo’n 50.000 puukko’s per jaar en zet gratis een naam in het lemmet. Komt u met de trein of de auto via Kolari, dan vindt u vlak bij de werkplaats nog een winkel, aan de Jokijalantie."
        ],
        "kortti": {
         "myy": "Messen, kuksa’s en producten van gewei",
         "tekee": "Zelf gemaakt in de werkplaats in Kolari",
         "matka": "In het dorp Äkäslompolo",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Tunturintie 22",
        "kappaleet": [
         "Een deel van het eigenzinnigste handwerk van Ylläs staat in een café. Vesa Kaulanen uit Äkäslompolo maakt tafellampen, wandlampen en kandelaars van kelo en rendiergewei, en aan sommige stukken hout heeft een bever meegewerkt. Een lamp of een naambord voor uw huisje kunt u op maat bestellen. De verkooptentoonstelling is in Cafe & Kitchen Well. Bel voordat u van ver komt, want er staat alleen wat op dat moment af is."
        ],
        "kortti": {
         "myy": "Lampen en kandelaars van verweerd dennenhout en gewei",
         "tekee": "Zelf gemaakt in Äkäslompolo",
         "matka": "Te zien in een café in het dorp Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "Boodschappen en Alko in één keer",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Jounin Kauppa aan de Sannanrannantie is het middelpunt van het dorp. Naast de gewone boodschappen vindt u er producten van kleine producenten uit de buurt, een kaasafdeling, een hoek met producten uit Lapland en Kota Bistro met 25 plaatsen. Alko, de staatswinkel voor alcohol, zit in hetzelfde gebouw, en in de hal is een informatiepunt voor bezoekers. Op een drukke wisseldag vult u uw mandje vooraf online en hoeft u het alleen nog op te halen."
        ],
        "kortti": {
         "myy": "Boodschappen, lekkers van kleine producenten en souvenirs",
         "tekee": "Verkoopt producten van anderen",
         "matka": "In het centrum van Äkäslompolo",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "Aan de kant van Ylläsjärvi",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "Wie in Ylläsjärvi logeert, hoeft voor cadeaus niet om de fjäll heen. Ylläspuoti verkoopt souvenirs en handwerk aan het meer, op Tirroniementie 2, en heeft ook lampen van UniKelo. Alles is door anderen gemaakt. De supermarkt van het dorp is K-Market Eelin kauppa, en in het skigebied is een kleinere winkel."
        ],
        "kortti": {
         "myy": "Souvenirs en handwerk",
         "tekee": "Verkoopt werk van anderen",
         "matka": "In het dorp Ylläsjärvi",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "Zonder auto van dorp naar dorp",
      "kappaleet": [
       "De skibus rijdt van Äkäslompolo en Ylläsjärvi naar de fjäll en naar de andere kant ervan. Bekijk de dienstregeling voordat u gaat winkelen."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Alles over de skibus, de luchthavenbus en de bus van het station in Kolari leest u in de [vervoersgids voor Ylläs](https://laplandtransport.com/nl/city/yllas/).",
     "ankkuri": "vervoersgids voor Ylläs",
     "osoite": "https://laplandtransport.com/nl/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Welke supermarkten zijn er in Ylläs?",
      "vastaus": "Äkäslompolo heeft K-Market Jounin Kauppa en het dorp Ylläsjärvi heeft K-Market Eelin kauppa. In het skigebied van Ylläsjärvi is ook nog een kleinere levensmiddelenwinkel."
     },
     {
      "id": "k2",
      "kysymys": "Wat verkoopt Jounin Kauppa?",
      "vastaus": "Levensmiddelen, bijzondere kazen, lekkers van kleine producenten, producten uit Lapland, souvenirs, kleding en huishoudelijke spullen. In Kota Bistro kunt u eten."
     },
     {
      "id": "k3",
      "kysymys": "Is er een Alko in Ylläs?",
      "vastaus": "Ja, in Äkäslompolo, in hetzelfde gebouw als K-Market Jounin Kauppa."
     }
    ]
   },
   "sv": {
    "title": "Butiker i Ylläs, i Äkäslompolo och Ylläsjärvi",
    "kuvaus": "Ylläs har två byar med varsina butiker. Här hittar du hantverk, en lampa av torrfura, mat till stugan och presenter utan att köra runt fjället i onödan.",
    "h1": "Butiker i Ylläs, by för by",
    "johdanto": "Kolla vilken by du bor i innan du ger dig ut och handlar. Äkäslompolo och Ylläsjärvi ligger på var sin sida av fjället, och de flesta hantverksbutikerna finns i Äkäslompolo. Här ser du vad som säljs i de båda byarna och när det är värt att ta sig till andra sidan.",
    "osiot": [
     {
      "id": "tunturintie",
      "h2": "Tunturintie i Äkäslompolo är shoppinggatan",
      "kappaleet": [
       "Tre adresser ligger längs samma väg, på nummer 6, 16 och 22. Du kan alltså parkera en gång och gå till resten."
      ],
      "paikat": [
       {
        "id": "mailan-putiikki",
        "h3": "Mailan Putiikki, Tunturintie 6",
        "kappaleet": [
         "År 1970 började Maila Alatalo sälja eget hantverk, renhorn och renskinn på gården till sitt barndomshem i mars och april. Två år senare flyttades ett hus till platsen, och i dag är det andra generationen som driver butiken. Den kallar sig själv störst i sitt slag i Ylläs. Här hittar du föremål av torrfura, ben, horn och glas, vart och ett gjort i ett enda exemplar, eller vantar och tofflor redan till samma kväll. Butiken ligger vid korsningen i byn."
        ],
        "kortti": {
         "myy": "Slöjd i trä, horn och läder, smycken och stickat",
         "tekee": "Mest andras hantverk",
         "matka": "Vid vägkorsningen i Äkäslompolo",
         "linkki": "https://mailanputiikki.fi",
         "aukiolo_linkki": "https://mailanputiikki.fi/mailanputiikki.php"
        }
       },
       {
        "id": "wood-jewel-akaslompolo",
        "h3": "Wood Jewel, Tunturintie 16",
        "kappaleet": [
         "En kniv som du köper här har inte rest långt. Den tillverkas i verkstaden i Kolari, alltså i samma kommun som Äkäslompolo. Företaget gör omkring 50 000 finska puukkoknivar om året och graverar ett namn på bladet gratis. Kommer du via Kolari med tåg eller bil finns det en butik till nära verkstaden, på Jokijalantie."
        ],
        "kortti": {
         "myy": "Knivar, kuksor och hornslöjd",
         "tekee": "Tillverkar själv i verkstaden i Kolari",
         "matka": "I byn Äkäslompolo",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Tunturintie 22",
        "kappaleet": [
         "En del av det mest egensinniga hantverket i Ylläs visas på ett kafé. Vesa Kaulanen från Äkäslompolo gör bordslampor, vägglampor och ljusstakar av kelo, tall som torkat och grånat stående, och av renhorn. Ibland har en bäver hjälpt till med virket. En lampa eller en namnskylt till stugan kan du beställa efter egna mått. Försäljningsutställningen finns på Cafe & Kitchen Well. Ring innan du kör långt, för bara det som är färdigt just nu visas."
        ],
        "kortti": {
         "myy": "Lampor och ljusstakar av torrfura och renhorn",
         "tekee": "Tillverkar själv i Äkäslompolo",
         "matka": "Visas på ett kafé i byn Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     },
     {
      "id": "ruoka",
      "h2": "Matinköp och Alko på samma gång",
      "paikat": [
       {
        "id": "jounin-kauppa",
        "h3": "K-Market Jounin Kauppa",
        "kappaleet": [
         "Jounin Kauppa på Sannanrannantie är byns mittpunkt. Förutom matvaror finns här produkter från lokala småproducenter, en ostdisk, en avdelning med Lapplandsprodukter och Kota Bistro med 25 platser. Alko, den statliga alkoholbutiken, ligger i samma hus, och i entrén finns turistinformation. Är det bytesdag och bråttom kan du fylla varukorgen på nätet i förväg och bara hämta den."
        ],
        "kortti": {
         "myy": "Mat, delikatesser från småproducenter och souvenirer",
         "tekee": "Säljer andra tillverkares produkter",
         "matka": "I centrala Äkäslompolo",
         "linkki": "https://jouninkauppa.com",
         "aukiolo_linkki": "https://jouninkauppa.com"
        }
       }
      ]
     },
     {
      "id": "yllasjarvi",
      "h2": "På Ylläsjärvisidan",
      "paikat": [
       {
        "id": "yllaspuoti",
        "h3": "Ylläspuoti",
        "kappaleet": [
         "Bor du i Ylläsjärvi behöver du inte åka runt fjället för presenternas skull. Ylläspuoti säljer souvenirer och hantverk vid sjön, på Tirroniementie 2, och här finns också UniKelos lampor. Varorna är gjorda av andra. Byns mataffär är K-Market Eelin kauppa, och på skidanläggningen finns en mindre butik."
        ],
        "kortti": {
         "myy": "Souvenirer och hantverk",
         "tekee": "Säljer andras arbeten",
         "matka": "I byn Ylläsjärvi",
         "linkki": "https://visitfinland.com/en/product/624140d2-76d5-465f-ba8f-4aca1342b99f/yllaspuoti-souvenirs-and-handicrafts-from-lapland"
        }
       }
      ]
     },
     {
      "id": "valimatka",
      "h2": "Mellan byarna utan bil",
      "kappaleet": [
       "Skidbussen går från Äkäslompolo och Ylläsjärvi till fjället och vidare till andra sidan. Kolla tidtabellen innan du åker iväg för att handla."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Uppgifter om skidbussen, flygbussen och bussen till tåget i Kolari hittar du i [transportguiden för Ylläs](https://laplandtransport.com/sv/city/yllas/).",
     "ankkuri": "transportguiden för Ylläs",
     "osoite": "https://laplandtransport.com/sv/city/yllas/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Vilka mataffärer finns i Ylläs?",
      "vastaus": "I Äkäslompolo finns K-Market Jounin Kauppa och i byn Ylläsjärvi K-Market Eelin kauppa. Dessutom finns en mindre mataffär på skidanläggningen i Ylläsjärvi."
     },
     {
      "id": "k2",
      "kysymys": "Vad säljer Jounin Kauppa?",
      "vastaus": "Mat, specialostar, delikatesser från småproducenter, Lapplandsprodukter, souvenirer, kläder och hushållsvaror. På Kota Bistro kan du äta."
     },
     {
      "id": "k3",
      "kysymys": "Finns det något Alko i Ylläs?",
      "vastaus": "Ja, i Äkäslompolo, i samma hus som K-Market Jounin Kauppa."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/yllas.jpg",
   "mob": "/images/store/yllas-390.jpg",
   "alt": {
    "en": "The Ylläs gondola lift and the fell slope in winter sunlight.",
    "fi": "Ylläksen gondolihissi ja tunturin rinne talviauringossa.",
    "de": "Die Gondelbahn am Ylläs und der Fjellhang in der Wintersonne.",
    "ja": "冬の日差しを浴びるユッラスのゴンドラリフトとフェルの斜面。",
    "es": "La telecabina de Ylläs y la ladera del fell al sol de invierno.",
    "pt-BR": "O teleférico de Ylläs e a encosta do fell sob o sol de inverno.",
    "zh-CN": "冬日阳光下，于拉斯的吊厢缆车和山坡。",
    "ko": "겨울 햇살을 받은 윌래스의 곤돌라와 펠 비탈.",
    "fr": "La télécabine d’Ylläs et le versant du mont sous le soleil d’hiver.",
    "it": "La cabinovia di Ylläs e il versante del monte al sole d’inverno.",
    "nl": "De gondellift van Ylläs en de helling van de fjäll in de winterzon.",
    "sv": "Gondolliften i Ylläs och fjällsluttningen i vintersol."
   },
   "caption": {
    "en": "The Ylläs gondola lift and the fell slope in winter sunlight.",
    "fi": "Ylläksen gondolihissi ja tunturin rinne talviauringossa.",
    "de": "Die Gondelbahn am Ylläs und der Fjellhang in der Wintersonne.",
    "ja": "冬の日差しを浴びるユッラスのゴンドラリフトとフェルの斜面。",
    "es": "La telecabina de Ylläs y la ladera del fell al sol de invierno.",
    "pt-BR": "O teleférico de Ylläs e a encosta do fell sob o sol de inverno.",
    "zh-CN": "冬日阳光下，于拉斯的吊厢缆车和山坡。",
    "ko": "겨울 햇살을 받은 윌래스의 곤돌라와 펠 비탈.",
    "fr": "La télécabine d’Ylläs et le versant du mont sous le soleil d’hiver.",
    "it": "La cabinovia di Ylläs e il versante del monte al sole d’inverno.",
    "nl": "De gondellift van Ylläs en de helling van de fjäll in de winterzon.",
    "sv": "Gondolliften i Ylläs och fjällsluttningen i vintersol."
   },
   "tekija": "Tatiana Bashinskaya",
   "lisenssi": "CC BY 3.0",
   "lahde": "https://commons.wikimedia.org/wiki/File:Lapland,_Finland_-_panoramio_(7).jpg",
   "lisenssin_osoite": "https://creativecommons.org/licenses/by/3.0/"
  },
  "inline": [],
  "cardImgs": {}
 },
 "saariselka": {
  "key": "saariselka",
  "slug": "saariselka",
  "path": "/saariselka/",
  "langs": {
   "en": {
    "title": "Saariselkä shops in the village and on the fell",
    "kuvaus": "Berry jam, fresh bread, a gift shop on top of Kaunispää fell and a family farm where Granny knits. Four places to shop and how to reach them.",
    "h1": "Saariselkä shops, from village to fell top",
    "johdanto": "Shopping in Saariselkä goes in three directions. The village has a small shopping centre, the fell top has a gift shop, and out along the E75 you will find a family farm and the art shop at Kakslauttanen. Pick the one that is on your way, because each sells something different.",
    "osiot": [
     {
      "id": "kyla",
      "h2": "Edible souvenirs in the village",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "The souvenir here is something to eat. The house makes its own berry jams, jellies, syrups and juices, and its bakery bakes every day. Baked goods are sold from the morning for as long as they last, so by afternoon the shelf may be bare. Souvenirs and textiles come from other makers. The shop is in the Kuukkeli shopping centre at Saariseläntie 1."
        ],
        "kortti": {
         "myy": "Berry jams, baked goods and souvenirs",
         "tekee": "Makes its own jams and baked goods",
         "matka": "In the centre of Saariselkä",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "What else is under the same roof",
        "kappaleet": [
         "The Kuukkeli centre also has Alko for wine and spirits, a Kesport sports shop with equipment hire, a bistro, a post point and a locker for medicines ordered from the pharmacy in Ivalo. You can store your luggage, which helps on a day when the flight leaves late."
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "On top of Kaunispää",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Huippu gift shop, Tuliaistupa",
        "kappaleet": [
         "People come up for the view and go home with mittens. Tuliaistupa has local handicrafts, knitwear, leather, knives, silver jewellery and Finnish gemstones. Nothing is made on the spot, so ask the staff for the maker’s name. The restaurant is in the same building. The address is Kaunispääntie 260, at the top of the fell. On a cold day, wear one layer more than you would in the village."
        ],
        "kortti": {
         "myy": "Handicrafts, jewellery, knitwear and knives",
         "tekee": "Sells other makers’ work",
         "matka": "On top of Kaunispää fell",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "Along the E75",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "Lilli and Granny Liisa knit the jumpers, socks and mittens. The country shop is on a family farm between Ivalo and Saariselkä, and it also sells treats and products from nature, many of them made on the farm or nearby. There are huskies in the yard and a café, so children have plenty to look at. The shop opens with the café and with booked activities. Call before you turn in at Rovaniementie 915 a."
        ],
        "kortti": {
         "myy": "Wool jumpers, socks, mittens and treats",
         "tekee": "Partly, the woollens come from its own knitters",
         "matka": "On the E75 between Ivalo and Saariselkä",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttanen Design Shop",
        "kappaleet": [
         "Next to the resort’s planetarium is a shop with jewellery, textiles, ceramics and art. Many of the makers live nearby, in Saariselkä, Ivalo, Inari, Sodankylä or Utsjoki. You can buy a large piece without worrying about your suitcase, because the staff arrange shipping abroad. The resort does not publish opening hours for the shop, or say whether it is open to people staying elsewhere. Ask at reception if you are not a guest."
        ],
        "kortti": {
         "myy": "Jewellery, textiles, ceramics and art",
         "tekee": "Sells work by makers from the area",
         "matka": "In the resort on Kiilopääntie road",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "Shopping by ski bus",
      "kappaleet": [
       "In winter a ski bus links Ivalo, Saariselkä and Kiilopää, and you buy the ticket from the driver. On some winter Saturdays it runs all the way to Inari. If you want Sámi handicrafts straight from the maker, go to [Inari](/inari/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "If the jam jar will not fit in your bag, you can [order cloudberry jam and other Finnish treats](https://laplandgifts.com/treats/) online.",
     "ankkuri": "order cloudberry jam and other Finnish treats",
     "osoite": "https://laplandgifts.com/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "What shops are in the Saariselkä shopping centre?",
      "vastaus": "Kuukkeli has Kuukkeli Shop, Alko and Kesport, along with a bistro and a post point."
     },
     {
      "id": "k2",
      "kysymys": "Where can I buy handicrafts in Saariselkä?",
      "vastaus": "Tuliaistupa on Kaunispää has handicrafts from mittens to silver jewellery. If you want to know who did the knitting, go to Ilonkan Putiikki."
     },
     {
      "id": "k3",
      "kysymys": "How do I get from Saariselkä to Ivalo without a car?",
      "vastaus": "In the winter season the ski bus runs daily between Ivalo and Saariselkä. The timetable is on the [Lapland North website](https://laplandnorth.fi/en/ski-bus/)."
     }
    ]
   },
   "fi": {
    "title": "Saariselän kaupat kylässä ja tunturin laella",
    "kuvaus": "Saariselältä löytyy marjahilloa, tuoretta leipää, Kaunispään laen tuliaistupa ja perhetila, jossa mummu neuloo. Neljä ostospaikkaa ja miten niihin pääsee.",
    "h1": "Saariselän kaupat kylästä tunturiin",
    "johdanto": "Saariselällä ostokset jakautuvat kolmeen suuntaan. Kylän keskustassa on kauppakeskus, tunturin laella tuliaistupa ja E75-tien varrella perhetila sekä Kakslauttasen taidekauppa. Valitse paikka sen mukaan, minne olet muutenkin menossa, sillä jokaisesta saa eri asioita.",
    "osiot": [
     {
      "id": "kyla",
      "h2": "Kylän keskustassa syötäviä tuliaisia",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "Kuukkelin tuliainen syödään. Talo tekee itse marjahillot, hyytelöt, siirapit ja mehut, ja oma leipomo paistaa joka päivä. Leivonnaisia myydään aamusta niin kauan kuin niitä riittää, joten iltapäivällä hylly voi olla jo tyhjä. Matkamuistot ja tekstiilit tulevat muilta tekijöiltä. Kauppa on kauppakeskus Kuukkelissa osoitteessa Saariseläntie 1."
        ],
        "kortti": {
         "myy": "Marjahilloja, leivonnaisia ja matkamuistoja",
         "tekee": "Hillot ja leivonnaiset itse",
         "matka": "Saariselän keskustassa",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "Muut asiat samassa talossa",
        "kappaleet": [
         "Kauppakeskus Kuukkelissa ovat myös Alko, Kesport ja välinevuokraamo, bistro, posti ja lokero, johon Ivalon apteekista tilatut lääkkeet toimitetaan. Laukut saa säilytykseen, mikä auttaa päivänä, jolloin lento lähtee vasta illalla."
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "Kaunispään laella",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Huipun Tuliaistupa",
        "kappaleet": [
         "Tänne tullaan maiseman takia, ja lapaset lähtevät mukaan siinä samalla. Tuliaistuvassa on paikallisia käsitöitä, neuleita, nahkaa, puukkoja, hopeakoruja ja suomalaisia jalokiviä. Töitä ei tehdä paikan päällä, joten kysy myyjältä tekijän nimi. Ravintola on samassa rakennuksessa. Osoite on Kaunispääntie 260, tunturin huipulla. Kylmällä ilmalla mukaan kannattaa varata yksi vaatekerros enemmän kuin kylällä."
        ],
        "kortti": {
         "myy": "Käsitöitä, koruja, neuleita ja puukkoja",
         "tekee": "Myy muiden töitä",
         "matka": "Kaunispään tunturin laella",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "E75-tien suunnassa",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "Villapaidat, sukat ja lapaset neulovat Lilli ja Liisa-mummu. Maalaisputiikki on perhetilalla Ivalon ja Saariselän välissä, ja siellä on myös herkkuja ja luonnontuotteita, joista monet tehdään itse tai lähialueella. Pihassa on huskeja ja kahvila, joten lapsille riittää katsottavaa. Putiikki on auki kahvilan aikaan ja varattujen elämysten yhteydessä. Soita siis ennen kuin käännyt pihaan osoitteessa Rovaniementie 915 a."
        ],
        "kortti": {
         "myy": "Villapaitoja, sukkia, lapasia ja herkkuja",
         "tekee": "Osin itse, villavaatteilla on omat neulojat",
         "matka": "E75-tien varrella Ivalon ja Saariselän välissä",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttasen Design Shop",
        "kappaleet": [
         "Lomakylän planetaarion yhteydessä on kauppa, jossa myydään koruja, tekstiilejä, keramiikkaa ja taidetta. Monen työn tekijä asuu lähellä, Saariselällä, Ivalossa, Inarissa, Sodankylässä tai Utsjoella. Isonkin esineen voi ostaa, koska henkilökunta järjestää lähetyksen ulkomaille. Lomakylä ei kerro sivuillaan kaupan aikoja eikä sitä, palveleeko se muita kuin omia vieraitaan. Kysy vastaanotosta, jos et yövy siellä."
        ],
        "kortti": {
         "myy": "Koruja, tekstiilejä, keramiikkaa ja taidetta",
         "tekee": "Myy lähiseudun tekijöiden töitä",
         "matka": "Lomakylässä Kiilopääntien varrella",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "Skibussilla ostoksille",
      "kappaleet": [
       "Talvikaudella skibussi yhdistää Ivalon, Saariselän ja Kiilopään, ja lipun saa kuljettajalta. Muutamana talvilauantaina se ajaa Inariin asti. Jos haluat saamenkäsityötä suoraan tekijältä, lähde [Inariin](/fi/inari/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Jos hillopurkki ei mahdu laukkuun, lakkahilloa ja muita herkkuja voi [tilata kotiin](https://laplandgifts.com/fi/treats/).",
     "ankkuri": "tilata kotiin",
     "osoite": "https://laplandgifts.com/fi/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Mitä kauppoja Saariselän kauppakeskuksessa on?",
      "vastaus": "Kuukkelissa ovat Kuukkeli Shop, Alko ja Kesport sekä bistro ja posti."
     },
     {
      "id": "k2",
      "kysymys": "Mistä Saariselältä saa käsitöitä?",
      "vastaus": "Kaunispään Tuliaistuvassa on käsitöitä lapasista hopeakoruihin. Kun haluat tietää neulojan nimen, mene Ilonkan Putiikkiin."
     },
     {
      "id": "k3",
      "kysymys": "Miten Saariselältä pääsee kauppaan Ivaloon ilman autoa?",
      "vastaus": "Talvikaudella skibussi kulkee päivittäin Ivalon ja Saariselän väliä. Aikataulu on [Pohjois-Lapin matkailusivulla](https://laplandnorth.fi/fi/palvelut/ski-bussi/)."
     }
    ]
   },
   "de": {
    "title": "Shops in Saariselkä, im Dorf und auf dem Fjell",
    "kuvaus": "Beerenmarmelade, frisches Brot, ein Geschenkladen auf dem Kaunispää und ein Familienhof, auf dem Oma strickt. Vier Adressen und wie Sie hinkommen.",
    "h1": "Einkaufen in Saariselkä, vom Dorf bis zum Gipfel",
    "johdanto": "In Saariselkä kauft man in drei Richtungen ein. Im Dorf gibt es ein kleines Einkaufszentrum, auf dem Gipfel einen Geschenkladen, und an der E75 liegen ein Familienhof und der Kunstladen von Kakslauttanen. Nehmen Sie, was am Weg liegt, denn überall gibt es etwas anderes.",
    "osiot": [
     {
      "id": "kyla",
      "h2": "Essbare Mitbringsel im Dorf",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "Das Souvenir kommt hier aufs Brot. Das Haus macht Beerenmarmeladen, Gelees, Sirup und Säfte selbst, und die eigene Bäckerei backt jeden Tag. Gebäck gibt es ab dem Morgen, solange der Vorrat reicht, am Nachmittag kann das Regal also leer sein. Souvenirs und Textilien kommen von anderen Herstellern. Der Laden ist im Einkaufszentrum Kuukkeli, Saariseläntie 1."
        ],
        "kortti": {
         "myy": "Beerenmarmeladen, Backwaren und Souvenirs",
         "tekee": "Macht Marmeladen und Backwaren selbst",
         "matka": "Im Zentrum von Saariselkä",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "Was es unter demselben Dach noch gibt",
        "kappaleet": [
         "Im Kuukkeli-Center finden Sie auch Alko für Wein und Spirituosen, ein Kesport-Sportgeschäft mit Verleih, ein Bistro, eine Poststelle und ein Schließfach für Medikamente, die in der Apotheke in Ivalo bestellt wurden. Sie können Ihr Gepäck abgeben, was praktisch ist, wenn der Flug erst spät geht."
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "Oben auf dem Kaunispää",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Geschenkladen Huippu, Tuliaistupa",
        "kappaleet": [
         "Man kommt wegen der Aussicht und fährt mit Fäustlingen nach Hause. In der Tuliaistupa gibt es Handwerk aus der Region, Strickwaren, Leder, Messer, Silberschmuck und finnische Edelsteine. Vor Ort wird nichts hergestellt, fragen Sie also beim Personal, von wem ein Stück ist. Das Restaurant ist im selben Gebäude. Die Adresse ist Kaunispääntie 260, ganz oben auf dem Fjell. Ziehen Sie bei Frost eine Schicht mehr an als im Dorf."
        ],
        "kortti": {
         "myy": "Handwerk, Schmuck, Strickwaren und Messer",
         "tekee": "Verkauft Arbeiten anderer Hersteller",
         "matka": "Oben auf dem Kaunispää",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "An der E75",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "Pullover, Socken und Fäustlinge stricken Lilli und Oma Liisa. Der Hofladen gehört zu einem Familienhof zwischen Ivalo und Saariselkä und verkauft auch Leckereien und Naturprodukte, viele davon vom Hof selbst oder aus der Nähe. Auf dem Hof leben Huskys, und es gibt ein Café, Kindern wird also nicht langweilig. Der Laden öffnet zusammen mit dem Café und bei gebuchten Aktivitäten. Rufen Sie an, bevor Sie zur Rovaniementie 915 a abbiegen."
        ],
        "kortti": {
         "myy": "Wollpullover, Socken, Fäustlinge und Leckereien",
         "tekee": "Teilweise, die Wollsachen strickt man hier selbst",
         "matka": "An der E75 zwischen Ivalo und Saariselkä",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttanen Design Shop",
        "kappaleet": [
         "Neben dem Planetarium des Resorts liegt ein Laden mit Schmuck, Textilien, Keramik und Kunst. Viele der Stücke entstehen in der Nähe, in Saariselkä, Ivalo, Inari, Sodankylä oder Utsjoki. Auch ein großes Stück ist kein Problem für den Koffer, denn das Personal organisiert den Versand ins Ausland. Öffnungszeiten nennt das Resort nicht, und auch nicht, ob der Laden für Besucher von außerhalb offen ist. Wenn Sie dort nicht wohnen, fragen Sie an der Rezeption."
        ],
        "kortti": {
         "myy": "Schmuck, Textilien, Keramik und Kunst",
         "tekee": "Verkauft Arbeiten aus der Region",
         "matka": "Im Resort an der Kiilopääntie",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "Mit dem Skibus zum Einkaufen",
      "kappaleet": [
       "Im Winter verbindet ein Skibus Ivalo, Saariselkä und Kiilopää, die Fahrkarte kaufen Sie beim Fahrer. An manchen Samstagen im Winter fährt er bis nach Inari. Wenn Sie samisches Handwerk direkt aus der Werkstatt möchten, fahren Sie nach [Inari](/de/inari/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Passt das Marmeladenglas nicht mehr in die Tasche, können Sie [Moltebeermarmelade und andere finnische Leckereien bestellen](https://laplandgifts.com/de/treats/).",
     "ankkuri": "Moltebeermarmelade und andere finnische Leckereien bestellen",
     "osoite": "https://laplandgifts.com/de/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Welche Geschäfte gibt es im Einkaufszentrum von Saariselkä?",
      "vastaus": "Im Kuukkeli finden Sie den Kuukkeli Shop, Alko und Kesport, dazu ein Bistro und eine Poststelle."
     },
     {
      "id": "k2",
      "kysymys": "Wo kann man in Saariselkä Handwerk kaufen?",
      "vastaus": "In der Tuliaistupa auf dem Kaunispää gibt es Handwerk von Fäustlingen bis Silberschmuck. Wenn Sie wissen möchten, wer gestrickt hat, fahren Sie zu Ilonkan Putiikki."
     },
     {
      "id": "k3",
      "kysymys": "Wie komme ich ohne Auto von Saariselkä nach Ivalo?",
      "vastaus": "In der Wintersaison fährt der Skibus täglich zwischen Ivalo und Saariselkä. Der Fahrplan steht auf der [Website von Lapland North](https://laplandnorth.fi/en/ski-bus/) auf Englisch."
     }
    ]
   },
   "ja": {
    "title": "サーリセルカのお土産とお店、村からフェルの頂上まで",
    "kuvaus": "ベリージャム、焼きたてのパン、カウニスパー山頂のお土産店、おばあちゃんが編み物をする家族農場。サーリセルカで買い物ができる4か所と、その行き方を紹介します。",
    "h1": "サーリセルカのお店、村からフェルまで",
    "johdanto": "サーリセルカの買い物先は、3つの方向に分かれています。村の中心にはショッピングセンター、フェル（なだらかな山）の頂上にはお土産店、E75号線沿いには家族農場とKakslauttanenのアートショップがあります。買えるものは場所ごとに違うので、もともと行く予定の方向に合わせて選びましょう。",
    "osiot": [
     {
      "id": "kyla",
      "h2": "村の中心で、食べられるお土産を",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "Kuukkeliのお土産は、食べて楽しむものです。ベリーのジャム、ゼリー、シロップ、ジュースは自家製で、店のベーカリーは毎日オーブンに火を入れます。パンや焼き菓子は朝からなくなるまで販売するので、午後には棚が空になっていることもあります。雑貨のお土産とテキスタイルは他の作り手のものです。店はショッピングセンターKuukkeliの中、Saariseläntie 1にあります。"
        ],
        "kortti": {
         "myy": "ベリージャム、パンや焼き菓子、お土産",
         "tekee": "ジャム、パン、焼き菓子は自家製",
         "matka": "サーリセルカ中心部",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "同じ建物で済むほかの用事",
        "kappaleet": [
         "ショッピングセンターKuukkeliには、国営の酒類販売店Alko、スポーツ用品店Kesportと用具レンタル、ビストロ、郵便の窓口、そしてイヴァロの薬局に注文した薬が届くロッカーもあります。荷物も預かってもらえるので、飛行機が夜に出る日に助かります。"
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "カウニスパーの頂上で",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Tuliaistupa（Huippu）",
        "kappaleet": [
         "景色を見に来た人が、ついでにミトンも買って帰る場所です。Tuliaistupaには、地元の手工芸品、ニット、革製品、ナイフ、シルバージュエリー、フィンランドの宝石が並びます。その場で作っているわけではないので、作り手の名前は店員に聞いてみましょう。レストランも同じ建物にあります。住所はKaunispääntie 260、フェルの頂上です。寒い日は、村にいるときより1枚多く着ていきましょう。"
        ],
        "kortti": {
         "myy": "手工芸品、ジュエリー、ニット、ナイフ",
         "tekee": "他の作り手の作品を販売",
         "matka": "カウニスパーのフェルの頂上",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "E75号線の方面へ",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "セーター、靴下、ミトンを編んでいるのは、LilliさんとLiisaおばあちゃんです。この田舎の店はイヴァロとサーリセルカの間の家族農場にあり、おいしいものや自然の恵みを生かした品も扱っています。その多くは、農場か近隣で作られたものです。庭にはハスキー犬がいて、カフェもあるので、子どもたちも退屈しません。店が開くのは、カフェの営業時間と、予約制の体験があるときです。Rovaniementie 915 aに立ち寄る前に電話をしましょう。"
        ],
        "kortti": {
         "myy": "ウールのセーター、靴下、ミトン、食のお土産",
         "tekee": "一部は自家製、ニットは専属の編み手が担当",
         "matka": "E75号線沿い、イヴァロとサーリセルカの間",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "KakslauttanenのDesign Shop",
        "kappaleet": [
         "リゾートのプラネタリウムに併設された店で、ジュエリー、テキスタイル、陶器、アートを販売しています。作り手の多くは、サーリセルカ、イヴァロ、イナリ、ソダンキュラ、ウツヨキといった近くの町や村に住んでいます。スタッフが海外発送を手配してくれるので、大きな作品でも買えます。店の営業時間と、宿泊客以外も利用できるかどうかは、リゾートのサイトに書かれていません。泊まっていない方は、フロントで聞いてください。"
        ],
        "kortti": {
         "myy": "ジュエリー、テキスタイル、陶器、アート",
         "tekee": "近隣の作り手の作品を販売",
         "matka": "Kiilopääntie沿いのリゾート内",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "スキーバスで買い物へ",
      "kappaleet": [
       "冬のシーズン中は、スキーバスがイヴァロ、サーリセルカ、キーロパーを結びます。切符は運転手から買えます。冬の土曜日には、イナリまで走る日も何度かあります。サーミの手工芸品を作り手から直接買いたい方は、[イナリ](/ja/inari/)へ出かけましょう。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "ジャムの瓶がかばんに入らないときは、クラウドベリージャムなどのおいしいものを[自宅に取り寄せる](https://laplandgifts.com/ja/treats/)こともできます。",
     "ankkuri": "自宅に取り寄せる",
     "osoite": "https://laplandgifts.com/ja/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "サーリセルカのショッピングセンターにはどんな店がありますか？",
      "vastaus": "KuukkeliにはKuukkeli Shop、Alko、Kesportのほか、ビストロと郵便の窓口があります。"
     },
     {
      "id": "k2",
      "kysymys": "サーリセルカで手工芸品はどこで買えますか？",
      "vastaus": "カウニスパーのTuliaistupaに、ミトンからシルバージュエリーまでの手工芸品があります。編んだ人の名前まで知りたい方は、Ilonkan Putiikkiへどうぞ。"
     },
     {
      "id": "k3",
      "kysymys": "サーリセルカからイヴァロのお店へ、車なしで行く方法はありますか？",
      "vastaus": "冬のシーズン中は、イヴァロとサーリセルカの間をスキーバスが毎日走っています。時刻表は[ラップランド北部の観光サイト](https://laplandnorth.fi/en/ski-bus/)で見られます。"
     }
    ]
   },
   "es": {
    "title": "Tiendas de Saariselkä, en el pueblo y en lo alto del fell",
    "kuvaus": "Mermelada de bayas, pan recién hecho, una tienda de regalos en la cima de Kaunispää y una granja donde teje la abuela. Cuatro tiendas y cómo llegar.",
    "h1": "Tiendas de Saariselkä, del pueblo a la cima",
    "johdanto": "En Saariselkä las compras van en tres direcciones. En el centro del pueblo hay un centro comercial, en la cima del fell (el monte bajo y redondeado de Laponia), una tienda de regalos y, junto a la carretera E75, una granja familiar y la tienda de arte de Kakslauttanen. Elija la que le quede de camino, porque en cada una encontrará cosas distintas.",
    "osiot": [
     {
      "id": "kyla",
      "h2": "Regalos para comer en el centro del pueblo",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "El recuerdo de Kuukkeli se come. La casa hace sus propias mermeladas de bayas, jaleas, siropes y zumos, y su obrador hornea todos los días. La bollería se vende desde la mañana hasta que se acaba, así que por la tarde el estante puede estar ya vacío. Los recuerdos y los textiles son de otros fabricantes. La tienda está en el centro comercial Kuukkeli, en Saariseläntie 1."
        ],
        "kortti": {
         "myy": "Mermeladas de bayas, bollería y recuerdos",
         "tekee": "Hace sus propias mermeladas y su bollería",
         "matka": "En el centro de Saariselkä",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "Qué más hay en el mismo edificio",
        "kappaleet": [
         "En el centro comercial Kuukkeli están también Alko (la tienda estatal de bebidas alcohólicas), la tienda de deportes Kesport con alquiler de equipo, un bistró, un punto de correos y una taquilla donde se dejan los medicamentos encargados a la farmacia de Ivalo. Además hay consigna de equipaje, que viene bien el día en que el vuelo no sale hasta la noche."
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "En la cima de Kaunispää",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Tuliaistupa (Huippu), tienda de regalos",
        "kappaleet": [
         "Aquí se sube por el paisaje y, de paso, se baja con unas manoplas. En Tuliaistupa hay artesanía local, prendas de punto, cuero, puukkos (cuchillos finlandeses), joyas de plata y gemas finlandesas. No se fabrica nada allí mismo, así que pregunte al vendedor el nombre del artesano. El restaurante está en el mismo edificio. La dirección es Kaunispääntie 260, en la cumbre del fell. Si hace frío, conviene llevar una capa de ropa más que en el pueblo."
        ],
        "kortti": {
         "myy": "Artesanía, joyas, prendas de punto y cuchillos",
         "tekee": "Vende trabajos de otros",
         "matka": "En la cima del fell Kaunispää",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "Por la carretera E75",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "Los jerséis de lana, los calcetines y las manoplas los tejen Lilli y la abuela Liisa. La tienda rural está en una granja familiar entre Ivalo y Saariselkä, y vende también delicias y productos de la naturaleza, muchos de ellos hechos en la granja o en los alrededores. En el patio hay huskies y una cafetería, así que los niños tienen mucho que mirar. La tienda abre con el horario de la cafetería y durante las actividades reservadas. Por eso, llame antes de desviarse hacia la granja, en Rovaniementie 915 a."
        ],
        "kortti": {
         "myy": "Jerséis de lana, calcetines, manoplas y delicias",
         "tekee": "En parte, con tejedoras propias para la lana",
         "matka": "En la E75, entre Ivalo y Saariselkä",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttanen Design Shop",
        "kappaleet": [
         "Junto al planetario del complejo turístico hay una tienda de joyas, textiles, cerámica y arte. Muchos de los autores viven cerca, en Saariselkä, Ivalo, Inari, Sodankylä o Utsjoki. Puede comprar incluso una pieza grande, porque el personal organiza el envío al extranjero. El complejo no indica en su web el horario de la tienda ni si atiende a quienes no se alojan allí. Si no es huésped, pregunte en recepción."
        ],
        "kortti": {
         "myy": "Joyas, textiles, cerámica y arte",
         "tekee": "Vende trabajos de artesanos de la zona",
         "matka": "En el complejo turístico, en Kiilopääntie",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "De compras en esquibús",
      "kappaleet": [
       "En la temporada de invierno, el esquibús une Ivalo, Saariselkä y Kiilopää, y el billete se compra al conductor. Algunos sábados de invierno llega hasta Inari. Si quiere comprar artesanía sami directamente al artesano, vaya a [Inari](/es/inari/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Si el tarro de mermelada no cabe en la maleta, puede [pedir a casa mermelada de mora ártica y otras delicias](https://laplandgifts.com/es/treats/).",
     "ankkuri": "pedir a casa mermelada de mora ártica y otras delicias",
     "osoite": "https://laplandgifts.com/es/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Qué tiendas hay en el centro comercial de Saariselkä?",
      "vastaus": "En Kuukkeli están Kuukkeli Shop, Alko y Kesport, además de un bistró y un punto de correos."
     },
     {
      "id": "k2",
      "kysymys": "¿Dónde comprar artesanía en Saariselkä?",
      "vastaus": "En Tuliaistupa, en la cima de Kaunispää, hay artesanía, desde manoplas hasta joyas de plata. Si quiere saber el nombre de quien ha tejido la prenda, vaya a Ilonkan Putiikki."
     },
     {
      "id": "k3",
      "kysymys": "¿Cómo ir de compras de Saariselkä a Ivalo sin coche?",
      "vastaus": "En la temporada de invierno, el esquibús circula a diario entre Ivalo y Saariselkä. El horario está en la [web de turismo del norte de Laponia](https://laplandnorth.fi/en/ski-bus/)."
     }
    ]
   },
   "pt-BR": {
    "title": "Lojas em Saariselkä, na vila e no topo do fell",
    "kuvaus": "Em Saariselkä há geleia de frutas silvestres, pão fresco, lembranças no topo do fell Kaunispää e uma fazenda onde a vovó tricota. Quatro lojas e como chegar.",
    "h1": "Lojas em Saariselkä, da vila ao fell",
    "johdanto": "Em Saariselkä, as compras se dividem em três direções. O centro da vila tem um shopping, o topo do fell (montanha baixa e arredondada) tem uma loja de lembranças, e na estrada E75 ficam uma fazenda familiar e a loja de arte de Kakslauttanen. Escolha a que estiver no seu caminho, porque cada uma vende coisas diferentes.",
    "osiot": [
     {
      "id": "kyla",
      "h2": "Lembranças de comer no centro da vila",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "A lembrança da Kuukkeli é para comer. A casa faz as próprias compotas e geleias de frutas silvestres, xaropes e sucos, e a padaria própria assa todos os dias. Os pães e doces são vendidos desde a manhã até acabar, então à tarde a prateleira já pode estar vazia. As lembranças e os têxteis vêm de outros fabricantes. A loja fica no shopping Kuukkeli, na Saariseläntie 1."
        ],
        "kortti": {
         "myy": "Geleias de frutas silvestres, pães, doces e lembranças",
         "tekee": "Faz as próprias geleias, pães e doces",
         "matka": "No centro de Saariselkä",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "O que mais há no mesmo prédio",
        "kappaleet": [
         "No shopping Kuukkeli ficam também a Alko, loja estatal de bebidas alcoólicas, a loja de esportes Kesport, com aluguel de equipamentos, um bistrô, um posto dos correios e um armário para retirar os remédios encomendados na farmácia de Ivalo. Dá para deixar as malas guardadas, o que ajuda no dia em que o voo só sai à noite."
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "No topo do Kaunispää",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Tuliaistupa (Huippu)",
        "kappaleet": [
         "Quem sobe até aqui vem pela vista e acaba levando luvas para casa. A Tuliaistupa tem artesanato local, malhas, couro, facas, joias de prata e pedras preciosas finlandesas. Nada é feito no local, então pergunte a quem atende o nome de quem fez a peça. O restaurante fica no mesmo prédio. O endereço é Kaunispääntie 260, no topo do fell. Em dia frio, leve uma camada de roupa a mais do que usaria na vila."
        ],
        "kortti": {
         "myy": "Artesanato, joias, malhas e facas",
         "tekee": "Vende peças de outros artesãos",
         "matka": "No topo do fell Kaunispää",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "Pela estrada E75",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "Os suéteres de lã, as meias e as luvas são tricotados por Lilli e pela vovó Liisa. A lojinha rural fica em uma fazenda familiar entre Ivalo e Saariselkä e também vende quitutes e produtos da natureza, muitos deles feitos ali mesmo ou nos arredores. No pátio há huskies e um café, então as crianças têm bastante coisa para ver. A loja abre junto com o café e durante as atividades reservadas. Por isso, ligue antes de entrar na Rovaniementie 915 a."
        ],
        "kortti": {
         "myy": "Suéteres de lã, meias, luvas e quitutes",
         "tekee": "Em parte, as peças de lã são feitas por tricoteiras da casa",
         "matka": "Na estrada E75, entre Ivalo e Saariselkä",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttanen Design Shop",
        "kappaleet": [
         "Junto ao planetário do resort há uma loja que vende joias, têxteis, cerâmica e arte. Muitos dos autores moram perto, em Saariselkä, Ivalo, Inari, Sodankylä ou Utsjoki. Dá para comprar até uma peça grande, porque a equipe organiza o envio para o exterior. O resort não informa em seu site o horário da loja nem se ela atende quem não é hóspede. Se for o seu caso, pergunte na recepção."
        ],
        "kortti": {
         "myy": "Joias, têxteis, cerâmica e arte",
         "tekee": "Vende peças de artesãos da região",
         "matka": "No resort, na estrada Kiilopääntie",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "Compras com o ônibus de esqui",
      "kappaleet": [
       "Na temporada de inverno, o ônibus de esqui liga Ivalo, Saariselkä e Kiilopää, e a passagem é comprada com o motorista. Em alguns sábados de inverno, ele vai até Inari. Se você quer artesanato sami direto de quem faz, siga para [Inari](/br/inari/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Se o pote de geleia não couber na mala, você pode [encomendar geleia de amora-ártica e outros quitutes](https://laplandgifts.com/br/treats/) e receber em casa.",
     "ankkuri": "encomendar geleia de amora-ártica e outros quitutes",
     "osoite": "https://laplandgifts.com/br/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Que lojas há no shopping de Saariselkä?",
      "vastaus": "No Kuukkeli ficam a Kuukkeli Shop, a Alko e a Kesport, além de um bistrô e um posto dos correios."
     },
     {
      "id": "k2",
      "kysymys": "Onde comprar artesanato em Saariselkä?",
      "vastaus": "A Tuliaistupa, no Kaunispää, tem artesanato, de luvas a joias de prata. Se quiser saber o nome de quem tricotou, vá à Ilonkan Putiikki."
     },
     {
      "id": "k3",
      "kysymys": "Como ir de Saariselkä às lojas de Ivalo sem carro?",
      "vastaus": "Na temporada de inverno, o ônibus de esqui circula todos os dias entre Ivalo e Saariselkä. Os horários estão no [site de turismo do norte da Lapônia](https://laplandnorth.fi/en/ski-bus/)."
     }
    ]
   },
   "zh-CN": {
    "title": "萨利色尔卡的商店，村里和山丘顶上",
    "kuvaus": "萨利色尔卡有莓果酱、新鲜面包、考尼斯帕山丘顶上的礼品店，还有一家老奶奶织毛衣的家庭农场。本页介绍四个购物地点和前往方法。",
    "h1": "萨利色尔卡的商店，从村里到山丘",
    "johdanto": "在萨利色尔卡购物，有三个方向可选。村中心有购物中心，山丘顶上有礼品店，E75 公路沿线有一家家庭农场和 Kakslauttanen 的艺术品店。每个地方卖的东西都不一样，您顺路去哪里，就选哪里。",
    "osiot": [
     {
      "id": "kyla",
      "h2": "村中心有能吃的伴手礼",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "Kuukkeli 的伴手礼是用来吃的。店家自己做莓果酱、果冻、糖浆和果汁，自家烘焙房每天都开炉。烘焙点心从早上开始卖，卖完为止，所以下午货架可能已经空了。纪念品和纺织品来自其他制作者。店铺在 Kuukkeli 购物中心里，地址是 Saariseläntie 1。"
        ],
        "kortti": {
         "myy": "莓果酱、烘焙点心和纪念品",
         "tekee": "自家制作果酱和烘焙点心",
         "matka": "萨利色尔卡中心",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "同一栋楼里还有什么",
        "kappaleet": [
         "Kuukkeli 购物中心里还有国营酒类商店 Alko、可以租装备的体育用品店 Kesport、小餐馆、邮政服务点和一个取药柜，向伊瓦洛的药店订的药会送到柜里。行李也可以寄存，飞机晚上才起飞的那天正好用得上。"
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "考尼斯帕山丘顶上",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Tuliaistupa（Huippu）礼品店",
        "kappaleet": [
         "大家上来是为了看风景，顺手就带走一副连指手套。Tuliaistupa 有本地手工艺品、针织品、皮具、芬兰小刀 puukko、银饰和芬兰宝石。东西不在现场制作，所以请向店员打听制作者的名字。餐厅就在同一栋楼里。地址是 Kaunispääntie 260，在山丘顶上。天冷时，要比在村里多穿一层。"
        ],
        "kortti": {
         "myy": "手工艺品、首饰、针织品和小刀",
         "tekee": "销售其他制作者的作品",
         "matka": "考尼斯帕山丘顶上",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "E75 公路沿线",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "这里的毛衣、袜子和连指手套，是 Lilli 和 Liisa 奶奶织的。这家乡村小店开在伊瓦洛和萨利色尔卡之间的家庭农场里，还卖美食和天然产品，其中许多是自家或附近做的。院子里有哈士奇，还有一间咖啡馆，孩子们不愁没东西看。咖啡馆营业或有预约的体验活动时，小店才开门。所以开进 Rovaniementie 915 a 的院子之前，请先打电话。"
        ],
        "kortti": {
         "myy": "毛衣、羊毛袜、连指手套和美食",
         "tekee": "部分自产，毛织品由自家编织者手织",
         "matka": "E75 公路边，伊瓦洛和萨利色尔卡之间",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttanen Design Shop",
        "kappaleet": [
         "度假村的天文馆旁有一家店，出售首饰、纺织品、陶瓷和艺术品。许多作品的制作者就住在附近，在萨利色尔卡、伊瓦洛、伊纳里、索丹屈莱或乌茨约基。大件也可以买，因为店员会安排寄往国外。度假村的网站没有写商店的营业时间，也没有说明是否接待非住客。如果您不住在那里，请先问前台。"
        ],
        "kortti": {
         "myy": "首饰、纺织品、陶瓷和艺术品",
         "tekee": "销售附近制作者的作品",
         "matka": "Kiilopääntie 路边的度假村内",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "坐滑雪巴士去购物",
      "kappaleet": [
       "冬季有滑雪巴士连接伊瓦洛、萨利色尔卡和基洛帕，车票向司机购买。冬天有几个周六，它会一直开到伊纳里。想直接向制作者买萨米手工艺品，就去[伊纳里](/cn/inari/)。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "如果果酱罐放不进行李，可以[在网上订购云莓果酱和其他美食](https://laplandgifts.com/cn/treats/)，直接送到家。",
     "ankkuri": "在网上订购云莓果酱和其他美食",
     "osoite": "https://laplandgifts.com/cn/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "萨利色尔卡的购物中心里有哪些店？",
      "vastaus": "Kuukkeli 购物中心里有 Kuukkeli Shop、Alko 和 Kesport，还有小餐馆和邮政服务点。"
     },
     {
      "id": "k2",
      "kysymys": "在萨利色尔卡，哪里能买到手工艺品？",
      "vastaus": "考尼斯帕山丘上的 Tuliaistupa 出售手工艺品，从连指手套到银饰都有。想知道是谁织的，就去 Ilonkan Putiikki。"
     },
     {
      "id": "k3",
      "kysymys": "没有车，怎么从萨利色尔卡去伊瓦洛购物？",
      "vastaus": "冬季每天都有滑雪巴士往返伊瓦洛和萨利色尔卡。时刻表见[北拉普兰旅游网站](https://laplandnorth.fi/en/ski-bus/)。"
     }
    ]
   },
   "ko": {
    "title": "사리셀카 상점, 마을과 펠 정상의 쇼핑",
    "kuvaus": "사리셀카에는 베리 잼과 갓 구운 빵, 카우니스패 정상의 기념품점, 할머니가 뜨개질하는 가족 농장이 있습니다. 쇼핑할 만한 네 곳과 가는 방법을 소개합니다.",
    "h1": "사리셀카의 상점, 마을에서 펠까지",
    "johdanto": "사리셀카의 쇼핑은 세 방향으로 나뉩니다. 마을 중심에는 쇼핑센터가, 펠(완만한 산) 정상에는 기념품점이, E75 도로변에는 가족 농장과 Kakslauttanen의 아트숍이 있습니다. 파는 물건이 저마다 다르니, 어차피 가려던 방향에 맞춰 고르세요.",
    "osiot": [
     {
      "id": "kyla",
      "h2": "마을 중심에서 사는 먹거리 기념품",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "Kuukkeli의 기념품은 먹는 것입니다. 베리 잼과 젤리, 시럽, 주스를 직접 만들고, 자체 빵집에서 매일 빵을 굽습니다. 빵과 과자는 아침부터 다 팔릴 때까지만 팔기 때문에 오후에는 선반이 비어 있을 수 있습니다. 기념품과 패브릭 제품은 다른 제작자의 것입니다. 가게는 Saariseläntie 1번지의 쇼핑센터 Kuukkeli 안에 있습니다."
        ],
        "kortti": {
         "myy": "베리 잼, 빵과 과자, 기념품",
         "tekee": "잼과 빵, 과자를 직접 제조",
         "matka": "사리셀카 중심가",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "같은 건물에 있는 다른 시설",
        "kappaleet": [
         "쇼핑센터 Kuukkeli에는 국영 주류 판매점 Alko, 장비도 빌려주는 스포츠용품점 Kesport, 비스트로, 우편 창구가 있고, 이발로 약국에 주문한 약을 넣어 주는 보관함도 있습니다. 짐도 맡길 수 있어서 비행기가 저녁에야 떠나는 날에 도움이 됩니다."
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "카우니스패 정상",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "기념품점 Tuliaistupa (Huippu)",
        "kappaleet": [
         "경치를 보러 올라왔다가 벙어리장갑까지 사서 내려가는 곳입니다. Tuliaistupa에는 지역 수공예품과 니트, 가죽 제품, 핀란드 칼 푸코(puukko), 은 장신구, 핀란드 보석이 있습니다. 현장에서 만드는 것은 아니니 만든 사람의 이름은 점원에게 물어보세요. 레스토랑이 같은 건물에 있습니다. 주소는 펠 꼭대기의 Kaunispääntie 260번지입니다. 추운 날에는 마을에서보다 한 겹 더 입는 것이 좋습니다."
        ],
        "kortti": {
         "myy": "수공예품, 장신구, 니트, 푸코 나이프",
         "tekee": "다른 제작자의 작품 판매",
         "matka": "카우니스패 펠 정상",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "E75 도로를 따라",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "울 스웨터와 양말, 벙어리장갑은 Lilli와 Liisa 할머니가 뜹니다. 이 시골 가게는 이발로와 사리셀카 사이의 가족 농장에 있고, 먹거리와 자연에서 얻은 제품도 파는데 상당수는 직접 만들거나 인근에서 만든 것입니다. 마당에는 허스키가 있고 카페도 있어서 아이들에게 볼거리가 많습니다. 가게는 카페 영업시간과 예약된 체험이 있을 때 문을 엽니다. 그러니 Rovaniementie 915 a의 마당으로 들어서기 전에 전화하세요."
        ],
        "kortti": {
         "myy": "울 스웨터, 양말, 벙어리장갑, 먹거리",
         "tekee": "일부 직접 제작, 울 의류는 이곳 식구들이 뜨개질",
         "matka": "이발로와 사리셀카 사이 E75 도로변",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttanen Design Shop",
        "kappaleet": [
         "리조트의 플라네타륨 옆에 장신구와 패브릭 제품, 도자기, 미술품을 파는 상점이 있습니다. 만든 사람 상당수는 사리셀카나 이발로, 이나리, 소단퀼래, 우츠요키처럼 가까운 곳에 삽니다. 직원이 해외 배송을 준비해 주므로 큰 물건도 살 수 있습니다. 리조트 홈페이지에는 상점 영업시간도, 투숙객이 아닌 손님을 받는지도 나와 있지 않습니다. 그곳에 묵지 않는다면 프런트에 물어보세요."
        ],
        "kortti": {
         "myy": "장신구, 패브릭 제품, 도자기, 미술품",
         "tekee": "인근 지역 제작자들의 작품 판매",
         "matka": "Kiilopääntie 도로변의 리조트 안",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "스키 버스로 쇼핑하기",
      "kappaleet": [
       "겨울철에는 스키 버스가 이발로와 사리셀카, 킬로파를 잇고, 표는 운전기사에게 삽니다. 겨울의 몇몇 토요일에는 이나리까지 갑니다. 사미 공예품을 만든 사람에게 직접 사고 싶다면 [이나리](/kr/inari/)로 가세요."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "잼 병이 가방에 들어가지 않는다면 [클라우드베리 잼과 다른 핀란드 먹거리를 집으로 주문](https://laplandgifts.com/kr/treats/)할 수 있습니다.",
     "ankkuri": "클라우드베리 잼과 다른 핀란드 먹거리를 집으로 주문",
     "osoite": "https://laplandgifts.com/kr/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "사리셀카 쇼핑센터에는 어떤 상점이 있나요?",
      "vastaus": "Kuukkeli에는 Kuukkeli Shop, Alko, Kesport와 함께 비스트로와 우편 창구가 있습니다."
     },
     {
      "id": "k2",
      "kysymys": "사리셀카에서 수공예품은 어디에서 살 수 있나요?",
      "vastaus": "카우니스패의 Tuliaistupa에 벙어리장갑부터 은 장신구까지 수공예품이 있습니다. 뜨개질한 사람의 이름까지 알고 싶다면 Ilonkan Putiikki로 가세요."
     },
     {
      "id": "k3",
      "kysymys": "차 없이 사리셀카에서 이발로까지 어떻게 장을 보러 가나요?",
      "vastaus": "겨울철에는 스키 버스가 이발로와 사리셀카 사이를 매일 다닙니다. 시간표는 [라플란드 북부 관광 홈페이지](https://laplandnorth.fi/en/ski-bus/)에 있습니다."
     }
    ]
   },
   "fr": {
    "title": "Boutiques à Saariselkä, au village et au sommet",
    "kuvaus": "Confiture de baies, pain frais, une boutique au sommet du Kaunispää et une ferme où la grand-mère tricote. Quatre adresses et comment s’y rendre.",
    "h1": "Boutiques à Saariselkä, du village au sommet",
    "johdanto": "À Saariselkä, les achats se font dans trois directions. Le village a un petit centre commercial, le sommet une boutique de cadeaux, et le long de l’E75 se trouvent une ferme familiale et la boutique d’art de Kakslauttanen. Choisissez celle qui est sur votre route, car chacune vend autre chose.",
    "osiot": [
     {
      "id": "kyla",
      "h2": "Des souvenirs qui se mangent, au village",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "Ici, le souvenir se mange. La maison fait ses confitures de baies, ses gelées, ses sirops et ses jus, et sa boulangerie cuit tous les jours. Le pain et les gâteaux se vendent dès le matin, tant qu’il y en a, et l’après-midi le rayon peut être vide. Les souvenirs et les textiles viennent d’autres fabricants. La boutique est dans le centre commercial Kuukkeli, à Saariseläntie 1."
        ],
        "kortti": {
         "myy": "Confitures de baies, boulangerie et souvenirs",
         "tekee": "Fait ses confitures et sa boulangerie",
         "matka": "Au centre de Saariselkä",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "Ce qu’il y a d’autre sous le même toit",
        "kappaleet": [
         "Le centre Kuukkeli a aussi un Alko pour le vin et les spiritueux, un magasin Kesport avec location de matériel, un bistrot, un point poste et un casier pour les médicaments commandés à la pharmacie d’Ivalo. Vous pouvez y laisser vos bagages, ce qui aide les jours où l’avion part tard."
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "Au sommet du Kaunispää",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Boutique Huippu, Tuliaistupa",
        "kappaleet": [
         "On monte pour la vue et on repart avec des moufles. Tuliaistupa propose de l’artisanat local, des tricots, du cuir, des couteaux, des bijoux en argent et des pierres fines de Finlande. Rien n’est fabriqué sur place, demandez donc au personnel de qui vient l’objet. Le restaurant est dans le même bâtiment. L’adresse est Kaunispääntie 260, tout en haut du mont. Par grand froid, mettez une couche de plus qu’au village."
        ],
        "kortti": {
         "myy": "Artisanat, bijoux, tricots et couteaux",
         "tekee": "Vend le travail d’autres fabricants",
         "matka": "Au sommet du Kaunispää",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "Le long de l’E75",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "Les pulls, les chaussettes et les moufles sont tricotés par Lilli et la grand-mère Liisa. Cette boutique de campagne est dans une ferme familiale entre Ivalo et Saariselkä, et vend aussi des gourmandises et des produits de la nature, souvent faits à la ferme ou tout près. Il y a des huskies dans la cour et un café, les enfants ne s’ennuient donc pas. La boutique ouvre en même temps que le café et lors des activités réservées. Appelez avant de tourner au 915 a Rovaniementie."
        ],
        "kortti": {
         "myy": "Pulls en laine, chaussettes, moufles et gourmandises",
         "tekee": "En partie, les lainages sont tricotés maison",
         "matka": "Sur l’E75, entre Ivalo et Saariselkä",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttanen Design Shop",
        "kappaleet": [
         "À côté du planétarium du complexe, une boutique réunit bijoux, textiles, céramiques et objets d’art. Beaucoup de pièces sont faites dans les environs, à Saariselkä, Ivalo, Inari, Sodankylä ou Utsjoki. Vous pouvez acheter une grande pièce sans penser à la valise, car le personnel organise l’envoi à l’étranger. Le complexe n’indique ni les horaires de la boutique, ni si elle est ouverte aux personnes qui logent ailleurs. Demandez à la réception si vous n’y dormez pas."
        ],
        "kortti": {
         "myy": "Bijoux, textiles, céramique et art",
         "tekee": "Vend des créations de la région",
         "matka": "Dans le complexe, sur Kiilopääntie",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "Faire ses achats en ski-bus",
      "kappaleet": [
       "L’hiver, un ski-bus relie Ivalo, Saariselkä et Kiilopää, et le billet s’achète à bord. Certains samedis d’hiver, il va jusqu’à Inari. Si vous voulez de l’artisanat sâme acheté à l’atelier, allez à [Inari](/fr/inari/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Si le pot de confiture n’entre plus dans le sac, vous pouvez [commander en ligne de la confiture de plaquebières et d’autres douceurs finlandaises](https://laplandgifts.com/fr/treats/).",
     "ankkuri": "commander en ligne de la confiture de plaquebières et d’autres douceurs finlandaises",
     "osoite": "https://laplandgifts.com/fr/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Quelles boutiques y a-t-il au centre commercial de Saariselkä ?",
      "vastaus": "Kuukkeli réunit Kuukkeli Shop, Alko et Kesport, avec un bistrot et un point poste."
     },
     {
      "id": "k2",
      "kysymys": "Où acheter de l’artisanat à Saariselkä ?",
      "vastaus": "Tuliaistupa, au sommet du Kaunispää, vend de l’artisanat, des moufles aux bijoux en argent. Si vous voulez savoir qui a tricoté, allez à Ilonkan Putiikki."
     },
     {
      "id": "k3",
      "kysymys": "Comment aller de Saariselkä à Ivalo sans voiture ?",
      "vastaus": "En saison d’hiver, le ski-bus circule tous les jours entre Ivalo et Saariselkä. Les horaires sont sur le [site de Lapland North](https://laplandnorth.fi/en/ski-bus/), en anglais."
     }
    ]
   },
   "it": {
    "title": "Negozi a Saariselkä, in paese e in cima al monte",
    "kuvaus": "Marmellata di bacche, pane fresco, un negozio in cima al Kaunispää e una fattoria in cui la nonna lavora a maglia. Quattro indirizzi e come arrivarci.",
    "h1": "Negozi a Saariselkä, dal paese alla cima",
    "johdanto": "A Saariselkä gli acquisti vanno in tre direzioni. In paese c’è un piccolo centro commerciale, in cima al monte un negozio di regali, e lungo la E75 ci sono una fattoria di famiglia e il negozio d’arte di Kakslauttanen. Scelga quello che ha di strada, perché ognuno vende qualcosa di diverso.",
    "osiot": [
     {
      "id": "kyla",
      "h2": "Souvenir da mangiare, in paese",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "Qui il souvenir si mangia. La casa prepara marmellate di bacche, gelatine, sciroppi e succhi, e il suo forno lavora ogni giorno. Pane e dolci si vendono dal mattino finché ce n’è, quindi nel pomeriggio lo scaffale può essere vuoto. Souvenir e tessili sono di altri produttori. Il negozio è nel centro commerciale Kuukkeli, in Saariseläntie 1."
        ],
        "kortti": {
         "myy": "Marmellate di bacche, prodotti da forno e souvenir",
         "tekee": "Fa da sé marmellate e prodotti da forno",
         "matka": "Nel centro di Saariselkä",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "Che cos’altro c’è sotto lo stesso tetto",
        "kappaleet": [
         "Il centro Kuukkeli ha anche Alko per vino e superalcolici, un negozio sportivo Kesport con noleggio, un bistrot, un punto postale e un armadietto per i farmaci ordinati alla farmacia di Ivalo. Può lasciare i bagagli, comodo quando il volo parte tardi."
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "In cima al Kaunispää",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Negozio Huippu, Tuliaistupa",
        "kappaleet": [
         "Si sale per il panorama e si torna a casa con le muffole. Tuliaistupa ha artigianato locale, maglieria, pelle, coltelli, gioielli d’argento e pietre finlandesi. Sul posto non si produce nulla, quindi chieda al personale di chi è il lavoro. Il ristorante è nello stesso edificio. L’indirizzo è Kaunispääntie 260, in cima al monte. Nelle giornate fredde si metta uno strato in più rispetto al paese."
        ],
        "kortti": {
         "myy": "Artigianato, gioielli, maglieria e coltelli",
         "tekee": "Vende lavori di altri",
         "matka": "In cima al Kaunispää",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "Lungo la E75",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "Maglioni, calze e muffole li fanno ai ferri Lilli e nonna Liisa. Questo negozio di campagna è in una fattoria di famiglia tra Ivalo e Saariselkä e vende anche golosità e prodotti della natura, molti fatti in fattoria o nei dintorni. Nel cortile ci sono gli husky e c’è un caffè, quindi i bambini non si annoiano. Il negozio apre insieme al caffè e durante le attività prenotate. Telefoni prima di svoltare in Rovaniementie 915 a."
        ],
        "kortti": {
         "myy": "Maglioni di lana, calze, muffole e golosità",
         "tekee": "In parte, i capi di lana sono fatti in casa",
         "matka": "Sulla E75, tra Ivalo e Saariselkä",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttanen Design Shop",
        "kappaleet": [
         "Accanto al planetario del resort c’è un negozio con gioielli, tessili, ceramiche e arte. Molti pezzi nascono nei dintorni, a Saariselkä, Ivalo, Inari, Sodankylä o Utsjoki. Può comprare un pezzo grande senza pensare alla valigia, perché il personale organizza la spedizione all’estero. Il resort non pubblica gli orari del negozio e non dice se è aperto a chi alloggia altrove. Se non è ospite del resort, chieda alla reception."
        ],
        "kortti": {
         "myy": "Gioielli, tessili, ceramica e arte",
         "tekee": "Vende lavori di autori della zona",
         "matka": "Nel resort, in Kiilopääntie",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "Per negozi con lo skibus",
      "kappaleet": [
       "In inverno uno skibus collega Ivalo, Saariselkä e Kiilopää, e il biglietto si compra a bordo. In alcuni sabati invernali arriva fino a Inari. Se vuole artigianato sami direttamente da chi lo fa, vada a [Inari](/it/inari/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Se il vasetto di marmellata non entra più nella borsa, può [ordinare online marmellata di camemori e altre bontà finlandesi](https://laplandgifts.com/it/treats/).",
     "ankkuri": "ordinare online marmellata di camemori e altre bontà finlandesi",
     "osoite": "https://laplandgifts.com/it/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Quali negozi ci sono nel centro commerciale di Saariselkä?",
      "vastaus": "Al Kuukkeli ci sono Kuukkeli Shop, Alko e Kesport, con un bistrot e un punto postale."
     },
     {
      "id": "k2",
      "kysymys": "Dove comprare artigianato a Saariselkä?",
      "vastaus": "Tuliaistupa, in cima al Kaunispää, ha artigianato che va dalle muffole ai gioielli d’argento. Se vuole sapere chi ha lavorato a maglia, vada da Ilonkan Putiikki."
     },
     {
      "id": "k3",
      "kysymys": "Come si va da Saariselkä a Ivalo senza auto?",
      "vastaus": "Nella stagione invernale lo skibus viaggia ogni giorno tra Ivalo e Saariselkä. Gli orari sono sul [sito di Lapland North](https://laplandnorth.fi/en/ski-bus/), in inglese."
     }
    ]
   },
   "nl": {
    "title": "Winkels in Saariselkä, in het dorp en op de fjäll",
    "kuvaus": "In Saariselkä vindt u bessenjam, vers brood, een souvenirwinkel boven op Kaunispää en een familieboerderij waar oma breit. Vier adressen en hoe u er komt.",
    "h1": "Winkels in Saariselkä, van dorp tot bergtop",
    "johdanto": "In Saariselkä kunt u voor winkels drie kanten op. In het dorp is een winkelcentrum, op de top van de fjäll, een lage, ronde berg, zit een souvenirwinkel, en langs de E75 vindt u een familieboerderij en de kunstwinkel van Kakslauttanen. Kies de plek waar u toch al naartoe gaat, want overal is er iets anders te koop.",
    "osiot": [
     {
      "id": "kyla",
      "h2": "Eetbare souvenirs in het dorp",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "Het souvenir van Kuukkeli eet u op. Het huis maakt de bessenjam, gelei, siroop en sappen zelf, en de eigen bakkerij bakt elke dag. Het gebak is vanaf de ochtend te koop zolang de voorraad strekt, dus ’s middags kan het schap al leeg zijn. Souvenirs en textiel komen van andere makers. De winkel zit in winkelcentrum Kuukkeli, op Saariseläntie 1."
        ],
        "kortti": {
         "myy": "Bessenjam, gebak en souvenirs",
         "tekee": "Maakt de jam en het gebak zelf",
         "matka": "In het centrum van Saariselkä",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "Wat er nog meer onder dit dak zit",
        "kappaleet": [
         "In winkelcentrum Kuukkeli vindt u ook Alko (de staatswinkel voor alcohol), sportwinkel Kesport met verhuur van uitrusting, een bistro, een postpunt en een kluisje voor medicijnen die u bij de apotheek in Ivalo hebt besteld. U kunt er uw bagage in bewaring geven, en dat is handig op een dag dat uw vlucht pas ’s avonds vertrekt."
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "Op de top van Kaunispää",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Souvenirwinkel Tuliaistupa (Huippu)",
        "kappaleet": [
         "U komt hier voor het uitzicht, en de wanten gaan vanzelf mee naar huis. Tuliaistupa heeft lokaal handwerk, breiwerk, leer, messen, zilveren sieraden en Finse edelstenen. Ter plekke wordt niets gemaakt, dus vraag in de winkel naar de naam van de maker. Het restaurant zit in hetzelfde gebouw. Het adres is Kaunispääntie 260, op de top van de fjäll. Trek bij koud weer één laag meer aan dan in het dorp."
        ],
        "kortti": {
         "myy": "Handwerk, sieraden, breiwerk en messen",
         "tekee": "Verkoopt werk van anderen",
         "matka": "Op de top van de fjäll Kaunispää",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "Langs de E75",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "Lilli en oma Liisa breien de wollen truien, sokken en wanten. Dit plattelandswinkeltje staat op een familieboerderij tussen Ivalo en Saariselkä en verkoopt ook lekkers en natuurproducten, waarvan er veel op de boerderij of in de buurt worden gemaakt. Op het erf zijn husky’s en een café, dus kinderen hebben genoeg te zien. De winkel is open als het café open is en bij geboekte activiteiten. Bel dus voordat u het erf oprijdt op Rovaniementie 915 a."
        ],
        "kortti": {
         "myy": "Wollen truien, sokken, wanten en lekkers",
         "tekee": "Deels, de wollen kleding komt van eigen breiers",
         "matka": "Aan de E75 tussen Ivalo en Saariselkä",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttanen Design Shop",
        "kappaleet": [
         "Bij het planetarium van het vakantiedorp zit een winkel met sieraden, textiel, keramiek en kunst. Veel makers wonen in de buurt, in Saariselkä, Ivalo, Inari, Sodankylä of Utsjoki. Ook een groot stuk kunt u gerust kopen, want het personeel regelt de verzending naar het buitenland. Het vakantiedorp vermeldt op zijn website geen openingstijden van de winkel, en ook niet of de winkel open is voor mensen die er niet logeren. Vraag het bij de receptie als u er niet overnacht."
        ],
        "kortti": {
         "myy": "Sieraden, textiel, keramiek en kunst",
         "tekee": "Verkoopt werk van makers uit de omgeving",
         "matka": "In het vakantiedorp aan de Kiilopääntie",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "Winkelen met de skibus",
      "kappaleet": [
       "In het winterseizoen verbindt een skibus Ivalo, Saariselkä en Kiilopää, en het kaartje koopt u bij de chauffeur. Op een paar zaterdagen in de winter rijdt de bus door tot Inari. Wilt u Sámi-ambacht rechtstreeks van de maker, ga dan naar [Inari](/nl/inari/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Past de jampot niet in uw koffer? Dan kunt u [kruipbramenjam en ander lekkers bestellen](https://laplandgifts.com/nl/treats/) en thuis laten bezorgen.",
     "ankkuri": "kruipbramenjam en ander lekkers bestellen",
     "osoite": "https://laplandgifts.com/nl/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Welke winkels zitten in het winkelcentrum van Saariselkä?",
      "vastaus": "In Kuukkeli zitten Kuukkeli Shop, Alko en Kesport, en daarnaast een bistro en een postpunt."
     },
     {
      "id": "k2",
      "kysymys": "Waar koop ik handwerk in Saariselkä?",
      "vastaus": "Tuliaistupa op Kaunispää heeft handwerk, van wanten tot zilveren sieraden. Wilt u weten wie uw wanten heeft gebreid, ga dan naar Ilonkan Putiikki."
     },
     {
      "id": "k3",
      "kysymys": "Hoe kom ik zonder auto van Saariselkä naar de winkels in Ivalo?",
      "vastaus": "In het winterseizoen rijdt de skibus dagelijks tussen Ivalo en Saariselkä. De dienstregeling staat op de [website van Lapland North](https://laplandnorth.fi/en/ski-bus/)."
     }
    ]
   },
   "sv": {
    "title": "Butiker i Saariselkä, i byn och uppe på fjället",
    "kuvaus": "Bärsylt, färskt bröd, en presentbutik på toppen av Kaunispää och en familjegård där mormor stickar. Fyra ställen att handla på i Saariselkä och vägen dit.",
    "h1": "Butiker i Saariselkä, från byn till fjälltoppen",
    "johdanto": "I Saariselkä delar shoppingen upp sig åt tre håll. I byns centrum finns ett köpcentrum, på fjälltoppen en presentbutik och längs E75 en familjegård och konstbutiken i Kakslauttanen. Välj efter vart du ändå är på väg, för du hittar olika saker på varje ställe.",
    "osiot": [
     {
      "id": "kyla",
      "h2": "Ätbara presenter i byns centrum",
      "paikat": [
       {
        "id": "kuukkeli-shop",
        "h3": "Kuukkeli Shop",
        "kappaleet": [
         "Presenten från Kuukkeli går att äta upp. Huset gör sin egen bärsylt, gelé, sirap och saft, och det egna bageriet bakar varje dag. Bakverken säljs från morgonen så länge de räcker, så på eftermiddagen kan hyllan redan vara tom. Souvenirerna och textilierna kommer från andra tillverkare. Butiken ligger i köpcentret Kuukkeli på Saariseläntie 1."
        ],
        "kortti": {
         "myy": "Bärsylt, bakverk och souvenirer",
         "tekee": "Gör sylten och bakverken själv",
         "matka": "I centrala Saariselkä",
         "linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/",
         "aukiolo_linkki": "https://majoituskuukkeli.fi/kuukkeli-shop/"
        }
       },
       {
        "id": "kauppakeskus",
        "h3": "Mer under samma tak",
        "kappaleet": [
         "I köpcentret Kuukkeli finns också den statliga alkoholbutiken Alko, sportbutiken Kesport, uthyrning av utrustning, en bistro, ett postombud och ett skåp dit läkemedel som beställts från apoteket i Ivalo levereras. Du kan lämna väskorna i förvaring, vilket är bra den dag då flyget inte går förrän på kvällen."
        ]
       }
      ]
     },
     {
      "id": "kaunispaa",
      "h2": "På toppen av Kaunispää",
      "paikat": [
       {
        "id": "tuliaistupa-kaunispaa",
        "h3": "Tuliaistupa (Huippu)",
        "kappaleet": [
         "Hit kommer man för utsikten och får med sig vantar på köpet. Tuliaistupa har lokalt hantverk, stickat, läder, knivar, silversmycken och finska ädelstenar. Inget tillverkas på plats, så fråga personalen vad hantverkaren heter. Restaurangen ligger i samma byggnad. Adressen är Kaunispääntie 260, på toppen av fjället. När det är kallt är det klokt att ta på sig ett lager mer än nere i byn."
        ],
        "kortti": {
         "myy": "Hantverk, smycken, stickat och knivar",
         "tekee": "Säljer andras arbeten",
         "matka": "Uppe på fjället Kaunispää",
         "linkki": "https://kaunispaanhuippu.fi/tuliaistupa/",
         "aukiolo_linkki": "https://kaunispaanhuippu.fi/tuliaistupa/"
        }
       }
      ]
     },
     {
      "id": "e75",
      "h2": "Längs E75",
      "paikat": [
       {
        "id": "ilonkan-putiikki",
        "h3": "Ilonkan Putiikki",
        "kappaleet": [
         "Ylletröjorna, sockorna och vantarna stickas av Lilli och mormor Liisa. Lantbutiken ligger på en familjegård mellan Ivalo och Saariselkä och säljer också godsaker och naturprodukter, många av dem gjorda på gården eller i närheten. På gården finns huskyhundar och ett kafé, så barnen har mycket att titta på. Butiken har öppet samtidigt som kaféet och i samband med bokade aktiviteter. Ring alltså innan du svänger in på Rovaniementie 915 a."
        ],
        "kortti": {
         "myy": "Ylletröjor, sockor, vantar och godsaker",
         "tekee": "Delvis, ylleplaggen görs av egna stickare",
         "matka": "Längs E75 mellan Ivalo och Saariselkä",
         "linkki": "https://ilonka.fi/www/",
         "aukiolo_linkki": "https://ilonka.fi/www/"
        }
       },
       {
        "id": "kakslauttanen-design-shop",
        "h3": "Kakslauttanen Design Shop",
        "kappaleet": [
         "I anslutning till semesterbyns planetarium finns en butik med smycken, textilier, keramik och konst. Många av dem som har gjort sakerna bor i närheten, i Saariselkä, Ivalo, Enare, Sodankylä eller Utsjoki. Även ett stort föremål går att köpa, eftersom personalen ordnar frakt utomlands. Semesterbyn uppger inte butikens öppettider på sin webbplats, och inte heller om den är öppen för andra än de egna gästerna. Fråga i receptionen om du inte bor där."
        ],
        "kortti": {
         "myy": "Smycken, textilier, keramik och konst",
         "tekee": "Säljer arbeten av hantverkare från trakten",
         "matka": "I semesterbyn vid Kiilopääntie",
         "linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop",
         "aukiolo_linkki": "https://www.kakslauttanen.fi/planetarium-craft-and-art-centre/design-shop"
        }
       }
      ]
     },
     {
      "id": "bussi",
      "h2": "Med skidbuss till butikerna",
      "kappaleet": [
       "Under vintersäsongen går skidbussen mellan Ivalo, Saariselkä och Kiilopää, och biljetten köper du av föraren. Några lördagar på vintern går den ända till Enare. Vill du köpa samiskt hantverk direkt av hantverkaren åker du till [Enare](/sv/inari/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Får syltburken inte plats i väskan kan du [beställa hem hjortronsylt och andra godsaker](https://laplandgifts.com/sv/treats/).",
     "ankkuri": "beställa hem hjortronsylt och andra godsaker",
     "osoite": "https://laplandgifts.com/sv/treats/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Vilka butiker finns i köpcentret i Saariselkä?",
      "vastaus": "I Kuukkeli finns Kuukkeli Shop, Alko och Kesport, och dessutom en bistro och ett postombud."
     },
     {
      "id": "k2",
      "kysymys": "Var i Saariselkä kan jag köpa hantverk?",
      "vastaus": "Tuliaistupa på Kaunispää har hantverk, från vantar till silversmycken. Vill du veta vem som har stickat går du till Ilonkan Putiikki."
     },
     {
      "id": "k3",
      "kysymys": "Hur tar jag mig från Saariselkä till butikerna i Ivalo utan bil?",
      "vastaus": "Under vintersäsongen går skidbussen dagligen mellan Ivalo och Saariselkä. Tidtabellen finns på [Norra Lapplands turistsida](https://laplandnorth.fi/en/ski-bus/)."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/saariselka.jpg",
   "mob": "/images/store/saariselka-390.jpg",
   "alt": {
    "en": "The frost-covered triangulation tower on Kaunispää fell in Saariselkä.",
    "fi": "Kaunispään huurteinen kolmiomittaustorni Saariselällä.",
    "de": "Der mit Raureif überzogene Triangulationsturm auf dem Kaunispää in Saariselkä.",
    "ja": "霧氷に覆われた、サーリセルカのカウニスパーの三角測量塔。",
    "es": "La torre de triangulación de Kaunispää, en Saariselkä, cubierta de escarcha.",
    "pt-BR": "A torre de triangulação do Kaunispää coberta de geada, em Saariselkä.",
    "zh-CN": "萨利色尔卡考尼斯帕山丘上，结满霜的三角测量塔。",
    "ko": "서리로 덮인 사리셀카 카우니스패 펠의 삼각 측량탑.",
    "fr": "La tour de triangulation givrée au sommet du Kaunispää, à Saariselkä.",
    "it": "La torre di triangolazione coperta di brina sul monte Kaunispää, a Saariselkä.",
    "nl": "De berijpte triangulatietoren op Kaunispää in Saariselkä.",
    "sv": "Det rimfrostklädda trianguleringstornet på Kaunispää i Saariselkä."
   },
   "caption": {
    "en": "The frost-covered triangulation tower on Kaunispää fell in Saariselkä.",
    "fi": "Kaunispään huurteinen kolmiomittaustorni Saariselällä.",
    "de": "Der mit Raureif überzogene Triangulationsturm auf dem Kaunispää in Saariselkä.",
    "ja": "霧氷に覆われた、サーリセルカのカウニスパーの三角測量塔。",
    "es": "La torre de triangulación de Kaunispää, en Saariselkä, cubierta de escarcha.",
    "pt-BR": "A torre de triangulação do Kaunispää coberta de geada, em Saariselkä.",
    "zh-CN": "萨利色尔卡考尼斯帕山丘上，结满霜的三角测量塔。",
    "ko": "서리로 덮인 사리셀카 카우니스패 펠의 삼각 측량탑.",
    "fr": "La tour de triangulation givrée au sommet du Kaunispää, à Saariselkä.",
    "it": "La torre di triangolazione coperta di brina sul monte Kaunispää, a Saariselkä.",
    "nl": "De berijpte triangulatietoren op Kaunispää in Saariselkä.",
    "sv": "Det rimfrostklädda trianguleringstornet på Kaunispää i Saariselkä."
   },
   "tekija": "Nicolas Buffler",
   "lisenssi": "CC BY-SA 2.0",
   "lahde": "https://commons.wikimedia.org/wiki/File:Kaunispää_triangulation_tower,_Laponie_2019_(46344164905).jpg",
   "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "inline": [],
  "cardImgs": {}
 },
 "inari": {
  "key": "inari",
  "slug": "inari",
  "path": "/inari/",
  "langs": {
   "en": {
    "title": "Inari shops, silversmiths and Sámi handicrafts",
    "kuvaus": "In Inari you can buy jewellery from the smith and Sámi handicrafts from a shop that knows its makers. Four places, in the order we would visit them.",
    "h1": "Inari shops where you can meet the maker",
    "johdanto": "Inari village has four shops where it pays to ask who made what you are holding. In two of them the maker works in the building. Our route starts at the museum, because after the exhibition you will look at a belt or a brooch with different eyes.",
    "osiot": [
     {
      "id": "arki",
      "h2": "Come on a weekday",
      "kappaleet": [
       "In the winter season three of the four are open on weekdays only. On Saturday you will get into Siida Shop, and on Sunday not even there. Summer is easier, since Siida and Inarin Hopea then open every day. Exact hours are on the shops’ own websites, [Siida](https://siida.fi/en/visitors/), [Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti), [Samekki](https://samekki.fi/en/pages/workshop) and [Duodji Shop](https://duodjishop.fi/yhteystiedot/)."
      ]
     },
     {
      "id": "siida",
      "h2": "Siida first, then across the road",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "In the Sámi Museum’s exhibition, today’s Sámi craftspeople and artists stand side by side with history. In the lobby shop you can pick up the same materials, pewter thread, antler and sisna, which is tanned reindeer hide. The work comes from all over Sápmi, and many items exist only in small batches. For a child or a language lover, there are books in Inari, Skolt and Northern Sámi. Sales here are free of VAT, so there is nothing to claim back. The address is Inarintie 46."
        ],
        "kortti": {
         "myy": "Sámi handicrafts, textiles, treats and books",
         "tekee": "Work by craftspeople, plus its own products",
         "matka": "In Siida, Inari village",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Opposite Siida, goldsmith Matti Qvick makes the jewellery in a workshop on site. Some pieces contain gold from Lemmenjoki, a river in this same municipality. There are earrings, pendants, rings and jewellery for men, and at times you can watch the work. The company calls its pieces Lapland jewellery, not Sámi handicraft, which is honest of it. The address is Inarintie 61."
        ],
        "kortti": {
         "myy": "Silver and gold jewellery, some with Lemmenjoki gold",
         "tekee": "Made by the goldsmith",
         "matka": "Opposite Siida in Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "A silver workshop in an old log house",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Silversmith Sami Laiti carries on the work of Petteri Laiti, the previous generation, in a listed house completed in 1945. People come here for silver brooches called risku, and for rings, clasps and buttons. Ask where the design of a brooch comes from, because the patterns worn with Sámi dress say something about the wearer. Custom orders are not being taken at the moment, so choose from what is ready. Laiti also teaches, so phone ahead if you want to visit in the morning. The address is Lehtolantie 5."
        ],
        "kortti": {
         "myy": "Silver brooches, rings and other duodji",
         "tekee": "Handmade by the silversmith",
         "matka": "In Inari village",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "Cloth, books and Sámi music",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "This shop in the Sámi cultural centre Sajos sells work by Sámi craftspeople, and the makers set their own prices. It was founded by Sámi Duodji ry, the craftspeople’s own association. Besides jewellery and shawls there is broadcloth, ribbon and other materials for your own projects, books in three Sámi languages, and music. The address is Menesjärventie 2."
        ],
        "kortti": {
         "myy": "Sámi handicrafts, jewellery, books and music",
         "tekee": "Sells work by Sámi makers",
         "matka": "In the Sajos building in Inari village",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "If you would like to make something yourself",
      "kappaleet": [
       "At Taveämmi’s workshop you make your own souvenir from local natural materials. Visit Inari sells places on the two-hour session, and the minimum age is ten. Other workshops you can visit are on our [workshops page](/workshops/), and the certification marks are explained on the [Sámi handicraft page](/sami-handicraft/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "For lunch and a short walk between shops, see the [Inari destination page](https://laplandvibes.com/destination/inari/).",
     "ankkuri": "Inari destination page",
     "osoite": "https://laplandvibes.com/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Where can I buy handicrafts made by Sámi people in Inari?",
      "vastaus": "Duodji Shop sells work by Sámi craftspeople, and the silversmith at Samekki is Sámi. Siida Shop has Sámi handicrafts alongside the rest of its museum shop range."
     },
     {
      "id": "k2",
      "kysymys": "Can I watch a silversmith at work in Inari?",
      "vastaus": "Sometimes, but nobody promises it. You can visit the Samekki workshop during opening hours, and at Inarin Hopea you can sometimes watch the work."
     },
     {
      "id": "k3",
      "kysymys": "Which shops in Inari are open at the weekend?",
      "vastaus": "In winter, Siida Shop opens on Saturdays. On Sundays all four are closed. In summer, Siida and Inarin Hopea open every day."
     }
    ]
   },
   "fi": {
    "title": "Inarin kaupat, korupajat ja saamenkäsityö",
    "kuvaus": "Inarissa korun voi ostaa sepältä itseltään ja saamenkäsityön liikkeestä, joka tuntee tekijänsä. Neljä paikkaa ja järjestys, jossa ne kannattaa kiertää.",
    "h1": "Inarin kaupat tekijän jäljillä",
    "johdanto": "Inarin kirkonkylällä on neljä liikettä, joissa kannattaa kysyä, kuka esineen on tehnyt. Kahdessa niistä tekijä on itse talossa. Kiertojärjestys alkaa museosta, koska näyttelyn jälkeen osaat katsoa vyötä ja riskua toisin silmin.",
    "osiot": [
     {
      "id": "arki",
      "h2": "Lähde liikkeelle arkena",
      "kappaleet": [
       "Talvikaudella kolme neljästä palvelee vain arkisin. Lauantaina ovi aukeaa Siida Shopiin, sunnuntaina ei sinnekään. Kesällä tilanne on parempi, sillä silloin Siida ja Inarin Hopea ovat auki joka päivä. Tarkat ajat näet liikkeiden omilta sivuilta, joita ovat [Siida](https://siida.fi/vierailijalle/), [Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti), [Samekki](https://samekki.fi/pages/paja) ja [Duodji Shop](https://duodjishop.fi/yhteystiedot/)."
      ]
     },
     {
      "id": "siida",
      "h2": "Ensin Siidaan ja sitten tien yli",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "Saamelaismuseon näyttelyssä nykyiset saamenkäsityön tekijät ja taiteilijat kulkevat rinnan historian kanssa. Aulan kaupassa samat materiaalit ovat kädessäsi, tinalanka, sarvi ja sisna eli parkittu poronnahka. Töitä tulee eri puolilta Saamenmaata, ja monesta on vain pieni erä. Lapselle tai kielten ystävälle sopii kirja inarin-, koltan- tai pohjoissaameksi. Myynti on arvonlisäverotonta, joten mitään ei tarvitse hakea takaisin. Osoite on Inarintie 46."
        ],
        "kortti": {
         "myy": "Saamenkäsityötä, tekstiilejä, herkkuja ja kirjoja",
         "tekee": "Käsityöläisten töitä ja omaa tuotantoa",
         "matka": "Siidassa Inarin kirkonkylällä",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Siidaa vastapäätä kultaseppä Matti Qvick tekee korunsa omassa pajassaan. Osassa on Lemmenjoen kultaa, joka on huuhdottu tässä samassa kunnassa. Valikoimassa on korvakoruja, riipuksia, sormuksia ja miesten koruja, ja välillä sepän työtä voi seurata myymälästä. Yritys kutsuu tuotteitaan Lapin koruiksi, ei saamenkäsityöksi, ja se on reilusti sanottu. Osoite on Inarintie 61."
        ],
        "kortti": {
         "myy": "Hopea- ja kultakoruja, osassa Lemmenjoen kultaa",
         "tekee": "Kultaseppä tekee itse",
         "matka": "Vastapäätä Siidaa Inarissa",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "Hopeapaja vanhassa hirsitalossa",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Hopeaseppä Sami Laiti jatkaa isänsä Petteri Laitin työtä pajassa, joka on vuonna 1945 valmistuneessa suojellussa talossa. Täältä haetaan hopeariskuja, sormuksia, hakasia ja nappeja. Kysy, mistä päin riskun malli on kotoisin, sillä saamenpuvun koruissa kuviot kertovat käyttäjästään. Tilaustöitä ei nyt oteta, joten valitse siitä, mitä on valmiina. Laiti myös opettaa, ja siksi aamukäynnistä kannattaa sopia puhelimella. Osoite on Lehtolantie 5."
        ],
        "kortti": {
         "myy": "Hopeariskuja, sormuksia ja muuta duodjia",
         "tekee": "Hopeaseppä tekee itse",
         "matka": "Inarin kirkonkylällä",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "Kangasta, kirjoja ja saamelaista musiikkia",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "Saamelaiskulttuurikeskus Sajoksessa toimiva kauppa myy saamelaisten käsityöntekijöiden töitä, ja tekijät päättävät hintansa itse. Liikkeen perusti saamenkäsityöntekijöiden oma yhdistys Sámi Duodji ry. Korujen ja huivien lisäksi täältä saa verkaa, nauhoja ja muita tarvikkeita omaan työhön, kirjoja kolmella saamen kielellä sekä musiikkia. Osoite on Menesjärventie 2."
        ],
        "kortti": {
         "myy": "Saamenkäsitöitä, koruja, kirjoja ja musiikkia",
         "tekee": "Myy saamelaisten tekijöiden töitä",
         "matka": "Sajoksessa Inarin kirkonkylällä",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Kun haluat tehdä itse",
      "kappaleet": [
       "Taveämmin pajassa valmistat oman matkamuiston paikallisista luonnonmateriaaleista. Kahden tunnin pajan paikat myy Visit Inari, ja ikäraja on kymmenen vuotta. Muut vierailtavat pajat ovat [pajasivulla](/fi/workshops/), ja merkkien merkitys selitetään [saamenkäsityön sivulla](/fi/sami-handicraft/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Lounaspaikan ja lyhyen kävelyn ostosten väliin löydät [Inarin kohdesivulta](https://laplandvibes.com/fi/destination/inari/).",
     "ankkuri": "Inarin kohdesivulta",
     "osoite": "https://laplandvibes.com/fi/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Mistä Inarista saa saamelaisten tekemiä käsitöitä?",
      "vastaus": "Duodji Shop myy saamelaisten käsityöntekijöiden töitä, ja Samekissa hopeaseppä on itse saamelainen. Siida Shopissa on saamenkäsityötä muun museokaupan valikoiman rinnalla."
     },
     {
      "id": "k2",
      "kysymys": "Voiko Inarissa nähdä hopeasepän työssä?",
      "vastaus": "Toisinaan voi, mutta sitä ei luvata. Samekissa saa käydä pajassa aukioloaikana, ja Inarin Hopeassa työtä voi seurata ajoittain."
     },
     {
      "id": "k3",
      "kysymys": "Mitä kauppoja Inarissa on auki viikonloppuna?",
      "vastaus": "Talvella Siida Shop on auki lauantaisin. Sunnuntaina nämä neljä liikettä ovat kiinni. Kesäkaudella Siida ja Inarin Hopea palvelevat joka päivä."
     }
    ]
   },
   "de": {
    "title": "Shops in Inari, Silberschmuck und samisches Handwerk",
    "kuvaus": "In Inari kaufen Sie Schmuck direkt in der Werkstatt und samisches Handwerk, dessen Herkunft bekannt ist. Vier Adressen in der Reihenfolge unseres Rundgangs.",
    "h1": "Einkaufen in Inari, direkt an der Werkstatt",
    "johdanto": "Im Dorf Inari gibt es vier Geschäfte, in denen sich die Frage lohnt, wer das Stück in Ihrer Hand gemacht hat. In zwei davon wird im selben Haus gearbeitet. Unser Rundgang beginnt im Museum, denn nach der Ausstellung sehen Sie einen Gürtel oder eine Brosche mit anderen Augen.",
    "osiot": [
     {
      "id": "arki",
      "h2": "Kommen Sie an einem Wochentag",
      "kappaleet": [
       "In der Wintersaison haben drei der vier Geschäfte nur von Montag bis Freitag geöffnet. Am Samstag kommen Sie in den Siida Shop, am Sonntag nicht einmal dorthin. Im Sommer ist es einfacher, dann öffnen Siida und Inarin Hopea jeden Tag. Die genauen Zeiten stehen auf den Websites von [Siida](https://siida.fi/en/visitors/), [Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti), [Samekki](https://samekki.fi/en/pages/workshop) und [Duodji Shop](https://duodjishop.fi/yhteystiedot/)."
      ]
     },
     {
      "id": "siida",
      "h2": "Zuerst Siida, dann über die Straße",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "In der Ausstellung des Sámi-Museums stehen samische Handwerkerinnen, Handwerker und Künstler von heute neben der Geschichte. Im Shop im Foyer nehmen Sie dieselben Materialien in die Hand, Zinnfaden, Geweih und Sisna, also gegerbtes Rentierleder. Die Arbeiten kommen aus ganz Sápmi, und vieles gibt es nur in kleinen Mengen. Für Kinder und Sprachinteressierte gibt es Bücher auf Inarisamisch, Skoltsamisch und Nordsamisch. Der Verkauf ist hier mehrwertsteuerfrei, zurückzufordern gibt es also nichts. Die Adresse ist Inarintie 46."
        ],
        "kortti": {
         "myy": "Samisches Handwerk, Textilien, Leckereien und Bücher",
         "tekee": "Arbeiten aus Werkstätten und eigene Produkte",
         "matka": "In Siida, im Dorf Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Gegenüber von Siida fertigt Matti Qvick den Schmuck in einer eigenen Goldschmiedewerkstatt. In manchen Stücken steckt Gold vom Lemmenjoki, einem Fluss in derselben Gemeinde. Es gibt Ohrringe, Anhänger, Ringe und Herrenschmuck, und manchmal können Sie bei der Arbeit zusehen. Das Unternehmen nennt seine Stücke Schmuck aus Lappland und nicht samisches Handwerk, und das ist ehrlich. Die Adresse ist Inarintie 61."
        ],
        "kortti": {
         "myy": "Silber- und Goldschmuck, teils mit Gold vom Lemmenjoki",
         "tekee": "Fertigt in der eigenen Goldschmiedewerkstatt",
         "matka": "Gegenüber von Siida in Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "Eine Silberwerkstatt im alten Blockhaus",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Sami Laiti führt das Silberhandwerk von Petteri Laiti, der vorigen Generation, in einem denkmalgeschützten Haus von 1945 weiter. Hierher kommt man wegen der Silberbroschen, die Risku heißen, und wegen Ringen, Schließen und Knöpfen. Fragen Sie, woher das Muster einer Brosche stammt, denn die Muster zur samischen Tracht sagen etwas über die Person aus, die sie trägt. Sonderanfertigungen werden zurzeit nicht angenommen, wählen Sie also aus dem, was fertig ist. Laiti unterrichtet auch, rufen Sie deshalb an, wenn Sie am Vormittag kommen möchten. Die Adresse ist Lehtolantie 5."
        ],
        "kortti": {
         "myy": "Silberbroschen, Ringe und anderes Duodji",
         "tekee": "Handarbeit aus der eigenen Silberwerkstatt",
         "matka": "Im Dorf Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "Stoffe, Bücher und samische Musik",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "Dieser Laden im samischen Kulturzentrum Sajos verkauft samisches Handwerk, und die Preise legen die Menschen fest, die es gemacht haben. Gegründet wurde er von Sámi Duodji ry, dem Verein der samischen Handwerkerinnen und Handwerker. Neben Schmuck und Tüchern gibt es Wollstoff, Bänder und anderes Material für eigene Arbeiten, Bücher in drei samischen Sprachen und Musik. Die Adresse ist Menesjärventie 2."
        ],
        "kortti": {
         "myy": "Samisches Handwerk, Schmuck, Bücher und Musik",
         "tekee": "Verkauft Arbeiten samischer Hersteller",
         "matka": "Im Gebäude Sajos im Dorf Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Wenn Sie selbst etwas machen möchten",
      "kappaleet": [
       "Im Workshop von Taveämmi machen Sie Ihr Mitbringsel selbst, aus Naturmaterialien der Gegend. Die Plätze für die zwei Stunden verkauft Visit Inari, das Mindestalter ist zehn Jahre. Weitere Werkstätten, die Sie besuchen können, stehen auf unserer [Werkstattseite](/de/workshops/), und die Siegel erklärt die [Seite über samisches Handwerk](/de/sami-handicraft/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Ein Mittagessen und einen kurzen Spaziergang zwischen zwei Läden finden Sie auf der [Inari-Seite von LaplandVibes](https://laplandvibes.com/de/destination/inari/).",
     "ankkuri": "Inari-Seite von LaplandVibes",
     "osoite": "https://laplandvibes.com/de/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Wo kann ich in Inari Handwerk von Samen kaufen?",
      "vastaus": "Der Duodji Shop verkauft Arbeiten samischer Handwerkerinnen und Handwerker, und Samekki ist eine samische Silberwerkstatt. Im Siida Shop gibt es samisches Handwerk neben dem übrigen Museumssortiment."
     },
     {
      "id": "k2",
      "kysymys": "Kann man in Inari beim Silberschmieden zusehen?",
      "vastaus": "Manchmal, versprochen wird es aber nirgends. Die Werkstatt von Samekki können Sie während der Öffnungszeiten besuchen, und bei Inarin Hopea können Sie gelegentlich zusehen."
     },
     {
      "id": "k3",
      "kysymys": "Welche Geschäfte in Inari haben am Wochenende geöffnet?",
      "vastaus": "Im Winter öffnet am Samstag der Siida Shop. Am Sonntag sind alle vier geschlossen. Im Sommer haben Siida und Inarin Hopea jeden Tag geöffnet."
     }
    ]
   },
   "ja": {
    "title": "イナリのお店、ジュエリー工房とサーミの手工芸品",
    "kuvaus": "イナリでは、ジュエリーは職人本人から、サーミの手工芸品は作り手をよく知る店から買えます。4つのお店を、おすすめの回り順で紹介します。",
    "h1": "イナリのお店、作り手をたずねて",
    "johdanto": "イナリ村には、誰が作った品なのかをぜひ聞いてみたい店が4軒あります。そのうち2軒では、作り手本人が同じ建物で働いています。回り順は博物館から始まります。展示を見たあとなら、ベルトやrisku（銀のブローチ）を見る目が変わるからです。",
    "osiot": [
     {
      "id": "arki",
      "h2": "出かけるなら平日に",
      "kappaleet": [
       "冬のシーズン中、4軒のうち3軒は平日しか開いていません。土曜日に入れるのはSiida Shopだけで、日曜日はそこも閉まります。夏はSiidaとInarin Hopeaが毎日開くので、もっと回りやすくなります。正確な営業時間は、[Siida](https://siida.fi/en/visitors/)、[Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti)、[Samekki](https://samekki.fi/en/pages/workshop)、[Duodji Shop](https://duodjishop.fi/yhteystiedot/)の各サイトで確認できます。"
      ]
     },
     {
      "id": "siida",
      "h2": "まずSiidaへ、それから道の向かいへ",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "サーミ博物館の展示では、現代のサーミの職人やアーティストが、歴史と並んで紹介されています。ロビーのショップでは、展示で見たのと同じ素材を手に取れます。ピューターの糸、角、そしてsisna（なめしたトナカイ革）です。作品はサプミ（Sápmi、サーミの地）の各地から届き、少量しかないものも多くあります。子どもや言葉の好きな人には、イナリ・サーミ語、スコルト・サーミ語、北サーミ語の本が喜ばれます。ここでの販売には付加価値税がかからないので、払い戻しの手続きはいりません。住所はInarintie 46です。"
        ],
        "kortti": {
         "myy": "サーミの手工芸品、テキスタイル、食のお土産、本",
         "tekee": "職人の作品と自社製品",
         "matka": "イナリ村のSiida内",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Siidaの向かいでは、金細工師のMatti Qvickさんが自分の工房でジュエリーを作っています。一部の品には、同じ自治体のレンメンヨキで採れた砂金が使われています。イヤリング、ペンダント、指輪、男性向けのジュエリーがあり、時には店から作業の様子も見られます。会社は自社の品を、サーミの手工芸品ではなく「ラップランドのジュエリー」とはっきり呼び分けています。住所はInarintie 61です。"
        ],
        "kortti": {
         "myy": "金銀のジュエリー、一部にレンメンヨキの金",
         "tekee": "金細工師が自ら制作",
         "matka": "イナリ、Siidaの向かい",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "古い丸太造りの家にある銀工房",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "銀細工師のSami Laitiさんは、父Petteri Laitiさんの仕事を受け継いでいます。工房があるのは、1945年に完成し、保護建築に指定されている家の中です。ここで探したいのは、銀のrisku、指輪、留め金、ボタンです。riskuのデザインがどの地域のものか、聞いてみてください。サーミの民族衣装に着けるジュエリーの模様は、身に着ける人のことを語るからです。現在はオーダーメイドを受けていないので、できあがっている品から選びましょう。Laitiさんは教える仕事もしているため、午前中に訪ねるときは電話で約束をしておくと安心です。住所はLehtolantie 5です。"
        ],
        "kortti": {
         "myy": "銀のrisku（ブローチ）、指輪などのドゥオッジ",
         "tekee": "銀細工師が自ら制作",
         "matka": "イナリ村",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "布、本、サーミの音楽",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "サーミ文化センターSajosにあるこの店では、サーミの職人の作品を販売していて、値段は作り手自身が決めています。店を設立したのは、ドゥオッジ（duodji、サーミの手工芸）の職人たちの協会、Sámi Duodji ryです。ジュエリーやショールのほか、手作り用の厚手のウール地、リボンなどの材料、3つのサーミ語の本、音楽もあります。住所はMenesjärventie 2です。"
        ],
        "kortti": {
         "myy": "サーミの手工芸品、ジュエリー、本、音楽",
         "tekee": "サーミの作り手の作品を販売",
         "matka": "イナリ村のSajos内",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "自分で作ってみたい方へ",
      "kappaleet": [
       "Taveämmiさんの工房では、地元の自然素材を使って自分のお土産を作れます。2時間の体験はVisit Inariで申し込み、対象は10歳以上です。見学できるほかの工房は[工房のページ](/ja/workshops/)で、マークの意味は[サーミの手工芸のページ](/ja/sami-handicraft/)で説明しています。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "買い物の合間のランチと短い散歩には、[イナリの紹介ページ](https://laplandvibes.com/ja/destination/inari/)が役に立ちます。",
     "ankkuri": "イナリの紹介ページ",
     "osoite": "https://laplandvibes.com/ja/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "サーミの人が作った手工芸品は、イナリのどこで買えますか？",
      "vastaus": "Duodji Shopではサーミの職人の作品を販売しています。Samekkiの銀細工師は、本人がサーミです。Siida Shopでは、ほかのミュージアムグッズと並んでサーミの手工芸品が買えます。"
     },
     {
      "id": "k2",
      "kysymys": "イナリで銀細工師の仕事を見られますか？",
      "vastaus": "見られることもありますが、約束はされていません。Samekkiの工房は営業時間中に訪ねることができ、Inarin Hopeaでは時々、作業の様子を見られます。"
     },
     {
      "id": "k3",
      "kysymys": "週末に開いているイナリの店はどこですか？",
      "vastaus": "冬は、Siida Shopが土曜日に開いています。日曜日は4軒とも休みです。夏のシーズンは、SiidaとInarin Hopeaが毎日営業します。"
     }
    ]
   },
   "es": {
    "title": "Tiendas de Inari, talleres de joyas y artesanía sami",
    "kuvaus": "En Inari puede comprar una joya a quien la hace y artesanía sami en una tienda que conoce a sus artesanos. Cuatro sitios y el orden para visitarlos.",
    "h1": "Tiendas de Inari tras la pista del artesano",
    "johdanto": "En el pueblo de Inari hay cuatro tiendas donde merece la pena preguntar quién ha hecho la pieza. En dos de ellas, el artesano trabaja en la propia casa. El recorrido empieza en el museo, porque después de la exposición mirará con otros ojos un cinturón o un risku, el broche de plata de los sami.",
    "osiot": [
     {
      "id": "arki",
      "h2": "Vaya entre semana",
      "kappaleet": [
       "En la temporada de invierno, tres de las cuatro abren solo de lunes a viernes. El sábado encontrará abierta Siida Shop y el domingo, ni siquiera esa. En verano es más fácil, porque Siida e Inarin Hopea abren entonces todos los días. El horario exacto está en las webs de [Siida](https://siida.fi/en/visitors/), [Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti), [Samekki](https://samekki.fi/en/pages/workshop) y [Duodji Shop](https://duodjishop.fi/yhteystiedot/)."
      ]
     },
     {
      "id": "siida",
      "h2": "Primero Siida y luego, al otro lado de la carretera",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "En la exposición del museo sami, los artesanos y artistas sami de hoy comparten espacio con la historia. En la tienda del vestíbulo tendrá en la mano los mismos materiales, como el hilo de estaño, el asta y la sisna, que es cuero de reno curtido. Las piezas llegan de distintas partes de Sápmi, la tierra de los sami, y de muchas hay solo una serie pequeña. Para un niño o para quien ama los idiomas, hay libros en sami de Inari, sami skolt y sami del norte. La venta está exenta de IVA, así que después no hay nada que reclamar. La dirección es Inarintie 46."
        ],
        "kortti": {
         "myy": "Artesanía sami, textiles, delicias y libros",
         "tekee": "Trabajos de artesanos y productos propios",
         "matka": "En Siida, en el pueblo de Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Enfrente de Siida, el orfebre Matti Qvick hace sus joyas en su propio taller. Algunas llevan oro de Lemmenjoki, extraído por bateo en este mismo municipio. Hay pendientes, colgantes, anillos y joyas para hombre, y a veces se puede seguir el trabajo desde la tienda. La empresa llama a sus productos joyas de Laponia, no artesanía sami, y está dicho con claridad. La dirección es Inarintie 61."
        ],
        "kortti": {
         "myy": "Joyas de plata y oro, algunas con oro de Lemmenjoki",
         "tekee": "Las hace el propio orfebre",
         "matka": "Enfrente de Siida, en Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "Un taller de plata en una antigua casa de troncos",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "El platero Sami Laiti continúa el trabajo de su padre, Petteri Laiti, en un taller situado en una casa protegida que se terminó en 1945. Aquí se viene a por riskus de plata, anillos, cierres y botones. Pregunte de qué zona es el diseño del risku, porque en las joyas del traje sami los motivos dicen algo de quien las lleva. Ahora no se aceptan encargos, así que elija entre lo que ya está hecho. Laiti también da clases, y por eso conviene llamar antes de ir por la mañana. La dirección es Lehtolantie 5."
        ],
        "kortti": {
         "myy": "Riskus (broches de plata), anillos y otro duodji",
         "tekee": "Las hace a mano el propio platero",
         "matka": "En el pueblo de Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "Telas, libros y música sami",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "Esta tienda del centro cultural sami Sajos vende trabajos de artesanos sami, y son ellos quienes fijan sus precios. La fundó Sámi Duodji ry, la asociación de los propios artesanos sami. Además de joyas y pañuelos hay paño, cintas y otros materiales para sus labores, libros en tres lenguas sami y música. La dirección es Menesjärventie 2."
        ],
        "kortti": {
         "myy": "Artesanía sami, joyas, libros y música",
         "tekee": "Vende trabajos de artesanos sami",
         "matka": "En el edificio Sajos, en el pueblo de Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Si prefiere hacerlo con sus propias manos",
      "kappaleet": [
       "En el taller de Taveämmi hará su propio recuerdo con materiales naturales de la zona. Las plazas del taller, de dos horas, las vende Visit Inari, y la edad mínima es de diez años. Los demás talleres que puede visitar están en la [página de talleres](/es/workshops/), y el significado de los sellos se explica en la [página de artesanía sami](/es/sami-handicraft/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Encontrará un sitio para comer y un paseo corto entre compras en la [página del destino Inari](https://laplandvibes.com/es/destination/inari/).",
     "ankkuri": "página del destino Inari",
     "osoite": "https://laplandvibes.com/es/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Dónde comprar en Inari artesanía hecha por los sami?",
      "vastaus": "Duodji Shop vende trabajos de artesanos sami, y en Samekki el propio platero es sami. En Siida Shop hay artesanía sami junto al resto del surtido de la tienda del museo."
     },
     {
      "id": "k2",
      "kysymys": "¿Se puede ver trabajar a un platero en Inari?",
      "vastaus": "A veces sí, pero nadie lo promete. En Samekki puede visitar el taller en horario de apertura, y en Inarin Hopea se puede seguir el trabajo en algunos momentos."
     },
     {
      "id": "k3",
      "kysymys": "¿Qué tiendas de Inari abren el fin de semana?",
      "vastaus": "En invierno, Siida Shop abre los sábados. Los domingos, estas cuatro tiendas están cerradas. En la temporada de verano, Siida e Inarin Hopea abren todos los días."
     }
    ]
   },
   "pt-BR": {
    "title": "Lojas em Inari, oficinas de joias e artesanato sami",
    "kuvaus": "Em Inari, você compra joias direto do ourives e artesanato sami em lojas que conhecem seus artesãos. Quatro lugares, na ordem em que vale a pena visitar.",
    "h1": "Lojas em Inari, no rastro de quem faz",
    "johdanto": "A vila de Inari tem quatro lojas em que vale a pena perguntar quem fez a peça. Em duas delas, o artesão trabalha ali mesmo. O roteiro começa pelo museu, porque depois da exposição você olha com outros olhos para um cinto ou um risku, o broche de prata.",
    "osiot": [
     {
      "id": "arki",
      "h2": "Vá em dia útil",
      "kappaleet": [
       "Na temporada de inverno, três das quatro lojas só abrem em dias úteis. No sábado, só a Siida Shop abre a porta, e no domingo nem ela. No verão é mais fácil, porque o Siida e a Inarin Hopea abrem todos os dias. O horário exato está no site de cada um, [Siida](https://siida.fi/en/visitors/), [Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti), [Samekki](https://samekki.fi/en/pages/workshop) e [Duodji Shop](https://duodjishop.fi/yhteystiedot/)."
      ]
     },
     {
      "id": "siida",
      "h2": "Primeiro o Siida, depois o outro lado da rua",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "Na exposição do Museu Sami, artesãos e artistas sami de hoje aparecem lado a lado com a história. Na loja do saguão, você tem nas mãos os mesmos materiais, fio de estanho, chifre e sisna, o couro de rena curtido. As peças vêm de várias partes de Sápmi, a terra dos sami, e muitas existem só em pequenas quantidades. Para uma criança ou para quem gosta de idiomas, há livros em sami de Inari, sami skolt e sami do norte. As vendas são isentas de IVA, o imposto sobre o consumo, então não há nada para pedir de volta. O endereço é Inarintie 46."
        ],
        "kortti": {
         "myy": "Artesanato sami, têxteis, quitutes e livros",
         "tekee": "Peças de artesãos e produção própria",
         "matka": "No Siida, na vila de Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Em frente ao Siida, Matti Qvick, ourives, faz as joias na própria oficina. Algumas levam ouro de Lemmenjoki, garimpado neste mesmo município. Há brincos, pingentes, anéis e joias masculinas, e às vezes dá para acompanhar o trabalho de dentro da loja. A empresa chama seus produtos de joias da Lapônia, não de artesanato sami, e deixa isso claro. O endereço é Inarintie 61."
        ],
        "kortti": {
         "myy": "Joias de prata e ouro, algumas com ouro de Lemmenjoki",
         "tekee": "Ourives que faz as próprias peças",
         "matka": "Em frente ao Siida, em Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "Oficina de prata em uma antiga casa de troncos",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Sami Laiti, ourives de prata, dá continuidade ao trabalho do pai, Petteri Laiti, em uma oficina que fica em uma casa tombada como patrimônio, concluída em 1945. É aqui que se compram riskus de prata, anéis, fechos e botões. Pergunte de que região vem o modelo do risku, porque nas joias do traje sami os desenhos contam algo sobre quem as usa. No momento não são aceitas encomendas, então escolha entre as peças prontas. Laiti também dá aulas, por isso é bom combinar por telefone uma visita pela manhã. O endereço é Lehtolantie 5."
        ],
        "kortti": {
         "myy": "Riskus (broches de prata), anéis e outras peças duodji",
         "tekee": "Ourives de prata que faz as próprias peças",
         "matka": "Na vila de Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "Tecidos, livros e música sami",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "A loja funciona no Sajos, o centro cultural sami, e vende peças de artesãos sami, que definem os próprios preços. Ela foi fundada pela associação dos próprios artesãos, a Sámi Duodji ry. Além de joias e xales, há tecido de lã, fitas e outros materiais para o seu próprio trabalho, livros em três línguas sami e música. O endereço é Menesjärventie 2."
        ],
        "kortti": {
         "myy": "Artesanato sami, joias, livros e música",
         "tekee": "Vende peças de artesãos sami",
         "matka": "No centro cultural Sajos, na vila de Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Para fazer com as próprias mãos",
      "kappaleet": [
       "Na oficina de Taveämmi, você faz a sua lembrança com materiais naturais da região. As vagas da oficina de duas horas são vendidas pela Visit Inari, e a idade mínima é de dez anos. As outras oficinas abertas a visitas estão na [página das oficinas](/br/workshops/), e o significado dos selos é explicado na [página do artesanato sami](/br/sami-handicraft/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Para achar um lugar para almoçar e fazer uma caminhada curta entre as compras, veja a [página de Inari](https://laplandvibes.com/br/destination/inari/).",
     "ankkuri": "página de Inari",
     "osoite": "https://laplandvibes.com/br/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Onde comprar artesanato feito pelos sami em Inari?",
      "vastaus": "A Duodji Shop vende peças de artesãos sami, e na Samekki quem trabalha a prata é sami. A Siida Shop tem artesanato sami ao lado dos outros produtos da loja do museu."
     },
     {
      "id": "k2",
      "kysymys": "Dá para ver um ourives de prata trabalhando em Inari?",
      "vastaus": "Às vezes sim, mas ninguém promete. Na Samekki, você pode visitar a oficina no horário de funcionamento, e na Inarin Hopea dá para acompanhar o trabalho de vez em quando."
     },
     {
      "id": "k3",
      "kysymys": "Que lojas de Inari abrem no fim de semana?",
      "vastaus": "No inverno, a Siida Shop abre aos sábados. Aos domingos, as quatro lojas ficam fechadas. No verão, o Siida e a Inarin Hopea abrem todos os dias."
     }
    ]
   },
   "zh-CN": {
    "title": "伊纳里的商店、首饰工坊和萨米手工艺品",
    "kuvaus": "在伊纳里，首饰可以直接向匠人买，萨米手工艺品可以在熟悉制作者的店里买。本页介绍四个地方，以及适合的游览顺序。",
    "h1": "逛伊纳里的商店，认识制作者",
    "johdanto": "伊纳里村有四家店，值得您问一句东西是谁做的。其中两家，制作者就在店里工作。路线从博物馆开始，因为看完展览，您再看腰带和银胸针 risku，眼光会不一样。",
    "osiot": [
     {
      "id": "arki",
      "h2": "请选工作日前往",
      "kappaleet": [
       "冬季里，四家店有三家只在工作日营业。周六能进 Siida Shop，周日连它也不开。夏天情况好一些，Siida 和 Inarin Hopea 每天都开。准确时间请看各店自己的网站，分别是 [Siida](https://siida.fi/en/visitors/)、[Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti)、[Samekki](https://samekki.fi/en/pages/workshop) 和 [Duodji Shop](https://duodjishop.fi/yhteystiedot/)。"
      ]
     },
     {
      "id": "siida",
      "h2": "先去 Siida，再过马路",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "在萨米博物馆的展览里，当今的萨米手工艺人和艺术家与历史并肩而立。到了大厅的商店，同样的材料就能拿在手里，有锡线、驯鹿角，还有 sisna，也就是鞣制过的驯鹿皮革。作品来自萨米地区 Sápmi 各地，很多只有一小批。送给孩子或喜欢语言的人，可以挑一本伊纳里萨米语、斯科尔特萨米语或北萨米语的书。这里的商品免增值税，所以不用再办退税。地址是 Inarintie 46。"
        ],
        "kortti": {
         "myy": "萨米手工艺品、纺织品、美食和书籍",
         "tekee": "手工艺人的作品，加上自家产品",
         "matka": "伊纳里村的 Siida 内",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Siida 对面，金匠 Matti Qvick 在自己的工坊里制作首饰。部分首饰用了莱门约基的黄金，就是在同一个市镇里淘出来的。店里有耳环、吊坠、戒指和男士首饰，有时还能在店里看到金匠干活。公司把自己的产品叫作拉普兰首饰，而不是萨米手工艺品，这一点说得很清楚。地址是 Inarintie 61。"
        ],
        "kortti": {
         "myy": "金银首饰，部分使用莱门约基的黄金",
         "tekee": "金匠亲手制作",
         "matka": "伊纳里，Siida 对面",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "老原木房里的银匠工坊",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "银匠 Sami Laiti 继承父亲 Petteri Laiti 的手艺，工坊设在一栋 1945 年建成的受保护老房子里。人们来这里买银胸针 risku、戒指、搭扣和纽扣。不妨问问胸针的图样源自哪个地方，因为萨米传统服饰上的首饰，花纹能透露佩戴者的信息。目前不接定制，请从现成的作品里挑选。Laiti 也教课，所以想上午来，先打电话约好。地址是 Lehtolantie 5。"
        ],
        "kortti": {
         "myy": "银胸针 risku、戒指和其他 duodji",
         "tekee": "银匠亲手制作",
         "matka": "伊纳里村内",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "布料、书籍和萨米音乐",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "这家店在萨米文化中心 Sajos 里，出售萨米手工艺人的作品，价格由制作者自己定。店铺由萨米手工艺人自己的协会 Sámi Duodji ry 创办。除了首饰和披肩，还有自己动手用的呢料、织带等材料，三种萨米语的书籍，以及音乐。地址是 Menesjärventie 2。"
        ],
        "kortti": {
         "myy": "萨米手工艺品、首饰、书籍和音乐",
         "tekee": "销售萨米制作者的作品",
         "matka": "伊纳里村的 Sajos 内",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "想自己动手做",
      "kappaleet": [
       "在 Taveämmi 的工坊，您可以用当地的天然材料，做一件自己的纪念品。活动两小时，由 Visit Inari 售票，年满十岁才能参加。其他可以参观的工坊见[工坊页面](/cn/workshops/)，各种标志的含义在[萨米手工艺页面](/cn/sami-handicraft/)有说明。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "购物途中想找地方吃午饭、散散步，请看[伊纳里目的地页面](https://laplandvibes.com/cn/destination/inari/)。",
     "ankkuri": "伊纳里目的地页面",
     "osoite": "https://laplandvibes.com/cn/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "在伊纳里，哪里能买到萨米人做的手工艺品？",
      "vastaus": "Duodji Shop 出售萨米手工艺人的作品，Samekki 的银匠本人就是萨米人。在 Siida Shop，萨米手工艺品和博物馆商店的其他商品摆在一起。"
     },
     {
      "id": "k2",
      "kysymys": "在伊纳里能看到银匠工作吗？",
      "vastaus": "有时可以，但没有人能保证。Samekki 的工坊在营业时间可以参观，Inarin Hopea 有时也能看到制作过程。"
     },
     {
      "id": "k3",
      "kysymys": "周末伊纳里有哪些店开门？",
      "vastaus": "冬天，Siida Shop 周六营业。周日这四家店都不开门。夏季，Siida 和 Inarin Hopea 每天都营业。"
     }
    ]
   },
   "ko": {
    "title": "이나리 상점, 장신구 공방과 사미 공예품",
    "kuvaus": "이나리에서는 장신구를 세공사에게 직접 사고, 만든 사람을 아는 가게에서 사미 공예품을 살 수 있습니다. 들를 만한 네 곳을 돌아보기 좋은 순서로 소개합니다.",
    "h1": "이나리의 상점, 만든 사람을 찾아서",
    "johdanto": "이나리 마을에는 누가 만들었는지 물어볼 만한 상점이 네 곳 있습니다. 그중 두 곳은 만드는 사람이 같은 건물에서 일합니다. 돌아보는 순서는 박물관부터입니다. 전시를 보고 나면 허리띠와 은 브로치 리스쿠(risku)가 달리 보이기 때문입니다.",
    "osiot": [
     {
      "id": "arki",
      "h2": "평일에 나서세요",
      "kappaleet": [
       "겨울철에는 네 곳 가운데 세 곳이 평일에만 문을 엽니다. 토요일에는 Siida Shop만 열고, 일요일에는 그곳도 닫습니다. 여름에는 사정이 나아서 Siida와 Inarin Hopea가 매일 문을 엽니다. 정확한 시간은 각 상점의 홈페이지인 [Siida](https://siida.fi/en/visitors/), [Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti), [Samekki](https://samekki.fi/en/pages/workshop), [Duodji Shop](https://duodjishop.fi/yhteystiedot/)에서 확인하세요."
      ]
     },
     {
      "id": "siida",
      "h2": "먼저 Siida, 그다음 길 건너편",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "사미 박물관의 전시에서는 역사와 나란히 오늘날의 사미 공예가와 예술가도 만날 수 있습니다. 로비의 상점에서는 같은 재료를 손에 쥐어 볼 수 있습니다. 주석실과 뿔, 그리고 무두질한 순록 가죽인 시스나(sisna)입니다. 작품은 사미인의 땅 사프미(Sápmi) 곳곳에서 오고, 소량만 나오는 것이 많습니다. 아이나 언어를 좋아하는 사람에게는 이나리 사미어, 스콜트 사미어, 북부 사미어로 된 책이 좋습니다. 부가가치세 없이 판매하므로 나중에 환급받을 것도 없습니다. 주소는 Inarintie 46번지입니다."
        ],
        "kortti": {
         "myy": "사미 공예품, 패브릭 제품, 먹거리, 책",
         "tekee": "공예가들의 작품과 자체 제품",
         "matka": "이나리 마을의 Siida 안",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Siida 맞은편에서는 금세공사 Matti Qvick이 자기 공방에서 장신구를 만듭니다. 일부에는 바로 이 지자체 안에서 일어 낸 렘멘요키의 사금이 들어 있습니다. 귀걸이와 펜던트, 반지, 남성용 장신구가 있고, 가끔은 매장에서 세공사가 일하는 모습을 볼 수 있습니다. 회사는 자사 제품을 사미 공예품이 아니라 라플란드 장신구라고 부르며, 그 점을 분명히 밝힙니다. 주소는 Inarintie 61번지입니다."
        ],
        "kortti": {
         "myy": "은과 금 장신구, 일부는 렘멘요키의 금 사용",
         "tekee": "금세공사가 직접 제작",
         "matka": "이나리, Siida 맞은편",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "오래된 통나무집의 은세공 공방",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "은세공사 Sami Laiti는 아버지 Petteri Laiti의 일을 이어받아, 1945년에 완공된 보호 건축물의 공방에서 일합니다. 이곳에서는 은으로 만든 리스쿠와 반지, 걸쇠, 단추를 살 수 있습니다. 리스쿠의 디자인이 어느 지역에서 왔는지 물어보세요. 사미 전통 의상에 다는 장신구의 무늬는 착용한 사람에 대해 말해 주기 때문입니다. 지금은 주문 제작을 받지 않으니 완성된 것 중에서 고르세요. Laiti는 가르치는 일도 하므로, 아침에 들르려면 미리 전화로 약속하는 것이 좋습니다. 주소는 Lehtolantie 5번지입니다."
        ],
        "kortti": {
         "myy": "은 브로치 리스쿠, 반지, 그 밖의 두오지",
         "tekee": "은세공사가 직접 제작",
         "matka": "이나리 마을",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "옷감과 책, 사미 음악",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "사미 문화센터 Sajos에 있는 이 상점은 사미 공예가들의 작품을 팔며, 가격은 만든 사람이 직접 정합니다. 사미 공예가들의 협회인 Sámi Duodji ry가 세운 가게입니다. 장신구와 숄 외에도 직접 만들 때 쓸 모직 천과 띠 같은 재료, 세 가지 사미어로 된 책, 음악을 살 수 있습니다. 주소는 Menesjärventie 2번지입니다."
        ],
        "kortti": {
         "myy": "사미 공예품, 장신구, 책, 음악",
         "tekee": "사미 제작자들의 작품 판매",
         "matka": "이나리 마을의 Sajos 건물 안",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "직접 만들어 보고 싶다면",
      "kappaleet": [
       "Taveämmi의 공방에서는 지역의 자연 재료로 나만의 기념품을 만듭니다. 두 시간짜리 체험 자리는 Visit Inari에서 판매하며, 열 살부터 참여할 수 있습니다. 방문할 수 있는 다른 공방은 [공방 페이지](/kr/workshops/)에, 마크의 의미는 [사미 공예 페이지](/kr/sami-handicraft/)에 나와 있습니다."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "쇼핑 사이에 들를 점심 식당과 짧은 산책 코스는 [이나리 여행지 페이지](https://laplandvibes.com/kr/destination/inari/)에서 찾아보세요.",
     "ankkuri": "이나리 여행지 페이지",
     "osoite": "https://laplandvibes.com/kr/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "이나리에서 사미인이 만든 공예품은 어디에서 살 수 있나요?",
      "vastaus": "Duodji Shop은 사미 공예가들의 작품을 팔고, Samekki는 은세공사 본인이 사미인입니다. Siida Shop에는 다른 박물관 상품과 함께 사미 공예품이 있습니다."
     },
     {
      "id": "k2",
      "kysymys": "이나리에서 은세공사가 일하는 모습을 볼 수 있나요?",
      "vastaus": "가끔 볼 수 있지만 약속된 것은 아닙니다. Samekki는 영업시간에 공방을 둘러볼 수 있고, Inarin Hopea에서는 때때로 작업을 지켜볼 수 있습니다."
     },
     {
      "id": "k3",
      "kysymys": "주말에 문을 여는 이나리 상점은 어디인가요?",
      "vastaus": "겨울에는 Siida Shop이 토요일에 문을 엽니다. 일요일에는 네 곳 모두 닫습니다. 여름철에는 Siida와 Inarin Hopea가 매일 문을 엽니다."
     }
    ]
   },
   "fr": {
    "title": "Boutiques à Inari, bijoux en argent, artisanat sâme",
    "kuvaus": "À Inari, on achète un bijou à l’atelier et de l’artisanat sâme dont l’origine est connue. Quatre adresses, dans l’ordre où nous irions.",
    "h1": "Boutiques à Inari, au plus près de l’atelier",
    "johdanto": "Le village d’Inari a quatre boutiques où il vaut la peine de demander qui a fait ce que vous tenez en main. Dans deux d’entre elles, on travaille sur place. Notre parcours commence au musée, car après l’exposition, on regarde une ceinture ou une broche d’un autre œil.",
    "osiot": [
     {
      "id": "arki",
      "h2": "Venez en semaine",
      "kappaleet": [
       "En saison d’hiver, trois des quatre boutiques n’ouvrent que du lundi au vendredi. Le samedi, vous pourrez entrer au Siida Shop, et le dimanche, même pas. L’été est plus simple, car Siida et Inarin Hopea ouvrent alors tous les jours. Les horaires exacts sont sur les sites de [Siida](https://siida.fi/en/visitors/), d’[Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti), de [Samekki](https://samekki.fi/en/pages/workshop) et du [Duodji Shop](https://duodjishop.fi/yhteystiedot/)."
      ]
     },
     {
      "id": "siida",
      "h2": "D’abord Siida, puis en face",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "Dans l’exposition du musée sâme, les artisans et artistes sâmes d’aujourd’hui côtoient l’histoire. À la boutique du hall, vous touchez les mêmes matières, le fil d’étain, le bois de renne et le sisna, un cuir de renne tanné. Les objets viennent de tout le Sápmi, et beaucoup n’existent qu’en petites séries. Pour un enfant ou une personne qui aime les langues, il y a des livres en sâme d’Inari, en sâme skolt et en sâme du Nord. La vente est ici exonérée de TVA, il n’y a donc rien à se faire rembourser. L’adresse est Inarintie 46."
        ],
        "kortti": {
         "myy": "Artisanat sâme, textiles, gourmandises et livres",
         "tekee": "Travail d’artisans et produits propres",
         "matka": "À Siida, au village d’Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "En face de Siida, Matti Qvick fabrique les bijoux dans un atelier d’orfèvrerie sur place. Certaines pièces contiennent de l’or de la Lemmenjoki, une rivière de la commune. Il y a des boucles d’oreilles, des pendentifs, des bagues et des bijoux pour homme, et l’on peut parfois regarder le travail. L’entreprise parle de bijoux de Laponie et non d’artisanat sâme, ce qui est honnête. L’adresse est Inarintie 61."
        ],
        "kortti": {
         "myy": "Bijoux en argent et en or, certains avec de l’or de la Lemmenjoki",
         "tekee": "Fabriqué dans son atelier d’orfèvrerie",
         "matka": "En face de Siida, à Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "Un atelier d’argenterie dans une vieille maison en rondins",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Sami Laiti poursuit le travail de l’argent de Petteri Laiti, la génération précédente, dans une maison classée achevée en 1945. On vient ici pour les broches en argent appelées risku, et pour les bagues, les fermoirs et les boutons. Demandez d’où vient le dessin d’une broche, car les motifs portés avec le costume sâme disent quelque chose de la personne. Les commandes sur mesure ne sont pas prises en ce moment, choisissez donc parmi les pièces prêtes. Laiti enseigne aussi, appelez avant si vous voulez passer le matin. L’adresse est Lehtolantie 5."
        ],
        "kortti": {
         "myy": "Broches en argent, bagues et autre duodji",
         "tekee": "Fait à la main dans l’atelier",
         "matka": "Au village d’Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "Tissus, livres et musique sâme",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "Cette boutique du centre culturel sâme Sajos vend le travail d’artisans sâmes, qui fixent eux-mêmes leurs prix. Elle a été fondée par Sámi Duodji ry, l’association des artisans. À côté des bijoux et des châles, on trouve du drap de laine, des rubans et d’autres fournitures pour vos ouvrages, des livres en trois langues sâmes et de la musique. L’adresse est Menesjärventie 2."
        ],
        "kortti": {
         "myy": "Artisanat sâme, bijoux, livres et musique",
         "tekee": "Vend le travail d’artisans sâmes",
         "matka": "Dans le bâtiment Sajos, au village d’Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Si vous voulez fabriquer quelque chose vous-même",
      "kappaleet": [
       "À l’atelier de Taveämmi, vous fabriquez votre propre souvenir avec des matières naturelles de la région. Visit Inari vend les places pour cette séance de deux heures, à partir de dix ans. D’autres ateliers à visiter sont sur notre [page des ateliers](/fr/workshops/), et les labels sont expliqués sur la [page de l’artisanat sâme](/fr/sami-handicraft/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Pour un déjeuner et une petite promenade entre deux boutiques, voyez la [page Inari de LaplandVibes](https://laplandvibes.com/fr/destination/inari/).",
     "ankkuri": "page Inari de LaplandVibes",
     "osoite": "https://laplandvibes.com/fr/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Où acheter à Inari de l’artisanat fait par des Sâmes ?",
      "vastaus": "Duodji Shop vend le travail d’artisans sâmes, et Samekki est un atelier d’argenterie sâme. Siida Shop propose de l’artisanat sâme à côté du reste de la boutique du musée."
     },
     {
      "id": "k2",
      "kysymys": "Peut-on voir travailler l’argent à Inari ?",
      "vastaus": "Parfois, mais personne ne le promet. L’atelier Samekki se visite pendant les heures d’ouverture, et chez Inarin Hopea, on peut de temps en temps regarder le travail."
     },
     {
      "id": "k3",
      "kysymys": "Quelles boutiques d’Inari ouvrent le week-end ?",
      "vastaus": "L’hiver, Siida Shop ouvre le samedi. Le dimanche, les quatre sont fermées. L’été, Siida et Inarin Hopea ouvrent tous les jours."
     }
    ]
   },
   "it": {
    "title": "Negozi a Inari, gioielli d’argento e artigianato sami",
    "kuvaus": "A Inari può comprare un gioiello in laboratorio e artigianato sami di cui si conosce l’origine. Quattro indirizzi, nell’ordine in cui andremmo noi.",
    "h1": "Negozi a Inari, a due passi dal laboratorio",
    "johdanto": "Il paese di Inari ha quattro negozi in cui vale la pena chiedere chi ha fatto quello che ha in mano. In due di questi si lavora nello stesso edificio. Il nostro giro parte dal museo, perché dopo la mostra si guarda una cintura o una spilla con occhi diversi.",
    "osiot": [
     {
      "id": "arki",
      "h2": "Venga in un giorno feriale",
      "kappaleet": [
       "Nella stagione invernale tre dei quattro aprono solo dal lunedì al venerdì. Il sabato si entra al Siida Shop, la domenica nemmeno lì. In estate è più semplice, perché Siida e Inarin Hopea aprono tutti i giorni. Gli orari precisi sono sui siti di [Siida](https://siida.fi/en/visitors/), [Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti), [Samekki](https://samekki.fi/en/pages/workshop) e [Duodji Shop](https://duodjishop.fi/yhteystiedot/)."
      ]
     },
     {
      "id": "siida",
      "h2": "Prima Siida, poi dall’altra parte della strada",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "Nella mostra del museo sami gli artigiani e gli artisti sami di oggi stanno accanto alla storia. Nel negozio dell’atrio può toccare gli stessi materiali, filo di peltro, corno e sisna, cioè pelle di renna conciata. I lavori arrivano da tutto il Sápmi, e molti esistono solo in piccole serie. Per un bambino o per chi ama le lingue ci sono libri in sami di Inari, sami skolt e sami del Nord. Qui la vendita è esente da IVA, quindi non c’è nulla da farsi rimborsare. L’indirizzo è Inarintie 46."
        ],
        "kortti": {
         "myy": "Artigianato sami, tessili, golosità e libri",
         "tekee": "Lavori di artigiani e prodotti propri",
         "matka": "A Siida, nel paese di Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Di fronte a Siida, Matti Qvick realizza i gioielli in un laboratorio orafo interno. Alcuni pezzi contengono oro del Lemmenjoki, un fiume dello stesso comune. Ci sono orecchini, ciondoli, anelli e gioielli da uomo, e a volte si può guardare il lavoro. L’azienda chiama i suoi pezzi gioielli della Lapponia e non artigianato sami, ed è onesto da parte sua. L’indirizzo è Inarintie 61."
        ],
        "kortti": {
         "myy": "Gioielli d’argento e d’oro, alcuni con oro del Lemmenjoki",
         "tekee": "Fatti nel laboratorio orafo interno",
         "matka": "Di fronte a Siida, a Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "Un laboratorio d’argento in una vecchia casa di tronchi",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Sami Laiti porta avanti la lavorazione dell’argento di Petteri Laiti, la generazione precedente, in una casa tutelata finita nel 1945. Qui si viene per le spille d’argento chiamate risku e per anelli, fermagli e bottoni. Chieda da dove viene il disegno di una spilla, perché i motivi portati con l’abito sami dicono qualcosa di chi li indossa. Al momento non si accettano lavori su ordinazione, quindi scelga tra i pezzi pronti. Laiti insegna anche, perciò telefoni prima se vuole passare al mattino. L’indirizzo è Lehtolantie 5."
        ],
        "kortti": {
         "myy": "Spille d’argento, anelli e altro duodji",
         "tekee": "Fatto a mano nel laboratorio",
         "matka": "Nel paese di Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "Stoffe, libri e musica sami",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "Questo negozio nel centro culturale sami Sajos vende il lavoro di artigiani sami, che decidono da soli i prezzi. Lo ha fondato Sámi Duodji ry, l’associazione degli artigiani. Oltre a gioielli e scialli ci sono panno di lana, nastri e altri materiali per i Suoi lavori, libri in tre lingue sami e musica. L’indirizzo è Menesjärventie 2."
        ],
        "kortti": {
         "myy": "Artigianato sami, gioielli, libri e musica",
         "tekee": "Vende lavori di artigiani sami",
         "matka": "Nell’edificio Sajos, nel paese di Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Se vuole fare qualcosa con le Sue mani",
      "kappaleet": [
       "Nel laboratorio di Taveämmi si fa da soli il proprio souvenir, con materiali naturali della zona. Visit Inari vende i posti per l’incontro di due ore, e l’età minima è dieci anni. Altri laboratori da visitare sono nella nostra [pagina dei laboratori](/it/workshops/), e i marchi sono spiegati nella [pagina sull’artigianato sami](/it/sami-handicraft/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Per il pranzo e una breve passeggiata tra un negozio e l’altro c’è la [pagina su Inari di LaplandVibes](https://laplandvibes.com/it/destination/inari/).",
     "ankkuri": "pagina su Inari di LaplandVibes",
     "osoite": "https://laplandvibes.com/it/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Dove comprare a Inari artigianato fatto da sami?",
      "vastaus": "Duodji Shop vende il lavoro di artigiani sami, e Samekki è un laboratorio d’argento sami. Siida Shop ha artigianato sami accanto al resto dell’assortimento del museo."
     },
     {
      "id": "k2",
      "kysymys": "Si può vedere lavorare l’argento a Inari?",
      "vastaus": "A volte, ma nessuno lo promette. Il laboratorio Samekki si visita durante l’orario di apertura, e da Inarin Hopea ogni tanto si può guardare il lavoro."
     },
     {
      "id": "k3",
      "kysymys": "Quali negozi di Inari sono aperti nel fine settimana?",
      "vastaus": "In inverno il sabato apre Siida Shop. La domenica sono chiusi tutti e quattro. In estate Siida e Inarin Hopea aprono ogni giorno."
     }
    ]
   },
   "nl": {
    "title": "Winkels in Inari, edelsmeden en Sámi-ambacht",
    "kuvaus": "In Inari koopt u een sieraad bij de smid zelf en Sámi-ambacht in een winkel die de makers kent. Vier adressen, en in welke volgorde u ze bezoekt.",
    "h1": "Winkels in Inari, op zoek naar de maker",
    "johdanto": "In het dorp Inari zijn vier winkels waar het loont om te vragen wie iets heeft gemaakt. In twee ervan werkt de maker in het gebouw zelf. De route begint bij het museum, want na de tentoonstelling kijkt u met andere ogen naar een riem of een risku, een zilveren broche.",
    "osiot": [
     {
      "id": "arki",
      "h2": "Kom op een doordeweekse dag",
      "kappaleet": [
       "In het winterseizoen zijn drie van de vier winkels alleen op werkdagen open. Op zaterdag kunt u terecht bij Siida Shop, op zondag zelfs daar niet. In de zomer is het makkelijker, want dan zijn Siida en Inarin Hopea elke dag open. De precieze tijden vindt u op de websites van [Siida](https://siida.fi/en/visitors/), [Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti), [Samekki](https://samekki.fi/en/pages/workshop) en [Duodji Shop](https://duodjishop.fi/yhteystiedot/)."
      ]
     },
     {
      "id": "siida",
      "h2": "Eerst naar Siida, dan de weg over",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "In de tentoonstelling van het Sámi-museum staan de Sámi-ambachtslieden en kunstenaars van nu naast de geschiedenis. In de winkel in de hal houdt u dezelfde materialen in uw hand, namelijk tindraad, gewei en sisna (gelooid rendierleer). Het werk komt uit heel Sápmi, het gebied van de Sámi, en van veel stukken is er maar een kleine serie. Voor een kind of een taalliefhebber zijn er boeken in het Inari-Sámi, Skolt-Sámi en Noord-Sámi. De verkoop is vrij van btw, dus u hoeft niets terug te vragen. Het adres is Inarintie 46."
        ],
        "kortti": {
         "myy": "Sámi-ambacht, textiel, lekkers en boeken",
         "tekee": "Werk van ambachtslieden en eigen producten",
         "matka": "In Siida, in het dorp Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Tegenover Siida maakt goudsmid Matti Qvick de sieraden in de eigen werkplaats. In sommige zit goud uit Lemmenjoki, dat in deze zelfde gemeente is gewassen. U vindt er oorbellen, hangers, ringen en herensieraden, en soms kunt u de smid vanuit de winkel aan het werk zien. Het bedrijf noemt zijn producten Laplandse sieraden en geen Sámi-ambacht, en is daar duidelijk over. Het adres is Inarintie 61."
        ],
        "kortti": {
         "myy": "Zilveren en gouden sieraden, soms met goud uit Lemmenjoki",
         "tekee": "Gemaakt door de goudsmid zelf",
         "matka": "Tegenover Siida in Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "Een zilverwerkplaats in een oud blokhuis",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Zilversmid Sami Laiti zet het werk van vader Petteri Laiti voort in een werkplaats in een beschermd huis uit 1945. Hier komt u voor zilveren risku’s, ringen, sluitingen en knopen. Vraag uit welke streek het model van een risku komt, want bij de sieraden van de Sámi-klederdracht vertellen de patronen iets over wie ze draagt. Bestellingen op maat worden nu niet aangenomen, dus kies uit wat er klaarligt. Laiti geeft ook les, en daarom kunt u een bezoek in de ochtend beter telefonisch afspreken. Het adres is Lehtolantie 5."
        ],
        "kortti": {
         "myy": "Zilveren broches, ringen en andere duodji",
         "tekee": "Gemaakt door de zilversmid zelf",
         "matka": "In het dorp Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "Stof, boeken en Sámi-muziek",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "Deze winkel in het Sámi-cultuurcentrum Sajos verkoopt werk van Sámi-ambachtslieden, en de makers bepalen hun prijzen zelf. De winkel is opgericht door Sámi Duodji ry, de eigen vereniging van de ambachtslieden. Naast sieraden en sjaals vindt u er wollen laken, linten en andere materialen voor eigen werk, boeken in drie Sámi-talen en muziek. Het adres is Menesjärventie 2."
        ],
        "kortti": {
         "myy": "Sámi-ambacht, sieraden, boeken en muziek",
         "tekee": "Verkoopt werk van Sámi-makers",
         "matka": "In het gebouw Sajos in het dorp Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Als u zelf iets wilt maken",
      "kappaleet": [
       "In de werkplaats van Taveämmi maakt u uw eigen souvenir van natuurlijke materialen uit de streek. De workshop duurt twee uur, plaatsen boekt u bij Visit Inari en de minimumleeftijd is tien jaar. Andere werkplaatsen die u kunt bezoeken, staan op onze [pagina over werkplaatsen](/nl/workshops/), en wat de keurmerken betekenen, leest u op de [pagina over Sámi-ambacht](/nl/sami-handicraft/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Een lunchadres en een korte wandeling tussen de winkels door vindt u op de [pagina over Inari](https://laplandvibes.com/nl/destination/inari/).",
     "ankkuri": "pagina over Inari",
     "osoite": "https://laplandvibes.com/nl/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Waar in Inari koop ik handwerk dat door Sámi is gemaakt?",
      "vastaus": "Duodji Shop verkoopt werk van Sámi-ambachtslieden, en bij Samekki is de zilversmid zelf Sámi. Siida Shop heeft Sámi-ambacht naast de rest van het assortiment van de museumwinkel."
     },
     {
      "id": "k2",
      "kysymys": "Kan ik in Inari een zilversmid aan het werk zien?",
      "vastaus": "Soms wel, maar niemand belooft het. Bij Samekki kunt u tijdens openingstijden de werkplaats bezoeken, en bij Inarin Hopea kunt u het werk af en toe volgen."
     },
     {
      "id": "k3",
      "kysymys": "Welke winkels in Inari zijn in het weekend open?",
      "vastaus": "In de winter is Siida Shop op zaterdag open. Op zondag zijn deze vier winkels dicht. In het zomerseizoen zijn Siida en Inarin Hopea elke dag open."
     }
    ]
   },
   "sv": {
    "title": "Butiker i Enare, smyckesverkstäder och samiskt hantverk",
    "kuvaus": "I Enare köper du smycken av smeden själv och samiskt hantverk i en butik som känner sina hantverkare. Fyra ställen och en bra ordning att besöka dem i.",
    "h1": "Butiker i Enare, i hantverkarnas spår",
    "johdanto": "I byn Enare finns fyra butiker där det lönar sig att fråga vem som har gjort föremålet. I två av dem arbetar hantverkaren i huset. Rundan börjar på museet, för efter utställningen ser du på ett bälte eller en risku, en silverbrosch, med andra ögon.",
    "osiot": [
     {
      "id": "arki",
      "h2": "Kom på en vardag",
      "kappaleet": [
       "Under vintersäsongen har tre av de fyra butikerna öppet bara på vardagar. På lördagar kan du gå in på Siida Shop, men på söndagar är även den stängd. På sommaren är det lättare, för då har Siida och Inarin Hopea öppet varje dag. Exakta tider finns på butikernas egna webbplatser, [Siida](https://siida.fi/en/visitors/), [Inarin Hopea](https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti), [Samekki](https://samekki.fi/en/pages/workshop) och [Duodji Shop](https://duodjishop.fi/yhteystiedot/)."
      ]
     },
     {
      "id": "siida",
      "h2": "Först till Siida och sedan över vägen",
      "paikat": [
       {
        "id": "siida-shop",
        "h3": "Siida Shop",
        "kappaleet": [
         "I det samiska museets utställning möter du dagens samiska hantverkare och konstnärer sida vid sida med historien. I butiken i entrén håller du samma material i handen, tenntråd, horn och sisna, alltså läder av garvat renskinn. Arbetena kommer från olika delar av Sápmi, och många finns bara i små serier. Till ett barn eller en språkälskare passar en bok på enaresamiska, skoltsamiska eller nordsamiska. Försäljningen är momsfri, så det finns ingen moms att begära tillbaka. Adressen är Inarintie 46."
        ],
        "kortti": {
         "myy": "Samiskt hantverk, textilier, godsaker och böcker",
         "tekee": "Hantverkares arbeten och egna produkter",
         "matka": "I Siida i byn Enare",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Mitt emot Siida gör guldsmeden Matti Qvick smycken i den egna verkstaden. En del av dem innehåller guld från Lemmenjoki, vaskat här i samma kommun. I sortimentet finns örhängen, hängen, ringar och smycken för män, och ibland kan du följa smedens arbete från butiken. Företaget kallar sina produkter Lapplandssmycken, inte samiskt hantverk, och det är tydligt sagt. Adressen är Inarintie 61."
        ],
        "kortti": {
         "myy": "Silver- och guldsmycken, en del med guld från Lemmenjoki",
         "tekee": "Guldsmeden tillverkar själv",
         "matka": "Mitt emot Siida i Enare",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "paja",
      "h2": "En silververkstad i ett gammalt timmerhus",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Silversmeden Sami Laiti för vidare arbetet efter sin far Petteri Laiti, i en verkstad i ett kulturmärkt hus som stod klart 1945. Hit kommer man för riskubroscher i silver, ringar, spännen och knappar. Fråga varifrån modellen på en risku kommer, för på smyckena till den samiska dräkten berättar mönstren något om bäraren. Beställningsarbeten tas inte emot just nu, så välj bland det som är färdigt. Laiti undervisar också, så ring och kom överens om tiden om du vill komma på morgonen. Adressen är Lehtolantie 5."
        ],
        "kortti": {
         "myy": "Silverbroscher, ringar och annan duodji",
         "tekee": "Silversmeden tillverkar själv",
         "matka": "I byn Enare",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       }
      ]
     },
     {
      "id": "sajos",
      "h2": "Tyg, böcker och samisk musik",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop",
        "kappaleet": [
         "Butiken i det samiska kulturcentret Sajos säljer duodji, alltså arbeten av samiska hantverkare, och hantverkarna sätter sina priser själva. Den grundades av deras egen förening, Sámi Duodji ry. Förutom smycken och sjalar finns här kläde, band och annat material till ditt eget handarbete, böcker på tre samiska språk och musik. Adressen är Menesjärventie 2."
        ],
        "kortti": {
         "myy": "Samiskt hantverk, smycken, böcker och musik",
         "tekee": "Säljer arbeten av samiska hantverkare",
         "matka": "I huset Sajos i byn Enare",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       }
      ]
     },
     {
      "id": "itse",
      "h2": "När du vill göra något själv",
      "kappaleet": [
       "Hos Taveämmi gör du en egen souvenir av lokala naturmaterial. Visit Inari säljer platserna till workshoppen, som tar två timmar, och åldersgränsen är tio år. Fler verkstäder att besöka finns på [sidan om verkstäder](/sv/workshops/), och vad märkena betyder förklaras på [sidan om samiskt hantverk](/sv/sami-handicraft/)."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Ett lunchställe och en kort promenad mellan butikerna hittar du på [sidan om resmålet Enare](https://laplandvibes.com/sv/destination/inari/).",
     "ankkuri": "sidan om resmålet Enare",
     "osoite": "https://laplandvibes.com/sv/destination/inari/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Var i Enare kan jag köpa hantverk gjort av samer?",
      "vastaus": "Duodji Shop säljer arbeten av samiska hantverkare, och på Samekki är silversmeden själv same. Siida Shop har samiskt hantverk vid sidan av museibutikens övriga sortiment."
     },
     {
      "id": "k2",
      "kysymys": "Kan jag se en silversmed i arbete i Enare?",
      "vastaus": "Ibland, men det är inget som utlovas. Hos Samekki får du besöka verkstaden under öppettiderna, och hos Inarin Hopea kan du då och då följa arbetet."
     },
     {
      "id": "k3",
      "kysymys": "Vilka butiker i Enare har öppet på helgen?",
      "vastaus": "På vintern har Siida Shop öppet på lördagar. På söndagar är de här fyra butikerna stängda. Under sommarsäsongen har Siida och Inarin Hopea öppet varje dag."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/inari.jpg",
   "mob": "/images/store/inari-390.jpg",
   "alt": {
    "en": "The entrance of the Sámi Museum Siida in Inari in winter.",
    "fi": "Saamelaismuseo Siidan sisäänkäynti Inarissa talvella.",
    "de": "Der Eingang zum Sámi-Museum Siida in Inari im Winter.",
    "ja": "冬のイナリ、サーミ博物館Siidaの入口。",
    "es": "La entrada del museo sami Siida de Inari en invierno.",
    "pt-BR": "A entrada do Museu Sami Siida, em Inari, no inverno.",
    "zh-CN": "冬天，伊纳里的萨米博物馆 Siida 入口。",
    "ko": "겨울, 이나리에 있는 사미 박물관 Siida의 입구.",
    "fr": "L’entrée du musée sâme Siida, à Inari, en hiver.",
    "it": "L’ingresso del museo sami Siida a Inari, in inverno.",
    "nl": "De ingang van Sámi-museum Siida in Inari in de winter.",
    "sv": "Entrén till det samiska museet Siida i Enare på vintern."
   },
   "caption": {
    "en": "The entrance of the Sámi Museum Siida in Inari in winter.",
    "fi": "Saamelaismuseo Siidan sisäänkäynti Inarissa talvella.",
    "de": "Der Eingang zum Sámi-Museum Siida in Inari im Winter.",
    "ja": "冬のイナリ、サーミ博物館Siidaの入口。",
    "es": "La entrada del museo sami Siida de Inari en invierno.",
    "pt-BR": "A entrada do Museu Sami Siida, em Inari, no inverno.",
    "zh-CN": "冬天，伊纳里的萨米博物馆 Siida 入口。",
    "ko": "겨울, 이나리에 있는 사미 박물관 Siida의 입구.",
    "fr": "L’entrée du musée sâme Siida, à Inari, en hiver.",
    "it": "L’ingresso del museo sami Siida a Inari, in inverno.",
    "nl": "De ingang van Sámi-museum Siida in Inari in de winter.",
    "sv": "Entrén till det samiska museet Siida i Enare på vintern."
   },
   "tekija": "Manfred Werner (Tsui)",
   "lisenssi": "CC BY-SA 3.0",
   "lahde": "https://commons.wikimedia.org/wiki/File:SIIDA_Inari,_Suomi_Finland_2013-03-10_001.jpg",
   "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "inline": [],
  "cardImgs": {
   "kortti-siida-shop.jpg": {
    "src": "/images/kortit/kortti-siida-shop-1000.webp",
    "alt": {
     "en": "Shelves at the Siida Shop in Inari.",
     "fi": "Siida Shopin hyllyt Inarissa.",
     "de": "Regale im Siida Shop in Inari.",
     "ja": "Shelves at the Siida Shop in Inari.",
     "es": "Shelves at the Siida Shop in Inari.",
     "pt-BR": "Shelves at the Siida Shop in Inari.",
     "zh-CN": "Shelves at the Siida Shop in Inari.",
     "ko": "Shelves at the Siida Shop in Inari.",
     "fr": "Les rayons du Siida Shop à Inari.",
     "it": "Gli scaffali del Siida Shop a Inari.",
     "nl": "Shelves at the Siida Shop in Inari.",
     "sv": "Shelves at the Siida Shop in Inari."
    },
    "caption": {
     "en": "Shelves at the Siida Shop in Inari.",
     "fi": "Siida Shopin hyllyt Inarissa.",
     "de": "Regale im Siida Shop in Inari.",
     "ja": "Shelves at the Siida Shop in Inari.",
     "es": "Shelves at the Siida Shop in Inari.",
     "pt-BR": "Shelves at the Siida Shop in Inari.",
     "zh-CN": "Shelves at the Siida Shop in Inari.",
     "ko": "Shelves at the Siida Shop in Inari.",
     "fr": "Les rayons du Siida Shop à Inari.",
     "it": "Gli scaffali del Siida Shop a Inari.",
     "nl": "Shelves at the Siida Shop in Inari.",
     "sv": "Shelves at the Siida Shop in Inari."
    },
    "tekija": "LaplandVibes",
    "lisenssi": "oma kuva 12.10.2026",
    "lisenssin_osoite": null,
    "lahde": null
   },
   "kortti-duodji-shop.jpg": {
    "src": "/images/kortit/kortti-duodji-shop-1000.webp",
    "alt": {
     "en": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "fi": "Sajoksen opaste Inarissa. Duodji Shop on samassa talossa.",
     "de": "Die Hinweistafel am Sajos in Inari. Der Duodji Shop ist im selben Gebäude.",
     "ja": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "es": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "pt-BR": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "zh-CN": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "ko": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "fr": "Le panneau du Sajos, à Inari. Le Duodji Shop se trouve dans le même bâtiment.",
     "it": "Il pannello informativo del Sajos a Inari. Il Duodji Shop è nello stesso edificio.",
     "nl": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "sv": "The sign at Sajos in Inari. Duodji Shop is in the same building."
    },
    "caption": {
     "en": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "fi": "Sajoksen opaste Inarissa. Duodji Shop on samassa talossa.",
     "de": "Die Hinweistafel am Sajos in Inari. Der Duodji Shop ist im selben Gebäude.",
     "ja": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "es": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "pt-BR": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "zh-CN": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "ko": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "fr": "Le panneau du Sajos, à Inari. Le Duodji Shop se trouve dans le même bâtiment.",
     "it": "Il pannello informativo del Sajos a Inari. Il Duodji Shop è nello stesso edificio.",
     "nl": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "sv": "The sign at Sajos in Inari. Duodji Shop is in the same building."
    },
    "tekija": "Kimberli Mäkäräinen",
    "lisenssi": "CC BY-SA 4.0",
    "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/4.0/",
    "lahde": "https://commons.wikimedia.org/wiki/File:Sajos_sign_OCT2022_IMG_4712a.jpg"
   }
  }
 },
 "saamenkasityo": {
  "key": "saamenkasityo",
  "slug": "sami-handicraft",
  "path": "/sami-handicraft/",
  "langs": {
   "en": {
    "title": "Sámi handicrafts, the Duodji mark and where to buy",
    "kuvaus": "What the Sámi Duodji and Sámi Made marks tell you, what to ask the seller, and where in Lapland to buy handicrafts and jewellery made by Sámi people.",
    "h1": "Sámi handicrafts and jewellery in Lapland",
    "johdanto": "Duodji is an object made by hand by a Sámi maker, in a form that generations of use have refined. This page explains what the two marks promise, what a missing mark means and which shops can name the maker. We cover jewellery too, because that is where it is easiest to go wrong.",
    "osiot": [
     {
      "id": "merkit",
      "h2": "Two marks, two different promises",
      "kappaleet": [
       "Sámi Duodji tells you that an item is the work of a Sámi craftsperson and follows traditional materials, techniques and forms. Sámi Made tells you that the maker is Sámi or a Sámi-owned company. It can appear on things other than handicrafts, even digital products. The Sámi people own both marks and the Saami Council manages them. In Finland, matters concerning the Sámi Duodji mark are handled by Sámi Duodji ry in Inari."
      ]
     },
     {
      "id": "ilman",
      "h2": "If there is no mark",
      "kappaleet": [
       "A missing mark proves nothing by itself. Duodji Shop says that items made purely as souvenirs are not marked, and not every Sámi maker mentions the mark on their website. Three questions help. Who made this, where was it made and what is it made of? If the answer comes with a name, you are most of the way there. If it stays vague, buy the piece because you like it, not as Sámi handicraft."
      ]
     },
     {
      "id": "korut",
      "h2": "Jewellery and the risku",
      "kappaleet": [
       "A risku is a silver brooch and part of Sámi dress. Sami Laiti, a silversmith in Inari, writes that many Sámi wear a risku on its own as a sign of identity, so others may take the wearer to be Sámi. Earrings do not carry the same weight. There is no agreed guidance on what other people may wear, Laiti adds. Buying from a Sámi maker does support that person’s livelihood. Lapland also sells beautiful jewellery that is not Sámi handicraft. Inarin Hopea, for example, says it makes Lapland jewellery, and that is a different thing."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Where to buy",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop, Inari",
        "kappaleet": [
         "This is the safest place to start, since the shop says it sells only products made by Sámi people. Behind it is the same association that handles the Sámi Duodji mark in Finland. You will find it in the Sajos building in Inari village, and it ships to many countries."
        ],
        "kortti": {
         "myy": "Sámi handicrafts, jewellery, books and music",
         "tekee": "Sells work by Sámi makers",
         "matka": "In the Sajos building in Inari village",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki, Inari",
        "kappaleet": [
         "Buy your jewellery here if you want to meet the person who made it. Sami Laiti makes the jewellery one piece at a time or in small series and checks every item in person. The work is described as duodji, but the website does not mention the mark. The stamp on the silver shows that it came from this workshop."
        ],
        "kortti": {
         "myy": "Silver brooches, rings and other duodji",
         "tekee": "Handmade by the silversmith",
         "matka": "In Inari village",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop, Inari",
        "kappaleet": [
         "In the museum shop, duodji is one section among several. It suits you if you want to see the exhibition first and choose afterwards. Ask who made the piece you like, because the shop also carries gifts by small businesses."
        ],
        "kortti": {
         "myy": "Sámi handicrafts, textiles, treats and books",
         "tekee": "Work by craftspeople, plus its own products",
         "matka": "In Siida, Inari village",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Rovaniemi",
        "kappaleet": [
         "If your trip does not reach Inari, Wigel’s reindeer leather bags are a good option in Rovaniemi. They carry the Sámi Made mark, and the makers are Jaana and Taija Aikio."
        ],
        "kortti": {
         "myy": "Reindeer leather bags and wallets",
         "tekee": "Wigel makes its own leather goods",
         "matka": "Rovaniemi city centre",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Sámi National Day is on 6 February, and there is [a separate article about it](https://laplandvibes.com/blog/sami-national-day-6-february/).",
     "ankkuri": "a separate article about it",
     "osoite": "https://laplandvibes.com/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "How can I tell if a handicraft is made by a Sámi person?",
      "vastaus": "Look for the Sámi Duodji mark, or ask for the maker’s name and where they work. A colourful ribbon or a piece of antler does not make something Sámi handicraft."
     },
     {
      "id": "k2",
      "kysymys": "Can I wear Sámi jewellery if I am not Sámi?",
      "vastaus": "There is no agreed guidance on it, says silversmith Sami Laiti. A risku is a strong symbol, though, and it is good to know that when you wear one. Earrings do not carry the same meaning."
     },
     {
      "id": "k3",
      "kysymys": "Where can you buy Sámi jewellery?",
      "vastaus": "From the silversmith at Samekki and from Duodji Shop, both in Inari. Siida Shop has jewellery by several makers."
     }
    ]
   },
   "fi": {
    "title": "Saamenkäsityö eli duodji, merkit ja ostopaikat",
    "kuvaus": "Mitä Sámi Duodji ja Sámi Made -merkit kertovat, mitä kannattaa kysyä myyjältä ja mistä Lapista saa saamelaisten tekemiä käsitöitä ja koruja.",
    "h1": "Saamenkäsityö ja saamelaiskorut Lapissa",
    "johdanto": "Duodji on saamelaisen käsin tekemä esine, jonka muoto on hioutunut käytössä sukupolvien ajan. Tältä sivulta opit, mitä kaksi merkkiä lupaavat, mitä puuttuva merkki tarkoittaa ja missä liikkeissä tekijä on tiedossa. Korut ovat mukana, koska niiden kohdalla erehtyy helpoimmin.",
    "osiot": [
     {
      "id": "merkit",
      "h2": "Kaksi merkkiä, kaksi eri lupausta",
      "kappaleet": [
       "Sámi Duodji kertoo, että esine on saamelaisen käsityöntekijän työtä ja noudattaa perinteisiä materiaaleja, tekniikoita ja muotoja. Sámi Made kertoo, että valmistaja on saamelainen tai saamelaisomisteinen yritys. Sen voi saada muukin tuote kuin käsityö, jopa digitaalinen. Kummankin merkin omistaa saamelaiskansa, ja niitä hallinnoi Saamelaisneuvosto. Suomessa Sámi Duodji -merkin asioita hoitaa Sámi Duodji ry Inarissa."
      ]
     },
     {
      "id": "ilman",
      "h2": "Mitä jos merkkiä ei ole",
      "kappaleet": [
       "Merkin puuttuminen ei vielä todista mitään. Duodji Shop kertoo, ettei pelkäksi matkamuistoksi tehtyä esinettä merkitä, eikä jokainen saamelainen tekijä mainitse merkkiä sivuillaan. Silloin auttaa kolme kysymystä. Kuka tämän teki, missä se tehtiin ja mistä aineesta. Jos myyjä vastaa nimellä, olet jo pitkällä. Jos vastaus on epämääräinen, osta esine siksi että pidät siitä, älä saamenkäsityönä."
      ]
     },
     {
      "id": "korut",
      "h2": "Korut ja risku",
      "kappaleet": [
       "Risku on hopeinen rintaneula ja osa saamenpukua. Inarilainen hopeaseppä Sami Laiti kirjoittaa, että moni saamelainen käyttää pelkkää riskua identiteettinsä merkkinä, joten muut saattavat pitää kantajaakin saamelaisena. Korvakoruilla ei ole samaa painoa. Yhteisesti sovittua ohjetta siitä, mitä muut voivat käyttää, ei hänen mukaansa ole. Saamelaisen tekijän työn ostaminen kuitenkin tukee hänen toimeentuloaan. Lapissa myydään myös kauniita koruja, jotka eivät ole saamenkäsityötä. Esimerkiksi Inarin Hopea sanoo tekevänsä Lapin koruja, ja se on eri asia."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Mistä ostaa",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop, Inari",
        "kappaleet": [
         "Tämä on varmin aloituspaikka, sillä liike kertoo myyvänsä vain saamelaisten valmistamia tuotteita. Sen taustalla on sama yhdistys, joka hoitaa Sámi Duodji -merkkiä Suomessa. Kauppa on Sajoksessa Inarin kirkonkylällä, ja se lähettää tilauksia moniin maihin."
        ],
        "kortti": {
         "myy": "Saamenkäsitöitä, koruja, kirjoja ja musiikkia",
         "tekee": "Myy saamelaisten tekijöiden töitä",
         "matka": "Sajoksessa Inarin kirkonkylällä",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki, Inari",
        "kappaleet": [
         "Osta korusi täältä, jos haluat tavata sen tekijän. Sami Laiti valmistaa korut yksittäin tai pieninä sarjoina ja tarkistaa jokaisen itse. Hän kutsuu työtään duodjiksi, mutta sivuilla ei puhuta merkistä. Leimasta näet, että koru on hänen pajastaan."
        ],
        "kortti": {
         "myy": "Hopeariskuja, sormuksia ja muuta duodjia",
         "tekee": "Hopeaseppä tekee itse",
         "matka": "Inarin kirkonkylällä",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop, Inari",
        "kappaleet": [
         "Museokaupassa duodji on yksi osasto muiden joukossa. Se sopii sinulle, joka haluat ensin nähdä näyttelyn ja valita vasta sitten. Kysy yksittäisen esineen tekijää, sillä valikoimassa on myös pienyrittäjien lahjatavaraa."
        ],
        "kortti": {
         "myy": "Saamenkäsityötä, tekstiilejä, herkkuja ja kirjoja",
         "tekee": "Käsityöläisten töitä ja omaa tuotantoa",
         "matka": "Siidassa Inarin kirkonkylällä",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Rovaniemi",
        "kappaleet": [
         "Jos matkasi ei ulotu Inariin, Wigelin poronnahkalaukut ovat hyvä vaihtoehto Rovaniemellä. Niillä on Sámi Made -merkki, ja tekijät ovat Jaana ja Taija Aikio."
        ],
        "kortti": {
         "myy": "Poronnahkaisia laukkuja ja lompakoita",
         "tekee": "Wigelin nahkatyöt tehdään itse",
         "matka": "Rovaniemen keskustassa",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Saamelaisten kansallispäivää vietetään 6. helmikuuta, ja [sen ohjelmasta on oma juttu](https://laplandvibes.com/fi/blog/sami-national-day-6-february/).",
     "ankkuri": "sen ohjelmasta on oma juttu",
     "osoite": "https://laplandvibes.com/fi/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Mistä tunnistaa saamenkäsityön?",
      "vastaus": "Etsi Sámi Duodji -merkki tai kysy tekijän nimi ja kotipaikka. Pelkkä kirjava nauha tai poronsarvi ei tee esineestä saamenkäsityötä."
     },
     {
      "id": "k2",
      "kysymys": "Saako muu kuin saamelainen käyttää saamelaiskorua?",
      "vastaus": "Yhteisesti sovittua ohjetta ei ole, kertoo hopeaseppä Sami Laiti. Risku on kuitenkin vahva tunnus, ja kantajan on hyvä tietää se. Korvakoruihin ei liity samaa merkitystä."
     },
     {
      "id": "k3",
      "kysymys": "Mistä saamelaiskoruja voi ostaa?",
      "vastaus": "Hopeasepältä Samekista ja Duodji Shopista Inarista. Siida Shopissa on useiden tekijöiden koruja."
     }
    ]
   },
   "de": {
    "title": "Samisches Handwerk, das Duodji-Siegel und Shops",
    "kuvaus": "Was die Siegel Sámi Duodji und Sámi Made aussagen, was Sie im Laden fragen sollten und wo es in Lappland Handwerk und Schmuck von Samen gibt.",
    "h1": "Samisches Handwerk und samischer Schmuck in Lappland",
    "johdanto": "Duodji ist ein Gegenstand, den eine samische Person von Hand gemacht hat, in einer Form, die sich über Generationen im Gebrauch bewährt hat. Hier lesen Sie, was die beiden Siegel versprechen, was ein fehlendes Siegel bedeutet und welche Läden die Hersteller nennen können. Auch um Schmuck geht es, denn dabei irrt man sich am leichtesten.",
    "osiot": [
     {
      "id": "merkit",
      "h2": "Zwei Siegel, zwei verschiedene Versprechen",
      "kappaleet": [
       "Sámi Duodji besagt, dass ein Gegenstand aus samischer Handarbeit stammt und überlieferten Materialien, Techniken und Formen folgt. Sámi Made besagt, dass er von einer samischen Person oder einem Unternehmen in samischem Besitz kommt. Dieses Siegel kann auch auf anderem als Handwerk stehen, sogar auf digitalen Produkten. Beide Siegel gehören dem samischen Volk und werden vom Samischen Rat verwaltet. In Finnland kümmert sich Sámi Duodji ry in Inari um das Siegel Sámi Duodji."
      ]
     },
     {
      "id": "ilman",
      "h2": "Wenn das Siegel fehlt",
      "kappaleet": [
       "Ein fehlendes Siegel beweist für sich genommen nichts. Der Duodji Shop erklärt, dass reine Souvenirs nicht gekennzeichnet werden, und nicht alle samischen Werkstätten erwähnen das Siegel auf ihrer Website. Drei Fragen helfen weiter. Wer hat das gemacht, wo wurde es gemacht und woraus besteht es? Kommt als Antwort ein Name, sind Sie fast am Ziel. Bleibt sie vage, kaufen Sie das Stück, weil es Ihnen gefällt, und nicht als samisches Handwerk."
      ]
     },
     {
      "id": "korut",
      "h2": "Schmuck und der Risku",
      "kappaleet": [
       "Ein Risku ist eine Silberbrosche und Teil der samischen Tracht. Sami Laiti aus der Silberwerkstatt in Inari schreibt, dass viele Samen einen Risku auch allein als Zeichen ihrer Identität tragen, sodass andere die Person für samisch halten können. Ohrringe haben nicht dasselbe Gewicht. Eine einheitliche Richtlinie, was andere tragen dürfen, gibt es laut Laiti nicht. Ein Kauf in einer samischen Werkstatt trägt aber zum Lebensunterhalt der Menschen dort bei. In Lappland gibt es auch schönen Schmuck, der kein samisches Handwerk ist. Inarin Hopea zum Beispiel sagt, dass es Schmuck aus Lappland herstellt, und das ist etwas anderes."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Wo Sie kaufen können",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop, Inari",
        "kappaleet": [
         "Hier fangen Sie am sichersten an, denn der Laden verkauft nach eigenen Angaben nur Produkte, die von Samen hergestellt wurden. Dahinter steht derselbe Verein, der sich in Finnland um das Siegel Sámi Duodji kümmert. Sie finden den Laden im Gebäude Sajos im Dorf Inari, und er verschickt in viele Länder."
        ],
        "kortti": {
         "myy": "Samisches Handwerk, Schmuck, Bücher und Musik",
         "tekee": "Verkauft Arbeiten samischer Hersteller",
         "matka": "Im Gebäude Sajos im Dorf Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki, Inari",
        "kappaleet": [
         "Kaufen Sie Ihren Schmuck hier, wenn Sie wissen möchten, wessen Arbeit es ist. Sami Laiti fertigt Einzelstücke und kleine Serien und prüft jedes Stück persönlich. Die Arbeiten werden als Duodji beschrieben, ein Siegel erwähnt die Website aber nicht. Der Stempel im Silber zeigt, dass ein Stück aus dieser Werkstatt kommt."
        ],
        "kortti": {
         "myy": "Silberbroschen, Ringe und anderes Duodji",
         "tekee": "Handarbeit aus der eigenen Silberwerkstatt",
         "matka": "Im Dorf Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop, Inari",
        "kappaleet": [
         "Im Museumsshop ist Duodji eine Abteilung unter mehreren. Er passt gut, wenn Sie zuerst die Ausstellung sehen und danach auswählen möchten. Fragen Sie, von wem Ihr Lieblingsstück ist, denn es gibt hier auch Geschenke kleiner Betriebe."
        ],
        "kortti": {
         "myy": "Samisches Handwerk, Textilien, Leckereien und Bücher",
         "tekee": "Arbeiten aus Werkstätten und eigene Produkte",
         "matka": "In Siida, im Dorf Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Rovaniemi",
        "kappaleet": [
         "Wenn Ihre Reise nicht bis Inari führt, sind die Rentierledertaschen von Wigel in Rovaniemi eine gute Wahl. Sie tragen das Siegel Sámi Made, gefertigt werden sie von Jaana und Taija Aikio."
        ],
        "kortti": {
         "myy": "Taschen und Geldbörsen aus Rentierleder",
         "tekee": "Wigel fertigt die Lederwaren selbst",
         "matka": "Im Zentrum von Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Am 6. Februar ist der Nationalfeiertag der Samen, und dazu gibt es [einen eigenen Artikel](https://laplandvibes.com/de/blog/sami-national-day-6-february/).",
     "ankkuri": "einen eigenen Artikel",
     "osoite": "https://laplandvibes.com/de/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Woran erkennt man samisches Handwerk?",
      "vastaus": "Achten Sie auf das Siegel Sámi Duodji oder fragen Sie, wer das Stück wo gemacht hat. Ein buntes Band oder ein Stück Geweih macht aus einem Gegenstand noch kein samisches Handwerk."
     },
     {
      "id": "k2",
      "kysymys": "Darf ich samischen Schmuck tragen, wenn ich nicht samisch bin?",
      "vastaus": "Eine einheitliche Richtlinie gibt es nicht, sagt Sami Laiti von der Silberwerkstatt Samekki. Ein Risku ist aber ein starkes Symbol, und das sollte man wissen, wenn man ihn trägt. Ohrringe haben nicht dieselbe Bedeutung."
     },
     {
      "id": "k3",
      "kysymys": "Wo kann man samischen Schmuck kaufen?",
      "vastaus": "In der Silberwerkstatt Samekki und im Duodji Shop, beide in Inari. Der Siida Shop führt Schmuck aus mehreren Werkstätten."
     }
    ]
   },
   "ja": {
    "title": "サーミの手工芸ドゥオッジ、マークの見方と買える店",
    "kuvaus": "Sámi DuodjiとSámi Madeのマークは何を示すのか。お店の人に聞きたいことと、サーミの人が作った手工芸品やジュエリーをラップランドで買える場所を紹介します。",
    "h1": "ラップランドで買うサーミの手工芸とジュエリー",
    "johdanto": "ドゥオッジ（duodji）とは、サーミの人が手で作る品のことです。その形は、何世代にもわたって使われるうちに磨かれてきました。このページでは、2つのマークが約束すること、マークがない場合の意味、作り手がわかる店を紹介します。ジュエリーも取り上げるのは、いちばん間違えやすいからです。",
    "osiot": [
     {
      "id": "merkit",
      "h2": "2つのマーク、2つの異なる約束",
      "kappaleet": [
       "Sámi Duodjiのマークは、その品がサーミの職人の手によるもので、伝統的な素材、技法、形に沿っていることを示します。Sámi Madeのマークは、作り手がサーミの人、またはサーミが所有する会社であることを示します。こちらは手工芸品以外の品にも付けられ、デジタル製品も対象になります。どちらのマークもサーミ民族が所有し、サーミ評議会（Saami Council）が管理しています。フィンランドでSámi Duodjiのマークに関する業務を担当しているのは、イナリのSámi Duodji ryです。"
      ]
     },
     {
      "id": "ilman",
      "h2": "マークがないとき",
      "kappaleet": [
       "マークがないというだけでは、まだ何の証明にもなりません。Duodji Shopによると、純粋にお土産として作られた品にはマークを付けないそうです。また、サーミの作り手の誰もが、自分のサイトでマークに触れているわけでもありません。そんなときは3つの質問が役に立ちます。誰が作ったのか、どこで作ったのか、素材は何か。名前で答えが返ってくれば、もう答えに近づいています。答えがあいまいなら、サーミの手工芸品としてではなく、気に入ったから買うのだと考えましょう。"
      ]
     },
     {
      "id": "korut",
      "h2": "ジュエリーとrisku",
      "kappaleet": [
       "risku（銀のブローチ）は、サーミの民族衣装の一部です。イナリの銀細工師Sami Laitiさんは、多くのサーミの人がriskuだけを自分のアイデンティティのしるしとして身に着けているので、着けている人もサーミだと周りに思われることがある、と書いています。イヤリングにそれほどの重みはありません。サーミ以外の人が何を身に着けてよいかについて、共通の指針はないとのことです。それでも、サーミの作り手の作品を買うことは、その人の暮らしを支えます。ラップランドでは、サーミの手工芸品ではない美しいジュエリーも売られています。たとえばInarin Hopeaは、ラップランドのジュエリーを作っていると説明しています。これはサーミの手工芸品とは別のものです。"
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "どこで買うか",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop、イナリ",
        "kappaleet": [
         "最初に訪ねるなら、いちばん確実な店です。サーミの人が作った商品だけを販売していると、店が説明しているからです。店を支えているのは、フィンランドでSámi Duodjiのマークを扱っているのと同じ協会です。場所はイナリ村のSajosの中で、多くの国へ発送もしています。"
        ],
        "kortti": {
         "myy": "サーミの手工芸品、ジュエリー、本、音楽",
         "tekee": "サーミの作り手の作品を販売",
         "matka": "イナリ村のSajos内",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki、イナリ",
        "kappaleet": [
         "ジュエリーを作った本人に会いたいなら、ここで買いましょう。Sami Laitiさんはジュエリーを一点ずつ、または少量ずつ作り、すべて自分で確認しています。自分の仕事をドゥオッジと呼んでいますが、サイトにマークの話は出てきません。この工房で作られた品であることは、刻印でわかります。"
        ],
        "kortti": {
         "myy": "銀のrisku（ブローチ）、指輪などのドゥオッジ",
         "tekee": "銀細工師が自ら制作",
         "matka": "イナリ村",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop、イナリ",
        "kappaleet": [
         "このミュージアムショップでは、ドゥオッジはいくつもある売り場の一つです。先に展示を見て、それから選びたい方に向いています。小さな会社のギフト商品も並んでいるので、気になる品があれば誰が作ったのか聞いてください。"
        ],
        "kortti": {
         "myy": "サーミの手工芸品、テキスタイル、食のお土産、本",
         "tekee": "職人の作品と自社製品",
         "matka": "イナリ村のSiida内",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop、ロヴァニエミ",
        "kappaleet": [
         "イナリまで足を延ばせない旅なら、ロヴァニエミで買えるWigelのトナカイ革のバッグがよい選択肢です。Sámi Madeのマークが付いていて、作り手はJaana AikioさんとTaija Aikioさんです。"
        ],
        "kortti": {
         "myy": "トナカイ革のバッグと財布",
         "tekee": "Wigelの革製品は自社製",
         "matka": "ロヴァニエミ中心部",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "2月6日はサーミ民族の日です。[当日の催しについての記事](https://laplandvibes.com/ja/blog/sami-national-day-6-february/)もあわせてどうぞ。",
     "ankkuri": "当日の催しについての記事",
     "osoite": "https://laplandvibes.com/ja/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "サーミの手工芸品はどうやって見分けますか？",
      "vastaus": "Sámi Duodjiのマークを探すか、作り手の名前と住んでいる町を聞いてください。色鮮やかなリボンやトナカイの角が付いているだけでは、サーミの手工芸品とはいえません。"
     },
     {
      "id": "k2",
      "kysymys": "サーミではない人が、サーミのジュエリーを着けてもいいですか？",
      "vastaus": "共通の指針はないと、銀細工師のSami Laitiさんは述べています。ただしriskuは強い意味を持つしるしなので、着ける人はそのことを知っておくとよいでしょう。イヤリングに同じ意味合いはありません。"
     },
     {
      "id": "k3",
      "kysymys": "サーミのジュエリーはどこで買えますか？",
      "vastaus": "イナリの銀細工師の店Samekkiか、同じ村のDuodji Shopで買えます。Siida Shopには、複数の作り手のジュエリーがあります。"
     }
    ]
   },
   "es": {
    "title": "Artesanía sami o duodji, sellos y dónde comprar",
    "kuvaus": "Qué indican los sellos Sámi Duodji y Sámi Made, qué conviene preguntar al vendedor y dónde comprar en Laponia artesanía y joyas hechas por los sami.",
    "h1": "Artesanía y joyas sami en Laponia",
    "johdanto": "El duodji es un objeto hecho a mano por una persona sami, con una forma que se ha ido puliendo con el uso durante generaciones. En esta página verá qué prometen los dos sellos, qué significa que falte el sello y en qué tiendas se conoce al artesano. Incluimos las joyas porque ahí es donde más fácil resulta equivocarse.",
    "osiot": [
     {
      "id": "merkit",
      "h2": "Dos sellos, dos promesas distintas",
      "kappaleet": [
       "Sámi Duodji indica que el objeto es obra de un artesano sami y respeta los materiales, las técnicas y las formas tradicionales. Sámi Made indica que el fabricante es sami o una empresa de propiedad sami. Este sello puede llevarlo también un producto que no sea artesanía, incluso uno digital. Los dos sellos pertenecen al pueblo sami y los gestiona el Consejo Sami (Saami Council). En Finlandia, de los asuntos del sello Sámi Duodji se ocupa Sámi Duodji ry, en Inari."
      ]
     },
     {
      "id": "ilman",
      "h2": "Qué pasa si no hay sello",
      "kappaleet": [
       "Que falte el sello no demuestra nada por sí solo. Duodji Shop explica que los objetos hechos solo como recuerdo no se marcan, y no todos los artesanos sami mencionan el sello en su web. En ese caso ayudan tres preguntas. Quién lo ha hecho, dónde se ha hecho y con qué material. Si el vendedor le responde con un nombre, ya tiene mucho ganado. Si la respuesta es vaga, compre la pieza porque le gusta, no como artesanía sami."
      ]
     },
     {
      "id": "korut",
      "h2": "Las joyas y el risku",
      "kappaleet": [
       "El risku es un broche de plata y forma parte del traje sami. Sami Laiti, platero de Inari, escribe que muchos sami llevan el risku por sí solo como señal de su identidad, de modo que otras personas pueden tomar también por sami a quien lo lleva. Los pendientes no tienen el mismo peso. Según Laiti, no hay ninguna pauta acordada en común sobre lo que pueden llevar los demás. Comprar el trabajo de un artesano sami, eso sí, contribuye a su sustento. En Laponia se venden también joyas bonitas que no son artesanía sami. Inarin Hopea, por ejemplo, dice que hace joyas de Laponia, y eso es otra cosa."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Dónde comprar",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop, Inari",
        "kappaleet": [
         "Es el punto de partida más seguro, porque la tienda dice que vende solo productos hechos por los sami. Detrás está la misma asociación que se ocupa del sello Sámi Duodji en Finlandia. La tienda está en el edificio Sajos, en el pueblo de Inari, y envía pedidos a muchos países."
        ],
        "kortti": {
         "myy": "Artesanía sami, joyas, libros y música",
         "tekee": "Vende trabajos de artesanos sami",
         "matka": "En el edificio Sajos, en el pueblo de Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki, Inari",
        "kappaleet": [
         "Compre aquí su joya si quiere conocer a quien la ha hecho. Sami Laiti hace las joyas de una en una o en series pequeñas y revisa cada pieza en persona. Llama duodji a su trabajo, pero en la web no se habla del sello. El punzón de la plata le indica que la joya ha salido de su taller."
        ],
        "kortti": {
         "myy": "Riskus (broches de plata), anillos y otro duodji",
         "tekee": "Las hace a mano el propio platero",
         "matka": "En el pueblo de Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop, Inari",
        "kappaleet": [
         "En la tienda del museo, el duodji es una sección entre otras. Le conviene si quiere ver primero la exposición y elegir después. Pregunte quién ha hecho la pieza que le interesa, porque también hay artículos de regalo de pequeñas empresas."
        ],
        "kortti": {
         "myy": "Artesanía sami, textiles, delicias y libros",
         "tekee": "Trabajos de artesanos y productos propios",
         "matka": "En Siida, en el pueblo de Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Rovaniemi",
        "kappaleet": [
         "Si su viaje no llega hasta Inari, los bolsos de cuero de reno de Wigel son una buena opción en Rovaniemi. Llevan el sello Sámi Made, y sus autoras son Jaana y Taija Aikio."
        ],
        "kortti": {
         "myy": "Bolsos y carteras de cuero de reno",
         "tekee": "Wigel hace sus propios artículos de cuero",
         "matka": "En el centro de Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "El Día Nacional Sami se celebra el 6 de febrero, y hay [un artículo aparte sobre su programa](https://laplandvibes.com/es/blog/sami-national-day-6-february/).",
     "ankkuri": "un artículo aparte sobre su programa",
     "osoite": "https://laplandvibes.com/es/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Cómo reconocer la artesanía sami?",
      "vastaus": "Busque el sello Sámi Duodji o pregunte el nombre del artesano y de dónde es. Una cinta de colores o un trozo de asta de reno no bastan para que un objeto sea artesanía sami."
     },
     {
      "id": "k2",
      "kysymys": "¿Puede llevar una joya sami alguien que no es sami?",
      "vastaus": "No hay ninguna pauta acordada en común, según el platero Sami Laiti. El risku es, sin embargo, un símbolo fuerte, y es bueno que quien lo lleva lo sepa. Los pendientes no tienen ese mismo significado."
     },
     {
      "id": "k3",
      "kysymys": "¿Dónde comprar joyas sami?",
      "vastaus": "En Samekki, directamente al platero, y en Duodji Shop. Ambas tiendas están en Inari. En Siida Shop hay joyas de varios artesanos."
     }
    ]
   },
   "pt-BR": {
    "title": "Artesanato sami (duodji), selos e onde comprar",
    "kuvaus": "O que dizem os selos Sámi Duodji e Sámi Made, o que perguntar a quem vende e onde comprar na Lapônia artesanato e joias feitos pelos sami.",
    "h1": "Artesanato e joias sami na Lapônia",
    "johdanto": "Duodji é uma peça feita à mão por um artesão sami, com uma forma que o uso de várias gerações foi aperfeiçoando. Nesta página você descobre o que os dois selos prometem, o que significa a falta de um selo e em quais lojas se sabe quem fez a peça. As joias entram aqui porque é com elas que é mais fácil se enganar.",
    "osiot": [
     {
      "id": "merkit",
      "h2": "Dois selos, duas promessas diferentes",
      "kappaleet": [
       "O selo Sámi Duodji indica que a peça é obra de um artesão sami e segue materiais, técnicas e formas tradicionais. O Sámi Made indica que o fabricante é sami ou uma empresa de proprietários sami. Ele também pode ser dado a produtos que não são artesanato, até digitais. Os dois selos pertencem ao povo sami e são administrados pelo Conselho Sami (Saami Council). Na Finlândia, quem cuida dos assuntos do selo Sámi Duodji é a Sámi Duodji ry, em Inari."
      ]
     },
     {
      "id": "ilman",
      "h2": "E se não houver selo",
      "kappaleet": [
       "A falta do selo, por si só, não prova nada. A Duodji Shop explica que peças feitas só como lembrança não recebem o selo, e nem todo artesão sami menciona o selo em seu site. Nesse caso, três perguntas ajudam. Quem fez esta peça, onde ela foi feita e de que material? Se a resposta vier com um nome, você já avançou bastante. Se for vaga, compre a peça porque gosta dela, não como artesanato sami."
      ]
     },
     {
      "id": "korut",
      "h2": "As joias e o risku",
      "kappaleet": [
       "O risku é um broche de prata e faz parte do traje sami. Sami Laiti, ourives de prata em Inari, escreve que muitos sami usam só o risku como sinal de identidade, então outras pessoas podem achar que quem o usa também é sami. Os brincos não têm o mesmo peso. Segundo Laiti, não existe uma orientação de comum acordo sobre o que outras pessoas podem usar. Comprar a peça de um artesão sami, porém, ajuda no sustento de quem a fez. Na Lapônia também se vendem joias bonitas que não são artesanato sami. A Inarin Hopea, por exemplo, diz que faz joias da Lapônia, e isso é outra coisa."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Onde comprar",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop, Inari",
        "kappaleet": [
         "É o ponto de partida mais seguro, já que a loja diz vender só produtos feitos pelos sami. Por trás dela está a mesma associação que cuida do selo Sámi Duodji na Finlândia. A loja fica no Sajos, na vila de Inari, e envia encomendas para muitos países."
        ],
        "kortti": {
         "myy": "Artesanato sami, joias, livros e música",
         "tekee": "Vende peças de artesãos sami",
         "matka": "No centro cultural Sajos, na vila de Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki, Inari",
        "kappaleet": [
         "Compre sua joia aqui se quiser conhecer quem a fez. Sami Laiti produz as joias uma a uma ou em pequenas séries e confere cada peça pessoalmente. Laiti chama seu trabalho de duodji, mas o site não fala do selo. A marca gravada na joia mostra que ela saiu desta oficina."
        ],
        "kortti": {
         "myy": "Riskus (broches de prata), anéis e outras peças duodji",
         "tekee": "Ourives de prata que faz as próprias peças",
         "matka": "Na vila de Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop, Inari",
        "kappaleet": [
         "Na loja do museu, o duodji é uma seção entre outras. É uma boa opção para quem quer ver a exposição primeiro e só depois escolher. Pergunte quem fez a peça que chamou sua atenção, porque a loja também vende presentes de pequenos empreendedores."
        ],
        "kortti": {
         "myy": "Artesanato sami, têxteis, quitutes e livros",
         "tekee": "Peças de artesãos e produção própria",
         "matka": "No Siida, na vila de Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Rovaniemi",
        "kappaleet": [
         "Se a sua viagem não chega até Inari, as bolsas de couro de rena da Wigel são uma boa opção em Rovaniemi. Elas têm o selo Sámi Made e são feitas por Jaana e Taija Aikio."
        ],
        "kortti": {
         "myy": "Bolsas e carteiras de couro de rena",
         "tekee": "A Wigel faz os próprios artigos de couro",
         "matka": "No centro de Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "O Dia Nacional Sami é comemorado em 6 de fevereiro, e [há um artigo só sobre a programação](https://laplandvibes.com/br/blog/sami-national-day-6-february/).",
     "ankkuri": "há um artigo só sobre a programação",
     "osoite": "https://laplandvibes.com/br/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Como reconhecer o artesanato sami?",
      "vastaus": "Procure o selo Sámi Duodji ou pergunte o nome e a cidade de quem fez. Uma fita colorida ou um pedaço de chifre de rena, por si só, não faz da peça artesanato sami."
     },
     {
      "id": "k2",
      "kysymys": "Quem não é sami pode usar joia sami?",
      "vastaus": "Não existe uma orientação de comum acordo, diz Sami Laiti, ourives de prata. Ainda assim, o risku é um símbolo forte, e é bom que quem o usa saiba disso. Os brincos não carregam o mesmo significado."
     },
     {
      "id": "k3",
      "kysymys": "Onde comprar joias sami?",
      "vastaus": "Na oficina de prata Samekki e na Duodji Shop, as duas em Inari. A Siida Shop tem joias de vários artesãos."
     }
    ]
   },
   "zh-CN": {
    "title": "萨米手工艺 duodji，标志与购买地点",
    "kuvaus": "Sámi Duodji 和 Sámi Made 两个标志说明什么，该向卖家问些什么，在拉普兰哪里能买到萨米人制作的手工艺品和首饰，本页都有说明。",
    "h1": "拉普兰的萨米手工艺品与首饰",
    "johdanto": "duodji 是萨米人亲手制作的物件，形状在一代代人的使用中打磨而成。本页告诉您两个标志各自承诺什么，没有标志又意味着什么，以及哪些店说得出制作者。首饰也写在这里，因为买首饰最容易弄错。",
    "osiot": [
     {
      "id": "merkit",
      "h2": "两个标志，两种承诺",
      "kappaleet": [
       "Sámi Duodji 表示，这件东西出自萨米手工艺人之手，并遵循传统的材料、技法和形制。Sámi Made 表示，制作方是萨米人或萨米人拥有的企业。它不只用于手工艺品，甚至可以用于数字产品。两个标志都归萨米人民所有，由萨米理事会（Saami Council）管理。在芬兰，Sámi Duodji 标志的相关事务由伊纳里的 Sámi Duodji ry 协会负责。"
      ]
     },
     {
      "id": "ilman",
      "h2": "没有标志怎么办",
      "kappaleet": [
       "没有标志，还不能证明什么。Duodji Shop 说，纯粹作为纪念品制作的东西不会加标志，也不是每位萨米制作者都会在网站上提到标志。这时，三个问题会有帮助。这是谁做的，在哪里做的，用什么材料做的。如果卖家答得出名字，您就已经离答案不远了。如果回答含糊，那就因为喜欢而买，不要当作萨米手工艺品来买。"
      ]
     },
     {
      "id": "korut",
      "h2": "首饰和 risku",
      "kappaleet": [
       "risku 是银胸针，也是萨米传统服饰的一部分。伊纳里的银匠 Sami Laiti 写道，许多萨米人会单独佩戴 risku，以此表明自己的身份，所以别人可能会把佩戴者也当成萨米人。耳环没有同样的分量。Laiti 说，关于其他人可以佩戴什么，并没有大家共同认可的准则。不过，购买萨米制作者的作品，能支持制作者的生计。拉普兰也有一些漂亮的首饰，并不是萨米手工艺品。比如 Inarin Hopea 说自己做的是拉普兰首饰，那是另一回事。"
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "在哪里买",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop，伊纳里",
        "kappaleet": [
         "从这里开始最稳妥，因为店家说自己只卖萨米人制作的产品。店铺背后的协会，也就是在芬兰负责 Sámi Duodji 标志的那一家。店在伊纳里村的 Sajos 里，订单可以寄往许多国家。"
        ],
        "kortti": {
         "myy": "萨米手工艺品、首饰、书籍和音乐",
         "tekee": "销售萨米制作者的作品",
         "matka": "伊纳里村的 Sajos 内",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki，伊纳里",
        "kappaleet": [
         "如果想见到做首饰的人，就在这里买。Sami Laiti 单件或小批量制作首饰，每一件都亲自检查。Laiti 把自己的作品称为 duodji，但网站上没有提到标志。看银饰上的戳记，就知道它出自这间工坊。"
        ],
        "kortti": {
         "myy": "银胸针 risku、戒指和其他 duodji",
         "tekee": "银匠亲手制作",
         "matka": "伊纳里村内",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop，伊纳里",
        "kappaleet": [
         "在博物馆商店里，duodji 只是几个专区中的一个。如果您想先看展览再挑选，这里很合适。看中某件东西时，请问问是谁做的，因为店里也有小企业的礼品。"
        ],
        "kortti": {
         "myy": "萨米手工艺品、纺织品、美食和书籍",
         "tekee": "手工艺人的作品，加上自家产品",
         "matka": "伊纳里村的 Siida 内",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop，罗瓦涅米",
        "kappaleet": [
         "如果行程到不了伊纳里，罗瓦涅米有个好选择，就是 Wigel 的驯鹿皮革包。包上带有 Sámi Made 标志，制作者是 Jaana Aikio 和 Taija Aikio。"
        ],
        "kortti": {
         "myy": "驯鹿皮革包和钱包",
         "tekee": "Wigel 自家制作皮具",
         "matka": "罗瓦涅米市中心",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "萨米民族日在 2 月 6 日，[另有一篇文章专门介绍](https://laplandvibes.com/cn/blog/sami-national-day-6-february/)。",
     "ankkuri": "另有一篇文章专门介绍",
     "osoite": "https://laplandvibes.com/cn/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "怎么辨认萨米手工艺品？",
      "vastaus": "找 Sámi Duodji 标志，或者问制作者的名字和所在地。光有一条彩色织带或一块驯鹿角，并不能让一件东西成为萨米手工艺品。"
     },
     {
      "id": "k2",
      "kysymys": "不是萨米人，可以佩戴萨米首饰吗？",
      "vastaus": "银匠 Sami Laiti 说，并没有大家共同认可的准则。不过 risku 是一种分量很重的象征，佩戴的人知道这一点比较好。耳环没有同样的含义。"
     },
     {
      "id": "k3",
      "kysymys": "哪里能买到萨米首饰？",
      "vastaus": "可以向 Samekki 的银匠买，也可以去 Duodji Shop，两家都在伊纳里。Siida Shop 有多位制作者的首饰。"
     }
    ]
   },
   "ko": {
    "title": "사미 공예 두오지(duodji), 마크와 구입처",
    "kuvaus": "Sámi Duodji와 Sámi Made 마크가 무엇을 뜻하는지, 판매자에게 무엇을 물어보면 좋은지, 라플란드 어디에서 사미인이 만든 공예품과 장신구를 살 수 있는지 알려 드립니다.",
    "h1": "라플란드의 사미 공예와 사미 장신구",
    "johdanto": "두오지(duodji)는 사미인이 손으로 만든 물건으로, 그 모양은 여러 세대가 쓰는 동안 다듬어졌습니다. 이 페이지에서는 두 가지 마크가 무엇을 약속하는지, 마크가 없다는 것은 무슨 뜻인지, 만든 사람을 알 수 있는 가게는 어디인지 알려 드립니다. 장신구도 함께 다루는데, 가장 착각하기 쉬운 부분이기 때문입니다.",
    "osiot": [
     {
      "id": "merkit",
      "h2": "두 개의 마크, 서로 다른 약속",
      "kappaleet": [
       "Sámi Duodji는 사미 공예가의 작품이며 전통적인 재료와 기법, 형태를 따랐다는 표시입니다. Sámi Made는 만든 이가 사미인이거나 사미인이 소유한 기업이라는 표시입니다. 이 마크는 공예품이 아닌 제품, 심지어 디지털 제품에도 붙을 수 있습니다. 두 마크 모두 사미 민족의 소유이고, 관리는 사미 평의회(Saami Council)가 합니다. 핀란드에서는 이나리의 Sámi Duodji ry가 Sámi Duodji 마크에 관한 일을 맡고 있습니다."
      ]
     },
     {
      "id": "ilman",
      "h2": "마크가 없다면",
      "kappaleet": [
       "마크가 없다는 것만으로는 아무것도 증명되지 않습니다. Duodji Shop은 순전히 기념품으로 만든 물건에는 마크를 붙이지 않는다고 하고, 모든 사미 제작자가 홈페이지에서 마크를 언급하는 것도 아닙니다. 그럴 때는 세 가지 질문이 도움이 됩니다. 누가 만들었는지, 어디에서 만들었는지, 무엇으로 만들었는지 물어보세요. 판매자가 이름으로 답한다면 거의 다 알아낸 셈입니다. 답이 모호하다면 사미 공예품으로 여기지 말고, 마음에 들어서 사는 물건으로 생각하세요."
      ]
     },
     {
      "id": "korut",
      "h2": "장신구와 리스쿠",
      "kappaleet": [
       "리스쿠(risku)는 은으로 만든 브로치이며 사미 전통 의상의 일부입니다. 이나리의 은세공사 Sami Laiti가 쓴 글에 따르면, 많은 사미인이 정체성의 표시로 리스쿠만 따로 달기 때문에 리스쿠를 단 사람은 사미인으로 여겨질 수 있습니다. 귀걸이는 그만큼 무거운 의미를 지니지 않습니다. 사미인이 아닌 사람이 무엇을 착용해도 되는지에 대해서는 공동으로 합의한 지침이 없다고 합니다. 그래도 사미 제작자의 작품을 사면 그 사람의 생계에 보탬이 됩니다. 라플란드에서는 사미 공예품이 아닌 아름다운 장신구도 팝니다. 예를 들어 Inarin Hopea는 라플란드 장신구를 만든다고 말하며, 이는 사미 공예와 다른 것입니다."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "어디에서 살까",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop, 이나리",
        "kappaleet": [
         "가장 확실한 출발점입니다. 이 가게는 사미인이 만든 제품만 판다고 밝히고 있기 때문입니다. 핀란드에서 Sámi Duodji 마크를 맡고 있는 바로 그 협회가 이 가게를 뒷받침합니다. 가게는 이나리 마을의 Sajos에 있고, 여러 나라로 주문품을 보냅니다."
        ],
        "kortti": {
         "myy": "사미 공예품, 장신구, 책, 음악",
         "tekee": "사미 제작자들의 작품 판매",
         "matka": "이나리 마을의 Sajos 건물 안",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki, 이나리",
        "kappaleet": [
         "만든 사람을 만나고 싶다면 장신구는 여기서 사세요. Sami Laiti는 장신구를 하나씩 또는 소량으로 만들고, 하나하나 직접 확인합니다. 자기 작업을 두오지라고 부르지만 홈페이지에 마크 이야기는 없습니다. 각인을 보면 이 공방에서 나온 장신구라는 것을 알 수 있습니다."
        ],
        "kortti": {
         "myy": "은 브로치 리스쿠, 반지, 그 밖의 두오지",
         "tekee": "은세공사가 직접 제작",
         "matka": "이나리 마을",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop, 이나리",
        "kappaleet": [
         "박물관 상점에서 두오지는 여러 코너 중 하나입니다. 전시를 먼저 보고 나서 고르고 싶은 분에게 맞습니다. 소규모 사업자의 선물용품도 있으니, 마음에 드는 물건은 누가 만들었는지 물어보세요."
        ],
        "kortti": {
         "myy": "사미 공예품, 패브릭 제품, 먹거리, 책",
         "tekee": "공예가들의 작품과 자체 제품",
         "matka": "이나리 마을의 Siida 안",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, 로바니에미",
        "kappaleet": [
         "이나리까지 가지 않는다면 로바니에미에서는 Wigel의 순록 가죽 가방이 좋은 선택입니다. Sámi Made 마크가 있고, 만드는 사람은 Jaana와 Taija Aikio입니다."
        ],
        "kortti": {
         "myy": "순록 가죽 가방과 지갑",
         "tekee": "Wigel 가죽 제품은 직접 제작",
         "matka": "로바니에미 시내",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "사미 민족의 날은 2월 6일이며, [그날의 행사를 다룬 글](https://laplandvibes.com/kr/blog/sami-national-day-6-february/)이 따로 있습니다.",
     "ankkuri": "그날의 행사를 다룬 글",
     "osoite": "https://laplandvibes.com/kr/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "사미 공예품은 어떻게 알아보나요?",
      "vastaus": "Sámi Duodji 마크를 찾거나 만든 사람의 이름과 사는 곳을 물어보세요. 알록달록한 띠나 순록 뿔이 있다고 해서 사미 공예품이 되는 것은 아닙니다."
     },
     {
      "id": "k2",
      "kysymys": "사미인이 아니어도 사미 장신구를 착용해도 되나요?",
      "vastaus": "은세공사 Sami Laiti에 따르면 공동으로 합의한 지침은 없습니다. 다만 리스쿠는 강한 상징이므로, 착용하는 사람은 그 점을 알아 두는 것이 좋습니다. 귀걸이에는 그런 의미가 따르지 않습니다."
     },
     {
      "id": "k3",
      "kysymys": "사미 장신구는 어디에서 살 수 있나요?",
      "vastaus": "이나리에 있는 Samekki의 은세공사와 Duodji Shop에서 살 수 있습니다. Siida Shop에는 여러 제작자의 장신구가 있습니다."
     }
    ]
   },
   "fr": {
    "title": "Artisanat sâme, le label Duodji et où acheter",
    "kuvaus": "Ce que disent les labels Sámi Duodji et Sámi Made, quoi demander en boutique et où acheter en Laponie de l’artisanat et des bijoux faits par des Sâmes.",
    "h1": "Artisanat et bijoux sâmes en Laponie",
    "johdanto": "Le duodji est un objet fait à la main par une personne sâme, dans une forme que des générations d’usage ont affinée. Cette page explique ce que promettent les deux labels, ce que signifie leur absence et quelles boutiques peuvent dire qui a fabriqué l’objet. Nous parlons aussi des bijoux, car c’est là que l’on se trompe le plus facilement.",
    "osiot": [
     {
      "id": "merkit",
      "h2": "Deux labels, deux promesses différentes",
      "kappaleet": [
       "Sámi Duodji indique qu’un objet est l’œuvre d’un artisan sâme et qu’il suit des matières, des techniques et des formes traditionnelles. Sámi Made indique qu’il vient d’une personne sâme ou d’une entreprise détenue par des Sâmes. Ce label peut figurer sur autre chose que de l’artisanat, même sur des produits numériques. Les deux labels appartiennent au peuple sâme et sont gérés par le Conseil sâme. En Finlande, c’est Sámi Duodji ry, à Inari, qui s’occupe du label Sámi Duodji."
      ]
     },
     {
      "id": "ilman",
      "h2": "Quand il n’y a pas de label",
      "kappaleet": [
       "Seule, l’absence de label ne prouve rien. Duodji Shop explique que les objets conçus comme de simples souvenirs ne sont pas marqués, et tous les ateliers sâmes ne mentionnent pas le label sur leur site. Trois questions aident. Qui l’a fait, où a-t-il été fait et en quoi est-il ? Si la réponse contient un nom, vous y êtes presque. Si elle reste vague, achetez l’objet parce qu’il vous plaît, et non comme de l’artisanat sâme."
      ]
     },
     {
      "id": "korut",
      "h2": "Les bijoux et le risku",
      "kappaleet": [
       "Le risku est une broche en argent qui fait partie du costume sâme. Sami Laiti, de l’atelier d’argenterie d’Inari, écrit que beaucoup de Sâmes portent un risku seul, comme signe d’identité, et que l’on peut donc prendre pour sâme la personne qui le porte. Les boucles d’oreilles n’ont pas le même poids. Laiti ajoute qu’il n’existe pas de règle commune sur ce que les autres peuvent porter. Acheter à un atelier sâme aide en tout cas à en faire vivre les artisans. On trouve aussi en Laponie de beaux bijoux qui ne sont pas de l’artisanat sâme. Inarin Hopea, par exemple, dit faire des bijoux de Laponie, et c’est autre chose."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Où acheter",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop, Inari",
        "kappaleet": [
         "C’est l’endroit le plus sûr pour commencer, car la boutique dit ne vendre que des produits faits par des Sâmes. Derrière elle se trouve la même association qui s’occupe du label Sámi Duodji en Finlande. Elle est dans le bâtiment Sajos, au village d’Inari, et elle expédie dans de nombreux pays."
        ],
        "kortti": {
         "myy": "Artisanat sâme, bijoux, livres et musique",
         "tekee": "Vend le travail d’artisans sâmes",
         "matka": "Dans le bâtiment Sajos, au village d’Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki, Inari",
        "kappaleet": [
         "Achetez votre bijou ici si vous voulez savoir de qui il vient. Sami Laiti travaille à la pièce ou en petites séries et contrôle chaque objet en personne. Les pièces sont décrites comme du duodji, mais le site ne parle pas du label. Le poinçon sur l’argent montre qu’une pièce sort de cet atelier."
        ],
        "kortti": {
         "myy": "Broches en argent, bagues et autre duodji",
         "tekee": "Fait à la main dans l’atelier",
         "matka": "Au village d’Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop, Inari",
        "kappaleet": [
         "À la boutique du musée, le duodji est un rayon parmi d’autres. Elle vous conviendra si vous voulez voir l’exposition d’abord et choisir ensuite. Demandez qui a fait la pièce qui vous plaît, car on y vend aussi des cadeaux de petites entreprises."
        ],
        "kortti": {
         "myy": "Artisanat sâme, textiles, gourmandises et livres",
         "tekee": "Travail d’artisans et produits propres",
         "matka": "À Siida, au village d’Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Rovaniemi",
        "kappaleet": [
         "Si votre voyage ne va pas jusqu’à Inari, les sacs en cuir de renne Wigel sont un bon choix à Rovaniemi. Ils portent le label Sámi Made et sont faits par Jaana et Taija Aikio."
        ],
        "kortti": {
         "myy": "Sacs et portefeuilles en cuir de renne",
         "tekee": "Wigel fabrique sa maroquinerie",
         "matka": "Centre de Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "La fête nationale sâme a lieu le 6 février, et nous lui consacrons [un article à part](https://laplandvibes.com/fr/blog/sami-national-day-6-february/).",
     "ankkuri": "un article à part",
     "osoite": "https://laplandvibes.com/fr/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Comment reconnaître l’artisanat sâme ?",
      "vastaus": "Cherchez le label Sámi Duodji, ou demandez qui a fait l’objet et où. Un ruban coloré ou un morceau de bois de renne ne suffit pas à en faire de l’artisanat sâme."
     },
     {
      "id": "k2",
      "kysymys": "Peut-on porter un bijou sâme sans être sâme ?",
      "vastaus": "Il n’existe pas de règle commune, dit Sami Laiti, de l’atelier Samekki. Le risku est toutefois un symbole fort, et il est bon de le savoir quand on en porte un. Les boucles d’oreilles n’ont pas la même signification."
     },
     {
      "id": "k3",
      "kysymys": "Où acheter des bijoux sâmes ?",
      "vastaus": "À l’atelier Samekki et au Duodji Shop, tous deux à Inari. Siida Shop vend les bijoux de plusieurs ateliers."
     }
    ]
   },
   "it": {
    "title": "Artigianato sami, il marchio Duodji e dove comprare",
    "kuvaus": "Che cosa dicono i marchi Sámi Duodji e Sámi Made, che cosa chiedere in negozio e dove comprare in Lapponia artigianato e gioielli fatti da sami.",
    "h1": "Artigianato e gioielli sami in Lapponia",
    "johdanto": "Il duodji è un oggetto fatto a mano da una persona sami, in una forma che generazioni d’uso hanno perfezionato. Questa pagina spiega che cosa promettono i due marchi, che cosa significa quando mancano e quali negozi sanno dire chi ha fatto l’oggetto. Parliamo anche di gioielli, perché è lì che si sbaglia più facilmente.",
    "osiot": [
     {
      "id": "merkit",
      "h2": "Due marchi, due promesse diverse",
      "kappaleet": [
       "Sámi Duodji dice che un oggetto è opera di un artigiano sami e segue materiali, tecniche e forme tradizionali. Sámi Made dice che viene da una persona sami o da un’azienda di proprietà sami. Può comparire anche su cose che non sono artigianato, persino su prodotti digitali. Entrambi i marchi appartengono al popolo sami e sono gestiti dal Consiglio sami. In Finlandia del marchio Sámi Duodji si occupa Sámi Duodji ry, a Inari."
      ]
     },
     {
      "id": "ilman",
      "h2": "Se il marchio non c’è",
      "kappaleet": [
       "Da sola, l’assenza del marchio non prova nulla. Duodji Shop spiega che gli oggetti nati solo come souvenir non vengono marcati, e non tutti i laboratori sami citano il marchio sul proprio sito. Aiutano tre domande. Chi l’ha fatto, dove è stato fatto e di che cosa è fatto? Se la risposta contiene un nome, è quasi arrivato alla meta. Se resta vaga, compri l’oggetto perché Le piace, non come artigianato sami."
      ]
     },
     {
      "id": "korut",
      "h2": "I gioielli e il risku",
      "kappaleet": [
       "Il risku è una spilla d’argento e fa parte dell’abito sami. Sami Laiti, del laboratorio d’argento di Inari, scrive che molti sami portano un risku anche da solo come segno di identità, quindi gli altri possono prendere per sami chi lo indossa. Gli orecchini non hanno lo stesso peso. Non c’è una regola condivisa su che cosa possano portare gli altri, aggiunge Laiti. Comprare da un laboratorio sami aiuta comunque chi ci lavora a vivere del proprio mestiere. In Lapponia si vendono anche bei gioielli che non sono artigianato sami. Inarin Hopea, per esempio, dice di fare gioielli della Lapponia, ed è un’altra cosa."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Dove comprare",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop, Inari",
        "kappaleet": [
         "È il posto più sicuro da cui cominciare, perché il negozio dichiara di vendere solo prodotti fatti da sami. Dietro c’è la stessa associazione che in Finlandia si occupa del marchio Sámi Duodji. Lo trova nell’edificio Sajos, nel paese di Inari, e spedisce in molti Paesi."
        ],
        "kortti": {
         "myy": "Artigianato sami, gioielli, libri e musica",
         "tekee": "Vende lavori di artigiani sami",
         "matka": "Nell’edificio Sajos, nel paese di Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki, Inari",
        "kappaleet": [
         "Compri qui il Suo gioiello se vuole sapere di chi è il lavoro. Sami Laiti lavora un pezzo alla volta o in piccole serie e controlla ogni oggetto di persona. I lavori sono descritti come duodji, ma il sito non cita il marchio. Il punzone sull’argento mostra che il pezzo viene da questo laboratorio."
        ],
        "kortti": {
         "myy": "Spille d’argento, anelli e altro duodji",
         "tekee": "Fatto a mano nel laboratorio",
         "matka": "Nel paese di Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop, Inari",
        "kappaleet": [
         "Nel negozio del museo il duodji è un reparto tra gli altri. Fa per Lei se vuole vedere prima la mostra e scegliere dopo. Chieda chi ha fatto il pezzo che Le piace, perché ci sono anche regali di piccole aziende."
        ],
        "kortti": {
         "myy": "Artigianato sami, tessili, golosità e libri",
         "tekee": "Lavori di artigiani e prodotti propri",
         "matka": "A Siida, nel paese di Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Rovaniemi",
        "kappaleet": [
         "Se il viaggio non arriva fino a Inari, a Rovaniemi le borse in pelle di renna Wigel sono una buona scelta. Portano il marchio Sámi Made e le fanno Jaana e Taija Aikio."
        ],
        "kortti": {
         "myy": "Borse e portafogli in pelle di renna",
         "tekee": "Wigel fa da sé i prodotti in pelle",
         "matka": "Nel centro di Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "La giornata nazionale dei sami è il 6 febbraio, e c’è [un articolo dedicato](https://laplandvibes.com/it/blog/sami-national-day-6-february/).",
     "ankkuri": "un articolo dedicato",
     "osoite": "https://laplandvibes.com/it/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Come si riconosce l’artigianato sami?",
      "vastaus": "Cerchi il marchio Sámi Duodji, oppure chieda chi ha fatto l’oggetto e dove. Un nastro colorato o un pezzo di corno non bastano a farne artigianato sami."
     },
     {
      "id": "k2",
      "kysymys": "Si può portare un gioiello sami senza essere sami?",
      "vastaus": "Non c’è una regola condivisa, dice Sami Laiti del laboratorio Samekki. Il risku però è un simbolo forte, ed è bene saperlo quando lo si indossa. Gli orecchini non hanno lo stesso significato."
     },
     {
      "id": "k3",
      "kysymys": "Dove comprare gioielli sami?",
      "vastaus": "Al laboratorio Samekki e al Duodji Shop, entrambi a Inari. Siida Shop ha gioielli di diversi laboratori."
     }
    ]
   },
   "nl": {
    "title": "Sámi-ambacht (duodji), keurmerken en waar u het koopt",
    "kuvaus": "Wat de keurmerken Sámi Duodji en Sámi Made betekenen, wat u de verkoper vraagt en waar in Lapland u ambacht en sieraden koopt die door Sámi zijn gemaakt.",
    "h1": "Sámi-ambacht en Sámi-sieraden in Lapland",
    "johdanto": "Duodji is een voorwerp dat een Sámi met de hand heeft gemaakt, in een vorm die door generaties van gebruik is verfijnd. Op deze pagina leest u wat de twee keurmerken beloven, wat het betekent als een keurmerk ontbreekt en in welke winkels de maker bekend is. Ook sieraden komen aan bod, omdat u zich daarbij het makkelijkst vergist.",
    "osiot": [
     {
      "id": "merkit",
      "h2": "Twee keurmerken, twee verschillende beloften",
      "kappaleet": [
       "Sámi Duodji geeft aan dat een voorwerp handwerk van een Sámi-maker is en traditionele materialen, technieken en vormen volgt. Sámi Made geeft aan dat de maker Sámi is of een bedrijf in Sámi-handen. Dat keurmerk kan ook op andere producten dan handwerk staan, zelfs op digitale. Beide keurmerken zijn eigendom van het Sámi-volk en worden beheerd door de Samiraad (Saami Council). In Finland behandelt Sámi Duodji ry in Inari de zaken rond het keurmerk Sámi Duodji."
      ]
     },
     {
      "id": "ilman",
      "h2": "Als er geen keurmerk op staat",
      "kappaleet": [
       "Dat een keurmerk ontbreekt, bewijst nog niets. Duodji Shop zegt dat voorwerpen die alleen als souvenir zijn gemaakt geen keurmerk krijgen, en niet elke Sámi-maker noemt het keurmerk op de eigen website. Dan helpen drie vragen. Wie heeft dit gemaakt, waar is het gemaakt en waarvan? Antwoordt de verkoper met een naam, dan bent u al een heel eind. Blijft het antwoord vaag, koop het voorwerp dan omdat u het mooi vindt, niet als Sámi-ambacht."
      ]
     },
     {
      "id": "korut",
      "h2": "Sieraden en de risku",
      "kappaleet": [
       "Een risku is een zilveren broche en hoort bij de Sámi-klederdracht. Zilversmid Sami Laiti uit Inari schrijft dat veel Sámi een risku ook los dragen, als teken van hun identiteit. Anderen kunnen de drager dus ook voor Sámi aanzien. Oorbellen hebben niet dezelfde lading. Een gezamenlijk afgesproken richtlijn over wat anderen kunnen dragen, is er volgens Laiti niet. Wie werk van een Sámi-maker koopt, draagt wel bij aan het levensonderhoud van die maker. In Lapland zijn ook mooie sieraden te koop die geen Sámi-ambacht zijn. Inarin Hopea zegt bijvoorbeeld Laplandse sieraden te maken, en dat is iets anders."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Waar u het koopt",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop, Inari",
        "kappaleet": [
         "Dit is de zekerste plek om te beginnen, want de winkel zegt alleen producten te verkopen die door Sámi zijn gemaakt. Erachter staat dezelfde vereniging die in Finland het keurmerk Sámi Duodji behandelt. De winkel zit in het gebouw Sajos in het dorp Inari en verstuurt bestellingen naar veel landen."
        ],
        "kortti": {
         "myy": "Sámi-ambacht, sieraden, boeken en muziek",
         "tekee": "Verkoopt werk van Sámi-makers",
         "matka": "In het gebouw Sajos in het dorp Inari",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki, Inari",
        "kappaleet": [
         "Koop uw sieraad hier als u de maker ervan wilt ontmoeten. Sami Laiti maakt de sieraden stuk voor stuk of in kleine series en controleert ze allemaal persoonlijk. Laiti noemt het eigen werk duodji, maar op de website staat niets over het keurmerk. Aan het stempel ziet u dat het sieraad uit deze werkplaats komt."
        ],
        "kortti": {
         "myy": "Zilveren broches, ringen en andere duodji",
         "tekee": "Gemaakt door de zilversmid zelf",
         "matka": "In het dorp Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop, Inari",
        "kappaleet": [
         "In de museumwinkel is duodji één afdeling naast andere. De winkel past bij u als u eerst de tentoonstelling wilt zien en daarna pas wilt kiezen. Vraag bij elk stuk wie het heeft gemaakt, want er liggen ook cadeaus van kleine ondernemers."
        ],
        "kortti": {
         "myy": "Sámi-ambacht, textiel, lekkers en boeken",
         "tekee": "Werk van ambachtslieden en eigen producten",
         "matka": "In Siida, in het dorp Inari",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Rovaniemi",
        "kappaleet": [
         "Komt u op uw reis niet tot in Inari, dan zijn de tassen van rendierleer van Wigel een goede keuze in Rovaniemi. Ze dragen het keurmerk Sámi Made, en de makers zijn Jaana en Taija Aikio."
        ],
        "kortti": {
         "myy": "Tassen en portemonnees van rendierleer",
         "tekee": "Wigel maakt zijn leerwerk zelf",
         "matka": "In het centrum van Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "De nationale dag van de Sámi is op 6 februari, en over het programma is er [een apart artikel](https://laplandvibes.com/nl/blog/sami-national-day-6-february/).",
     "ankkuri": "een apart artikel",
     "osoite": "https://laplandvibes.com/nl/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Hoe herken ik Sámi-ambacht?",
      "vastaus": "Zoek naar het keurmerk Sámi Duodji of vraag naar de naam en de woonplaats van de maker. Alleen een kleurig lint of een stuk rendiergewei maakt van een voorwerp nog geen Sámi-ambacht."
     },
     {
      "id": "k2",
      "kysymys": "Mag ik een Sámi-sieraad dragen als ik geen Sámi ben?",
      "vastaus": "Een gezamenlijk afgesproken richtlijn is er niet, vertelt zilversmid Sami Laiti. Een risku is wel een sterk symbool, en het is goed om dat te weten als u er een draagt. Oorbellen hebben niet dezelfde betekenis."
     },
     {
      "id": "k3",
      "kysymys": "Waar kan ik Sámi-sieraden kopen?",
      "vastaus": "Bij de zilversmid van Samekki en bij Duodji Shop, allebei in Inari. Siida Shop heeft sieraden van meerdere makers."
     }
    ]
   },
   "sv": {
    "title": "Samiskt hantverk (duodji), märken och butiker",
    "kuvaus": "Vad märkena Sámi Duodji och Sámi Made betyder, vad du ska fråga säljaren och var i Lappland du köper samiska smycken och annat hantverk gjort av samer.",
    "h1": "Samiskt hantverk och samiska smycken i Lappland",
    "johdanto": "Duodji är ett föremål som en same har gjort för hand, i en form som har slipats av generationers användning. Här får du veta vad de två märkena lovar, vad det betyder när märket saknas och i vilka butiker det är känt vem som har gjort föremålet. Smyckena är med eftersom det är lättast att ta fel just där.",
    "osiot": [
     {
      "id": "merkit",
      "h2": "Två märken, två olika löften",
      "kappaleet": [
       "Sámi Duodji visar att föremålet är gjort av en samisk hantverkare och följer traditionella material, tekniker och former. Sámi Made visar att tillverkaren är same eller ett samiskägt företag. Det märket kan även andra produkter än hantverk få, till och med digitala. Båda märkena ägs av det samiska folket och förvaltas av Samerådet. I Finland är det Sámi Duodji ry i Enare som sköter frågor om märket Sámi Duodji."
      ]
     },
     {
      "id": "ilman",
      "h2": "Om märket saknas",
      "kappaleet": [
       "Att märket saknas bevisar ingenting i sig. Duodji Shop uppger att föremål som bara är gjorda som souvenirer inte märks, och alla samiska hantverkare nämner inte märket på sin webbplats. Då hjälper tre frågor. Vem har gjort det här, var är det gjort och av vilket material? Svarar säljaren med ett namn har du redan kommit långt. Är svaret svävande, köp föremålet för att du tycker om det och inte som samiskt hantverk."
      ]
     },
     {
      "id": "korut",
      "h2": "Smycken och risku",
      "kappaleet": [
       "En risku är en silverbrosch och en del av den samiska dräkten. Silversmeden Sami Laiti i Enare skriver att många samer bär enbart en risku som ett tecken på sin identitet, så andra kan uppfatta också bäraren som same. Örhängen har inte samma tyngd. Det finns enligt Laiti ingen gemensamt överenskommen riktlinje för vad andra kan bära. Köper du av en samisk hantverkare bidrar du ändå till den personens försörjning. I Lappland säljs också vackra smycken som inte är samiskt hantverk. Inarin Hopea säger till exempel att de gör Lapplandssmycken, och det är en annan sak."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Här kan du köpa",
      "paikat": [
       {
        "id": "duodji-shop",
        "h3": "Duodji Shop, Enare",
        "kappaleet": [
         "Det här är det säkraste stället att börja på, för butiken uppger att den bara säljer produkter tillverkade av samer. Bakom den står samma förening som sköter märket Sámi Duodji i Finland. Butiken ligger i Sajos i byn Enare och skickar beställningar till många länder."
        ],
        "kortti": {
         "myy": "Samiskt hantverk, smycken, böcker och musik",
         "tekee": "Säljer arbeten av samiska hantverkare",
         "matka": "I huset Sajos i byn Enare",
         "linkki": "https://duodjishop.fi",
         "aukiolo_linkki": "https://duodjishop.fi/yhteystiedot/"
        },
        "kuva": "kuvat/kortti-duodji-shop.jpg"
       },
       {
        "id": "samekki",
        "h3": "Samekki, Enare",
        "kappaleet": [
         "Köp ditt smycke här om du vill träffa den som har gjort det. Sami Laiti gör smyckena ett och ett eller i små serier och kontrollerar varje smycke personligen. Laiti kallar sitt arbete duodji, men på webbplatsen nämns inte märket. På stämpeln ser du att smycket kommer från just den här verkstaden."
        ],
        "kortti": {
         "myy": "Silverbroscher, ringar och annan duodji",
         "tekee": "Silversmeden tillverkar själv",
         "matka": "I byn Enare",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "siida-shop",
        "h3": "Siida Shop, Enare",
        "kappaleet": [
         "I museibutiken är duodji en avdelning bland andra. Den passar dig som vill se utställningen först och välja sedan. Fråga vem som har gjort just det föremål du gillar, för i sortimentet finns också presentartiklar från småföretagare."
        ],
        "kortti": {
         "myy": "Samiskt hantverk, textilier, godsaker och böcker",
         "tekee": "Hantverkares arbeten och egna produkter",
         "matka": "I Siida i byn Enare",
         "linkki": "https://siida.fi/vierailijalle/siida-shop/",
         "aukiolo_linkki": "https://siida.fi/vierailijalle/"
        },
        "kuva": "kuvat/kortti-siida-shop.jpg"
       },
       {
        "id": "arctic-design-shop",
        "h3": "Arctic Design Shop, Rovaniemi",
        "kappaleet": [
         "Om din resa inte når ända till Enare är Wigels renlädersväskor ett bra alternativ i Rovaniemi. De har märket Sámi Made, och de tillverkas av Jaana och Taija Aikio."
        ],
        "kortti": {
         "myy": "Väskor och plånböcker av renläder",
         "tekee": "Wigel tillverkar sina egna lädervaror",
         "matka": "I centrala Rovaniemi",
         "linkki": "https://www.wigel.fi",
         "aukiolo_linkki": "https://www.wigel.fi"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Samernas nationaldag firas den 6 februari, och [en egen artikel berättar om programmet](https://laplandvibes.com/sv/blog/sami-national-day-6-february/).",
     "ankkuri": "en egen artikel berättar om programmet",
     "osoite": "https://laplandvibes.com/sv/blog/sami-national-day-6-february/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Hur känner jag igen samiskt hantverk?",
      "vastaus": "Leta efter märket Sámi Duodji eller fråga efter hantverkarens namn och hemort. Ett färgglatt band eller en bit renhorn räcker inte för att göra ett föremål till samiskt hantverk."
     },
     {
      "id": "k2",
      "kysymys": "Får den som inte är same bära samiska smycken?",
      "vastaus": "Det finns ingen gemensamt överenskommen riktlinje, säger silversmeden Sami Laiti. En risku är ändå en stark symbol, och det är bra att veta när man bär den. Örhängen har inte samma betydelse."
     },
     {
      "id": "k3",
      "kysymys": "Var kan man köpa samiska smycken?",
      "vastaus": "Av silversmeden på Samekki och i Duodji Shop, båda i Enare. Siida Shop har smycken av flera hantverkare."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/saamenkasityo.jpg",
   "mob": "/images/store/saamenkasityo-390.jpg",
   "alt": {
    "en": "Ságat bags by Seija Ranttila at the Siida Shop in Inari.",
    "fi": "Seija Ranttilan Ságat-laukkuja Siida Shopissa Inarissa.",
    "de": "Ságat-Taschen von Seija Ranttila im Siida Shop in Inari.",
    "ja": "イナリのSiida Shopに並ぶ、Seija RanttilaさんのSágatバッグ。",
    "es": "Bolsos Ságat de Seija Ranttila en Siida Shop, en Inari.",
    "pt-BR": "Bolsas Ságat, de Seija Ranttila, na Siida Shop, em Inari.",
    "zh-CN": "伊纳里 Siida Shop 里，Seija Ranttila 的 Ságat 包。",
    "ko": "이나리의 Siida Shop에 있는 Seija Ranttila의 Ságat 가방.",
    "fr": "Des sacs Ságat de Seija Ranttila au Siida Shop, à Inari.",
    "it": "Borse Ságat di Seija Ranttila al Siida Shop di Inari.",
    "nl": "Ságat-tassen van Seija Ranttila in Siida Shop in Inari.",
    "sv": "Ságat-väskor av Seija Ranttila i Siida Shop i Enare."
   },
   "caption": {
    "en": "Ságat bags by Seija Ranttila at the Siida Shop in Inari.",
    "fi": "Seija Ranttilan Ságat-laukkuja Siida Shopissa Inarissa.",
    "de": "Ságat-Taschen von Seija Ranttila im Siida Shop in Inari.",
    "ja": "イナリのSiida Shopに並ぶ、Seija RanttilaさんのSágatバッグ。",
    "es": "Bolsos Ságat de Seija Ranttila en Siida Shop, en Inari.",
    "pt-BR": "Bolsas Ságat, de Seija Ranttila, na Siida Shop, em Inari.",
    "zh-CN": "伊纳里 Siida Shop 里，Seija Ranttila 的 Ságat 包。",
    "ko": "이나리의 Siida Shop에 있는 Seija Ranttila의 Ságat 가방.",
    "fr": "Des sacs Ságat de Seija Ranttila au Siida Shop, à Inari.",
    "it": "Borse Ságat di Seija Ranttila al Siida Shop di Inari.",
    "nl": "Ságat-tassen van Seija Ranttila in Siida Shop in Inari.",
    "sv": "Ságat-väskor av Seija Ranttila i Siida Shop i Enare."
   },
   "tekija": "LaplandVibes",
   "lisenssi": "oma kuva",
   "lisenssin_osoite": null,
   "lahde": null
  },
  "inline": [],
  "cardImgs": {
   "kortti-duodji-shop.jpg": {
    "src": "/images/kortit/kortti-duodji-shop-1000.webp",
    "alt": {
     "en": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "fi": "Sajoksen opaste Inarissa. Duodji Shop on samassa talossa.",
     "de": "Die Hinweistafel am Sajos in Inari. Der Duodji Shop ist im selben Gebäude.",
     "ja": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "es": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "pt-BR": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "zh-CN": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "ko": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "fr": "Le panneau du Sajos, à Inari. Le Duodji Shop se trouve dans le même bâtiment.",
     "it": "Il pannello informativo del Sajos a Inari. Il Duodji Shop è nello stesso edificio.",
     "nl": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "sv": "The sign at Sajos in Inari. Duodji Shop is in the same building."
    },
    "caption": {
     "en": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "fi": "Sajoksen opaste Inarissa. Duodji Shop on samassa talossa.",
     "de": "Die Hinweistafel am Sajos in Inari. Der Duodji Shop ist im selben Gebäude.",
     "ja": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "es": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "pt-BR": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "zh-CN": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "ko": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "fr": "Le panneau du Sajos, à Inari. Le Duodji Shop se trouve dans le même bâtiment.",
     "it": "Il pannello informativo del Sajos a Inari. Il Duodji Shop è nello stesso edificio.",
     "nl": "The sign at Sajos in Inari. Duodji Shop is in the same building.",
     "sv": "The sign at Sajos in Inari. Duodji Shop is in the same building."
    },
    "tekija": "Kimberli Mäkäräinen",
    "lisenssi": "CC BY-SA 4.0",
    "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/4.0/",
    "lahde": "https://commons.wikimedia.org/wiki/File:Sajos_sign_OCT2022_IMG_4712a.jpg"
   },
   "kortti-siida-shop.jpg": {
    "src": "/images/kortit/kortti-siida-shop-1000.webp",
    "alt": {
     "en": "Shelves at the Siida Shop in Inari.",
     "fi": "Siida Shopin hyllyt Inarissa.",
     "de": "Regale im Siida Shop in Inari.",
     "ja": "Shelves at the Siida Shop in Inari.",
     "es": "Shelves at the Siida Shop in Inari.",
     "pt-BR": "Shelves at the Siida Shop in Inari.",
     "zh-CN": "Shelves at the Siida Shop in Inari.",
     "ko": "Shelves at the Siida Shop in Inari.",
     "fr": "Les rayons du Siida Shop à Inari.",
     "it": "Gli scaffali del Siida Shop a Inari.",
     "nl": "Shelves at the Siida Shop in Inari.",
     "sv": "Shelves at the Siida Shop in Inari."
    },
    "caption": {
     "en": "Shelves at the Siida Shop in Inari.",
     "fi": "Siida Shopin hyllyt Inarissa.",
     "de": "Regale im Siida Shop in Inari.",
     "ja": "Shelves at the Siida Shop in Inari.",
     "es": "Shelves at the Siida Shop in Inari.",
     "pt-BR": "Shelves at the Siida Shop in Inari.",
     "zh-CN": "Shelves at the Siida Shop in Inari.",
     "ko": "Shelves at the Siida Shop in Inari.",
     "fr": "Les rayons du Siida Shop à Inari.",
     "it": "Gli scaffali del Siida Shop a Inari.",
     "nl": "Shelves at the Siida Shop in Inari.",
     "sv": "Shelves at the Siida Shop in Inari."
    },
    "tekija": "LaplandVibes",
    "lisenssi": "oma kuva 12.10.2026",
    "lisenssin_osoite": null,
    "lahde": null
   }
  }
 },
 "puukko": {
  "key": "puukko",
  "slug": "puukko",
  "path": "/puukko/",
  "langs": {
   "en": {
    "title": "Puukko knives from Lapland and where to buy one",
    "kuvaus": "How a puukko differs from a leuku, where the name on the blade is free, three knife makers in Lapland and how to pack a knife when you fly.",
    "h1": "Buying a puukko knife in Lapland",
    "johdanto": "A good puukko is a gift that will still be in use ten years from now. We explain when you need a puukko and when a leuku, where engraving is free and how a knife travels home. For sellers, we picked three knife makers from Lapland.",
    "osiot": [
     {
      "id": "ero",
      "h2": "Puukko or leuku",
      "kappaleet": [
       "A puukko is for carving. It is small, thin and precise, equally good for shaving kindling and for whittling a stick to grill a sausage on. The leuku is the big knife of Lapland’s reindeer herders and works more like a hatchet, for clearing branches and cutting up meat. Its edge is ground at a steeper angle, so it is poor at fine carving. That is why herders traditionally carried both. The small souvenir leuku falls in between, too light for chopping and too broad for carving. If you are buying one knife and do not live in the woods, choose a puukko."
      ]
     },
     {
      "id": "valinta",
      "h2": "Hold it before you choose",
      "kappaleet": [
       "Grip the handle as if you were about to work. All your fingers should fit on it. Pull the knife from its sheath and push it back, because it should sit there firmly. The silversmith at Samekki says a Sámi knife is made to click into its sheath, since losing it in the wild would be a real loss. In Lapland you will see handles of curly birch and reindeer antler, and no two pieces look the same."
      ]
     },
     {
      "id": "tekijat",
      "h2": "Three makers in Lapland",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Come here if you want to see where your knife is made. Puukko and pocket knives are made in the shop’s own workshop, which you can visit on working days. A pocket knife is the easiest gift, because it fits in a pocket. The engraved master knives cost around 700 euros in the online shop and are meant for collectors more than for anglers."
        ],
        "kortti": {
         "myy": "Knives, kuksa cups and reindeer antler jewellery",
         "tekee": "Made in its own workshop",
         "matka": "Close to Rovaniemi city centre",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Kolari, Äkäslompolo and Levi",
        "kappaleet": [
         "A working knife at a reasonable price is what Wood Jewel does best. The company says it designs its knives for use first, and it makes about 50,000 of them a year. A name on the blade costs nothing extra. The workshop is in Kolari, but the shops in [Levi](/levi/) and [Äkäslompolo](/yllas/) are closer for most visitors."
        ],
        "kortti": {
         "myy": "Knives, kuksa cups and antler items",
         "tekee": "Made in its own workshop in Kolari",
         "matka": "On the pedestrian street in central Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini, Rovaniemi and the Arctic Circle",
        "kappaleet": [
         "Marttiini has puukko knives, leuku knives, filleting knives and sharpeners under one roof. The shops also sell factory seconds, so ask to see them and judge the flaw for yourself. Engraving is included in the price at all the brand’s own shops."
        ],
        "kortti": {
         "myy": "Puukko, leuku and kitchen knives",
         "tekee": "Its own knife brand, no workshop in the shop",
         "matka": "Rovaniemi city centre and Santa Claus Village",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "On a plane, a knife goes in the hold",
      "kappaleet": [
       "Finavia, which runs Finland’s airports, tells passengers to pack all knives in checked baggage. If you fly with hand luggage only, you cannot take a puukko with you. Ask the shop to post it instead. All three makers ship outside Finland, though the countries and charges vary. Check your own country’s rules on carrying a knife before you put it in your pocket at home."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "You can compare Marttiini models before your trip on [Lapland Gifts](https://laplandgifts.com/brand/marttiini/).",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "What is a puukko knife for?",
      "vastaus": "Carving wood, preparing food outdoors, cleaning fish and any small job that needs a short, sharp blade."
     },
     {
      "id": "k2",
      "kysymys": "What is the difference between a puukko and a leuku?",
      "vastaus": "Size and purpose. A puukko is a small carving knife. A leuku is large and broad, used for chopping branches and cutting up meat."
     },
     {
      "id": "k3",
      "kysymys": "Can I take a puukko on a plane?",
      "vastaus": "Not in the cabin. Pack it in checked baggage, in its sheath."
     },
     {
      "id": "k4",
      "kysymys": "Where can I get a puukko with my name on it?",
      "vastaus": "Wood Jewel and Marttiini both engrave the blade for free when you buy. Allow a little extra time if the shop is busy."
     }
    ]
   },
   "fi": {
    "title": "Lapin puukko, mistä ostaa ja miten valita",
    "kuvaus": "Puukon ja leukun ero, ilmainen nimikaiverrus, kolme Lapin puukontekijää ja se, minne puukko pakataan lentokoneessa.",
    "h1": "Lapin puukko tuliaisena ja työkaluna",
    "johdanto": "Hyvä puukko on lahja, jota käytetään vielä kymmenen vuoden päästä. Kerromme, milloin tarvitset puukon ja milloin leukun, missä nimi tulee terään ilmaiseksi ja miten veitsi matkustaa kotiin. Myyjiksi valitsimme kolme lappilaista veitsimerkkiä.",
    "osiot": [
     {
      "id": "ero",
      "h2": "Puukko vai leuku",
      "kappaleet": [
       "Puukolla vuollaan. Se on pieni, ohutteräinen ja tarkka, ja sillä syntyvät niin kiehiset kuin makkaratikku. Leuku on Lapin poromiesten iso veitsi, jota käytetään enemmän vesurin tapaan, eli sillä karsitaan oksia ja paloitellaan lihaa. Sen terän kulma on jyrkempi, joten hienoon vuolemiseen se sopii huonosti. Poromiehen vyöllä onkin perinteisesti ollut molemmat. Pienikokoinen matkamuistoleuku jää välimuodoksi, koska se on liian kevyt hakkaamiseen ja liian leveä vuolemiseen. Jos ostat yhden veitsen etkä asu metsässä, ota puukko."
      ]
     },
     {
      "id": "valinta",
      "h2": "Kokeile kädessä ennen kuin valitset",
      "kappaleet": [
       "Purista kahvaa niin kuin aikoisit tehdä töitä. Sormien pitää mahtua sille kokonaan. Vedä puukko tupesta ja työnnä takaisin, sillä sen pitää istua tupessa napakasti. Samekin hopeaseppä kertoo, että saamelainen puukko tehdään napsahtamaan tuppeensa, koska hukattu puukko olisi erämaassa iso vahinko. Kahvoissa näkee Lapissa visakoivua ja poronsarvea, ja jokainen pala on eri näköinen."
      ]
     },
     {
      "id": "tekijat",
      "h2": "Kolme tekijää Lapissa",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Kun haluat nähdä, missä veitsesi syntyy, mene tänne. Puukot ja linkkuveitset tehdään omassa pajassa, jossa voi käydä arkisin. Linkkuveitsi on helpoin lahja, sillä se mahtuu taskuun. Kaiverretut mestaripuukot maksavat verkkokaupassa noin 700 euroa ja ovat enemmän keräilijän kuin kalamiehen hankinta."
        ],
        "kortti": {
         "myy": "Puukkoja, kuksia ja poronsarvikoruja",
         "tekee": "Tekee itse omassa pajassa",
         "matka": "Rovaniemen keskustan tuntumassa",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Kolari, Äkäslompolo ja Levi",
        "kappaleet": [
         "Käyttöpuukko kohtuuhintaan on Wood Jewelin vahvuus. Yritys sanoo suunnittelevansa puukkonsa ensisijaisesti käyttöön, ja päätuotetta tehdään noin 50 000 kappaletta vuodessa. Nimen saa terään ilman lisämaksua. Käsityön lähteelle pääsee Kolarissa, mutta [Levin](/fi/levi/) ja [Äkäslompolon](/fi/yllas/) myymälät ovat useimmille lähempänä."
        ],
        "kortti": {
         "myy": "Puukkoja, kuksia ja poronsarvitöitä",
         "tekee": "Tekee itse Kolarin verstaalla",
         "matka": "Levin keskustan kävelykadulla",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini, Rovaniemi ja Napapiiri",
        "kappaleet": [
         "Marttiinilta löytyvät saman katon alta puukot, leukut, fileointiveitset ja teroittimet. Myymälöissä on myös kakkoslaatua, joten pyydä se nähtäväksi ja arvioi vika itse. Kaiverrus kuuluu hintaan kaikissa merkin omissa kaupoissa."
        ],
        "kortti": {
         "myy": "Puukkoja, leukuja ja keittiöveitsiä",
         "tekee": "Oma veitsimerkki, ei pajaa myymälässä",
         "matka": "Rovaniemen keskustassa ja Joulupukin Pajakylässä",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "Lentokoneessa puukko kuuluu ruumaan",
      "kappaleet": [
       "Finavia neuvoo pakkaamaan kaikki veitset ruumaan menevään laukkuun. Pelkällä käsimatkatavaralla lentävä ei siis saa puukkoa mukaansa. Pyydä silloin liikettä lähettämään se. Kaikki kolme tekijää postittavat tilauksia Suomen ulkopuolelle, mutta maat ja maksut vaihtelevat. Tarkista vielä oman maasi säännöt veitsen kantamisesta ennen kuin otat sen taskuun kotona."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Marttiinin malleja voi vertailla rauhassa myös [laplandgiftsissä](https://laplandgifts.com/fi/brand/marttiini/) ennen matkaa.",
     "ankkuri": "laplandgiftsissä",
     "osoite": "https://laplandgifts.com/fi/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Mihin puukkoa käytetään?",
      "vastaus": "Vuolemiseen, retkiruoan laittoon, kalan perkaamiseen ja kaikkeen pieneen, missä tarvitaan terävä ja lyhyt terä."
     },
     {
      "id": "k2",
      "kysymys": "Mitä eroa on puukolla ja leukulla?",
      "vastaus": "Koko ja työ. Puukko on pieni vuolemisveitsi. Leuku on iso ja leveä, ja sillä hakataan oksia ja paloitellaan lihaa."
     },
     {
      "id": "k3",
      "kysymys": "Saako puukon ottaa lentokoneeseen?",
      "vastaus": "Matkustamoon ei. Pakkaa se ruumaan menevään laukkuun tuppi päällä."
     },
     {
      "id": "k4",
      "kysymys": "Mistä saa puukon omalla nimellä?",
      "vastaus": "Wood Jewel ja Marttiini kaivertavat nimen terään ostajalle ilmaiseksi. Varaa siihen hetki aikaa, jos kaupassa on ruuhkaa."
     }
    ]
   },
   "de": {
    "title": "Puukko aus Lappland, Messer auswählen und kaufen",
    "kuvaus": "Worin sich Puukko und Leuku unterscheiden, wo der Name auf der Klinge nichts kostet, drei Messerhersteller in Lappland und wie das Messer in den Flieger kommt.",
    "h1": "Ein Puukko in Lappland kaufen",
    "johdanto": "Ein gutes Puukko ist ein Geschenk, das auch in zehn Jahren noch benutzt wird. Wir erklären, wann Sie ein Puukko brauchen und wann ein Leuku, wo die Gravur kostenlos ist und wie das Messer nach Hause reist. Dazu haben wir drei Messerhersteller aus Lappland ausgesucht.",
    "osiot": [
     {
      "id": "ero",
      "h2": "Puukko oder Leuku",
      "kappaleet": [
       "Mit einem Puukko schnitzt man. Es ist klein, dünn und genau und eignet sich für Kienspäne ebenso wie für den Stock, auf dem die Wurst gegrillt wird. Das Leuku ist das große Messer der Rentierhalter in Lappland und arbeitet eher wie ein Beil, beim Entasten und beim Zerlegen von Fleisch. Seine Schneide ist steiler geschliffen, für feine Schnitzarbeit taugt es deshalb wenig. Darum hatten Rentierhalter traditionell beide dabei. Das kleine Souvenir-Leuku liegt dazwischen, zu leicht zum Hacken und zu breit zum Schnitzen. Wenn Sie ein einziges Messer kaufen und nicht im Wald leben, nehmen Sie ein Puukko."
      ]
     },
     {
      "id": "valinta",
      "h2": "Nehmen Sie es in die Hand, bevor Sie wählen",
      "kappaleet": [
       "Greifen Sie das Messer so, als wollten Sie damit arbeiten. Alle Finger sollen auf den Griff passen. Ziehen Sie es aus der Scheide und stecken Sie es zurück, denn es muss fest sitzen. In der Silberwerkstatt Samekki heißt es, ein samisches Messer müsse beim Einstecken klicken, weil es in der Wildnis ein echter Verlust wäre. In Lappland sehen Sie Griffe aus Maserbirke und Rentiergeweih, und keine zwei Stücke sehen gleich aus."
      ]
     },
     {
      "id": "tekijat",
      "h2": "Drei Hersteller in Lappland",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Kommen Sie hierher, wenn Sie sehen möchten, wo Ihr Messer entsteht. Puukkos und Taschenmesser werden in der eigenen Werkstatt gefertigt, die Sie an Werktagen besuchen können. Ein Taschenmesser ist das einfachste Geschenk, denn es passt in jede Hosentasche. Die gravierten Meistermesser kosten im Onlineshop rund 700 Euro und sind eher etwas für Sammler als für Angler."
        ],
        "kortti": {
         "myy": "Messer, Kuksas und Schmuck aus Rentiergeweih",
         "tekee": "Fertigt in der eigenen Werkstatt",
         "matka": "Nah am Zentrum von Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Kolari, Äkäslompolo und Levi",
        "kappaleet": [
         "Ein Gebrauchsmesser zu einem vernünftigen Preis ist die Stärke von Wood Jewel. Nach eigenen Angaben entwirft das Unternehmen seine Messer zuerst für den Gebrauch, und es fertigt rund 50.000 Stück im Jahr. Der Name auf der Klinge kostet nichts extra. Die Werkstatt steht in Kolari, für die meisten Reisenden sind aber die Läden in [Levi](/de/levi/) und [Äkäslompolo](/de/yllas/) näher."
        ],
        "kortti": {
         "myy": "Messer, Kuksas und Geweihprodukte",
         "tekee": "Fertigt in der eigenen Werkstatt in Kolari",
         "matka": "In der Fußgängerzone im Zentrum von Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini, Rovaniemi und Polarkreis",
        "kappaleet": [
         "Marttiini hat Puukkos, Leukus, Filetiermesser und Schärfer unter einem Dach. In den Läden gibt es auch zweite Wahl, lassen Sie sich diese also zeigen und beurteilen Sie den Fehler selbst. Die Gravur ist in allen eigenen Läden der Marke im Preis enthalten."
        ],
        "kortti": {
         "myy": "Puukkos, Leukus und Küchenmesser",
         "tekee": "Eigene Messermarke, keine Werkstatt im Laden",
         "matka": "Zentrum von Rovaniemi und Weihnachtsmanndorf",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "Im Flugzeug gehört das Messer in den Frachtraum",
      "kappaleet": [
       "Finavia, der Betreiber der finnischen Flughäfen, schreibt vor, alle Messer ins aufgegebene Gepäck zu packen. Wenn Sie nur mit Handgepäck fliegen, können Sie ein Puukko nicht mitnehmen. Bitten Sie den Laden dann, es per Post zu schicken. Alle drei Hersteller versenden auch außerhalb Finnlands, Länder und Kosten sind aber verschieden. Prüfen Sie, was in Ihrem Land für das Tragen von Messern gilt, bevor Sie es zu Hause einstecken."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Modelle von Marttiini können Sie schon vor der Reise bei [Lapland Gifts](https://laplandgifts.com/de/brand/marttiini/) vergleichen.",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/de/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Wofür benutzt man ein Puukko?",
      "vastaus": "Zum Schnitzen, zum Kochen im Freien, zum Ausnehmen von Fisch und für alle kleinen Arbeiten, die eine kurze, scharfe Klinge brauchen."
     },
     {
      "id": "k2",
      "kysymys": "Was ist der Unterschied zwischen Puukko und Leuku?",
      "vastaus": "Größe und Zweck. Das Puukko ist ein kleines Schnitzmesser. Das Leuku ist groß und breit, man hackt damit Äste und zerlegt Fleisch."
     },
     {
      "id": "k3",
      "kysymys": "Darf ich ein Puukko ins Flugzeug mitnehmen?",
      "vastaus": "Nicht in die Kabine. Packen Sie es in der Scheide ins aufgegebene Gepäck."
     },
     {
      "id": "k4",
      "kysymys": "Wo bekomme ich ein Puukko mit meinem Namen?",
      "vastaus": "Wood Jewel und Marttiini gravieren die Klinge beim Kauf kostenlos. Planen Sie etwas mehr Zeit ein, wenn im Laden viel los ist."
     }
    ]
   },
   "ja": {
    "title": "ラップランドのプーッコナイフ、買える店と選び方",
    "kuvaus": "プーッコとレウクの違い、刃への無料の名入れ、ラップランドのナイフの作り手3社、そして飛行機に乗るときにプーッコをどこへ入れるかを説明します。",
    "h1": "ラップランドのプーッコ、お土産にも道具にも",
    "johdanto": "よいプーッコ（puukko、木を削るフィンランドの小さなナイフ）は、10年後もまだ使われている贈り物です。プーッコとレウク（leuku、大きくて幅の広いナイフ）はそれぞれどんなときに必要か、無料で名前を彫ってもらえるのはどこか、ナイフをどうやって持ち帰るかを説明します。買う店としては、ラップランドのナイフブランドを3つ選びました。",
    "osiot": [
     {
      "id": "ero",
      "h2": "プーッコかレウクか",
      "kappaleet": [
       "プーッコは木を削るためのナイフです。小さくて刃が薄く、細かい作業ができるので、焚きつけ用のフェザースティックも、ソーセージを焼く串も作れます。レウクはラップランドのトナカイ飼育者が使う大型のナイフで、どちらかといえば鉈に近い道具です。枝を払い、肉を切り分けるのに使います。刃の角度が大きいため、繊細な削り作業には向きません。だからトナカイ飼育者は昔から、両方を腰に下げてきました。小ぶりなお土産用のレウクは、どちらつかずです。叩き切るには軽すぎ、削るには幅が広すぎます。1本だけ買うなら、森に住んでいるのでもないかぎり、プーッコを選びましょう。"
      ]
     },
     {
      "id": "valinta",
      "h2": "選ぶ前に握ってみる",
      "kappaleet": [
       "これから作業をするつもりで、柄を握ってみてください。指がすべて収まる長さが必要です。次に鞘から抜いて、また戻してみます。鞘にしっかりと収まるものを選びましょう。Samekkiの銀細工師によると、サーミのナイフは鞘にカチッとはまるように作るそうです。荒野でなくしてしまったら、大きな痛手になるからです。ラップランドでは、カーリーバーチ（縮れ杢の白樺）やトナカイの角の柄を見かけます。同じ表情のものは二つとありません。"
      ]
     },
     {
      "id": "tekijat",
      "h2": "ラップランドの3つの作り手",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts、ロヴァニエミ",
        "kappaleet": [
         "自分のナイフが生まれる場所を見たいなら、ここへ行きましょう。プーッコと折りたたみナイフは自社の工房で作られていて、平日は見学できます。折りたたみナイフはポケットに入るので、いちばん気軽に贈れます。彫刻を施したマスターナイフはオンラインショップで約700ユーロで、釣り人よりもコレクター向けの品です。"
        ],
        "kortti": {
         "myy": "ナイフ、ククサ、トナカイの角のジュエリー",
         "tekee": "自社工房で制作",
         "matka": "ロヴァニエミ中心部の近く",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel、コラリ、アカスロンポロ、レヴィ",
        "kappaleet": [
         "手頃な価格の実用的なプーッコが、Wood Jewelの強みです。会社によると、何よりもまず使うためのプーッコとして設計しているそうで、主力商品は年間約5万本作られています。刃の名入れに追加料金はかかりません。工房はコラリにありますが、多くの方には[レヴィ](/ja/levi/)や[アカスロンポロ](/ja/yllas/)の店のほうが近いでしょう。"
        ],
        "kortti": {
         "myy": "ナイフ、ククサ、トナカイの角細工",
         "tekee": "コラリの自社工房で制作",
         "matka": "レヴィ中心部の歩行者専用通り",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini、ロヴァニエミと北極圏",
        "kappaleet": [
         "Marttiiniには、プーッコ、レウク、フィレナイフ、シャープナーが一つの店にそろっています。B級品も扱っているので、見せてもらい、傷の程度を自分の目で確かめましょう。ブランドの直営店なら、どこでも名入れの彫刻が価格に含まれています。"
        ],
        "kortti": {
         "myy": "プーッコ、レウク、キッチンナイフ",
         "tekee": "自社のナイフブランド、店内に工房なし",
         "matka": "ロヴァニエミ中心部とサンタクロース村",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "飛行機では、プーッコは預け荷物へ",
      "kappaleet": [
       "フィンランドの空港を運営するFinaviaは、ナイフはすべて預け入れ荷物に入れるよう案内しています。機内持ち込みの手荷物だけで搭乗する方は、プーッコを持って帰ることができません。その場合は、お店に発送を頼みましょう。3つの作り手はどこもフィンランド国外へ発送していますが、対象の国と送料はそれぞれ異なります。帰国してからプーッコをポケットに入れて持ち歩く前に、自国の刃物の携帯に関する規則を必ず確認してください。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "旅の前に[Lapland Gifts](https://laplandgifts.com/ja/brand/marttiini/)で、Marttiiniのモデルをゆっくり見比べることもできます。",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/ja/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "プーッコは何に使いますか？",
      "vastaus": "木を削る、野外で料理をする、魚をさばくなど、短くてよく切れる刃が必要な細かい作業全般に使います。"
     },
     {
      "id": "k2",
      "kysymys": "プーッコとレウクの違いは何ですか？",
      "vastaus": "大きさと用途です。プーッコは木を削る小さなナイフです。レウクは大きくて幅が広く、枝を叩き切ったり肉を切り分けたりするのに使います。"
     },
     {
      "id": "k3",
      "kysymys": "プーッコは飛行機に持ち込めますか？",
      "vastaus": "客室には持ち込めません。鞘に収めて、預け入れ荷物に入れてください。"
     },
     {
      "id": "k4",
      "kysymys": "名前入りのプーッコはどこで買えますか？",
      "vastaus": "Wood JewelとMarttiiniでは、購入すると無料で刃に名前を彫ってもらえます。お店が混んでいるときは、少し時間に余裕を見ておきましょう。"
     }
    ]
   },
   "es": {
    "title": "Puukko de Laponia, el cuchillo finlandés y dónde comprarlo",
    "kuvaus": "En qué se diferencian el puukko y el leuku, dónde graban gratis el nombre, tres fabricantes de Laponia y en qué maleta va el cuchillo al viajar en avión.",
    "h1": "Puukko de Laponia, para regalar y para usar",
    "johdanto": "Un buen puukko, el cuchillo finlandés, es un regalo que se seguirá usando dentro de diez años. Le contamos cuándo necesita un puukko y cuándo un leuku, más grande y más ancho, dónde le graban gratis el nombre en la hoja y cómo viaja el cuchillo a casa. Para comprar hemos elegido tres marcas de cuchillos de Laponia.",
    "osiot": [
     {
      "id": "ero",
      "h2": "Puukko o leuku",
      "kappaleet": [
       "El puukko sirve para tallar. Es pequeño, preciso y de hoja fina, y con él se hacen tanto las virutas para encender el fuego como el palo para asar una salchicha. El leuku es el cuchillo grande de los criadores de renos de Laponia y se usa más bien como una hachuela, es decir, para cortar ramas y trocear carne. El ángulo de su filo es mayor, por lo que se presta mal a la talla fina. Por eso los criadores de renos han llevado tradicionalmente los dos al cinto. El leuku pequeño de recuerdo se queda a medio camino, porque es demasiado ligero para dar golpes y demasiado ancho para tallar. Si va a comprar un solo cuchillo y no vive en el bosque, elija un puukko."
      ]
     },
     {
      "id": "valinta",
      "h2": "Pruébelo en la mano antes de elegir",
      "kappaleet": [
       "Agarre el mango como si fuera a trabajar. Todos los dedos tienen que caber en él. Saque el puukko de la funda y vuelva a meterlo, porque debe quedar bien sujeto. El platero de Samekki cuenta que el puukko sami se hace para que encaje en la funda con un chasquido, ya que perderlo en plena naturaleza sería una gran pérdida. En Laponia verá mangos de abedul rizado y de asta de reno, y cada pieza tiene un aspecto distinto."
      ]
     },
     {
      "id": "tekijat",
      "h2": "Tres fabricantes de Laponia",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Venga aquí si quiere ver dónde nace su cuchillo. Los puukkos y las navajas se hacen en el taller de la casa, que se puede visitar en días laborables. La navaja es el regalo más fácil, porque cabe en el bolsillo. Los puukkos de maestro con grabados cuestan unos 700 euros en la tienda online y son más una compra para coleccionistas que para pescadores."
        ],
        "kortti": {
         "myy": "Cuchillos, kuksas y joyas de asta de reno",
         "tekee": "Se hace en su propio taller",
         "matka": "Cerca del centro de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Kolari, Äkäslompolo y Levi",
        "kappaleet": [
         "El punto fuerte de Wood Jewel es el puukko de uso a un precio razonable. La empresa dice que diseña sus puukkos ante todo para usarlos, y de su producto principal hace unas 50.000 unidades al año. El nombre en la hoja no tiene coste adicional. El taller está en Kolari, pero a la mayoría le quedan más cerca las tiendas de [Levi](/es/levi/) y [Äkäslompolo](/es/yllas/)."
        ],
        "kortti": {
         "myy": "Cuchillos, kuksas y piezas de asta de reno",
         "tekee": "Se hace en su propio taller de Kolari",
         "matka": "En la calle peatonal del centro de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini, Rovaniemi y el Círculo Polar",
        "kappaleet": [
         "En Marttiini hay bajo un mismo techo puukkos, leukus, cuchillos para filetear y afiladores. Las tiendas tienen también artículos de segunda calidad, así que pida que se los enseñen y valore usted el defecto. El grabado está incluido en el precio en todas las tiendas propias de la marca."
        ],
        "kortti": {
         "myy": "Puukkos, leukus y cuchillos de cocina",
         "tekee": "Marca propia de cuchillos, sin taller en la tienda",
         "matka": "En el centro de Rovaniemi y en el Pueblo de Papá Noel",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "En el avión, el puukko va en la bodega",
      "kappaleet": [
       "Finavia, que gestiona los aeropuertos de Finlandia, indica que todos los cuchillos deben ir en el equipaje facturado. Por tanto, si vuela solo con equipaje de mano, no puede llevarse un puukko. En ese caso, pida a la tienda que se lo envíe. Los tres fabricantes mandan pedidos fuera de Finlandia, pero los países y los gastos varían. Compruebe además las normas de su país sobre llevar cuchillos antes de metérselo en el bolsillo en casa."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Antes del viaje puede comparar con calma los modelos de Marttiini también en [Lapland Gifts](https://laplandgifts.com/es/brand/marttiini/).",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/es/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Para qué sirve un puukko?",
      "vastaus": "Para tallar madera, preparar comida al aire libre, limpiar pescado y cualquier tarea pequeña que pida una hoja corta y afilada."
     },
     {
      "id": "k2",
      "kysymys": "¿En qué se diferencian un puukko y un leuku?",
      "vastaus": "En el tamaño y en el uso. El puukko es un cuchillo pequeño para tallar. El leuku es grande y ancho, y sirve para cortar ramas y trocear carne."
     },
     {
      "id": "k3",
      "kysymys": "¿Se puede llevar un puukko en el avión?",
      "vastaus": "En la cabina, no. Métalo en el equipaje facturado, dentro de su funda."
     },
     {
      "id": "k4",
      "kysymys": "¿Dónde comprar un puukko con mi nombre?",
      "vastaus": "Wood Jewel y Marttiini graban gratis el nombre en la hoja a quien compra. Cuente con un rato de espera si hay mucha gente en la tienda."
     }
    ]
   },
   "pt-BR": {
    "title": "Puukko da Lapônia, onde comprar e como escolher a faca",
    "kuvaus": "A diferença entre puukko e leuku, gravação de nome grátis, três fabricantes da Lapônia e em que mala a faca finlandesa deve ir quando você voa.",
    "h1": "O puukko da Lapônia, presente e ferramenta",
    "johdanto": "Um bom puukko, a faca finlandesa, é um presente que ainda estará em uso daqui a dez anos. Explicamos quando você precisa de um puukko e quando de um leuku, a faca grande e larga, onde gravam o nome na lâmina de graça e como a faca viaja para casa. Entre os vendedores, escolhemos três marcas de facas da Lapônia.",
    "osiot": [
     {
      "id": "ero",
      "h2": "Puukko ou leuku",
      "kappaleet": [
       "O puukko serve para entalhar. É pequeno, preciso e de lâmina fina, bom tanto para tirar lascas para o fogo quanto para fazer o espeto da salsicha. O leuku é a faca grande dos criadores de renas da Lapônia, usada mais como uma machadinha, para limpar galhos e cortar carne. O ângulo do fio é mais aberto, por isso ele não é bom para entalhes finos. É por essa razão que os criadores de renas tradicionalmente levam os dois no cinto. O leuku pequeno, vendido como lembrança, fica no meio do caminho, leve demais para cortar galhos e largo demais para entalhar. Se você vai comprar uma faca só e não mora no mato, fique com o puukko."
      ]
     },
     {
      "id": "valinta",
      "h2": "Segure na mão antes de escolher",
      "kappaleet": [
       "Segure o cabo como se fosse começar a trabalhar. Todos os dedos precisam caber nele. Tire o puukko da bainha e coloque de volta, porque ele tem de ficar bem firme ali dentro. O ourives de prata da Samekki conta que o puukko sami é feito para entrar na bainha com um clique, porque perder a faca na natureza selvagem seria um grande prejuízo. Na Lapônia você vê cabos de bétula de veio ondulado e de chifre de rena, e cada pedaço tem uma aparência diferente."
      ]
     },
     {
      "id": "tekijat",
      "h2": "Três fabricantes da Lapônia",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Venha aqui se quiser ver onde sua faca nasce. Os puukkos e os canivetes são feitos na própria oficina, que pode ser visitada em dias úteis. O canivete é o presente mais fácil, porque cabe no bolso. Os puukkos de mestre, com gravação, custam cerca de 700 euros na loja online e são mais para colecionadores do que para quem pesca."
        ],
        "kortti": {
         "myy": "Facas, kuksas e joias de chifre de rena",
         "tekee": "Faz as peças na própria oficina",
         "matka": "Perto do centro de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Kolari, Äkäslompolo e Levi",
        "kappaleet": [
         "O forte da Wood Jewel é o puukko para usar no dia a dia, a um preço razoável. A empresa diz que projeta suas facas antes de tudo para o uso, e do produto principal saem cerca de 50.000 unidades por ano. O nome na lâmina não tem custo extra. Em Kolari você vai direto à fonte, mas as lojas de [Levi](/br/levi/) e de [Äkäslompolo](/br/yllas/) ficam mais perto para a maioria."
        ],
        "kortti": {
         "myy": "Facas, kuksas e peças de chifre de rena",
         "tekee": "Faz as peças na própria oficina, em Kolari",
         "matka": "No calçadão do centro de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini, Rovaniemi e Círculo Polar Ártico",
        "kappaleet": [
         "Na Marttiini você encontra em um só lugar puukkos, leukus, facas de filetar e afiadores. As lojas também têm peças de segunda linha, então peça para vê-las e avalie o defeito por conta própria. A gravação está incluída no preço em todas as lojas da própria marca."
        ],
        "kortti": {
         "myy": "Puukkos, leukus e facas de cozinha",
         "tekee": "Marca própria de facas, sem oficina na loja",
         "matka": "No centro de Rovaniemi e na Vila do Papai Noel",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "No avião, a faca vai na bagagem despachada",
      "kappaleet": [
       "A Finavia, que administra os aeroportos da Finlândia, orienta os passageiros a colocar todas as facas na bagagem despachada. Quem voa só com bagagem de mão, portanto, não pode levar o puukko. Nesse caso, peça à loja que envie a faca pelo correio. Os três fabricantes enviam pedidos para fora da Finlândia, mas os países e as taxas variam. Antes de sair com a faca no bolso, já de volta, confira também as regras do seu país sobre o porte de facas."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Antes da viagem, você também pode comparar com calma os modelos da Marttiini no [Lapland Gifts](https://laplandgifts.com/br/brand/marttiini/).",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/br/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Para que serve o puukko?",
      "vastaus": "Para entalhar madeira, preparar comida ao ar livre, limpar peixe e fazer todo trabalho pequeno que pede uma lâmina curta e afiada."
     },
     {
      "id": "k2",
      "kysymys": "Qual é a diferença entre puukko e leuku?",
      "vastaus": "O tamanho e o uso. O puukko é uma faca pequena para entalhar. O leuku é grande e largo, para cortar galhos e carne."
     },
     {
      "id": "k3",
      "kysymys": "Posso levar um puukko no avião?",
      "vastaus": "Na cabine, não. Coloque o puukko na bagagem despachada, dentro da bainha."
     },
     {
      "id": "k4",
      "kysymys": "Onde comprar um puukko com meu nome?",
      "vastaus": "A Wood Jewel e a Marttiini gravam o nome na lâmina de graça para quem compra. Reserve um tempinho, caso a loja esteja cheia."
     }
    ]
   },
   "zh-CN": {
    "title": "拉普兰的 puukko 芬兰小刀，怎么选、在哪买",
    "kuvaus": "芬兰小刀 puukko 和 leuku 有什么区别，哪里可以免费刻名字，拉普兰有哪三家制刀者，坐飞机时刀又该放进哪件行李，本页都有说明。",
    "h1": "拉普兰的 puukko 小刀，是礼物也是工具",
    "johdanto": "一把好的 puukko（芬兰小刀）是十年后还用得着的礼物。我们会告诉您什么时候需要 puukko，什么时候需要大刀 leuku，哪里可以免费在刀身上刻名字，以及怎么把刀带回家。卖家方面，我们选了三个拉普兰刀具品牌。",
    "osiot": [
     {
      "id": "ero",
      "h2": "选 puukko 还是 leuku",
      "kappaleet": [
       "puukko 是用来削木头的。它小巧、刀身薄、下刀准，削引火的木花或烤香肠的木签都行。leuku 是拉普兰牧鹿人的大刀，用法更接近砍刀，用来清理枝条、分切肉块。它的刃角更大，所以不适合精细的削刻。正因如此，牧鹿人按传统会把两把刀都挂在腰间。小号的纪念品 leuku 两头不靠，砍东西太轻，削木头又太宽。如果只买一把，又不住在森林里，就选 puukko。"
      ]
     },
     {
      "id": "valinta",
      "h2": "先拿在手里试，再挑选",
      "kappaleet": [
       "握紧刀柄，就像马上要干活一样。手指应该全都放得下。把刀从刀鞘里拔出来，再推回去，它应该稳稳地卡在鞘里。Samekki 的银匠说，萨米小刀会做成入鞘时咔嗒一声扣住，因为在荒野里丢了刀，损失很大。在拉普兰，刀柄常见卷纹桦木和驯鹿角，每一块的样子都不同。"
      ]
     },
     {
      "id": "tekijat",
      "h2": "拉普兰的三家制刀者",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts，罗瓦涅米",
        "kappaleet": [
         "想看看自己的刀是在哪里做出来的，就来这里。puukko 和折叠刀都在自家工坊制作，工作日可以参观。折叠刀送人最省心，因为能放进口袋。刻花的大师级 puukko 在网店约 700 欧元，更适合收藏的人，而不是钓鱼的人。"
        ],
        "kortti": {
         "myy": "小刀、kuksa 木杯和驯鹿角首饰",
         "tekee": "在自家工坊制作",
         "matka": "罗瓦涅米市中心附近",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel，科拉里、阿卡斯隆波洛和莱维",
        "kappaleet": [
         "价格合理的实用小刀，是 Wood Jewel 的强项。公司说自家的 puukko 首先是为使用而设计的，主打产品每年制作约 5 万把。刀身刻名字不另收费。想到手艺的源头看看，可以去科拉里，不过对大多数人来说，[莱维](/cn/levi/)和[阿卡斯隆波洛](/cn/yllas/)的门店更近。"
        ],
        "kortti": {
         "myy": "小刀、kuksa 木杯和驯鹿角制品",
         "tekee": "在科拉里的自家工坊制作",
         "matka": "莱维中心的步行街上",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini，罗瓦涅米和北极圈",
        "kappaleet": [
         "在 Marttiini，puukko、leuku、片鱼刀和磨刀器都能一次看全。门店也有二等品，可以请店员拿出来，自己判断瑕疵。在品牌的所有自营店里，刻字都包含在价格中。"
        ],
        "kortti": {
         "myy": "puukko、leuku 和厨刀",
         "tekee": "自有刀具品牌，店内没有工坊",
         "matka": "罗瓦涅米市中心和圣诞老人村",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "坐飞机时，刀要放进托运行李",
      "kappaleet": [
       "芬兰机场运营方 Finavia 提醒旅客，所有刀具都要放进托运行李。所以，只带手提行李乘机的人不能带 puukko。这种情况下，请让店家寄送。三家制刀者都能把订单寄到芬兰以外，但可寄的国家和费用各不相同。回到家后，把刀放进口袋之前，请先查清本国关于携带刀具的规定。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "出发前，也可以在 [Lapland Gifts](https://laplandgifts.com/cn/brand/marttiini/) 上慢慢比较 Marttiini 的各种型号。",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/cn/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "puukko 小刀是做什么用的？",
      "vastaus": "削木头、在野外做饭、收拾鱼，以及一切要用到短而锋利刀刃的小活。"
     },
     {
      "id": "k2",
      "kysymys": "puukko 和 leuku 有什么区别？",
      "vastaus": "大小和用途不同。puukko 是削木头用的小刀。leuku 又大又宽，用来砍枝条和分切肉块。"
     },
     {
      "id": "k3",
      "kysymys": "puukko 可以带上飞机吗？",
      "vastaus": "不能带进客舱。请套好刀鞘，放进托运行李。"
     },
     {
      "id": "k4",
      "kysymys": "哪里能买到刻有自己名字的 puukko？",
      "vastaus": "Wood Jewel 和 Marttiini 都为买刀的客人免费在刀身上刻名字。店里人多时，请留出一点时间。"
     }
    ]
   },
   "ko": {
    "title": "푸코 나이프, 고르는 법과 라플란드 구입처",
    "kuvaus": "푸코와 레우쿠의 차이, 이름을 무료로 새겨 주는 곳, 라플란드의 푸코 제작사 세 곳, 그리고 비행기를 탈 때 푸코 나이프를 어디에 넣어야 하는지 정리했습니다.",
    "h1": "선물이자 도구, 라플란드의 푸코 나이프",
    "johdanto": "좋은 푸코(puukko, 핀란드의 작은 칼)는 십 년 뒤에도 쓰는 선물입니다. 언제 푸코가 필요하고 언제 크고 넓은 칼 레우쿠(leuku)가 필요한지, 어디에서 이름을 무료로 새겨 주는지, 칼을 집까지 어떻게 가져가는지 알려 드립니다. 파는 곳으로는 라플란드의 칼 브랜드 세 곳을 골랐습니다.",
    "osiot": [
     {
      "id": "ero",
      "h2": "푸코와 레우쿠, 무엇을 살까",
      "kappaleet": [
       "푸코는 나무를 깎는 칼입니다. 작고 날이 얇고 정밀해서, 불쏘시개를 깎을 때도 소시지 꼬치를 만들 때도 좋습니다. 레우쿠는 라플란드 순록 목축인의 큰 칼로, 손도끼에 가깝게 씁니다. 가지를 치고 고기를 토막 내는 칼입니다. 날의 각도가 더 가팔라서 섬세하게 깎는 일에는 잘 맞지 않습니다. 그래서 순록 목축인은 전통적으로 허리에 두 가지를 모두 찼습니다. 기념품용 작은 레우쿠는 어중간합니다. 내려치기에는 너무 가볍고, 깎기에는 너무 넓습니다. 칼을 하나만 사고 숲속에 살지 않는다면 푸코를 고르세요."
      ]
     },
     {
      "id": "valinta",
      "h2": "고르기 전에 손에 쥐어 보세요",
      "kappaleet": [
       "일할 때처럼 손잡이를 쥐어 보세요. 손가락이 모두 손잡이 안에 들어와야 합니다. 푸코를 칼집에서 뽑았다가 다시 밀어 넣어 보세요. 칼집에 단단히 들어맞아야 합니다. Samekki의 은세공사에 따르면 사미 푸코는 칼집에 딱 하고 물리도록 만듭니다. 황야에서 푸코를 잃어버리면 큰 손실이기 때문입니다. 라플란드에서는 컬리버치(물결무늬 자작나무)와 순록 뿔로 만든 손잡이를 볼 수 있고, 하나하나 생김새가 다릅니다."
      ]
     },
     {
      "id": "tekijat",
      "h2": "라플란드의 제작사 세 곳",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, 로바니에미",
        "kappaleet": [
         "내 칼이 어디에서 태어나는지 보고 싶다면 여기로 가세요. 푸코와 접이식 칼을 자체 공방에서 만들고, 공방은 평일에 방문할 수 있습니다. 접이식 칼은 주머니에 들어가서 가장 부담 없는 선물입니다. 조각을 새긴 마스터 푸코는 온라인 상점에서 약 700유로이며, 낚시꾼보다는 수집가에게 어울립니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 쿡사 컵, 순록 뿔 장신구",
         "tekee": "자체 공방에서 직접 제작",
         "matka": "로바니에미 시내 근처",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, 콜라리, 애캐슬롬폴로, 레비",
        "kappaleet": [
         "적당한 가격의 실용 푸코가 Wood Jewel의 강점입니다. 회사는 무엇보다 쓰임새를 먼저 생각해 푸코를 디자인한다고 말하며, 주력 제품을 한 해에 약 5만 자루 만듭니다. 칼날에 이름을 새기는 데 추가 요금은 없습니다. 만드는 현장은 콜라리에 있지만, 대부분의 여행자에게는 [레비](/kr/levi/)와 [애캐슬롬폴로](/kr/yllas/) 매장이 더 가깝습니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 쿡사 컵, 순록 뿔 공예품",
         "tekee": "콜라리의 자체 공방에서 직접 제작",
         "matka": "레비 중심가의 보행자 거리",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini, 로바니에미와 북극권",
        "kappaleet": [
         "Marttiini에서는 푸코와 레우쿠, 필레 나이프, 칼갈이를 한자리에서 볼 수 있습니다. 매장에는 B급 제품도 있으니 보여 달라고 해서 흠을 직접 살펴보세요. 이름 새김은 이 브랜드의 모든 직영점에서 가격에 포함됩니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 레우쿠 칼, 주방 칼",
         "tekee": "자체 칼 브랜드, 매장에 공방은 없음",
         "matka": "로바니에미 시내와 산타클로스 마을",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "비행기에서 푸코는 위탁 수하물로",
      "kappaleet": [
       "핀란드 공항을 운영하는 Finavia는 모든 칼을 위탁 수하물에 넣으라고 안내합니다. 따라서 기내 수하물만 가지고 타는 사람은 푸코를 가져갈 수 없습니다. 그럴 때는 가게에 배송을 부탁하세요. 세 제작사 모두 핀란드 밖으로 주문품을 보내지만 대상 국가와 요금은 서로 다릅니다. 집에 돌아가 칼을 주머니에 넣고 다니기 전에 자기 나라의 칼 휴대 규정을 확인하세요."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Marttiini의 여러 모델은 여행 전에 [Lapland Gifts](https://laplandgifts.com/kr/brand/marttiini/)에서도 천천히 비교해 볼 수 있습니다.",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/kr/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "푸코는 어디에 쓰나요?",
      "vastaus": "나무 깎기, 야외 요리, 생선 손질처럼 짧고 날카로운 칼날이 필요한 온갖 작은 일에 씁니다."
     },
     {
      "id": "k2",
      "kysymys": "푸코와 레우쿠는 무엇이 다른가요?",
      "vastaus": "크기와 쓰임새가 다릅니다. 푸코는 나무를 깎는 작은 칼입니다. 레우쿠는 크고 넓적하며, 가지를 쳐 내고 고기를 토막 낼 때 씁니다."
     },
     {
      "id": "k3",
      "kysymys": "푸코를 비행기에 가지고 탈 수 있나요?",
      "vastaus": "기내에는 안 됩니다. 칼집에 넣어 위탁 수하물로 부치세요."
     },
     {
      "id": "k4",
      "kysymys": "이름을 새긴 푸코는 어디에서 살 수 있나요?",
      "vastaus": "Wood Jewel과 Marttiini는 칼을 사면 칼날에 이름을 무료로 새겨 줍니다. 가게가 붐빌 때는 시간을 조금 넉넉히 잡으세요."
     }
    ]
   },
   "fr": {
    "title": "Puukko, le couteau de Laponie et où l’acheter",
    "kuvaus": "Ce qui distingue un puukko d’un leuku, où le nom sur la lame est gratuit, trois fabricants de Laponie et comment transporter un couteau en avion.",
    "h1": "Acheter un puukko en Laponie",
    "johdanto": "Un bon puukko est un cadeau qui servira encore dans dix ans. Nous expliquons quand il faut un puukko et quand il faut un leuku, où la gravure est gratuite et comment le couteau rentre à la maison. Pour l’achat, nous avons retenu trois fabricants de Laponie.",
    "osiot": [
     {
      "id": "ero",
      "h2": "Puukko ou leuku",
      "kappaleet": [
       "Le puukko sert à tailler. Petit, fin et précis, il convient aussi bien au petit bois d’allumage qu’au bâton sur lequel on grille une saucisse. Le leuku est le grand couteau des éleveurs de rennes de Laponie. Il s’utilise plutôt comme une hachette, pour ébrancher et découper la viande. Son tranchant est affûté à un angle plus ouvert, il est donc peu adapté à la taille fine. C’est pourquoi les éleveurs emportaient traditionnellement les deux. Le petit leuku souvenir est entre les deux, trop léger pour fendre et trop large pour tailler. Si vous achetez un seul couteau et que vous ne vivez pas dans les bois, prenez un puukko."
      ]
     },
     {
      "id": "valinta",
      "h2": "Prenez-le en main avant de choisir",
      "kappaleet": [
       "Saisissez le manche comme si vous alliez travailler. Tous vos doigts doivent y tenir. Sortez le couteau de son étui et remettez-le, il doit bien tenir en place. À l’atelier Samekki, on explique qu’un couteau sâme est fait pour s’enclencher dans son étui, car le perdre en pleine nature serait une vraie perte. En Laponie, vous verrez des manches en bouleau madré et en bois de renne, et il n’y en a pas deux pareils."
      ]
     },
     {
      "id": "tekijat",
      "h2": "Trois fabricants de Laponie",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Venez ici si vous voulez voir où votre couteau est fabriqué. Les puukkos et les couteaux de poche sortent de l’atelier de la boutique, que l’on peut visiter les jours ouvrés. Un couteau de poche est le cadeau le plus simple, puisqu’il tient dans une poche. Les couteaux de maître gravés coûtent environ 700 euros dans la boutique en ligne et s’adressent aux collectionneurs plus qu’aux pêcheurs."
        ],
        "kortti": {
         "myy": "Couteaux, kuksas et bijoux en bois de renne",
         "tekee": "Fabriqué dans son propre atelier",
         "matka": "Près du centre de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Kolari, Äkäslompolo et Levi",
        "kappaleet": [
         "Un couteau de travail à un prix raisonnable, voilà le point fort de Wood Jewel. L’entreprise dit concevoir ses couteaux d’abord pour l’usage, et elle en fabrique environ 50 000 par an. Le nom sur la lame ne coûte rien de plus. L’atelier est à Kolari, mais pour la plupart des visiteurs, les boutiques de [Levi](/fr/levi/) et d’[Äkäslompolo](/fr/yllas/) sont plus proches."
        ],
        "kortti": {
         "myy": "Couteaux, kuksas et objets en bois de renne",
         "tekee": "Fabriqué dans son atelier de Kolari",
         "matka": "Dans la rue piétonne, au centre de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini, Rovaniemi et cercle polaire",
        "kappaleet": [
         "Marttiini réunit puukkos, leukus, couteaux à fileter et aiguiseurs sous un même toit. Les boutiques vendent aussi des seconds choix, demandez à les voir et jugez vous-même du défaut. La gravure est comprise dans le prix dans toutes les boutiques de la marque."
        ],
        "kortti": {
         "myy": "Puukkos, leukus et couteaux de cuisine",
         "tekee": "Sa propre marque de couteaux, pas d’atelier en boutique",
         "matka": "Centre de Rovaniemi et Village du Père Noël",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "En avion, le couteau voyage en soute",
      "kappaleet": [
       "Finavia, qui gère les aéroports finlandais, demande de mettre tous les couteaux en bagage de soute. Si vous voyagez avec un bagage à main seulement, vous ne pouvez pas emporter de puukko. Demandez plutôt à la boutique de l’envoyer par la poste. Les trois fabricants expédient hors de Finlande, mais les pays et les frais varient. Vérifiez les règles de votre pays sur le port d’un couteau avant de le glisser dans votre poche une fois rentré."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Vous pouvez comparer les modèles Marttiini avant le voyage sur [Lapland Gifts](https://laplandgifts.com/fr/brand/marttiini/).",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/fr/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "À quoi sert un puukko ?",
      "vastaus": "À tailler le bois, à cuisiner dehors, à vider le poisson et à tous les petits travaux qui demandent une lame courte et bien affûtée."
     },
     {
      "id": "k2",
      "kysymys": "Quelle est la différence entre un puukko et un leuku ?",
      "vastaus": "La taille et l’usage. Le puukko est un petit couteau à tailler. Le leuku est grand et large, il sert à couper des branches et à découper la viande."
     },
     {
      "id": "k3",
      "kysymys": "Peut-on prendre un puukko dans l’avion ?",
      "vastaus": "Pas en cabine. Mettez-le dans son étui, en bagage de soute."
     },
     {
      "id": "k4",
      "kysymys": "Où trouver un puukko gravé à mon nom ?",
      "vastaus": "Wood Jewel et Marttiini gravent tous deux la lame gratuitement à l’achat. Prévoyez un peu plus de temps s’il y a du monde."
     }
    ]
   },
   "it": {
    "title": "Puukko, il coltello della Lapponia e dove comprarlo",
    "kuvaus": "In che cosa un puukko è diverso da un leuku, dove il nome sulla lama è gratis, tre produttori della Lapponia e come portare un coltello in aereo.",
    "h1": "Comprare un puukko in Lapponia",
    "johdanto": "Un buon puukko è un regalo che si userà ancora tra dieci anni. Spieghiamo quando serve un puukko e quando un leuku, dove l’incisione è gratuita e come il coltello torna a casa con Lei. Per l’acquisto abbiamo scelto tre produttori della Lapponia.",
    "osiot": [
     {
      "id": "ero",
      "h2": "Puukko o leuku",
      "kappaleet": [
       "Il puukko serve per intagliare. È piccolo, sottile e preciso, adatto sia ai legnetti per accendere il fuoco sia al bastone su cui si griglia la salsiccia. Il leuku è il grande coltello degli allevatori di renne della Lapponia e lavora più come un’accetta, per togliere i rami e sezionare la carne. Il suo filo ha un angolo più aperto, quindi non va bene per l’intaglio fine. Per questo gli allevatori portavano per tradizione entrambi. Il piccolo leuku da souvenir sta nel mezzo, troppo leggero per spaccare e troppo largo per intagliare. Se compra un solo coltello e non vive nei boschi, prenda un puukko."
      ]
     },
     {
      "id": "valinta",
      "h2": "Lo prenda in mano prima di scegliere",
      "kappaleet": [
       "Impugni il manico come se dovesse lavorare. Tutte le dita devono starci. Sfili il coltello dal fodero e lo rimetta, perché deve restare ben fermo. Al laboratorio Samekki dicono che un coltello sami è fatto per scattare nel fodero, perché perderlo nella natura sarebbe un vero guaio. In Lapponia vedrà manici di betulla marezzata e di corno di renna, e non ce ne sono due uguali."
      ]
     },
     {
      "id": "tekijat",
      "h2": "Tre produttori della Lapponia",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Venga qui se vuole vedere dove nasce il Suo coltello. Puukko e coltellini tascabili si fanno nel laboratorio del negozio, che si può visitare nei giorni lavorativi. Un coltellino è il regalo più semplice, perché sta in tasca. I coltelli d’autore incisi costano circa 700 euro nel negozio online e sono pensati più per i collezionisti che per i pescatori."
        ],
        "kortti": {
         "myy": "Coltelli, kuksa e gioielli in corno di renna",
         "tekee": "Produce nel proprio laboratorio",
         "matka": "Vicino al centro di Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Kolari, Äkäslompolo e Levi",
        "kappaleet": [
         "Il punto forte di Wood Jewel è un coltello da lavoro a un prezzo ragionevole. L’azienda dice di progettare i coltelli prima di tutto per l’uso, e ne fa circa 50.000 l’anno. Il nome sulla lama non costa nulla in più. Il laboratorio è a Kolari, ma per quasi tutti i visitatori sono più vicini i negozi di [Levi](/it/levi/) e [Äkäslompolo](/it/yllas/)."
        ],
        "kortti": {
         "myy": "Coltelli, kuksa e oggetti in corno",
         "tekee": "Produce nel proprio laboratorio di Kolari",
         "matka": "Nella via pedonale, nel centro di Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini, Rovaniemi e Circolo Polare",
        "kappaleet": [
         "Marttiini ha puukko, leuku, coltelli per sfilettare e affilatoi sotto lo stesso tetto. I negozi vendono anche seconde scelte, quindi chieda di vederle e giudichi Lei il difetto. L’incisione è compresa nel prezzo in tutti i negozi del marchio."
        ],
        "kortti": {
         "myy": "Puukko, leuku e coltelli da cucina",
         "tekee": "Marchio proprio di coltelli, nessun laboratorio in negozio",
         "matka": "Centro di Rovaniemi e Villaggio di Babbo Natale",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "In aereo il coltello va in stiva",
      "kappaleet": [
       "Finavia, che gestisce gli aeroporti finlandesi, chiede di mettere tutti i coltelli nel bagaglio da stiva. Se viaggia solo con il bagaglio a mano, non può portare con sé un puukko. Chieda invece al negozio di spedirlo per posta. Tutti e tre i produttori spediscono fuori dalla Finlandia, ma i Paesi e i costi cambiano. Prima di metterlo in tasca a casa Sua, controlli le regole del Suo Paese sul porto di coltelli."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Prima del viaggio può confrontare i modelli Marttiini su [Lapland Gifts](https://laplandgifts.com/it/brand/marttiini/).",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/it/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "A che cosa serve un puukko?",
      "vastaus": "A intagliare il legno, cucinare all’aperto, pulire il pesce e fare tutti i piccoli lavori che richiedono una lama corta e affilata."
     },
     {
      "id": "k2",
      "kysymys": "Che differenza c’è tra un puukko e un leuku?",
      "vastaus": "La misura e l’uso. Il puukko è un piccolo coltello da intaglio. Il leuku è grande e largo, si usa per tagliare i rami e sezionare la carne."
     },
     {
      "id": "k3",
      "kysymys": "Si può portare un puukko in aereo?",
      "vastaus": "Non in cabina. Lo metta nel fodero, nel bagaglio da stiva."
     },
     {
      "id": "k4",
      "kysymys": "Dove trovo un puukko con il mio nome?",
      "vastaus": "Wood Jewel e Marttiini incidono entrambi la lama gratis all’acquisto. Metta in conto un po’ più di tempo se in negozio c’è gente."
     }
    ]
   },
   "nl": {
    "title": "Puukkomes uit Lapland, waar u het koopt en hoe u kiest",
    "kuvaus": "Het verschil tussen puukko en leuku, gratis een naam laten graveren, drie messenmakers in Lapland en waar een Fins mes hoort als u gaat vliegen.",
    "h1": "Puukkomes uit Lapland als cadeau en gereedschap",
    "johdanto": "Een goede puukko, een Fins mes, is een cadeau dat over tien jaar nog wordt gebruikt. We leggen uit wanneer u een puukko nodig hebt en wanneer een leuku, waar er gratis een naam in het lemmet komt en hoe het mes mee naar huis reist. Als verkopers kozen we drie messenmerken uit Lapland.",
    "osiot": [
     {
      "id": "ero",
      "h2": "Puukko of leuku",
      "kappaleet": [
       "Met een puukko snijdt u hout. Het mes is klein, dun en precies, en u maakt er aanmaakkrullen mee, maar ook een stok om een worst op te roosteren. De leuku is het grote mes van de rendierherders in Lapland en lijkt in gebruik meer op een hakmes, want u hakt er takken mee af en snijdt er vlees mee in stukken. De snijhoek is steiler, dus voor fijn snijwerk is een leuku niet geschikt. Daarom droegen rendierherders van oudsher beide messen aan hun riem. De kleine souvenirleuku valt ertussenin, want die is te licht om mee te hakken en te breed om mee te snijden. Koopt u één mes en woont u niet in het bos, neem dan een puukko."
      ]
     },
     {
      "id": "valinta",
      "h2": "Eerst in de hand, dan kiezen",
      "kappaleet": [
       "Pak het handvat vast alsof u aan het werk gaat. Al uw vingers moeten erop passen. Trek de puukko uit de schede en duw hem weer terug, want hij moet er stevig in zitten. De zilversmid van Samekki vertelt dat een Sámi-puukko zo wordt gemaakt dat hij in de schede klikt, omdat een verloren puukko in de wildernis een groot verlies zou zijn. In Lapland ziet u handvatten van maserberkenhout en rendiergewei, en elk stuk ziet er anders uit."
      ]
     },
     {
      "id": "tekijat",
      "h2": "Drie makers in Lapland",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Ga hierheen als u wilt zien waar uw mes ontstaat. De puukko’s en zakmessen worden gemaakt in de eigen werkplaats, die u op werkdagen kunt bezoeken. Een zakmes is het makkelijkste cadeau, want het past in een broekzak. De gegraveerde meesterpuukko’s kosten in de webwinkel zo’n 700 euro en zijn meer iets voor verzamelaars dan voor vissers."
        ],
        "kortti": {
         "myy": "Messen, kuksa’s en sieraden van rendiergewei",
         "tekee": "Zelf gemaakt in de eigen werkplaats",
         "matka": "Vlak bij het centrum van Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Kolari, Äkäslompolo en Levi",
        "kappaleet": [
         "Een gebruiksmes voor een redelijke prijs is de kracht van Wood Jewel. Het bedrijf zegt zijn puukko’s in de eerste plaats voor gebruik te ontwerpen, en maakt van het belangrijkste product zo’n 50.000 stuks per jaar. Een naam in het lemmet kost niets extra. De werkplaats zelf vindt u in Kolari, maar de winkels in [Levi](/nl/levi/) en [Äkäslompolo](/nl/yllas/) zijn voor de meeste mensen dichterbij."
        ],
        "kortti": {
         "myy": "Messen, kuksa’s en producten van gewei",
         "tekee": "Zelf gemaakt in de werkplaats in Kolari",
         "matka": "Aan de voetgangersstraat in het centrum van Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini, Rovaniemi en de poolcirkel",
        "kappaleet": [
         "Bij Marttiini vindt u puukko’s, leuku’s, fileermessen en messenslijpers onder één dak. De winkels hebben ook tweede keus, dus vraag daarnaar en beoordeel het foutje zelf. In alle eigen winkels van het merk is graveren bij de prijs inbegrepen."
        ],
        "kortti": {
         "myy": "Puukko’s, leuku’s en keukenmessen",
         "tekee": "Eigen messenmerk, geen werkplaats in de winkel",
         "matka": "In het centrum van Rovaniemi en in het Kerstmandorp",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "In het vliegtuig hoort een puukko in het ruim",
      "kappaleet": [
       "Finavia, de beheerder van de Finse luchthavens, adviseert om alle messen in de ruimbagage in te pakken. Vliegt u alleen met handbagage, dan mag u dus geen puukko meenemen. Vraag de winkel dan om het mes op te sturen. Alle drie de makers versturen bestellingen naar landen buiten Finland, maar de landen en de kosten verschillen. Controleer ook de regels van uw eigen land voor het dragen van een mes voordat u het thuis in uw zak steekt."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Modellen van Marttiini kunt u vóór uw reis ook rustig vergelijken op [Lapland Gifts](https://laplandgifts.com/nl/brand/marttiini/).",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/nl/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Waarvoor gebruikt u een puukko?",
      "vastaus": "Voor houtsnijden, eten klaarmaken in de buitenlucht, vis schoonmaken en alle kleine klusjes waarvoor u een kort en scherp lemmet nodig hebt."
     },
     {
      "id": "k2",
      "kysymys": "Wat is het verschil tussen een puukko en een leuku?",
      "vastaus": "Het formaat en het werk. Een puukko is een klein mes om hout mee te snijden. Een leuku is groot en breed, en daarmee hakt u takken en snijdt u vlees in stukken."
     },
     {
      "id": "k3",
      "kysymys": "Mag een puukko mee in het vliegtuig?",
      "vastaus": "Niet in de cabine. Doe hem in de schede en pak hem in uw ruimbagage in."
     },
     {
      "id": "k4",
      "kysymys": "Waar koop ik een puukko met mijn naam erop?",
      "vastaus": "Wood Jewel en Marttiini graveren de naam gratis in het lemmet als u het mes bij hen koopt. Trek er wat tijd voor uit als het druk is in de winkel."
     }
    ]
   },
   "sv": {
    "title": "Finsk kniv från Lappland, så väljer och köper du en puukko",
    "kuvaus": "Skillnaden mellan puukko och leuku, gratis namngravyr, tre knivtillverkare i Lappland och hur du packar en finsk kniv när du flyger.",
    "h1": "Puukko från Lappland, present och verktyg",
    "johdanto": "En bra puukko, alltså en finsk kniv, är en present som fortfarande används om tio år. Vi berättar när du behöver en puukko och när du behöver en leuku, var du får namnet på bladet gratis och hur kniven reser hem. Som säljare har vi valt tre knivmärken från Lappland.",
    "osiot": [
     {
      "id": "ero",
      "h2": "Puukko eller leuku",
      "kappaleet": [
       "Med en puukko täljer man. Den är liten och exakt och har ett tunt blad, och med den gör du både tändspån och en korvpinne. Leukun är renskötarnas stora kniv i Lappland och används mer som en yxa, alltså för att kvista och stycka kött. Eggen är slipad i en brantare vinkel, så den passar dåligt för finare täljning. Därför har renskötaren av tradition haft båda i bältet. Den lilla souvenirleukun hamnar mitt emellan, för den är för lätt att hugga med och för bred att tälja med. Köper du en enda kniv och inte bor i skogen, välj en puukko."
      ]
     },
     {
      "id": "valinta",
      "h2": "Känn på kniven innan du väljer",
      "kappaleet": [
       "Grip om skaftet som om du skulle börja arbeta. Alla fingrar ska få plats på det. Dra kniven ur slidan och skjut in den igen, för den ska sitta stadigt där. Silversmeden på Samekki berättar att en samisk kniv görs så att den snäpper fast i slidan, eftersom det vore en stor förlust att tappa bort den i vildmarken. I Lappland ser du skaft av masurbjörk och renhorn, och ingen bit ser likadan ut som en annan."
      ]
     },
     {
      "id": "tekijat",
      "h2": "Tre tillverkare i Lappland",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Hit går du när du vill se var din kniv blir till. Puukkoknivarna och fällknivarna görs i den egna verkstaden, som du kan besöka på vardagar. Fällkniven är den enklaste presenten, för den får plats i fickan. De graverade mästarknivarna kostar omkring 700 euro i webbutiken och är mer för samlaren än för fiskaren."
        ],
        "kortti": {
         "myy": "Knivar, kuksor och smycken av renhorn",
         "tekee": "Tillverkar själv i egen verkstad",
         "matka": "Nära centrum i Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Kolari, Äkäslompolo och Levi",
        "kappaleet": [
         "En brukskniv till rimligt pris är Wood Jewels styrka. Företaget säger att knivarna i första hand är formgivna för att användas, och av huvudprodukten görs omkring 50 000 stycken om året. Ett namn på bladet kostar inget extra. Själva verkstaden ligger i Kolari, men butikerna i [Levi](/sv/levi/) och [Äkäslompolo](/sv/yllas/) ligger närmare för de flesta."
        ],
        "kortti": {
         "myy": "Knivar, kuksor och hornslöjd",
         "tekee": "Tillverkar själv i verkstaden i Kolari",
         "matka": "På gågatan i centrala Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "marttiini",
        "h3": "Marttiini, Rovaniemi och polcirkeln",
        "kappaleet": [
         "Marttiini har puukkoknivar, leukuknivar, filéknivar och knivslipar under samma tak. I butikerna finns också andrasortering, så be att få se den och bedöm felet själv. Gravyren ingår i priset i alla märkets egna butiker."
        ],
        "kortti": {
         "myy": "Puukko-, leuku- och köksknivar",
         "tekee": "Eget knivmärke, ingen verkstad i butiken",
         "matka": "I centrala Rovaniemi och i Santa Claus Village",
         "linkki": "https://www.marttiini.fi",
         "aukiolo_linkki": "https://www.marttiini.fi/Stores"
        },
        "kuva": "kuvat/kortti-marttiini.jpg"
       }
      ]
     },
     {
      "id": "lento",
      "h2": "På flyget ska kniven i incheckat bagage",
      "kappaleet": [
       "Finavia, som driver Finlands flygplatser, uppmanar resenärer att packa alla knivar i det incheckade bagaget. Flyger du med bara handbagage kan du alltså inte ta med dig någon puukko. Be då butiken skicka den. Alla tre tillverkare skickar beställningar utanför Finland, men länder och avgifter varierar. Kontrollera också ditt eget lands regler för att bära kniv innan du stoppar den i fickan där hemma."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Du kan också jämföra Marttiinis modeller i lugn och ro hos [Lapland Gifts](https://laplandgifts.com/sv/brand/marttiini/) före resan.",
     "ankkuri": "Lapland Gifts",
     "osoite": "https://laplandgifts.com/sv/brand/marttiini/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Vad används en puukko till?",
      "vastaus": "Till att tälja, laga mat ute, rensa fisk och allt smått som kräver ett kort och vasst blad."
     },
     {
      "id": "k2",
      "kysymys": "Vad är skillnaden mellan en puukko och en leuku?",
      "vastaus": "Storleken och arbetet. En puukko är en liten täljkniv. En leuku är stor och bred, och med den hugger man grenar och styckar kött."
     },
     {
      "id": "k3",
      "kysymys": "Får jag ta med en puukko på flyget?",
      "vastaus": "Inte i kabinen. Packa den i det incheckade bagaget med slidan på."
     },
     {
      "id": "k4",
      "kysymys": "Var får jag en puukko med mitt namn på?",
      "vastaus": "Wood Jewel och Marttiini graverar ett namn på bladet gratis när du köper. Räkna med lite extra tid om det är mycket folk i butiken."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/puukko.jpg",
   "mob": "/images/store/puukko-390.jpg",
   "alt": {
    "en": "A Marttiini puukko and a filleting knife with their sheaths.",
    "fi": "Marttiinin puukko ja fileointiveitsi tuppineen.",
    "de": "Ein Puukko und ein Filetiermesser von Marttiini mit ihren Scheiden.",
    "ja": "Marttiiniのプーッコとフィレナイフ、それぞれの鞘とともに。",
    "es": "Un puukko y un cuchillo para filetear de Marttiini con sus fundas.",
    "pt-BR": "Um puukko e uma faca de filetar da Marttiini com suas bainhas.",
    "zh-CN": "Marttiini 的 puukko 和片鱼刀，配有刀鞘。",
    "ko": "칼집과 함께 놓인 Marttiini의 푸코와 필레 나이프.",
    "fr": "Un puukko et un couteau à fileter de Marttiini, avec leurs étuis.",
    "it": "Un puukko e un coltello per sfilettare di Marttiini, con i foderi.",
    "nl": "Een puukko en een fileermes van Marttiini, met schede.",
    "sv": "En puukko och en filékniv från Marttiini med slidor."
   },
   "caption": {
    "en": "A Marttiini puukko and a filleting knife with their sheaths.",
    "fi": "Marttiinin puukko ja fileointiveitsi tuppineen.",
    "de": "Ein Puukko und ein Filetiermesser von Marttiini mit ihren Scheiden.",
    "ja": "Marttiiniのプーッコとフィレナイフ、それぞれの鞘とともに。",
    "es": "Un puukko y un cuchillo para filetear de Marttiini con sus fundas.",
    "pt-BR": "Um puukko e uma faca de filetar da Marttiini com suas bainhas.",
    "zh-CN": "Marttiini 的 puukko 和片鱼刀，配有刀鞘。",
    "ko": "칼집과 함께 놓인 Marttiini의 푸코와 필레 나이프.",
    "fr": "Un puukko et un couteau à fileter de Marttiini, avec leurs étuis.",
    "it": "Un puukko e un coltello per sfilettare di Marttiini, con i foderi.",
    "nl": "Een puukko en een fileermes van Marttiini, met schede.",
    "sv": "En puukko och en filékniv från Marttiini med slidor."
   },
   "tekija": "Kuroczynski",
   "lisenssi": "CC BY-SA 4.0",
   "lahde": "https://commons.wikimedia.org/wiki/File:„IMG_5221%22_Puukko_and_fish_filleting_knife_with_sheath_by_J._Marttiini.jpg",
   "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "inline": [],
  "cardImgs": {
   "kortti-wood-jewel.jpg": {
    "src": "/images/kortit/kortti-wood-jewel-1000.webp",
    "alt": {
     "en": "The Wood Jewel shop window in Levi.",
     "fi": "Wood Jewelin näyteikkuna Levillä.",
     "de": "Das Schaufenster von Wood Jewel in Levi.",
     "ja": "The Wood Jewel shop window in Levi.",
     "es": "The Wood Jewel shop window in Levi.",
     "pt-BR": "The Wood Jewel shop window in Levi.",
     "zh-CN": "The Wood Jewel shop window in Levi.",
     "ko": "The Wood Jewel shop window in Levi.",
     "fr": "La vitrine de Wood Jewel à Levi.",
     "it": "La vetrina di Wood Jewel a Levi.",
     "nl": "The Wood Jewel shop window in Levi.",
     "sv": "The Wood Jewel shop window in Levi."
    },
    "caption": {
     "en": "The Wood Jewel shop window in Levi.",
     "fi": "Wood Jewelin näyteikkuna Levillä.",
     "de": "Das Schaufenster von Wood Jewel in Levi.",
     "ja": "The Wood Jewel shop window in Levi.",
     "es": "The Wood Jewel shop window in Levi.",
     "pt-BR": "The Wood Jewel shop window in Levi.",
     "zh-CN": "The Wood Jewel shop window in Levi.",
     "ko": "The Wood Jewel shop window in Levi.",
     "fr": "La vitrine de Wood Jewel à Levi.",
     "it": "La vetrina di Wood Jewel a Levi.",
     "nl": "The Wood Jewel shop window in Levi.",
     "sv": "The Wood Jewel shop window in Levi."
    },
    "tekija": "LaplandVibes",
    "lisenssi": "oma kuva 14.10.2026",
    "lisenssin_osoite": null,
    "lahde": null
   },
   "kortti-marttiini.jpg": {
    "src": "/images/kortit/kortti-marttiini-1000.webp",
    "alt": {
     "en": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fi": "Marttiinin puukko ja fileointiveitsi tuppineen.",
     "de": "Ein Puukko und ein Filetiermesser von Marttiini mit ihren Scheiden.",
     "ja": "A Marttiini puukko and a filleting knife with their sheaths.",
     "es": "A Marttiini puukko and a filleting knife with their sheaths.",
     "pt-BR": "A Marttiini puukko and a filleting knife with their sheaths.",
     "zh-CN": "A Marttiini puukko and a filleting knife with their sheaths.",
     "ko": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fr": "Un puukko et un couteau à fileter de Marttiini, avec leurs étuis.",
     "it": "Un puukko e un coltello per sfilettare di Marttiini, con i foderi.",
     "nl": "A Marttiini puukko and a filleting knife with their sheaths.",
     "sv": "A Marttiini puukko and a filleting knife with their sheaths."
    },
    "caption": {
     "en": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fi": "Marttiinin puukko ja fileointiveitsi tuppineen.",
     "de": "Ein Puukko und ein Filetiermesser von Marttiini mit ihren Scheiden.",
     "ja": "A Marttiini puukko and a filleting knife with their sheaths.",
     "es": "A Marttiini puukko and a filleting knife with their sheaths.",
     "pt-BR": "A Marttiini puukko and a filleting knife with their sheaths.",
     "zh-CN": "A Marttiini puukko and a filleting knife with their sheaths.",
     "ko": "A Marttiini puukko and a filleting knife with their sheaths.",
     "fr": "Un puukko et un couteau à fileter de Marttiini, avec leurs étuis.",
     "it": "Un puukko e un coltello per sfilettare di Marttiini, con i foderi.",
     "nl": "A Marttiini puukko and a filleting knife with their sheaths.",
     "sv": "A Marttiini puukko and a filleting knife with their sheaths."
    },
    "tekija": "Kuroczynski",
    "lisenssi": "CC BY-SA 4.0",
    "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/4.0/",
    "lahde": "https://commons.wikimedia.org/wiki/File:„IMG_5221%22_Puukko_and_fish_filleting_knife_with_sheath_by_J._Marttiini.jpg"
   }
  }
 },
 "kuksa": {
  "key": "kuksa",
  "slug": "kuksa",
  "path": "/kuksa/",
  "langs": {
   "en": {
    "title": "Kuksa cup care and where to buy one in Lapland",
    "kuvaus": "How to prepare a new kuksa with coffee, why you should never use washing-up liquid, and where in Lapland to buy one with your name on it.",
    "h1": "The kuksa, a wooden cup that improves with use",
    "johdanto": "A new kuksa tastes of salt at first, and many crack because of bad advice. Here you get a kuksa maker’s own instructions for preparing and looking after the cup, and four shops in Lapland that sell them. The advice is from Lasse Laulainen, who had made kuksa cups for almost 30 years at the time of an interview with the broadcaster Yle.",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "Prepare it with coffee",
      "luettelo": [
       "Pour coffee into the cup and leave it for two minutes. Do not drink it, because it is drawing salt out of the wood.",
       "Pour the coffee away and let the cup dry for a couple of hours.",
       "Take a tablespoon of warm, wet coffee grounds from the filter. Rub them hard into the sides with your thumb until the grounds are dry."
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "The oils in the coffee soak into the wood and leave a film that repels water. After that the cup no longer takes on the taste of a drink and is less likely to crack. If your cup came with its own instructions, follow those, because not every kuksa has been treated in the same way."
      ]
     },
     {
      "id": "virheet",
      "h2": "Three ways to ruin a kuksa",
      "kappaleet": [
       "The first is to fill a new cup with strong spirits. You may hear this even in shops, but Laulainen says spirits go right through the wood, and the next hot or cold drink can then split the cup. The second is washing-up liquid, which soaks in and turns up in your next coffee. The third is varnish. In Laulainen’s view a varnished cup is an ornament and not a kuksa at all. For daily care, just drink and leave it to dry. After pea soup, even Laulainen rinses the cup."
      ]
     },
     {
      "id": "tunnistus",
      "h2": "How to see what you are buying",
      "kappaleet": [
       "In Lapland, a kuksa is made from birch burl or curly birch. The outside of a boiled cup tastes of salt, because the wood has been boiled in salt water. On the same shelf you may see a Kupilka, which looks like a kuksa but is made of wood fibre and plastic. It is dishwasher safe and handy for a child on a hike, but it is made in North Karelia, not in Lapland."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Where to buy a kuksa",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "At Lauri you can compare burl and curly birch side by side, with handles for one finger or two, and a small one for spirits. Some are decorated with reindeer antler. Prices in the online shop run from about 30 to 130 euros, and engraving a name is included."
        ],
        "kortti": {
         "myy": "Knives, kuksa cups and reindeer antler jewellery",
         "tekee": "Made in its own workshop",
         "matka": "Close to Rovaniemi city centre",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Santa Claus Village",
        "kappaleet": [
         "Here your name is burned into the wood while you visit, at no charge. It is a good stop when the whole family wants a cup each and Santa is waiting next door."
        ],
        "kortti": {
         "myy": "Antler jewellery, key rings and kuksa cups",
         "tekee": "Makes its own antler products",
         "matka": "In Santa Claus Village, next to the Arctic Circle line",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi and Äkäslompolo",
        "kappaleet": [
         "If you are on a ski holiday, Wood Jewel is probably your nearest kuksa shop. The cups and other wooden items come from the company’s workshop in Kolari. Ask about engraving, because the free offer is for knife blades."
        ],
        "kortti": {
         "myy": "Knives, kuksa cups and antler items",
         "tekee": "Made in its own workshop in Kolari",
         "matka": "On the pedestrian street in central Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop, Santa Claus Village",
        "kappaleet": [
         "You will find an ordinary souvenir kuksa in Santa’s Gift House. Ask whether the cup has been oiled or varnished, because the coffee treatment is meant for untreated wood."
        ],
        "kortti": {
         "myy": "Souvenirs, knives, kuksa cups and leather goods",
         "tekee": "Partly its own, partly other makers’ products",
         "matka": "In Santa’s Gift House, in the middle of the village",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "If your trip is already over, you can look at kuksa cups and other woodwork in the [Lapland Gifts handicraft section](https://laplandgifts.com/handicrafts/).",
     "ankkuri": "Lapland Gifts handicraft section",
     "osoite": "https://laplandgifts.com/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Can you drink coffee from a kuksa cup?",
      "vastaus": "Yes, and it is the best drink to start with, because coffee seals the wood. After a month of use you can drink anything from it, says the kuksa maker."
     },
     {
      "id": "k2",
      "kysymys": "How do you clean a kuksa?",
      "vastaus": "Not with washing-up liquid. The maker we quote would not wash it at all, and rinses the cup only after soup."
     },
     {
      "id": "k3",
      "kysymys": "How do you treat a new kuksa with coffee?",
      "vastaus": "Leave coffee in the cup for two minutes and pour it away. After a couple of hours of drying, rub warm coffee grounds into the sides until they are dry."
     },
     {
      "id": "k4",
      "kysymys": "What type of wood is a kuksa made of?",
      "vastaus": "Birch burl or curly birch. Lauri Handicrafts in Rovaniemi makes cups from both, so you can compare them in the shop."
     },
     {
      "id": "k5",
      "kysymys": "Where can I buy a kuksa with my name on it?",
      "vastaus": "In Rovaniemi. Lauri Handicrafts engraves the name and Rovaniemi Souvenirs Shop burns it into the wood, both for free."
     }
    ]
   },
   "fi": {
    "title": "Kuksan käyttöönotto, hoito ja ostopaikat Lapissa",
    "kuvaus": "Näin uusi kuksa otetaan käyttöön kahvilla, miksi sitä ei pestä tiskiaineella ja mistä Lapista saa kuksan omalla nimellä.",
    "h1": "Kuksa, puinen kuppi, joka paranee käytössä",
    "johdanto": "Uusi kuksa maistuu ensin suolalta, ja moni halkeaa väärän neuvon takia. Tältä sivulta saat kuksantekijän ohjeen käyttöönottoon ja hoitoon sekä neljä liikettä, joista kupin voi ostaa Lapissa. Ohje on Lasse Laulaisen, joka oli Ylen haastattelun aikaan tehnyt kuksia lähes 30 vuotta.",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "Käyttöönotto onnistuu kahvilla",
      "luettelo": [
       "Kaada kuppiin kahvia ja anna sen olla kaksi minuuttia. Älä juo sitä, sillä puusta liukenee nyt suolaa.",
       "Kaada kahvi pois ja anna kupin kuivua pari tuntia.",
       "Ota suodatinpussista ruokalusikallinen lämpimiä, märkiä kahvinpuruja. Hiero niitä peukalolla lujasti seinämiin, kunnes purut kuivuvat."
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "Kahvin rasva imeytyy puuhun ja jättää pinnalle kalvon, joka hylkii vettä. Sen jälkeen kuksa ei ime juoman makua eikä halkea yhtä herkästi. Jos kupin mukana tuli oma ohje, noudata sitä, sillä kaikkia kuksia ei ole käsitelty samalla tavalla."
      ]
     },
     {
      "id": "virheet",
      "h2": "Kolme tapaa pilata kuksa",
      "kappaleet": [
       "Ensimmäinen on täyttää uusi kuppi viinalla. Neuvo kiertää yhä kaupoissakin, mutta Laulaisen mukaan viina menee puun läpi, ja seuraava kuuma tai kylmä juoma voi napsauttaa kupin halki. Toinen on tiskiaine, joka imeytyy puuhun ja maistuu seuraavassa kahvissa. Kolmas on lakattu kuppi, joka on hänestä koriste eikä kuksa lainkaan. Arkihoidoksi riittää, että juot ja jätät kupin kuivumaan. Hernekeiton jälkeen hänkin huuhtelee omansa."
      ]
     },
     {
      "id": "tunnistus",
      "h2": "Mistä näkee, mitä on ostamassa",
      "kappaleet": [
       "Lapissa kuksa tehdään koivun pahkasta tai visakoivusta. Keitetyn kupin ulkopinta maistuu suolalta, koska puu on keitetty suolavedessä. Vieressä samalla hyllyllä voi olla Kupilka, joka näyttää kuksalta mutta on puukuitua ja muovia. Se kestää konepesun ja sopii retkelle lapsen mukaan, mutta se tehdään Pohjois-Karjalassa eikä Lapissa."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Mistä kuksan voi ostaa",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Laurilla näkee rinnakkain pahkasta ja visakoivusta tehdyt kupit, yhden ja kahden sormen kahvat ja pienen ryyppykuksan. Osassa on koristeena poronsarvea. Verkkokaupan hinnat ovat noin 30 eurosta 130 euroon, ja nimen kaiverrus sisältyy niihin."
        ],
        "kortti": {
         "myy": "Puukkoja, kuksia ja poronsarvikoruja",
         "tekee": "Tekee itse omassa pajassa",
         "matka": "Rovaniemen keskustan tuntumassa",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Pajakylä",
        "kappaleet": [
         "Täällä nimi poltetaan puuhun samalla käynnillä eikä siitä veloiteta. Hyvä paikka silloin, kun koko perhe haluaa oman kupin ja Joulupukki odottaa vieressä."
        ],
        "kortti": {
         "myy": "Poronsarvikoruja, avaimenperiä ja kuksia",
         "tekee": "Tekee sarvityöt itse",
         "matka": "Pajakylässä napapiirin viivan vieressä",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi ja Äkäslompolo",
        "kappaleet": [
         "Hiihtolomalaisen lähin kuksakauppa on Wood Jewel. Kupit ja muut puutyöt tulevat yrityksen verstaalta Kolarista. Kysy nimikaiverruksesta erikseen, sillä ilmaiseksi se luvataan puukon terään."
        ],
        "kortti": {
         "myy": "Puukkoja, kuksia ja poronsarvitöitä",
         "tekee": "Tekee itse Kolarin verstaalla",
         "matka": "Levin keskustan kävelykadulla",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop, Pajakylä",
        "kappaleet": [
         "Tavallinen matkamuistokuksa löytyy Joulupukin Lahjatalosta. Kysy, onko kuppi öljytty tai lakattu, sillä kahvikäsittely on tarkoitettu käsittelemättömälle puulle."
        ],
        "kortti": {
         "myy": "Matkamuistoja, puukkoja, kuksia ja nahkatuotteita",
         "tekee": "Osin omia, osin muiden tuotteita",
         "matka": "Joulupukin Lahjatalossa Pajakylän keskellä",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Jos Lapin matka on jo ohi, kuksia ja muita puutöitä voi katsella [laplandgiftsin käsitöissä](https://laplandgifts.com/fi/handicrafts/).",
     "ankkuri": "laplandgiftsin käsitöissä",
     "osoite": "https://laplandgifts.com/fi/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Mitä kuksasta voi juoda?",
      "vastaus": "Aloita kahvilla. Kun kuppi on ollut käytössä kuukauden, siitä voi kuksantekijän mukaan juoda mitä vain."
     },
     {
      "id": "k2",
      "kysymys": "Pitääkö kuksa pestä?",
      "vastaus": "Ei tiskiaineella. Kuksantekijä jättäisi sen kokonaan pesemättä ja huuhtelee kupin vain keiton jälkeen."
     },
     {
      "id": "k3",
      "kysymys": "Miten kuksa käsitellään kahvilla?",
      "vastaus": "Ensin kahvi seisoo kupissa kaksi minuuttia ja kaadetaan pois. Parin tunnin kuivumisen jälkeen seinämiin hierotaan lämpimiä kahvinpuruja, kunnes ne ovat kuivia."
     },
     {
      "id": "k4",
      "kysymys": "Mistä puusta kuksa tehdään?",
      "vastaus": "Koivun pahkasta tai visakoivusta. Rovaniemellä Lauri Handicrafts tekee kuppeja molemmista, joten eron voi katsoa kaupassa."
     },
     {
      "id": "k5",
      "kysymys": "Mistä saa kuksan omalla nimellä?",
      "vastaus": "Rovaniemeltä. Lauri Handicrafts kaivertaa nimen ja Rovaniemi Souvenirs Shop polttaa sen puuhun, kumpikin ilmaiseksi."
     }
    ]
   },
   "de": {
    "title": "Kuksa pflegen und kaufen, Tipps aus Lappland",
    "kuvaus": "Wie Sie eine neue Kuksa mit Kaffee vorbereiten, warum Spülmittel tabu ist und wo Sie in Lappland eine Kuksa mit Ihrem Namen bekommen.",
    "h1": "Die Kuksa, ein Holzbecher, der mit der Zeit besser wird",
    "johdanto": "Eine neue Kuksa schmeckt anfangs nach Salz, und viele reißen wegen falscher Ratschläge. Hier finden Sie Anleitungen aus erster Hand zum Vorbereiten und Pflegen sowie vier Läden in Lappland, die Kuksas verkaufen. Die Tipps stammen von Lasse Laulainen, zum Zeitpunkt des Interviews mit dem Rundfunk Yle schon fast 30 Jahre in der Kuksa-Herstellung.",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "Mit Kaffee vorbereiten",
      "luettelo": [
       "Gießen Sie Kaffee in den Becher und warten Sie zwei Minuten. Trinken Sie ihn nicht, denn er zieht Salz aus dem Holz.",
       "Schütten Sie den Kaffee weg und lassen Sie den Becher ein paar Stunden trocknen.",
       "Nehmen Sie einen Esslöffel warmen, feuchten Kaffeesatz aus dem Filter. Reiben Sie ihn mit dem Daumen kräftig in die Wände, bis der Satz trocken ist."
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "Die Öle des Kaffees ziehen ins Holz und bilden einen Film, der Wasser abweist. Danach nimmt der Becher keinen Geschmack mehr an und reißt nicht so leicht. Lag Ihrer Kuksa eine eigene Anleitung bei, folgen Sie dieser, denn nicht jede Kuksa ist gleich behandelt."
      ]
     },
     {
      "id": "virheet",
      "h2": "Drei Wege, eine Kuksa zu ruinieren",
      "kappaleet": [
       "Der erste ist, einen neuen Becher mit Hochprozentigem zu füllen. Diesen Rat hört man sogar in Läden, doch laut Laulainen geht Schnaps durch das Holz hindurch, und das nächste heiße oder kalte Getränk kann den Becher sprengen. Der zweite ist Spülmittel, das ins Holz zieht und im nächsten Kaffee wieder auftaucht. Der dritte ist Lack. Ein lackierter Becher ist für Laulainen Dekoration und keine Kuksa. Im Alltag genügt es, zu trinken und den Becher trocknen zu lassen. Nach Erbsensuppe spült auch Laulainen ihn aus."
      ]
     },
     {
      "id": "tunnistus",
      "h2": "So sehen Sie, was Sie kaufen",
      "kappaleet": [
       "In Lappland macht man Kuksas aus Birkenmaserknollen oder aus Maserbirke. Ein gekochter Becher schmeckt außen salzig, weil das Holz in Salzwasser gekocht wurde. Im selben Regal steht vielleicht eine Kupilka, die wie eine Kuksa aussieht, aber aus Holzfaser und Kunststoff besteht. Sie darf in die Spülmaschine und ist praktisch für Kinder beim Wandern, kommt aber aus Nordkarelien und nicht aus Lappland."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Wo Sie eine Kuksa kaufen können",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Bei Lauri vergleichen Sie Maserknolle und Maserbirke direkt nebeneinander, mit Griff für einen oder zwei Finger, und es gibt auch eine kleine für Schnaps. Einige sind mit Rentiergeweih verziert. Im Onlineshop liegen die Preise bei etwa 30 bis 130 Euro, die Namensgravur ist enthalten."
        ],
        "kortti": {
         "myy": "Messer, Kuksas und Schmuck aus Rentiergeweih",
         "tekee": "Fertigt in der eigenen Werkstatt",
         "matka": "Nah am Zentrum von Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Weihnachtsmanndorf",
        "kappaleet": [
         "Hier wird Ihr Name ins Holz gebrannt, während Sie warten, und das kostenlos. Ein guter Halt, wenn die ganze Familie je einen Becher möchte und der Weihnachtsmann nebenan wartet."
        ],
        "kortti": {
         "myy": "Geweihschmuck, Schlüsselanhänger und Kuksas",
         "tekee": "Fertigt die Geweihprodukte selbst",
         "matka": "Im Weihnachtsmanndorf, neben der Polarkreislinie",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi und Äkäslompolo",
        "kappaleet": [
         "Im Skiurlaub ist Wood Jewel wahrscheinlich der nächste Kuksa-Laden. Becher und andere Holzwaren kommen aus der firmeneigenen Werkstatt in Kolari. Fragen Sie nach der Gravur, denn kostenlos ist sie bei Messerklingen."
        ],
        "kortti": {
         "myy": "Messer, Kuksas und Geweihprodukte",
         "tekee": "Fertigt in der eigenen Werkstatt in Kolari",
         "matka": "In der Fußgängerzone im Zentrum von Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop, Weihnachtsmanndorf",
        "kappaleet": [
         "Eine gewöhnliche Souvenir-Kuksa finden Sie im Geschenkehaus. Fragen Sie, ob der Becher geölt oder lackiert ist, denn die Kaffeebehandlung ist für unbehandeltes Holz gedacht."
        ],
        "kortti": {
         "myy": "Souvenirs, Messer, Kuksas und Lederwaren",
         "tekee": "Teils eigene, teils fremde Produkte",
         "matka": "Im Geschenkehaus mitten im Dorf",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Ist Ihre Reise schon vorbei, finden Sie Kuksas und andere Holzarbeiten in der [Handwerksabteilung von Lapland Gifts](https://laplandgifts.com/de/handicrafts/).",
     "ankkuri": "Handwerksabteilung von Lapland Gifts",
     "osoite": "https://laplandgifts.com/de/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Kann man aus einer Kuksa Kaffee trinken?",
      "vastaus": "Ja, und Kaffee ist sogar das beste erste Getränk, denn er versiegelt das Holz. Nach einem Monat Gebrauch können Sie alles daraus trinken, sagt Lasse Laulainen."
     },
     {
      "id": "k2",
      "kysymys": "Wie reinigt man eine Kuksa?",
      "vastaus": "Nicht mit Spülmittel. Lasse Laulainen würde sie gar nicht waschen und spült den Becher nur nach Suppe aus."
     },
     {
      "id": "k3",
      "kysymys": "Wie behandelt man eine neue Kuksa mit Kaffee?",
      "vastaus": "Lassen Sie Kaffee zwei Minuten im Becher stehen und schütten Sie ihn weg. Nach ein paar Stunden Trocknen reiben Sie warmen Kaffeesatz in die Wände, bis er trocken ist."
     },
     {
      "id": "k4",
      "kysymys": "Aus welchem Holz ist eine Kuksa?",
      "vastaus": "Aus Birkenmaserknolle oder Maserbirke. Lauri Handicrafts in Rovaniemi fertigt Becher aus beidem, Sie können sie dort also vergleichen."
     },
     {
      "id": "k5",
      "kysymys": "Wo kann ich eine Kuksa mit meinem Namen kaufen?",
      "vastaus": "In Rovaniemi. Lauri Handicrafts graviert den Namen, und der Rovaniemi Souvenirs Shop brennt ihn ins Holz, beides kostenlos."
     }
    ]
   },
   "ja": {
    "title": "ククサの使い始めと手入れ、ラップランドで買える店",
    "kuvaus": "新しいククサの使い始めはコーヒーで。食器用洗剤で洗ってはいけない理由と、名前入りのククサをラップランドで買える店を紹介します。",
    "h1": "使うほどによくなる木のカップ、ククサ",
    "johdanto": "新しいククサ（木のカップ）は、最初は塩の味がします。そして、間違った助言のせいで割れてしまうものも少なくありません。このページでは、ククサ職人が教える使い始めの方法とお手入れ、ラップランドでククサを買える4軒の店を紹介します。教えてくれるのはLasse Laulainenさん。フィンランドの公共放送Yleの取材を受けた時点で、30年近くククサを作っていました。",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "使い始めはコーヒーで",
      "luettelo": [
       "カップにコーヒーを注ぎ、2分置きます。木から塩分が溶け出しているので、このコーヒーは飲まないでください。",
       "コーヒーを捨て、カップを2時間ほど乾かします。",
       "フィルターから、温かく湿ったコーヒーかすを大さじ1杯取ります。親指で内側に強くすり込み、かすが乾くまで続けます。"
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "コーヒーの油分が木に染み込み、表面に水をはじく膜を作ります。こうしておけば、ククサは飲み物の味を吸わず、割れにくくもなります。カップに説明書が付いていたら、そちらに従ってください。どのククサも同じ処理がされているとは限りません。"
      ]
     },
     {
      "id": "virheet",
      "h2": "ククサをだめにする3つのこと",
      "kappaleet": [
       "1つ目は、新しいカップを強い酒で満たすことです。今も店で勧められることがありますが、Laulainenさんによると、酒は木を通り抜けてしまい、次に熱いものや冷たいものを注いだときにカップが割れることがあります。2つ目は食器用洗剤です。木に染み込み、次のコーヒーに味が出ます。3つ目はニスを塗ったカップです。Laulainenさんに言わせれば、それは飾り物で、そもそもククサではありません。普段のお手入れは、飲んだあと乾かしておくだけで十分です。エンドウ豆のスープのあとは、Laulainenさんも自分のククサをすすぎます。"
      ]
     },
     {
      "id": "tunnistus",
      "h2": "何を買うのか見分けるには",
      "kappaleet": [
       "ラップランドのククサは、白樺のこぶかカーリーバーチ（縮れ杢の白樺）で作られます。煮て作ったカップの外側は塩の味がします。木を塩水で煮ているからです。同じ棚に、Kupilkaが並んでいることもあります。ククサに似ていますが、素材は木の繊維とプラスチックです。食洗機で洗えて、ハイキングで子どもに持たせるのにも便利ですが、作られているのはラップランドではなく北カルヤラ地方です。"
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "ククサを買える店",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts、ロヴァニエミ",
        "kappaleet": [
         "Lauriでは、白樺のこぶのカップとカーリーバーチのカップを並べて見比べられます。持ち手は指1本用と2本用があり、強いお酒用の小さなククサも並びます。トナカイの角で飾ったものもあります。オンラインショップの価格は約30ユーロから130ユーロで、名前の彫刻も含まれています。"
        ],
        "kortti": {
         "myy": "ナイフ、ククサ、トナカイの角のジュエリー",
         "tekee": "自社工房で制作",
         "matka": "ロヴァニエミ中心部の近く",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop、サンタクロース村",
        "kappaleet": [
         "ここでは、その場で名前を木に焼き付けてもらえて、料金もかかりません。家族みんなが自分のカップを欲しがり、すぐ隣でサンタクロースが待っているときにぴったりの店です。"
        ],
        "kortti": {
         "myy": "トナカイの角のジュエリー、キーホルダー、ククサ",
         "tekee": "角細工を自ら制作",
         "matka": "サンタクロース村、北極圏の境界線の隣",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel、レヴィとアカスロンポロ",
        "kappaleet": [
         "スキー旅行中の方にいちばん近いククサの店は、Wood Jewelです。カップなどの木工品は、コラリにある自社工房から届きます。無料とされているのはナイフの刃への名入れなので、ククサの名入れについては別に聞いてみてください。"
        ],
        "kortti": {
         "myy": "ナイフ、ククサ、トナカイの角細工",
         "tekee": "コラリの自社工房で制作",
         "matka": "レヴィ中心部の歩行者専用通り",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop、サンタクロース村",
        "kappaleet": [
         "一般的なお土産用のククサは、サンタクロースのギフトハウスで見つかります。オイル仕上げか、ニス塗りかを聞いておきましょう。コーヒーを使う方法は、何も処理していない木のためのものです。"
        ],
        "kortti": {
         "myy": "お土産、ナイフ、ククサ、革製品",
         "tekee": "一部は自社製、一部は他の作り手の品",
         "matka": "村の中央、サンタクロースのギフトハウス内",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "旅がもう終わった方は、[Lapland Giftsの手工芸品コーナー](https://laplandgifts.com/ja/handicrafts/)でククサなどの木工品をご覧ください。",
     "ankkuri": "Lapland Giftsの手工芸品コーナー",
     "osoite": "https://laplandgifts.com/ja/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "ククサで何を飲めますか？",
      "vastaus": "まずはコーヒーから始めましょう。ひと月使ったあとは何を飲んでもかまわないと、ククサ職人は話しています。"
     },
     {
      "id": "k2",
      "kysymys": "ククサは洗ったほうがいいですか？",
      "vastaus": "食器用洗剤では洗わないでください。ククサ職人に言わせればまったく洗わなくてよく、自分のカップをすすぐのもスープのあとだけです。"
     },
     {
      "id": "k3",
      "kysymys": "ククサの使い始めに、コーヒーでどう手入れしますか？",
      "vastaus": "まずコーヒーを入れて2分置き、捨てます。2時間ほど乾かしたら、温かいコーヒーかすを内側にすり込み、かすが乾くまで続けます。"
     },
     {
      "id": "k4",
      "kysymys": "ククサはどんな木で作られていますか？",
      "vastaus": "白樺のこぶか、カーリーバーチです。ロヴァニエミのLauri Handicraftsは両方の素材で作っているので、店で違いを見比べられます。"
     },
     {
      "id": "k5",
      "kysymys": "名前入りのククサはどこで買えますか？",
      "vastaus": "ロヴァニエミで買えます。Lauri Handicraftsは名前を彫り、Rovaniemi Souvenirs Shopは木に焼き付けてくれます。どちらも無料です。"
     }
    ]
   },
   "es": {
    "title": "Taza kuksa, cómo estrenarla, cuidarla y dónde comprarla",
    "kuvaus": "Cómo estrenar una kuksa nueva con café, por qué no se lava con detergente y dónde comprar en Laponia una taza kuksa con su nombre.",
    "h1": "La kuksa, una taza de madera que mejora con el uso",
    "johdanto": "Una kuksa nueva sabe al principio a sal, y muchas se agrietan por culpa de un mal consejo. En esta página encontrará las instrucciones de un artesano para estrenarla y cuidarla, además de cuatro tiendas de Laponia donde comprarla. Las instrucciones son de Lasse Laulainen, que llevaba casi 30 años haciendo kuksas en el momento de la entrevista con Yle, la radiotelevisión pública finlandesa.",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "Cómo estrenarla con café",
      "luettelo": [
       "Vierta café en la taza y déjelo reposar dos minutos. No se lo beba, porque está sacando la sal de la madera.",
       "Tire el café y deje que la taza se seque durante un par de horas.",
       "Tome del filtro una cucharada sopera de posos de café calientes y mojados. Frótelos con fuerza contra las paredes con el pulgar hasta que se sequen."
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "La grasa del café penetra en la madera y deja en la superficie una película que repele el agua. A partir de entonces, la kuksa no absorbe el sabor de la bebida ni se agrieta con tanta facilidad. Si la taza venía con sus propias instrucciones, sígalas, porque no todas las kuksas se han tratado igual."
      ]
     },
     {
      "id": "virheet",
      "h2": "Tres formas de estropear una kuksa",
      "kappaleet": [
       "La primera es llenar de alcohol fuerte una taza nueva. El consejo circula todavía incluso en las tiendas, pero según Laulainen el alcohol atraviesa la madera, y la siguiente bebida caliente o fría puede partir la taza. La segunda es el detergente, que penetra en la madera y se nota en el sabor del siguiente café. La tercera es el barniz. Para Laulainen, una taza barnizada es un adorno y no una kuksa. En el día a día basta con beber y dejar que la taza se seque. Después de una sopa de guisantes, también Laulainen enjuaga la suya."
      ]
     },
     {
      "id": "tunnistus",
      "h2": "Cómo saber qué está comprando",
      "kappaleet": [
       "En Laponia, la kuksa se hace de nudo de abedul o de abedul rizado. El exterior de una taza hervida sabe a sal, porque la madera se ha cocido en agua salada. En el mismo estante puede haber una Kupilka, que parece una kuksa pero es de fibra de madera y plástico. Aguanta el lavavajillas y va bien para que un niño la lleve de excursión, pero se fabrica en Carelia del Norte y no en Laponia."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Dónde comprar una kuksa",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "En Lauri verá juntas las tazas de nudo de abedul y las de abedul rizado, asas para uno y para dos dedos y una kuksa pequeña de chupito. Algunas llevan adornos de asta de reno. En la tienda online, los precios van de unos 30 a 130 euros, con el grabado del nombre incluido."
        ],
        "kortti": {
         "myy": "Cuchillos, kuksas y joyas de asta de reno",
         "tekee": "Se hace en su propio taller",
         "matka": "Cerca del centro de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Pueblo de Papá Noel",
        "kappaleet": [
         "Aquí marcan el nombre a fuego en la madera durante la misma visita y no cobran por ello. Es un buen sitio cuando toda la familia quiere su propia taza y Papá Noel espera al lado."
        ],
        "kortti": {
         "myy": "Joyas de asta de reno, llaveros y kuksas",
         "tekee": "Hace sus propias piezas de asta",
         "matka": "En el Pueblo de Papá Noel, junto a la línea del Círculo Polar",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi y Äkäslompolo",
        "kappaleet": [
         "Si está de vacaciones de esquí, la tienda de kuksas más cercana es Wood Jewel. Las tazas y los demás objetos de madera vienen del taller de la empresa en Kolari. Pregunte aparte por el grabado del nombre, porque el que se ofrece gratis es el de la hoja del puukko, el cuchillo finlandés."
        ],
        "kortti": {
         "myy": "Cuchillos, kuksas y piezas de asta de reno",
         "tekee": "Se hace en su propio taller de Kolari",
         "matka": "En la calle peatonal del centro de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop, Pueblo de Papá Noel",
        "kappaleet": [
         "La kuksa corriente de recuerdo la encontrará en la Casa de Regalos de Papá Noel. Pregunte si la taza está aceitada o barnizada, porque el tratamiento con café es para madera sin tratar."
        ],
        "kortti": {
         "myy": "Recuerdos, cuchillos, kuksas y artículos de cuero",
         "tekee": "En parte productos propios, en parte de otros",
         "matka": "En la Casa de Regalos de Papá Noel, en medio del pueblo",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Si el viaje a Laponia ya ha terminado, puede ver kuksas y otros objetos de madera en la [sección de artesanía de Lapland Gifts](https://laplandgifts.com/es/handicrafts/).",
     "ankkuri": "sección de artesanía de Lapland Gifts",
     "osoite": "https://laplandgifts.com/es/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Qué se puede beber en una kuksa?",
      "vastaus": "Empiece con café. Cuando la taza lleve un mes de uso, podrá beber en ella cualquier cosa, según el artesano que da estos consejos."
     },
     {
      "id": "k2",
      "kysymys": "¿Hay que lavar la kuksa?",
      "vastaus": "Con detergente, no. El artesano no la lavaría nunca y solo enjuaga la taza después de una sopa."
     },
     {
      "id": "k3",
      "kysymys": "¿Cómo se trata una kuksa con café?",
      "vastaus": "Primero se deja café en la taza durante dos minutos y se tira. Tras un par de horas de secado, se frotan las paredes con posos de café calientes hasta que estén secos."
     },
     {
      "id": "k4",
      "kysymys": "¿De qué madera se hace la kuksa?",
      "vastaus": "De nudo de abedul o de abedul rizado. En Rovaniemi, Lauri Handicrafts hace tazas de los dos tipos, así que puede ver la diferencia en la tienda."
     },
     {
      "id": "k5",
      "kysymys": "¿Dónde comprar una kuksa con mi nombre?",
      "vastaus": "En Rovaniemi. Lauri Handicrafts graba el nombre y Rovaniemi Souvenirs Shop lo marca a fuego en la madera, en los dos casos gratis."
     }
    ]
   },
   "pt-BR": {
    "title": "Caneca kuksa, preparo, cuidados e onde comprar na Lapônia",
    "kuvaus": "Como preparar uma kuksa nova com café, por que não lavar a caneca de madeira com detergente e onde comprar uma com o seu nome na Lapônia.",
    "h1": "Kuksa, a caneca de madeira que melhora com o uso",
    "johdanto": "A kuksa nova tem gosto de sal no começo, e muitas racham por causa de um conselho errado. Aqui você encontra as instruções de quem faz kuksas para preparar e conservar a caneca, e quatro lojas da Lapônia onde comprar a sua. As instruções são de Lasse Laulainen, que fazia kuksas havia quase 30 anos quando deu entrevista à Yle, a rádio e TV pública da Finlândia.",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "O preparo é com café",
      "luettelo": [
       "Despeje café na caneca e deixe por dois minutos. Não beba, porque o café está tirando o sal da madeira.",
       "Jogue o café fora e deixe a caneca secar por umas duas horas.",
       "Pegue do filtro uma colher de sopa de borra de café morna e molhada. Esfregue com força nas paredes da caneca, com o polegar, até a borra secar."
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "A gordura do café penetra na madeira e deixa na superfície uma película que repele a água. Depois disso, a kuksa não absorve o gosto da bebida nem racha com tanta facilidade. Se a caneca veio com instruções próprias, siga o que elas dizem, porque nem toda kuksa foi tratada do mesmo jeito."
      ]
     },
     {
      "id": "virheet",
      "h2": "Três jeitos de estragar uma kuksa",
      "kappaleet": [
       "O primeiro é encher a caneca nova com bebida destilada. O conselho ainda circula até nas lojas, mas, segundo Laulainen, o destilado atravessa a madeira, e a próxima bebida quente ou fria pode rachar a caneca. O segundo é o detergente, que penetra na madeira e aparece no gosto do café seguinte. O terceiro é a caneca envernizada, que para Laulainen é um enfeite e nem chega a ser kuksa. No dia a dia, basta beber e deixar a caneca secar. Depois de uma sopa de ervilha, até Laulainen enxágua a sua."
      ]
     },
     {
      "id": "tunnistus",
      "h2": "Como saber o que você está comprando",
      "kappaleet": [
       "Na Lapônia, a kuksa é feita de nó de bétula ou de bétula de veio ondulado. O lado de fora de uma caneca fervida tem gosto de sal, porque a madeira foi fervida em água salgada. Na mesma prateleira pode haver uma Kupilka, que parece uma kuksa, mas é de fibra de madeira e plástico. Ela pode ir à lava-louças e é boa para levar em um passeio com crianças, mas é feita na Carélia do Norte, não na Lapônia."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Onde comprar uma kuksa",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Na Lauri, você vê lado a lado canecas de nó de bétula e de bétula de veio ondulado, com alças para um ou dois dedos, e uma kuksa pequena, do tamanho de uma dose. Algumas são enfeitadas com chifre de rena. Na loja online, os preços vão de cerca de 30 a 130 euros, com a gravação do nome incluída."
        ],
        "kortti": {
         "myy": "Facas, kuksas e joias de chifre de rena",
         "tekee": "Faz as peças na própria oficina",
         "matka": "Perto do centro de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Vila do Papai Noel",
        "kappaleet": [
         "Aqui o nome é gravado a fogo na madeira durante a visita, sem cobrança. É uma boa parada quando cada um da família quer a própria caneca e o Papai Noel espera ali ao lado."
        ],
        "kortti": {
         "myy": "Joias de chifre de rena, chaveiros e kuksas",
         "tekee": "Faz as próprias peças de chifre",
         "matka": "Na Vila do Papai Noel, junto à linha do Círculo Polar",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi e Äkäslompolo",
        "kappaleet": [
         "Para quem está em férias de esqui, a loja de kuksas mais próxima é a Wood Jewel. As canecas e outras peças de madeira vêm da oficina da empresa, em Kolari. Pergunte à parte sobre a gravação do nome na kuksa, porque a promessa de gravação grátis vale para a lâmina das facas."
        ],
        "kortti": {
         "myy": "Facas, kuksas e peças de chifre de rena",
         "tekee": "Faz as peças na própria oficina, em Kolari",
         "matka": "No calçadão do centro de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop, Vila do Papai Noel",
        "kappaleet": [
         "Na Casa de Presentes do Papai Noel você encontra a kuksa comum, de lembrança. Pergunte se a caneca recebeu óleo ou verniz, porque o preparo com café é para madeira sem tratamento."
        ],
        "kortti": {
         "myy": "Lembranças, facas, kuksas e artigos de couro",
         "tekee": "Parte é própria, parte é de outros fabricantes",
         "matka": "Na Casa de Presentes do Papai Noel, no meio da vila",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Se a viagem à Lapônia já acabou, você pode ver kuksas e outras peças de madeira na [seção de artesanato do Lapland Gifts](https://laplandgifts.com/br/handicrafts/).",
     "ankkuri": "seção de artesanato do Lapland Gifts",
     "osoite": "https://laplandgifts.com/br/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "O que dá para beber na kuksa?",
      "vastaus": "Comece pelo café. Quando a caneca já tiver um mês de uso, dá para beber qualquer coisa nela, diz Lasse Laulainen, que faz kuksas."
     },
     {
      "id": "k2",
      "kysymys": "Precisa lavar a kuksa?",
      "vastaus": "Com detergente, não. Lasse Laulainen, que faz kuksas, nem lavaria a caneca e só enxágua a sua depois de sopa."
     },
     {
      "id": "k3",
      "kysymys": "Como tratar a kuksa com café?",
      "vastaus": "Primeiro, deixe o café na caneca por dois minutos e jogue fora. Depois de umas duas horas secando, esfregue borra de café morna nas paredes até a borra secar."
     },
     {
      "id": "k4",
      "kysymys": "De que madeira é feita a kuksa?",
      "vastaus": "De nó de bétula ou de bétula de veio ondulado. Em Rovaniemi, a Lauri Handicrafts faz canecas dos dois tipos, então você pode ver a diferença na loja."
     },
     {
      "id": "k5",
      "kysymys": "Onde comprar uma kuksa com meu nome?",
      "vastaus": "Em Rovaniemi. A Lauri Handicrafts grava o nome na caneca, e a Rovaniemi Souvenirs Shop grava a fogo na madeira, as duas de graça."
     }
    ]
   },
   "zh-CN": {
    "title": "kuksa 木杯怎么用、怎么养，在拉普兰哪里买",
    "kuvaus": "新的 kuksa 木杯第一次使用前怎样用咖啡处理，为什么不能用洗洁精，在拉普兰哪里能买到带自己名字的 kuksa，本页都有说明。",
    "h1": "kuksa，越用越好的木杯",
    "johdanto": "新的 kuksa 木杯，一开始会有咸味，而不少杯子因为错误的建议开裂。本页有 kuksa 制作者讲的首次使用和保养方法，还有四家在拉普兰买得到杯子的店。方法来自 Lasse Laulainen，在接受芬兰广播公司 Yle 采访时，Laulainen 已经做了将近 30 年 kuksa。",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "首次使用，用咖啡处理",
      "luettelo": [
       "往杯里倒入咖啡，静置两分钟。这杯咖啡不要喝，因为木头里的盐正在溶出来。",
       "把咖啡倒掉，让杯子晾两个小时左右。",
       "从咖啡滤纸里取一汤匙温热的湿咖啡渣。用拇指把它用力抹擦在杯壁上，直到咖啡渣变干。"
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "咖啡里的油脂渗进木头，在表面留下一层防水的膜。之后 kuksa 不再吸收饮料的味道，也没那么容易开裂。如果杯子附有说明，请按说明做，因为并不是每个 kuksa 的处理方式都一样。"
      ]
     },
     {
      "id": "virheet",
      "h2": "毁掉 kuksa 的三种做法",
      "kappaleet": [
       "第一种是往新杯子里倒满烈酒。就连店里也还有人这样建议，但 Laulainen 说，烈酒会穿透木头，接下来倒进热饮或冷饮，杯子就可能裂开。第二种是洗洁精，它会渗进木头，下次喝咖啡就能尝出来。第三种是上了清漆的杯子，在 Laulainen 看来，那是摆设，根本不算 kuksa。日常保养很简单，喝完晾干就行。喝过豌豆汤之后，Laulainen 也会把自己的杯子冲一冲。"
      ]
     },
     {
      "id": "tunnistus",
      "h2": "怎么看出自己买的是什么",
      "kappaleet": [
       "在拉普兰，kuksa 用桦树瘤或卷纹桦木制作。煮过的杯子，外壁有咸味，因为木头在盐水里煮过。同一个货架上可能还摆着 Kupilka，它看上去像 kuksa，其实是木纤维加塑料。它可以放进洗碗机，带孩子徒步时很合适，但产地是北卡累利阿，不是拉普兰。"
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "在哪里买 kuksa",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts，罗瓦涅米",
        "kappaleet": [
         "在 Lauri，可以把桦树瘤和卷纹桦木做的杯子放在一起比较，有单指和双指的杯柄，还有喝烈酒用的小 kuksa。有些用驯鹿角装饰。网店价格约 30 到 130 欧元，已包含刻名字。"
        ],
        "kortti": {
         "myy": "小刀、kuksa 木杯和驯鹿角首饰",
         "tekee": "在自家工坊制作",
         "matka": "罗瓦涅米市中心附近",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop，圣诞老人村",
        "kappaleet": [
         "在这里，名字当场就能烙在木头上，不收费。如果全家每人都想要一个杯子，而圣诞老人就在旁边等着，来这里正合适。"
        ],
        "kortti": {
         "myy": "驯鹿角首饰、钥匙扣和 kuksa 木杯",
         "tekee": "自家制作驯鹿角制品",
         "matka": "圣诞老人村，北极圈标线旁边",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel，莱维和阿卡斯隆波洛",
        "kappaleet": [
         "来滑雪度假的话，离您最近的 kuksa 店就是 Wood Jewel。杯子和其他木制品来自公司在科拉里的工坊。杯子刻名字请另外询问，因为店家承诺免费的是芬兰小刀 puukko 的刀身。"
        ],
        "kortti": {
         "myy": "小刀、kuksa 木杯和驯鹿角制品",
         "tekee": "在科拉里的自家工坊制作",
         "matka": "莱维中心的步行街上",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop，圣诞老人村",
        "kappaleet": [
         "普通的纪念品 kuksa，可以在圣诞老人礼品屋买到。请问清杯子有没有上过油或清漆，因为咖啡处理只适合未经处理的木头。"
        ],
        "kortti": {
         "myy": "纪念品、小刀、kuksa 木杯和皮具",
         "tekee": "一部分自产，一部分来自其他制作者",
         "matka": "圣诞老人村中央的圣诞老人礼品屋内",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "如果拉普兰之行已经结束，可以在 [Lapland Gifts 的手工艺品专区](https://laplandgifts.com/cn/handicrafts/)看看 kuksa 和其他木制品。",
     "ankkuri": "Lapland Gifts 的手工艺品专区",
     "osoite": "https://laplandgifts.com/cn/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "kuksa 可以用来喝什么？",
      "vastaus": "先从咖啡开始。kuksa 制作者说，杯子用上一个月之后，喝什么都可以。"
     },
     {
      "id": "k2",
      "kysymys": "kuksa 要洗吗？",
      "vastaus": "不要用洗洁精。kuksa 制作者主张完全不洗，自己也只在喝过汤之后冲一下。"
     },
     {
      "id": "k3",
      "kysymys": "怎样用咖啡处理 kuksa？",
      "vastaus": "先让咖啡在杯里静置两分钟，然后倒掉。晾两个小时左右后，用温热的咖啡渣抹擦杯壁，直到咖啡渣变干。"
     },
     {
      "id": "k4",
      "kysymys": "kuksa 是用什么木头做的？",
      "vastaus": "桦树瘤或卷纹桦木。罗瓦涅米的 Lauri Handicrafts 两种都做，可以在店里看出区别。"
     },
     {
      "id": "k5",
      "kysymys": "哪里能买到带自己名字的 kuksa？",
      "vastaus": "在罗瓦涅米。Lauri Handicrafts 会刻名字，Rovaniemi Souvenirs Shop 会把名字烙在木头上，两家都免费。"
     }
    ]
   },
   "ko": {
    "title": "쿡사 길들이기와 관리법, 라플란드 구입처",
    "kuvaus": "새 쿡사를 커피로 길들이는 방법, 주방 세제로 씻으면 안 되는 이유, 라플란드에서 이름을 새긴 쿡사를 살 수 있는 곳을 안내합니다.",
    "h1": "쓸수록 좋아지는 나무 컵, 쿡사",
    "johdanto": "나무 컵 쿡사(kuksa)는 새것일 때 짠맛이 나고, 잘못된 조언 때문에 갈라지는 것도 많습니다. 이 페이지에는 쿡사를 만드는 사람이 알려 주는 길들이기와 관리법, 그리고 라플란드에서 컵을 살 수 있는 가게 네 곳이 있습니다. 조언을 한 사람은 Lasse Laulainen으로, 핀란드 방송사 Yle와 인터뷰할 당시 30년 가까이 쿡사를 만들어 왔습니다.",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "커피로 길들이기",
      "luettelo": [
       "컵에 커피를 붓고 2분 동안 그대로 두세요. 나무에서 소금기가 빠져나오는 중이니 마시지 마세요.",
       "커피를 따라 버리고 컵을 두어 시간 말리세요.",
       "커피 필터에서 따뜻하고 젖은 커피 찌꺼기를 한 큰술 덜어 내세요. 찌꺼기가 마를 때까지 엄지손가락으로 컵 안쪽 벽에 힘주어 문지르세요."
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "커피의 기름이 나무에 스며들어 표면에 물을 밀어내는 막을 남깁니다. 그러면 쿡사가 음료 맛을 빨아들이지 않고 쉽게 갈라지지도 않습니다. 모든 쿡사가 같은 방식으로 처리된 것은 아니니, 컵에 설명서가 딸려 있다면 그것을 따르세요."
      ]
     },
     {
      "id": "virheet",
      "h2": "쿡사를 망치는 세 가지 방법",
      "kappaleet": [
       "첫째는 새 컵에 독한 술을 가득 붓는 것입니다. 이런 조언은 가게에서도 여전히 들을 수 있지만, Laulainen에 따르면 독한 술은 나무를 통과해 버리고, 그다음에 담는 뜨겁거나 찬 음료 때문에 컵이 쩍 갈라질 수 있습니다. 둘째는 주방 세제로, 나무에 스며들었다가 다음 커피에서 맛이 납니다. 셋째는 니스를 칠한 컵입니다. Laulainen이 보기에 그런 컵은 장식품이지 쿡사가 아닙니다. 평소에는 마시고 나서 마르게 두기만 하면 충분합니다. 완두콩 수프를 먹은 뒤에는 Laulainen도 자기 컵을 헹굽니다."
      ]
     },
     {
      "id": "tunnistus",
      "h2": "무엇을 사는지 알아보는 법",
      "kappaleet": [
       "라플란드에서 쿡사는 자작나무 옹이혹이나 컬리버치(물결무늬 자작나무)로 만듭니다. 삶은 컵은 겉면에서 짠맛이 나는데, 나무를 소금물에 삶았기 때문입니다. 같은 선반 바로 옆에 Kupilka가 있을 수도 있습니다. 쿡사처럼 보이지만 목섬유와 플라스틱으로 만든 컵입니다. 식기세척기에 넣어도 되고 아이와 함께 가는 나들이에 알맞지만, 라플란드가 아니라 북카렐리야에서 만듭니다."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "쿡사를 살 수 있는 곳",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, 로바니에미",
        "kappaleet": [
         "Lauri에서는 옹이혹으로 만든 컵과 컬리버치로 만든 컵을 나란히 볼 수 있습니다. 손잡이는 손가락 하나용과 두 개용이 있고, 독한 술을 한 모금 마시는 작은 쿡사도 있습니다. 일부는 순록 뿔로 장식했습니다. 온라인 상점 가격은 약 30유로에서 130유로이며, 이름 새김이 포함되어 있습니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 쿡사 컵, 순록 뿔 장신구",
         "tekee": "자체 공방에서 직접 제작",
         "matka": "로바니에미 시내 근처",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, 산타클로스 마을",
        "kappaleet": [
         "이곳에서는 들른 자리에서 바로 나무를 태워 이름을 넣어 주고 돈은 받지 않습니다. 온 가족이 각자 컵을 갖고 싶어 하고 산타클로스가 바로 옆에서 기다릴 때 좋은 곳입니다."
        ],
        "kortti": {
         "myy": "순록 뿔 장신구, 열쇠고리, 쿡사 컵",
         "tekee": "순록 뿔 제품을 직접 제작",
         "matka": "산타클로스 마을, 북극권 경계선 옆",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, 레비와 애캐슬롬폴로",
        "kappaleet": [
         "스키 여행을 왔다면 가장 가까운 쿡사 가게는 Wood Jewel입니다. 컵과 다른 목공예품은 콜라리에 있는 회사 공방에서 옵니다. 무료로 새겨 준다고 약속하는 것은 핀란드 칼 푸코(puukko)의 칼날이니, 쿡사에 이름을 새기는 것은 따로 물어보세요."
        ],
        "kortti": {
         "myy": "푸코 나이프, 쿡사 컵, 순록 뿔 공예품",
         "tekee": "콜라리의 자체 공방에서 직접 제작",
         "matka": "레비 중심가의 보행자 거리",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop, 산타클로스 마을",
        "kappaleet": [
         "평범한 기념품 쿡사는 산타클로스 선물의 집에 있습니다. 커피로 길들이는 방법은 아무 처리도 하지 않은 나무를 위한 것이니, 컵에 기름을 먹였는지 니스를 칠했는지 물어보세요."
        ],
        "kortti": {
         "myy": "기념품, 푸코 나이프, 쿡사 컵, 가죽 제품",
         "tekee": "일부는 자체 제품, 일부는 다른 제작자의 제품",
         "matka": "마을 한가운데 산타클로스 선물의 집 안",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "라플란드 여행이 이미 끝났다면 [Lapland Gifts의 수공예품 코너](https://laplandgifts.com/kr/handicrafts/)에서 쿡사와 다른 목공예품을 볼 수 있습니다.",
     "ankkuri": "Lapland Gifts의 수공예품 코너",
     "osoite": "https://laplandgifts.com/kr/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "쿡사로 무엇을 마실 수 있나요?",
      "vastaus": "커피부터 시작하세요. 쿡사를 만드는 사람에 따르면 한 달 동안 쓴 컵으로는 무엇이든 마실 수 있습니다."
     },
     {
      "id": "k2",
      "kysymys": "쿡사는 씻어야 하나요?",
      "vastaus": "주방 세제로는 씻지 마세요. 쿡사를 만드는 사람은 아예 씻지 않는 쪽을 택하며, 수프를 먹은 뒤에만 컵을 헹굽니다."
     },
     {
      "id": "k3",
      "kysymys": "쿡사를 커피로 어떻게 길들이나요?",
      "vastaus": "먼저 컵에 커피를 2분 동안 담아 두었다가 따라 버립니다. 두어 시간 말린 뒤, 따뜻한 커피 찌꺼기가 마를 때까지 안쪽 벽에 문지릅니다."
     },
     {
      "id": "k4",
      "kysymys": "쿡사는 어떤 나무로 만드나요?",
      "vastaus": "자작나무 옹이혹이나 컬리버치로 만듭니다. 로바니에미의 Lauri Handicrafts는 두 가지 나무로 모두 컵을 만들기 때문에 가게에서 차이를 볼 수 있습니다."
     },
     {
      "id": "k5",
      "kysymys": "이름을 새긴 쿡사는 어디에서 살 수 있나요?",
      "vastaus": "로바니에미에서 살 수 있습니다. Lauri Handicrafts는 이름을 새기고 Rovaniemi Souvenirs Shop은 나무를 태워 이름을 넣으며, 두 곳 모두 무료입니다."
     }
    ]
   },
   "fr": {
    "title": "Kuksa, entretien et où en acheter en Laponie",
    "kuvaus": "Comment préparer une kuksa neuve avec du café, pourquoi éviter le liquide vaisselle et où acheter en Laponie une kuksa à votre nom.",
    "h1": "La kuksa, une tasse en bois qui se bonifie",
    "johdanto": "Une kuksa neuve a d’abord un goût de sel, et beaucoup se fendent à cause de mauvais conseils. Voici comment la préparer et l’entretenir, selon une personne du métier, et quatre boutiques de Laponie qui en vendent. Les conseils sont de Lasse Laulainen, qui fabriquait des kuksas depuis presque 30 ans au moment d’un entretien avec la radiotélévision Yle.",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "La préparer avec du café",
      "luettelo": [
       "Versez du café dans la tasse et attendez deux minutes. Ne le buvez pas, car il fait sortir le sel du bois.",
       "Jetez le café et laissez sécher la tasse une ou deux heures.",
       "Prenez dans le filtre une cuillère à soupe de marc de café chaud et humide. Frottez-en fort les parois avec le pouce jusqu’à ce que le marc soit sec."
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "Les huiles du café pénètrent dans le bois et y laissent un film qui repousse l’eau. Ensuite, la tasse ne prend plus le goût des boissons et se fend moins facilement. Si votre tasse est livrée avec une notice, suivez-la, car toutes les kuksas ne sont pas traitées de la même façon."
      ]
     },
     {
      "id": "virheet",
      "h2": "Trois façons d’abîmer une kuksa",
      "kappaleet": [
       "La première est de remplir une tasse neuve d’alcool fort. On l’entend même dans les boutiques, mais selon Laulainen, l’alcool traverse le bois, et la boisson suivante, chaude ou froide, peut alors fendre la tasse. La deuxième est le liquide vaisselle, qui s’imprègne et revient dans le café suivant. La troisième est le vernis. Pour Laulainen, une tasse vernie est un objet de décoration, pas une kuksa. Au quotidien, il suffit de boire et de laisser sécher. Après une soupe de pois, même Laulainen rince la tasse."
      ]
     },
     {
      "id": "tunnistus",
      "h2": "Savoir ce que l’on achète",
      "kappaleet": [
       "En Laponie, une kuksa est en loupe de bouleau ou en bouleau madré. L’extérieur d’une tasse bouillie a un goût de sel, parce que le bois a cuit dans de l’eau salée. Sur la même étagère, vous verrez peut-être une Kupilka, qui ressemble à une kuksa mais qui est en fibre de bois et en plastique. Elle passe au lave-vaisselle et convient bien à un enfant en randonnée, mais elle est fabriquée en Carélie du Nord, pas en Laponie."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Où acheter une kuksa",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Chez Lauri, on compare côte à côte la loupe et le bouleau madré, avec une anse pour un doigt ou pour deux, et il y a une petite tasse pour l’eau-de-vie. Certaines sont décorées de bois de renne. Dans la boutique en ligne, les prix vont d’environ 30 à 130 euros, gravure du nom comprise."
        ],
        "kortti": {
         "myy": "Couteaux, kuksas et bijoux en bois de renne",
         "tekee": "Fabriqué dans son propre atelier",
         "matka": "Près du centre de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Village du Père Noël",
        "kappaleet": [
         "Ici, votre nom est pyrogravé dans le bois pendant votre visite, gratuitement. C’est un bon arrêt quand toute la famille veut sa tasse et que le Père Noël attend à côté."
        ],
        "kortti": {
         "myy": "Bijoux en bois de renne, porte-clés et kuksas",
         "tekee": "Fabrique ses objets en bois de renne",
         "matka": "Au Village du Père Noël, à côté de la ligne du cercle polaire",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi et Äkäslompolo",
        "kappaleet": [
         "Si vous êtes au ski, Wood Jewel est sans doute la boutique de kuksas la plus proche. Les tasses et les autres objets en bois viennent de l’atelier de l’entreprise, à Kolari. Renseignez-vous sur la gravure, car l’offre gratuite concerne les lames de couteau."
        ],
        "kortti": {
         "myy": "Couteaux, kuksas et objets en bois de renne",
         "tekee": "Fabriqué dans son atelier de Kolari",
         "matka": "Dans la rue piétonne, au centre de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop, Village du Père Noël",
        "kappaleet": [
         "Dans la maison des cadeaux, vous trouverez une kuksa souvenir ordinaire. Demandez si la tasse est huilée ou vernie, car le traitement au café est prévu pour du bois brut."
        ],
        "kortti": {
         "myy": "Souvenirs, couteaux, kuksas et maroquinerie",
         "tekee": "En partie ses produits, en partie ceux d’autres fabricants",
         "matka": "Dans la maison des cadeaux, au milieu du village",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Si votre voyage est déjà terminé, vous trouverez des kuksas et d’autres objets en bois au [rayon artisanat de Lapland Gifts](https://laplandgifts.com/fr/handicrafts/).",
     "ankkuri": "rayon artisanat de Lapland Gifts",
     "osoite": "https://laplandgifts.com/fr/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Peut-on boire du café dans une kuksa ?",
      "vastaus": "Oui, et c’est même la meilleure boisson pour commencer, car le café imperméabilise le bois. Après un mois d’usage, on peut y boire ce que l’on veut, dit Lasse Laulainen."
     },
     {
      "id": "k2",
      "kysymys": "Comment nettoyer une kuksa ?",
      "vastaus": "Pas avec du liquide vaisselle. Lasse Laulainen conseille de ne pas la laver du tout et de rincer la tasse seulement après une soupe."
     },
     {
      "id": "k3",
      "kysymys": "Comment traiter une kuksa neuve avec du café ?",
      "vastaus": "Laissez du café deux minutes dans la tasse, puis jetez-le. Après une ou deux heures de séchage, frottez les parois avec du marc chaud jusqu’à ce qu’il soit sec."
     },
     {
      "id": "k4",
      "kysymys": "En quel bois est une kuksa ?",
      "vastaus": "En loupe de bouleau ou en bouleau madré. À Rovaniemi, Lauri Handicrafts fabrique des tasses dans les deux, vous pouvez donc comparer sur place."
     },
     {
      "id": "k5",
      "kysymys": "Où acheter une kuksa à mon nom ?",
      "vastaus": "À Rovaniemi. Lauri Handicrafts grave le nom et Rovaniemi Souvenirs Shop le pyrograve dans le bois, gratuitement dans les deux cas."
     }
    ]
   },
   "it": {
    "title": "Kuksa, come curarla e dove comprarla in Lapponia",
    "kuvaus": "Come preparare una kuksa nuova con il caffè, perché non usare mai il detersivo e dove comprare in Lapponia una kuksa con il Suo nome.",
    "h1": "La kuksa, una tazza di legno che migliora con l’uso",
    "johdanto": "Una kuksa nuova all’inizio sa di sale, e molte si spaccano per colpa di cattivi consigli. Qui trova le istruzioni di chi le fa di mestiere, per prepararla e averne cura, e quattro negozi della Lapponia che le vendono. I consigli sono di Lasse Laulainen, che al momento di un’intervista con l’emittente Yle faceva kuksa da quasi 30 anni.",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "La prepari con il caffè",
      "luettelo": [
       "Versi del caffè nella tazza e aspetti due minuti. Non lo beva, perché sta tirando fuori il sale dal legno.",
       "Butti via il caffè e lasci asciugare la tazza per un paio d’ore.",
       "Prenda dal filtro un cucchiaio di fondi di caffè caldi e umidi. Li strofini forte sulle pareti con il pollice finché i fondi sono asciutti."
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "Gli oli del caffè entrano nel legno e lasciano una pellicola che respinge l’acqua. Da quel momento la tazza non prende più il sapore delle bevande e si spacca meno facilmente. Se la Sua tazza ha delle istruzioni proprie, segua quelle, perché non tutte le kuksa sono trattate allo stesso modo."
      ]
     },
     {
      "id": "virheet",
      "h2": "Tre modi per rovinare una kuksa",
      "kappaleet": [
       "Il primo è riempire una tazza nuova di superalcolici. Lo si sente dire anche nei negozi, ma secondo Laulainen l’alcol attraversa il legno, e la bevanda successiva, calda o fredda, può spaccare la tazza. Il secondo è il detersivo, che si impregna e torna fuori nel caffè seguente. Il terzo è la vernice. Per Laulainen una tazza verniciata è un soprammobile e non una kuksa. Per l’uso di ogni giorno basta bere e lasciare asciugare. Dopo la zuppa di piselli, la tazza la sciacqua anche Laulainen."
      ]
     },
     {
      "id": "tunnistus",
      "h2": "Come capire che cosa si compra",
      "kappaleet": [
       "In Lapponia la kuksa si fa con la radica di betulla o con la betulla marezzata. L’esterno di una tazza bollita sa di sale, perché il legno è stato bollito in acqua salata. Sullo stesso scaffale può esserci una Kupilka, che somiglia a una kuksa ma è di fibra di legno e plastica. Va in lavastoviglie ed è comoda per un bambino in escursione, ma si fa in Carelia settentrionale, non in Lapponia."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Dove comprare una kuksa",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Da Lauri può confrontare fianco a fianco radica e betulla marezzata, con il manico per un dito o per due, e ce n’è anche una piccola per la grappa. Alcune sono decorate con corno di renna. Nel negozio online i prezzi vanno da circa 30 a 130 euro, incisione del nome compresa."
        ],
        "kortti": {
         "myy": "Coltelli, kuksa e gioielli in corno di renna",
         "tekee": "Produce nel proprio laboratorio",
         "matka": "Vicino al centro di Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Villaggio di Babbo Natale",
        "kappaleet": [
         "Qui il Suo nome viene inciso a fuoco nel legno mentre è in visita, gratis. È una buona sosta quando tutta la famiglia vuole la sua tazza e Babbo Natale aspetta lì accanto."
        ],
        "kortti": {
         "myy": "Gioielli in corno, portachiavi e kuksa",
         "tekee": "Fa da sé gli oggetti in corno",
         "matka": "Al Villaggio di Babbo Natale, accanto alla linea del Circolo Polare",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi e Äkäslompolo",
        "kappaleet": [
         "Se è in vacanza sugli sci, Wood Jewel è probabilmente il negozio di kuksa più vicino. Le tazze e gli altri oggetti in legno arrivano dal laboratorio dell’azienda a Kolari. Chieda dell’incisione, perché l’offerta gratuita vale per le lame dei coltelli."
        ],
        "kortti": {
         "myy": "Coltelli, kuksa e oggetti in corno",
         "tekee": "Produce nel proprio laboratorio di Kolari",
         "matka": "Nella via pedonale, nel centro di Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop, Villaggio di Babbo Natale",
        "kappaleet": [
         "Una normale kuksa da souvenir si trova nella casa dei regali. Chieda se la tazza è stata oliata o verniciata, perché il trattamento con il caffè è pensato per il legno non trattato."
        ],
        "kortti": {
         "myy": "Souvenir, coltelli, kuksa e articoli in pelle",
         "tekee": "In parte prodotti propri, in parte di altri",
         "matka": "Nella casa dei regali, in mezzo al villaggio",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Se il viaggio è già finito, può vedere kuksa e altri oggetti in legno nella [sezione artigianato di Lapland Gifts](https://laplandgifts.com/it/handicrafts/).",
     "ankkuri": "sezione artigianato di Lapland Gifts",
     "osoite": "https://laplandgifts.com/it/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Si può bere il caffè da una kuksa?",
      "vastaus": "Sì, ed è la bevanda migliore per cominciare, perché il caffè sigilla il legno. Dopo un mese d’uso si può bere di tutto, dice Lasse Laulainen."
     },
     {
      "id": "k2",
      "kysymys": "Come si pulisce una kuksa?",
      "vastaus": "Non con il detersivo. Lasse Laulainen consiglia di non lavarla affatto e di sciacquare la tazza solo dopo la zuppa."
     },
     {
      "id": "k3",
      "kysymys": "Come si tratta una kuksa nuova con il caffè?",
      "vastaus": "Lasci il caffè nella tazza per due minuti e lo butti via. Dopo un paio d’ore di asciugatura strofini fondi di caffè caldi sulle pareti finché sono asciutti."
     },
     {
      "id": "k4",
      "kysymys": "Di che legno è fatta una kuksa?",
      "vastaus": "Di radica di betulla o di betulla marezzata. A Rovaniemi Lauri Handicrafts fa tazze con entrambe, quindi in negozio può confrontarle."
     },
     {
      "id": "k5",
      "kysymys": "Dove comprare una kuksa con il mio nome?",
      "vastaus": "A Rovaniemi. Lauri Handicrafts incide il nome e Rovaniemi Souvenirs Shop lo marchia a fuoco nel legno, gratis in entrambi i casi."
     }
    ]
   },
   "nl": {
    "title": "Kuksabeker in gebruik nemen, onderhouden en kopen in Lapland",
    "kuvaus": "Hoe u een nieuwe kuksa met koffie in gebruik neemt, waarom afwasmiddel niet mag en waar u in Lapland een houten kuksabeker met uw naam erop koopt.",
    "h1": "De kuksa, een houten beker die beter wordt met gebruik",
    "johdanto": "Een nieuwe kuksa smaakt eerst naar zout, en veel bekers barsten door verkeerd advies. Op deze pagina krijgt u de aanwijzingen van een kuksamaker voor het eerste gebruik en het onderhoud, en vier winkels in Lapland waar u de beker kunt kopen. Het advies komt van Lasse Laulainen, die ten tijde van een interview met de Finse omroep Yle al bijna 30 jaar kuksa’s maakte.",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "In gebruik nemen met koffie",
      "luettelo": [
       "Giet koffie in de beker en laat die twee minuten staan. Drink deze koffie niet, want er komt nu zout uit het hout.",
       "Giet de koffie weg en laat de beker een paar uur drogen.",
       "Neem een eetlepel warm, nat koffiedik uit het filter. Wrijf het met uw duim stevig in de wanden, tot het koffiedik droog is."
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "Het vet uit de koffie trekt in het hout en laat een laagje achter dat water afstoot. Daarna neemt de kuksa de smaak van dranken niet meer op en barst hij minder snel. Zat er een eigen gebruiksaanwijzing bij de beker, volg die dan, want niet elke kuksa is op dezelfde manier behandeld."
      ]
     },
     {
      "id": "virheet",
      "h2": "Drie manieren om een kuksa te verpesten",
      "kappaleet": [
       "De eerste is een nieuwe beker vullen met sterkedrank. Dat advies hoort u zelfs in winkels nog, maar volgens Laulainen trekt sterkedrank dwars door het hout, en daarna kan een warme of koude drank de beker laten barsten. De tweede is afwasmiddel, dat in het hout trekt en in de volgende koffie terug te proeven is. De derde is een gelakte beker, en die is volgens Laulainen een siervoorwerp en helemaal geen kuksa. Als dagelijks onderhoud is het genoeg om de beker leeg te drinken en te laten drogen. Na erwtensoep spoelt ook Laulainen de beker om."
      ]
     },
     {
      "id": "tunnistus",
      "h2": "Zo ziet u wat u koopt",
      "kappaleet": [
       "In Lapland wordt een kuksa gemaakt van berkenknoest of maserberkenhout. De buitenkant van een gekookte beker smaakt naar zout, omdat het hout in zout water is gekookt. Op dezelfde plank kan een Kupilka staan, die op een kuksa lijkt maar van houtvezel en kunststof is. Een Kupilka kan in de vaatwasser en is handig voor een kind op een tocht, maar wordt gemaakt in Noord-Karelië en niet in Lapland."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Waar u een kuksa koopt",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Bij Lauri ziet u bekers van berkenknoest en van maserberkenhout naast elkaar, met een oor voor één of twee vingers, en een kleine kuksa voor sterkedrank. Sommige zijn versierd met rendiergewei. De prijzen in de webwinkel lopen van zo’n 30 tot 130 euro, en een naam laten graveren is daarbij inbegrepen."
        ],
        "kortti": {
         "myy": "Messen, kuksa’s en sieraden van rendiergewei",
         "tekee": "Zelf gemaakt in de eigen werkplaats",
         "matka": "Vlak bij het centrum van Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Kerstmandorp",
        "kappaleet": [
         "Hier wordt uw naam tijdens uw bezoek in het hout gebrand, en dat kost niets. Een goede plek als het hele gezin een eigen beker wil en de Kerstman hiernaast wacht."
        ],
        "kortti": {
         "myy": "Sieraden van gewei, sleutelhangers en kuksa’s",
         "tekee": "Maakt de producten van gewei zelf",
         "matka": "In het Kerstmandorp, naast de poolcirkellijn",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi en Äkäslompolo",
        "kappaleet": [
         "Bent u op skivakantie, dan is Wood Jewel de dichtstbijzijnde kuksawinkel. De bekers en het andere houtwerk komen uit de werkplaats van het bedrijf in Kolari. Vraag apart naar een gegraveerde naam, want gratis graveren belooft de winkel alleen voor het lemmet van een puukko, een Fins mes."
        ],
        "kortti": {
         "myy": "Messen, kuksa’s en producten van gewei",
         "tekee": "Zelf gemaakt in de werkplaats in Kolari",
         "matka": "Aan de voetgangersstraat in het centrum van Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop, Kerstmandorp",
        "kappaleet": [
         "Een gewone souvenirkuksa vindt u in het Cadeauhuis van de Kerstman. Vraag of de beker geolied of gelakt is, want de koffiebehandeling is bedoeld voor onbehandeld hout."
        ],
        "kortti": {
         "myy": "Souvenirs, messen, kuksa’s en leerwerk",
         "tekee": "Deels eigen producten, deels van anderen",
         "matka": "In het Cadeauhuis van de Kerstman, midden in het dorp",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Is uw reis naar Lapland al voorbij? Kuksa’s en ander houtwerk kunt u bekijken bij het [handwerk van Lapland Gifts](https://laplandgifts.com/nl/handicrafts/).",
     "ankkuri": "handwerk van Lapland Gifts",
     "osoite": "https://laplandgifts.com/nl/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Wat kunt u uit een kuksa drinken?",
      "vastaus": "Begin met koffie. Als de beker een maand in gebruik is, kunt u er volgens de kuksamaker alles uit drinken."
     },
     {
      "id": "k2",
      "kysymys": "Moet ik een kuksa afwassen?",
      "vastaus": "Niet met afwasmiddel. De kuksamaker zou de beker helemaal niet wassen en spoelt hem alleen om na soep."
     },
     {
      "id": "k3",
      "kysymys": "Hoe behandel ik een nieuwe kuksa met koffie?",
      "vastaus": "Laat eerst koffie twee minuten in de beker staan en giet de koffie weg. Laat de beker een paar uur drogen en wrijf dan warm koffiedik in de wanden, tot het droog is."
     },
     {
      "id": "k4",
      "kysymys": "Van welk hout wordt een kuksa gemaakt?",
      "vastaus": "Van berkenknoest of maserberkenhout. Lauri Handicrafts in Rovaniemi maakt bekers van allebei, dus het verschil kunt u in de winkel bekijken."
     },
     {
      "id": "k5",
      "kysymys": "Waar koop ik een kuksabeker met mijn naam erop?",
      "vastaus": "In Rovaniemi. Lauri Handicrafts graveert de naam en Rovaniemi Souvenirs Shop brandt hem in het hout, allebei gratis."
     }
    ]
   },
   "sv": {
    "title": "Kuksa, kåsa i trä från Lappland, skötsel och butiker",
    "kuvaus": "Så inviger du en ny kuksa, en kåsa i trä, med kaffe. Läs varför du inte ska använda diskmedel och var i Lappland du köper en med ditt eget namn.",
    "h1": "Kuksa, kåsan i trä som blir bättre när den används",
    "johdanto": "En ny kuksa smakar salt i början, och många spricker på grund av fel råd. Här får du en kuksamakares anvisningar för hur du inviger och sköter kåsan, och fyra butiker i Lappland där du kan köpa en. Råden kommer från Lasse Laulainen, som hade gjort kuksor i nästan 30 år när finska public service-bolaget Yle gjorde en intervju.",
    "osiot": [
     {
      "id": "kayttoonotto",
      "h2": "Inviga kuksan med kaffe",
      "luettelo": [
       "Häll kaffe i koppen och låt det stå i två minuter. Drick det inte, för nu löses salt ut ur träet.",
       "Häll bort kaffet och låt koppen torka i ett par timmar.",
       "Ta en matsked varm, blöt kaffesump ur filtret. Gnid in den hårt i insidan med tummen tills sumpen är torr."
      ],
      "luettelo_tyyppi": "numeroitu",
      "kappaleet_luettelon_jalkeen": [
       "Fettet i kaffet tränger in i träet och lämnar en hinna på ytan som stöter bort vatten. Efter det tar kuksan inte åt sig smaken av drycken och spricker inte lika lätt. Fick du med en anvisning till koppen ska du följa den, för alla kuksor har inte behandlats på samma sätt."
      ]
     },
     {
      "id": "virheet",
      "h2": "Tre sätt att förstöra en kuksa",
      "kappaleet": [
       "Det första är att fylla en ny kopp med sprit. Rådet hörs fortfarande även i butiker, men enligt Laulainen går spriten rakt igenom träet, och nästa heta eller kalla dryck kan få koppen att spricka. Det andra är diskmedel, som sugs in i träet och känns i nästa kopp kaffe. Det tredje är en lackad kopp, som enligt Laulainen är en prydnad och inte någon kuksa alls. I vardagen räcker det att du dricker och sedan låter koppen torka. Efter ärtsoppa sköljer även Laulainen ur sin."
      ]
     },
     {
      "id": "tunnistus",
      "h2": "Så ser du vad du köper",
      "kappaleet": [
       "I Lappland görs en kuksa av björkvril eller masurbjörk. Utsidan på en kokt kopp smakar salt, eftersom träet har kokats i saltvatten. På samma hylla kan det stå en Kupilka, som ser ut som en kuksa men är gjord av träfiber och plast. Den tål maskindisk och passar bra till barn på utflykt, men den tillverkas i Norra Karelen och inte i Lappland."
      ]
     },
     {
      "id": "ostopaikat",
      "h2": "Här kan du köpa en kuksa",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Hos Lauri ser du koppar av vril och masurbjörk sida vid sida, handtag för ett eller två fingrar och en liten kuksa för sprit. En del är dekorerade med renhorn. Priserna i webbutiken ligger på omkring 30 till 130 euro, och då ingår namngravyren."
        ],
        "kortti": {
         "myy": "Knivar, kuksor och smycken av renhorn",
         "tekee": "Tillverkar själv i egen verkstad",
         "matka": "Nära centrum i Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Santa Claus Village",
        "kappaleet": [
         "Här bränns namnet in i träet medan du är på plats, och det kostar inget. Ett bra ställe när hela familjen vill ha varsin kopp och jultomten väntar alldeles intill."
        ],
        "kortti": {
         "myy": "Smycken av renhorn, nyckelringar och kuksor",
         "tekee": "Tillverkar sin egen hornslöjd",
         "matka": "I Santa Claus Village, intill polcirkelns linje",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi och Äkäslompolo",
        "kappaleet": [
         "Är du på skidsemester ligger Wood Jewel närmast till hands för en kuksa. Kopparna och de andra träsakerna kommer från företagets verkstad i Kolari. Fråga särskilt om namngravyr, för det är på knivblad den utlovas gratis."
        ],
        "kortti": {
         "myy": "Knivar, kuksor och hornslöjd",
         "tekee": "Tillverkar själv i verkstaden i Kolari",
         "matka": "På gågatan i centrala Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       },
       {
        "id": "lappi-shop-napapiiri",
        "h3": "Lappi Shop, Santa Claus Village",
        "kappaleet": [
         "En vanlig souvenirkuksa hittar du i Jultomtens presenthus. Fråga om koppen är oljad eller lackad, för kaffebehandlingen är avsedd för obehandlat trä."
        ],
        "kortti": {
         "myy": "Souvenirer, knivar, kuksor och lädervaror",
         "tekee": "Delvis egna, delvis andras produkter",
         "matka": "I Jultomtens presenthus, mitt i byn",
         "linkki": "https://www.lappituote.fi",
         "aukiolo_linkki": "https://santaclausvillage.info/shops/lappi-shop/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Är Lapplandsresan redan över kan du titta på kuksor och annan träslöjd bland [hantverket hos Lapland Gifts](https://laplandgifts.com/sv/handicrafts/).",
     "ankkuri": "hantverket hos Lapland Gifts",
     "osoite": "https://laplandgifts.com/sv/handicrafts/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Vad kan man dricka ur en kuksa?",
      "vastaus": "Börja med kaffe. När koppen har använts i en månad kan du enligt kuksamakaren dricka vad som helst ur den."
     },
     {
      "id": "k2",
      "kysymys": "Ska man diska en kuksa?",
      "vastaus": "Inte med diskmedel. Kuksamakaren skulle inte diska den alls och sköljer bara ur koppen efter soppa."
     },
     {
      "id": "k3",
      "kysymys": "Hur behandlar jag en kuksa med kaffe?",
      "vastaus": "Först får kaffet stå i koppen i två minuter, sedan hälls det bort. Efter ett par timmars torkning gnider du in varm kaffesump i insidan tills sumpen är torr."
     },
     {
      "id": "k4",
      "kysymys": "Vilket träslag görs en kuksa av?",
      "vastaus": "Björkvril eller masurbjörk. I Rovaniemi gör Lauri Handicrafts koppar av båda, så du kan se skillnaden i butiken."
     },
     {
      "id": "k5",
      "kysymys": "Var får jag en kuksa med mitt namn på?",
      "vastaus": "I Rovaniemi. Lauri Handicrafts graverar namnet och Rovaniemi Souvenirs Shop bränner in det i träet, båda gratis."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/kuksa.jpg",
   "mob": "/images/store/kuksa-390.jpg",
   "alt": {
    "en": "A wooden kuksa cup. Illustrative photo.",
    "fi": "Puinen kuksa. Kuvituskuva.",
    "de": "Eine Kuksa aus Holz. Symbolbild.",
    "ja": "木製のククサ。イメージ写真。",
    "es": "Una kuksa de madera. Imagen ilustrativa.",
    "pt-BR": "Uma kuksa de madeira. Foto ilustrativa.",
    "zh-CN": "木制的 kuksa 杯。配图仅供参考。",
    "ko": "나무로 만든 쿡사. 참고용 사진.",
    "fr": "Une kuksa en bois. Photo d’illustration.",
    "it": "Una kuksa in legno. Immagine illustrativa.",
    "nl": "Een houten kuksa. Illustratiefoto.",
    "sv": "En kuksa i trä. Illustrationsbild."
   },
   "caption": {
    "en": "A wooden kuksa cup. Illustrative photo.",
    "fi": "Puinen kuksa. Kuvituskuva.",
    "de": "Eine Kuksa aus Holz. Symbolbild.",
    "ja": "木製のククサ。イメージ写真。",
    "es": "Una kuksa de madera. Imagen ilustrativa.",
    "pt-BR": "Uma kuksa de madeira. Foto ilustrativa.",
    "zh-CN": "木制的 kuksa 杯。配图仅供参考。",
    "ko": "나무로 만든 쿡사. 참고용 사진.",
    "fr": "Une kuksa en bois. Photo d’illustration.",
    "it": "Una kuksa in legno. Immagine illustrativa.",
    "nl": "Een houten kuksa. Illustratiefoto.",
    "sv": "En kuksa i trä. Illustrationsbild."
   },
   "tekija": "Jaro Larnos",
   "lisenssi": "CC BY-SA 3.0",
   "lahde": "https://commons.wikimedia.org/wiki/File:Kuksa.jpg",
   "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "inline": [],
  "cardImgs": {
   "kortti-wood-jewel.jpg": {
    "src": "/images/kortit/kortti-wood-jewel-1000.webp",
    "alt": {
     "en": "The Wood Jewel shop window in Levi.",
     "fi": "Wood Jewelin näyteikkuna Levillä.",
     "de": "Das Schaufenster von Wood Jewel in Levi.",
     "ja": "The Wood Jewel shop window in Levi.",
     "es": "The Wood Jewel shop window in Levi.",
     "pt-BR": "The Wood Jewel shop window in Levi.",
     "zh-CN": "The Wood Jewel shop window in Levi.",
     "ko": "The Wood Jewel shop window in Levi.",
     "fr": "La vitrine de Wood Jewel à Levi.",
     "it": "La vetrina di Wood Jewel a Levi.",
     "nl": "The Wood Jewel shop window in Levi.",
     "sv": "The Wood Jewel shop window in Levi."
    },
    "caption": {
     "en": "The Wood Jewel shop window in Levi.",
     "fi": "Wood Jewelin näyteikkuna Levillä.",
     "de": "Das Schaufenster von Wood Jewel in Levi.",
     "ja": "The Wood Jewel shop window in Levi.",
     "es": "The Wood Jewel shop window in Levi.",
     "pt-BR": "The Wood Jewel shop window in Levi.",
     "zh-CN": "The Wood Jewel shop window in Levi.",
     "ko": "The Wood Jewel shop window in Levi.",
     "fr": "La vitrine de Wood Jewel à Levi.",
     "it": "La vetrina di Wood Jewel a Levi.",
     "nl": "The Wood Jewel shop window in Levi.",
     "sv": "The Wood Jewel shop window in Levi."
    },
    "tekija": "LaplandVibes",
    "lisenssi": "oma kuva 14.10.2026",
    "lisenssin_osoite": null,
    "lahde": null
   }
  }
 },
 "taljat-ja-sarvi": {
  "key": "taljat-ja-sarvi",
  "slug": "reindeer-hides-and-antler",
  "path": "/reindeer-hides-and-antler/",
  "langs": {
   "en": {
    "title": "Reindeer hide and antler, care and where to buy",
    "kuvaus": "Why a reindeer hide sheds, how to vacuum it, and where in Lapland to buy a hide or a piece of antler jewellery straight from the maker.",
    "h1": "Reindeer hides and antler from Lapland",
    "johdanto": "Reindeer hair is hollow, which makes a hide warm and also makes it shed. Once you know where a hide works in the home and how to vacuum it, it will last for years. Further down are the people who work with antler, for a gift that is small and light.",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "Where the hide comes from",
      "kappaleet": [
       "A reindeer hide is a by-product of meat. The Finnish broadcaster Yle has reported that tens of thousands of hides ended up as waste one autumn because nobody bought them. Reindeer are not raised for their hides."
      ]
     },
     {
      "id": "karva",
      "h2": "It sheds, and that is normal",
      "kappaleet": [
       "Pokka in Rovaniemi has prepared hides since 1969, and it confirms what every owner notices. Hollow hair breaks easily, so a new hide sheds for a few months. After that it slows down but never quite stops. Dark trousers and a hide on the chair are not a good match."
      ]
     },
     {
      "id": "hoito",
      "h2": "How to look after it",
      "luettelo": [
       "Vacuum with a brush head on the lowest power, in the direction of the hair.",
       "Keep the hide cool and dry, out of direct sunlight.",
       "Do not leave heavy furniture standing on it.",
       "Turn it now and then if it lies on the floor.",
       "Keep an eye on dogs and cats, which like to pull the hair out."
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "Lying flat suits a hide best, because it puts no extra strain on the skin. Many people still hang one on the wall, and that works too."
      ]
     },
     {
      "id": "taljat",
      "h2": "Where to buy a hide",
      "kappaleet": [
       "The Pokka factory in Rovaniemi has no shop, so do not drive there. Hides are sold in gift shops."
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska, Rovaniemi",
        "kappaleet": [
         "This is the easiest address in the centre, in Sampokeskus on the main square. Buy the hide last, so you do not have to carry the roll around all day."
        ],
        "kortti": {
         "myy": "Gifts, cards, hides and Moomin products",
         "tekee": "Sells other makers’ products",
         "matka": "In Sampokeskus, on Rovaniemi’s central square",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa Claus Village",
        "kappaleet": [
         "In the village, hides are sold in the Christmas House shop, next to the soft toys. The bus stops at the door, which helps with a big parcel."
        ],
        "kortti": {
         "myy": "Soft toys, hides and Arctic Circle certificates",
         "tekee": "Sells other makers’ products",
         "matka": "In Santa Claus Village, beside the bus stop",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi",
        "kappaleet": [
         "In Levi, Wood Jewel sells hides and also small seat pads made of reindeer hide. A pad gives you a warm place to sit by a campfire or on a skiing break, and it fits in a backpack."
        ],
        "kortti": {
         "myy": "Knives, kuksa cups and antler items",
         "tekee": "Made in its own workshop in Kolari",
         "matka": "On the pedestrian street in central Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "Antler makes a light gift",
      "kappaleet": [
       "Antler is turned into buttons, pendants, key rings and knife handles. Buy it from the maker and you can ask anything you like."
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Santa Claus Village",
        "kappaleet": [
         "Markku Valkama’s key rings even come with zodiac signs. If you need small gifts for eight colleagues, this will do it, with a different name on each."
        ],
        "kortti": {
         "myy": "Antler jewellery, key rings and kuksa cups",
         "tekee": "Makes its own antler products",
         "matka": "In Santa Claus Village, next to the Arctic Circle line",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Lauri makes its jewellery only from Lapland reindeer antler. There are also buttons, needles and an engraved plectrum for the guitarist."
        ],
        "kortti": {
         "myy": "Knives, kuksa cups and reindeer antler jewellery",
         "tekee": "Made in its own workshop",
         "matka": "Close to Rovaniemi city centre",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "At this silver workshop in Hetta, antler meets silver. It makes pendants and pins, and you can ask for a pattern or text of your own."
        ],
        "kortti": {
         "myy": "Silver jewellery, antler pendants and local knitwear",
         "tekee": "Makes its own jewellery",
         "matka": "In Hetta village, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Äkäslompolo",
        "kappaleet": [
         "The largest antler piece you will find on these pages is a chandelier. It will not go in a suitcase, so ask about shipping before you fall for it."
        ],
        "kortti": {
         "myy": "Lamps and candle holders in weathered pine and antler",
         "tekee": "Handmade in Äkäslompolo",
         "matka": "On display in a café in Äkäslompolo village",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Reindeer meat is the reason hides exist at all. The recipe for the classic sautéed reindeer is on [Lapland Food](https://laplandfood.com/poronkaristys/).",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Are reindeer hides ethical?",
      "vastaus": "A hide is a by-product of meat, and some hides have gone entirely unused. Buying one gives value to a material that may otherwise end up as waste. If you avoid animal products altogether, a by-product is still one."
     },
     {
      "id": "k2",
      "kysymys": "How long does a reindeer hide last?",
      "vastaus": "Pokka says a hide that is well cared for can last for generations. Handle it gently, because the hollow hair breaks easily."
     },
     {
      "id": "k3",
      "kysymys": "Can you use a reindeer hide outdoors?",
      "vastaus": "As a seat on a trip, yes. Do not leave it outside, because a hide should be kept dry and out of the sun."
     }
    ]
   },
   "fi": {
    "title": "Porontalja ja sarvityöt, hoito ja ostopaikat",
    "kuvaus": "Miksi porontaljasta irtoaa karvaa, miten se imuroidaan ja mistä Lapista saa taljan tai poronsarvisen korun suoraan tekijältä.",
    "h1": "Porontaljat ja poronsarvi Lapista",
    "johdanto": "Poron karva on ontto, ja siksi talja lämmittää mutta myös karvaa irtoaa. Kun tiedät, mihin talja sopii ja miten se imuroidaan, se kestää vuosia. Sivun loppupuolella ovat poronsarven työstäjät, joilta saa pienen ja kevyen tuliaisen.",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "Mistä talja tulee",
      "kappaleet": [
       "Porontalja on lihantuotannon sivutuote. Yle on kertonut, että kymmeniätuhansia taljoja on jonakin syksynä päätynyt jätteeksi, kun niille ei ole löytynyt ostajaa. Poroja ei siis kasvateta taljojen takia."
      ]
     },
     {
      "id": "karva",
      "h2": "Karvaa lähtee, ja se on tavallista",
      "kappaleet": [
       "Rovaniemeläinen Pokka on valmistanut taljoja vuodesta 1969, ja se kertoo saman, minkä jokainen taljan omistaja huomaa. Ontto karva katkeaa helposti, joten uudesta taljasta irtoaa karvaa muutaman kuukauden ajan. Sen jälkeen tahti hidastuu, mutta loppua se ei aivan koskaan. Tummissa housuissa talja tuolilla on siis huono ajatus."
      ]
     },
     {
      "id": "hoito",
      "h2": "Näin talja pysyy kunnossa",
      "luettelo": [
       "Imuroi harjasuulakkeella pienimmällä teholla ja karvan suuntaan.",
       "Pidä talja viileässä ja kuivassa, poissa suorasta auringosta.",
       "Älä jätä painavia huonekaluja sen päälle.",
       "Käännä talja välillä, jos se on lattialla.",
       "Katso, ettei koira tai kissa pääse nyppimään sitä."
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "Vaakasuora paikka on taljalle paras, koska silloin nahkaan ei kohdistu turhaa rasitusta. Moni ripustaa taljan silti seinälle, ja siihenkin se kelpaa."
      ]
     },
     {
      "id": "taljat",
      "h2": "Mistä taljan voi ostaa",
      "kappaleet": [
       "Pokan tehtaalla Rovaniemellä ei ole myymälää, joten sinne ei kannata ajaa. Taljoja myyvät matkamuistoliikkeet."
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska, Rovaniemi",
        "kappaleet": [
         "Keskustan helpoin osoite, sillä kauppa on keskusaukion laidalla Sampokeskuksessa. Osta talja päivän viimeisenä, niin rullaa ei tarvitse kantaa mukana."
        ],
        "kortti": {
         "myy": "Lahjoja, kortteja, taljoja ja Muumi-tuotteita",
         "tekee": "Myy muiden tuotteita",
         "matka": "Sampokeskuksessa Rovaniemen keskusaukiolla",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Pajakylä",
        "kappaleet": [
         "Pajakylässä taljoja on Christmas Housen kaupassa pehmolelujen naapurissa. Bussipysäkki on ovella, mikä auttaa ison paketin kanssa."
        ],
        "kortti": {
         "myy": "Pehmoleluja, taljoja ja napapiiritodistuksia",
         "tekee": "Myy muiden tuotteita",
         "matka": "Pajakylässä bussipysäkin vieressä",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi",
        "kappaleet": [
         "Levillä taljat ovat Wood Jewelissä, jossa myydään myös pieniä poronkarvaisia istuinalustoja. Niistä saa lämpimän paikan laavulle tai hiihtoladun tauolle, ja alusta mahtuu reppuun."
        ],
        "kortti": {
         "myy": "Puukkoja, kuksia ja poronsarvitöitä",
         "tekee": "Tekee itse Kolarin verstaalla",
         "matka": "Levin keskustan kävelykadulla",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "Poronsarvi on kevyt tuliainen",
      "kappaleet": [
       "Sarvesta tehdään nappeja, riipuksia, avaimenperiä ja veitsenkahvoja. Kun ostat sen tekijältä, saat kysyä kaiken."
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Pajakylä",
        "kappaleet": [
         "Markku Valkaman avaimenperistä löytyy horoskooppimerkkejäkin. Kun haluat pienen lahjan kahdeksalle työkaverille, tästä se irtoaa, ja jokaiseen tulee oma nimi."
        ],
        "kortti": {
         "myy": "Poronsarvikoruja, avaimenperiä ja kuksia",
         "tekee": "Tekee sarvityöt itse",
         "matka": "Pajakylässä napapiirin viivan vieressä",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Laurin korut tehdään vain lappilaisesta poronsarvesta. Mukana on myös nappeja, neuloja ja kaiverrettu plektra kitaransoittajalle."
        ],
        "kortti": {
         "myy": "Puukkoja, kuksia ja poronsarvikoruja",
         "tekee": "Tekee itse omassa pajassa",
         "matka": "Rovaniemen keskustan tuntumassa",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "Hetan hopeapajassa sarvi yhdistyy hopeaan. Paja tekee riipuksia ja pinssejä, ja niihin voi pyytää oman kuvion tai tekstin."
        ],
        "kortti": {
         "myy": "Hopeakoruja, sarviriipuksia ja paikallisia neuleita",
         "tekee": "Tekee korut itse",
         "matka": "Hetan kylällä Enontekiöllä",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Äkäslompolo",
        "kappaleet": [
         "Suurin sarvityö, jonka näillä sivuilla löydät, on kattokruunu. Se mahtuu huonosti laukkuun, joten kysy lähetyksestä ennen kuin ihastut."
        ],
        "kortti": {
         "myy": "Valaisimia ja kynttilänjalkoja kelosta ja sarvesta",
         "tekee": "Tekee itse Äkäslompolossa",
         "matka": "Esillä kahvilassa Äkäslompolon kylällä",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Poron liha on se, minkä takia taljoja syntyy. Käristyksen ohje on [laplandfoodissa](https://laplandfood.com/fi/poronkaristys/).",
     "ankkuri": "laplandfoodissa",
     "osoite": "https://laplandfood.com/fi/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Onko porontaljan ostaminen eettistä?",
      "vastaus": "Talja on lihantuotannon sivutuote, ja osa taljoista on jäänyt kokonaan käyttämättä. Ostaminen antaa arvon materiaalille, joka muuten voi päätyä jätteeksi. Jos et käytä eläintuotteita lainkaan, sivutuotekin on eläintuote."
     },
     {
      "id": "k2",
      "kysymys": "Kuinka kauan porontalja kestää?",
      "vastaus": "Pokan mukaan hyvin hoidettu talja voi kestää sukupolvia. Käsittele sitä varoen, sillä ontto karva katkeaa helposti."
     },
     {
      "id": "k3",
      "kysymys": "Sopiiko porontalja ulkokäyttöön?",
      "vastaus": "Retkellä istuinalustana sopii. Ulos sitä ei kannata jättää, koska talja pitää säilyttää kuivassa ja auringolta suojassa."
     }
    ]
   },
   "de": {
    "title": "Rentierfell und Geweih, Pflege und Kauftipps",
    "kuvaus": "Warum ein Rentierfell haart, wie Sie es absaugen und wo Sie in Lappland ein Fell oder Geweihschmuck direkt aus der Werkstatt bekommen.",
    "h1": "Rentierfelle und Geweih aus Lappland",
    "johdanto": "Rentierhaar ist hohl, deshalb wärmt ein Fell so gut, und deshalb haart es auch. Wenn Sie wissen, wohin es in der Wohnung passt und wie man es absaugt, hält es viele Jahre. Weiter unten finden Sie Werkstätten, die Geweih verarbeiten, falls das Geschenk klein und leicht sein soll.",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "Woher das Fell kommt",
      "kappaleet": [
       "Ein Rentierfell ist ein Nebenprodukt der Fleischerzeugung. Der finnische Rundfunk Yle berichtete, dass in einem Herbst Zehntausende Felle im Abfall landeten, weil niemand sie kaufte. Wegen des Fells werden Rentiere nicht gehalten."
      ]
     },
     {
      "id": "karva",
      "h2": "Es haart, und das ist normal",
      "kappaleet": [
       "Pokka in Rovaniemi verarbeitet seit 1969 Felle und bestätigt, was alle bemerken, die eines besitzen. Hohles Haar bricht leicht, ein neues Fell haart daher einige Monate lang. Danach lässt es nach, hört aber nie ganz auf. Eine dunkle Hose und ein Fell auf dem Stuhl passen schlecht zusammen."
      ]
     },
     {
      "id": "hoito",
      "h2": "So pflegen Sie es",
      "luettelo": [
       "Saugen Sie es mit Bürstenaufsatz auf der niedrigsten Stufe ab, immer in Haarrichtung.",
       "Halten Sie das Fell kühl und trocken und schützen Sie es vor direkter Sonne.",
       "Lassen Sie keine schweren Möbel darauf stehen.",
       "Drehen Sie es ab und zu um, wenn es auf dem Boden liegt.",
       "Behalten Sie Hunde und Katzen im Auge, denn sie zupfen gern die Haare heraus."
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "Am besten liegt ein Fell flach, dann wird die Haut nicht unnötig belastet. Viele hängen es trotzdem an die Wand, und auch das geht."
      ]
     },
     {
      "id": "taljat",
      "h2": "Wo Sie ein Fell kaufen können",
      "kappaleet": [
       "Die Fabrik von Pokka in Rovaniemi hat keinen Laden, fahren Sie also nicht dorthin. Felle gibt es in Geschenkläden."
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska, Rovaniemi",
        "kappaleet": [
         "Das ist die einfachste Adresse im Zentrum, im Sampokeskus am zentralen Platz. Kaufen Sie das Fell zuletzt, dann müssen Sie die Rolle nicht den ganzen Tag tragen."
        ],
        "kortti": {
         "myy": "Geschenke, Karten, Felle und Mumin-Produkte",
         "tekee": "Verkauft Produkte anderer Hersteller",
         "matka": "Im Sampokeskus am zentralen Platz von Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Weihnachtsmanndorf",
        "kappaleet": [
         "Im Dorf gibt es Felle im Laden des Christmas House, gleich neben den Kuscheltieren. Der Bus hält vor der Tür, das hilft bei einem großen Paket."
        ],
        "kortti": {
         "myy": "Kuscheltiere, Felle und Polarkreis-Urkunden",
         "tekee": "Verkauft Produkte anderer Hersteller",
         "matka": "Im Weihnachtsmanndorf, neben der Bushaltestelle",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi",
        "kappaleet": [
         "In Levi verkauft Wood Jewel Felle und auch kleine Sitzunterlagen aus Rentierfell. Damit sitzen Sie am Lagerfeuer oder in der Skipause warm, und in den Rucksack passt die Unterlage auch."
        ],
        "kortti": {
         "myy": "Messer, Kuksas und Geweihprodukte",
         "tekee": "Fertigt in der eigenen Werkstatt in Kolari",
         "matka": "In der Fußgängerzone im Zentrum von Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "Geweih ist ein leichtes Mitbringsel",
      "kappaleet": [
       "Aus Geweih entstehen Knöpfe, Anhänger, Schlüsselanhänger und Messergriffe. Kaufen Sie direkt in der Werkstatt, dann können Sie alles fragen, was Sie wissen möchten."
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Weihnachtsmanndorf",
        "kappaleet": [
         "Die Schlüsselanhänger von Markku Valkama gibt es sogar mit Sternzeichen. Wenn Sie kleine Geschenke für acht Kollegen brauchen, sind Sie hier richtig, und auf jedem steht ein anderer Name."
        ],
        "kortti": {
         "myy": "Geweihschmuck, Schlüsselanhänger und Kuksas",
         "tekee": "Fertigt die Geweihprodukte selbst",
         "matka": "Im Weihnachtsmanndorf, neben der Polarkreislinie",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Lauri fertigt seinen Schmuck nur aus dem Geweih lappländischer Rentiere. Es gibt auch Knöpfe, Nadeln und für Gitarristen ein graviertes Plektrum."
        ],
        "kortti": {
         "myy": "Messer, Kuksas und Schmuck aus Rentiergeweih",
         "tekee": "Fertigt in der eigenen Werkstatt",
         "matka": "Nah am Zentrum von Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "In dieser Silberwerkstatt in Hetta trifft Geweih auf Silber. Es entstehen Anhänger und Anstecker, und Sie können ein eigenes Muster oder einen eigenen Text bestellen."
        ],
        "kortti": {
         "myy": "Silberschmuck, Geweihanhänger und Strickwaren aus der Region",
         "tekee": "Fertigt den Schmuck selbst",
         "matka": "Im Dorf Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Äkäslompolo",
        "kappaleet": [
         "Das größte Geweihstück auf diesen Seiten ist ein Kronleuchter. In den Koffer passt er nicht, fragen Sie also nach dem Versand, bevor Sie sich in ihn verlieben."
        ],
        "kortti": {
         "myy": "Lampen und Kerzenhalter aus Kelo-Holz und Geweih",
         "tekee": "In Äkäslompolo von Hand gefertigt",
         "matka": "Ausgestellt in einem Café im Dorf Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Felle gibt es überhaupt nur, weil es Rentierfleisch gibt. Das Rezept für das klassische Rentiergeschnetzelte steht bei [Lapland Food](https://laplandfood.com/de/poronkaristys/).",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/de/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Sind Rentierfelle ethisch vertretbar?",
      "vastaus": "Ein Fell ist ein Nebenprodukt der Fleischerzeugung, und manche Felle bleiben ganz ungenutzt. Mit dem Kauf bekommt ein Material einen Wert, das sonst im Abfall landen kann. Wenn Sie auf tierische Produkte ganz verzichten, bleibt auch ein Nebenprodukt eines."
     },
     {
      "id": "k2",
      "kysymys": "Wie lange hält ein Rentierfell?",
      "vastaus": "Laut Pokka kann ein gut gepflegtes Fell über Generationen halten. Behandeln Sie es vorsichtig, denn das hohle Haar bricht leicht."
     },
     {
      "id": "k3",
      "kysymys": "Kann man ein Rentierfell draußen benutzen?",
      "vastaus": "Als Sitzunterlage auf einem Ausflug ja. Lassen Sie es nicht draußen liegen, denn ein Fell gehört ins Trockene und nicht in die Sonne."
     }
    ]
   },
   "ja": {
    "title": "トナカイの毛皮と角、お手入れ方法と買える店",
    "kuvaus": "トナカイの毛皮はなぜ毛が抜けるのか、掃除機はどうかけるのか。毛皮やトナカイの角のジュエリーを、ラップランドで作り手から直接買える店も紹介します。",
    "h1": "ラップランドのトナカイの毛皮と角",
    "johdanto": "トナカイの毛は中が空洞です。だから毛皮は暖かく、そして毛が抜けます。どこに置けばよいか、どう掃除機をかければよいかを知っておけば、何年も使えます。ページの後半では、小さくて軽いお土産が買える、トナカイの角の作り手を紹介します。",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "毛皮はどこから来るのか",
      "kappaleet": [
       "トナカイの毛皮は、食肉生産の副産物です。フィンランドの公共放送Yleは、ある年の秋に、買い手の見つからなかった毛皮が何万枚も廃棄されたと報じています。つまりトナカイは、毛皮のために育てられているわけではありません。"
      ]
     },
     {
      "id": "karva",
      "h2": "毛は抜けるもの、それが普通です",
      "kappaleet": [
       "ロヴァニエミのPokkaは、1969年から毛皮を作ってきました。同社の説明は、毛皮を持っている人なら誰でもうなずくものです。空洞の毛は折れやすいため、新しい毛皮は数か月のあいだ毛が抜けます。その後は落ち着きますが、完全に止まることはありません。濃い色のズボンをはくなら、椅子に毛皮を敷くのはやめておきましょう。"
      ]
     },
     {
      "id": "hoito",
      "h2": "毛皮を長持ちさせるには",
      "luettelo": [
       "掃除機はブラシノズルを付け、いちばん弱い設定で、毛の流れに沿ってかけます。",
       "涼しく乾いた場所に置き、直射日光を避けます。",
       "重い家具を載せたままにしないようにします。",
       "床に敷いている場合は、ときどき向きを変えます。",
       "犬や猫が毛をむしらないように気をつけます。"
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "毛皮にいちばんよいのは、平らに置くことです。皮に余計な負担がかかりません。とはいえ壁に掛ける人も多く、それでもかまいません。"
      ]
     },
     {
      "id": "taljat",
      "h2": "毛皮を買える店",
      "kappaleet": [
       "ロヴァニエミにあるPokkaの工場には売店がないので、車を走らせても買えません。毛皮はお土産店で売られています。"
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska、ロヴァニエミ",
        "kappaleet": [
         "中心部でいちばん行きやすいのが、中央広場に面したSampokeskusの中にあるこの店です。丸めた毛皮を持ち歩かずに済むよう、その日の最後に買いましょう。"
        ],
        "kortti": {
         "myy": "ギフト、カード、トナカイの毛皮、ムーミングッズ",
         "tekee": "他の作り手の商品を販売",
         "matka": "ロヴァニエミ中央広場のSampokeskus内",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House、サンタクロース村",
        "kappaleet": [
         "サンタクロース村では、Christmas Houseのショップで、ぬいぐるみの隣に毛皮が並んでいます。バス停が店の目の前なので、大きな包みを抱えていても助かります。"
        ],
        "kortti": {
         "myy": "ぬいぐるみ、トナカイの毛皮、北極圏到達証明書",
         "tekee": "他の作り手の商品を販売",
         "matka": "サンタクロース村、バス停の隣",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel、レヴィ",
        "kappaleet": [
         "レヴィでは、Wood Jewelで毛皮を買えます。トナカイの毛皮でできた小さなシートパッドもあり、風よけ小屋やスキーコースでの休憩に、暖かく座れます。リュックにも入る大きさです。"
        ],
        "kortti": {
         "myy": "ナイフ、ククサ、トナカイの角細工",
         "tekee": "コラリの自社工房で制作",
         "matka": "レヴィ中心部の歩行者専用通り",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "軽いお土産なら、トナカイの角",
      "kappaleet": [
       "角からは、ボタン、ペンダント、キーホルダー、ナイフの柄が作られます。作り手から買えば、何でも聞くことができます。"
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop、サンタクロース村",
        "kappaleet": [
         "Markku Valkamaさんのキーホルダーには、星座のマークが入ったものまであります。同僚8人に小さな贈り物を用意したいときは、ここで決まりです。一つずつ違う名前を入れてもらえます。"
        ],
        "kortti": {
         "myy": "トナカイの角のジュエリー、キーホルダー、ククサ",
         "tekee": "角細工を自ら制作",
         "matka": "サンタクロース村、北極圏の境界線の隣",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts、ロヴァニエミ",
        "kappaleet": [
         "Lauriのジュエリーは、ラップランドのトナカイの角だけで作られています。ボタン、針、そしてギターを弾く人に贈りたい、彫刻入りのピックもあります。"
        ],
        "kortti": {
         "myy": "ナイフ、ククサ、トナカイの角のジュエリー",
         "tekee": "自社工房で制作",
         "matka": "ロヴァニエミ中心部の近く",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver、エノンテキオ",
        "kappaleet": [
         "ヘッタにあるこの銀工房では、角と銀を組み合わせています。ペンダントやピンバッジを作っていて、好きな模様や文字を頼むこともできます。"
        ],
        "kortti": {
         "myy": "シルバージュエリー、トナカイの角のペンダント、地元のニット",
         "tekee": "ジュエリーを自ら制作",
         "matka": "エノンテキオのヘッタ村",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo、アカスロンポロ",
        "kappaleet": [
         "このサイトで紹介する中でいちばん大きな角細工は、シャンデリアです。スーツケースにはまず入らないので、ひと目ぼれする前に発送について聞いておきましょう。"
        ],
        "kortti": {
         "myy": "ケロ（立ち枯れた松）と角の照明や燭台",
         "tekee": "アカスロンポロで手作り",
         "matka": "アカスロンポロ村のカフェに展示",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "毛皮が生まれるのは、トナカイの肉を食べるからです。トナカイ肉の炒め煮（poronkäristys）のレシピは[Lapland Food](https://laplandfood.com/ja/poronkaristys/)にあります。",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/ja/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "トナカイの毛皮を買うのは、倫理的に問題ありませんか？",
      "vastaus": "毛皮は食肉生産の副産物で、まったく使われずに終わったものもあります。毛皮を買うことで、廃棄されるかもしれない素材に価値が生まれます。ただし、動物由来の製品を一切使わない方にとっては、副産物も動物由来の製品であることに変わりありません。"
     },
     {
      "id": "k2",
      "kysymys": "トナカイの毛皮はどのくらい長持ちしますか？",
      "vastaus": "Pokkaによると、きちんと手入れをした毛皮は何世代も使えることがあるそうです。空洞の毛は折れやすいので、やさしく扱ってください。"
     },
     {
      "id": "k3",
      "kysymys": "トナカイの毛皮は屋外でも使えますか？",
      "vastaus": "アウトドアで座るときの敷物としてなら使えます。ただし、乾いた、日の当たらない場所で保管する必要があるので、外に置いたままにはしないでください。"
     }
    ]
   },
   "es": {
    "title": "Piel de reno y asta de reno, cuidados y dónde comprar",
    "kuvaus": "Por qué una piel de reno suelta pelo, cómo se aspira y dónde comprar en Laponia una piel o una joya de asta de reno directamente al artesano.",
    "h1": "Pieles de reno y asta de reno de Laponia",
    "johdanto": "El pelo del reno es hueco, y por eso la piel abriga, pero también suelta pelo. Si sabe dónde ponerla y cómo aspirarla, le durará años. Hacia el final de la página están quienes trabajan el asta de reno, para un regalo pequeño y ligero.",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "De dónde sale la piel",
      "kappaleet": [
       "La piel de reno es un subproducto de la producción de carne. Yle, la radiotelevisión pública finlandesa, ha contado que un otoño decenas de miles de pieles acabaron como residuos porque no encontraron comprador. Los renos, por tanto, no se crían por sus pieles."
      ]
     },
     {
      "id": "karva",
      "h2": "Suelta pelo, y es normal",
      "kappaleet": [
       "Pokka, de Rovaniemi, prepara pieles desde 1969 y cuenta lo mismo que nota todo el que tiene una. El pelo hueco se rompe con facilidad, así que una piel nueva suelta pelo durante unos meses. Después el ritmo baja, pero nunca llega a parar del todo. Un pantalón oscuro y una piel en la silla son, por tanto, mala combinación."
      ]
     },
     {
      "id": "hoito",
      "h2": "Cómo conservarla bien",
      "luettelo": [
       "Aspírela con la boquilla de cepillo, a la potencia mínima y en el sentido del pelo.",
       "Téngala en un sitio fresco y seco, lejos del sol directo.",
       "No deje muebles pesados encima.",
       "Dele la vuelta de vez en cuando si está en el suelo.",
       "Vigile que el perro o el gato no se pongan a arrancarle el pelo."
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "La posición horizontal es la que más conviene a la piel, porque así no soporta tensiones innecesarias. Aun así, mucha gente la cuelga en la pared, y ahí también vale."
      ]
     },
     {
      "id": "taljat",
      "h2": "Dónde comprar una piel de reno",
      "kappaleet": [
       "La fábrica de Pokka en Rovaniemi no tiene tienda, así que no merece la pena ir hasta allí. Las pieles se venden en las tiendas de recuerdos."
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska, Rovaniemi",
        "kappaleet": [
         "Es la dirección más fácil del centro, porque la tienda está en Sampokeskus, junto a la plaza central. Compre la piel al final del día y no tendrá que cargar con el rollo."
        ],
        "kortti": {
         "myy": "Regalos, tarjetas, pieles de reno y productos Moomin",
         "tekee": "Vende productos de otros",
         "matka": "En Sampokeskus, en la plaza central de Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Pueblo de Papá Noel",
        "kappaleet": [
         "En el Pueblo de Papá Noel hay pieles en la tienda de Christmas House, al lado de los peluches. La parada del autobús está en la puerta, y eso ayuda con un paquete grande."
        ],
        "kortti": {
         "myy": "Peluches, pieles de reno y certificados del Círculo Polar",
         "tekee": "Vende productos de otros",
         "matka": "En el Pueblo de Papá Noel, junto a la parada del autobús",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi",
        "kappaleet": [
         "En Levi, las pieles están en Wood Jewel, que vende además pequeñas almohadillas de piel de reno para sentarse. Dan un sitio caliente en un refugio del bosque o en una pausa del esquí de fondo, y caben en la mochila."
        ],
        "kortti": {
         "myy": "Cuchillos, kuksas y piezas de asta de reno",
         "tekee": "Se hace en su propio taller de Kolari",
         "matka": "En la calle peatonal del centro de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "El asta de reno es un regalo ligero",
      "kappaleet": [
       "Con el asta se hacen botones, colgantes, llaveros y mangos de cuchillo. Si compra a quien la trabaja, puede preguntarle de todo."
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Pueblo de Papá Noel",
        "kappaleet": [
         "Entre los llaveros de Markku Valkama hay hasta signos del zodiaco. Si necesita un detalle para ocho compañeros de trabajo, aquí lo resuelve, y cada uno llevará su nombre."
        ],
        "kortti": {
         "myy": "Joyas de asta de reno, llaveros y kuksas",
         "tekee": "Hace sus propias piezas de asta",
         "matka": "En el Pueblo de Papá Noel, junto a la línea del Círculo Polar",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Lauri hace sus joyas solo con asta de reno de Laponia. Hay también botones, agujas y una púa grabada para quien toca la guitarra."
        ],
        "kortti": {
         "myy": "Cuchillos, kuksas y joyas de asta de reno",
         "tekee": "Se hace en su propio taller",
         "matka": "Cerca del centro de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "En este taller de plata de Hetta, el asta se une a la plata. El taller hace colgantes y pines, y puede pedir que lleven un motivo o un texto propio."
        ],
        "kortti": {
         "myy": "Joyas de plata, colgantes de asta y prendas de punto locales",
         "tekee": "Hace sus propias joyas",
         "matka": "En el pueblo de Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Äkäslompolo",
        "kappaleet": [
         "La pieza de asta más grande que encontrará en estas páginas es una lámpara de araña. Cabe mal en la maleta, así que pregunte por el envío antes de enamorarse de ella."
        ],
        "kortti": {
         "myy": "Lámparas y portavelas de kelo y asta de reno",
         "tekee": "Se hace a mano en Äkäslompolo",
         "matka": "Expuesto en un café del pueblo de Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "La carne de reno es la razón de que existan estas pieles. La receta del salteado de reno está en [Lapland Food](https://laplandfood.com/es/poronkaristys/).",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/es/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Es ético comprar una piel de reno?",
      "vastaus": "La piel es un subproducto de la producción de carne, y una parte de las pieles se ha quedado sin usar. Comprarla da valor a un material que de otro modo puede acabar como residuo. Si usted no usa ningún producto de origen animal, un subproducto también lo es."
     },
     {
      "id": "k2",
      "kysymys": "¿Cuánto dura una piel de reno?",
      "vastaus": "Según Pokka, una piel bien cuidada puede durar generaciones. Trátela con cuidado, porque el pelo hueco se rompe con facilidad."
     },
     {
      "id": "k3",
      "kysymys": "¿Se puede usar una piel de reno al aire libre?",
      "vastaus": "Como asiento en una excursión, sí. No conviene dejarla fuera, porque la piel debe guardarse en un sitio seco y protegido del sol."
     }
    ]
   },
   "pt-BR": {
    "title": "Pele e chifre de rena da Lapônia, cuidados e onde comprar",
    "kuvaus": "Por que a pele de rena solta pelo, como passar o aspirador e onde comprar na Lapônia uma pele ou uma joia de chifre de rena direto de quem faz.",
    "h1": "Peles e chifre de rena da Lapônia",
    "johdanto": "O pelo da rena é oco, por isso a pele aquece, mas também solta pelo. Quando você sabe para que a pele serve e como aspirá-la, ela dura anos. Mais abaixo estão os artesãos que trabalham o chifre de rena e fazem lembranças pequenas e leves.",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "De onde vem a pele",
      "kappaleet": [
       "A pele de rena é um subproduto da produção de carne. A Yle, a rádio e TV pública da Finlândia, noticiou que, em um outono, dezenas de milhares de peles viraram lixo porque ninguém as comprou. As renas, portanto, não são criadas por causa da pele."
      ]
     },
     {
      "id": "karva",
      "h2": "Ela solta pelo, e isso é normal",
      "kappaleet": [
       "A Pokka, de Rovaniemi, prepara peles desde 1969 e conta o mesmo que todo dono de pele percebe. O pelo oco quebra com facilidade, então uma pele nova solta pelo por alguns meses. Depois o ritmo diminui, mas nunca para de vez. Ou seja, calça escura e pele na cadeira não combinam."
      ]
     },
     {
      "id": "hoito",
      "h2": "Como conservar a pele",
      "luettelo": [
       "Passe o aspirador com o bocal de escova, na potência mínima e no sentido do pelo.",
       "Mantenha a pele em lugar fresco e seco, longe do sol direto.",
       "Não deixe móveis pesados em cima dela.",
       "Se a pele fica no chão, vire-a de vez em quando.",
       "Cuide para que o cachorro ou o gato não arranque o pelo."
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "A pele fica melhor na horizontal, porque assim o couro não sofre esforço à toa. Mesmo assim, muita gente a pendura na parede, e isso também funciona."
      ]
     },
     {
      "id": "taljat",
      "h2": "Onde comprar uma pele de rena",
      "kappaleet": [
       "A fábrica da Pokka em Rovaniemi não tem loja, então não adianta ir até lá. Quem vende as peles são as lojas de lembranças."
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska, Rovaniemi",
        "kappaleet": [
         "É o endereço mais fácil do centro, no Sampokeskus, na praça central. Deixe a pele para a última compra do dia, assim você não precisa carregar o rolo por aí."
        ],
        "kortti": {
         "myy": "Presentes, cartões, peles de rena e produtos Moomin",
         "tekee": "Vende produtos de outros fabricantes",
         "matka": "No Sampokeskus, na praça central de Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Vila do Papai Noel",
        "kappaleet": [
         "Na Vila do Papai Noel, as peles ficam na loja da Christmas House, ao lado dos bichos de pelúcia. O ponto de ônibus é na porta, o que ajuda quando o pacote é grande."
        ],
        "kortti": {
         "myy": "Bichos de pelúcia, peles de rena e certificados do Círculo Polar",
         "tekee": "Vende produtos de outros fabricantes",
         "matka": "Na Vila do Papai Noel, ao lado do ponto de ônibus",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi",
        "kappaleet": [
         "Em Levi, as peles estão na Wood Jewel, que vende também pequenos assentos de pele de rena. Com um deles, você tem um lugar quente para sentar no abrigo da trilha ou na pausa do esqui, e ele cabe na mochila."
        ],
        "kortti": {
         "myy": "Facas, kuksas e peças de chifre de rena",
         "tekee": "Faz as peças na própria oficina, em Kolari",
         "matka": "No calçadão do centro de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "Chifre de rena é uma lembrança leve",
      "kappaleet": [
       "Do chifre se fazem botões, pingentes, chaveiros e cabos de faca. Comprando de quem faz, você pode perguntar o que quiser."
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Vila do Papai Noel",
        "kappaleet": [
         "Entre os chaveiros de Markku Valkama há até signos do zodíaco. Se você precisa de um presentinho para oito colegas de trabalho, aqui resolve, e cada um leva o próprio nome."
        ],
        "kortti": {
         "myy": "Joias de chifre de rena, chaveiros e kuksas",
         "tekee": "Faz as próprias peças de chifre",
         "matka": "Na Vila do Papai Noel, junto à linha do Círculo Polar",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "As joias da Lauri são feitas só com chifre de rena da Lapônia. Há também botões, agulhas e uma palheta gravada para quem toca violão."
        ],
        "kortti": {
         "myy": "Facas, kuksas e joias de chifre de rena",
         "tekee": "Faz as peças na própria oficina",
         "matka": "Perto do centro de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "Na oficina de prata de Hetta, o chifre se une à prata. Ela faz pingentes e pins, e você pode pedir um desenho ou um texto seu."
        ],
        "kortti": {
         "myy": "Joias de prata, pingentes de chifre e malhas locais",
         "tekee": "Faz as próprias joias",
         "matka": "Na vila de Hetta, em Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Äkäslompolo",
        "kappaleet": [
         "A maior peça de chifre que você encontra nestas páginas é um lustre. Na mala ele não cabe bem, então pergunte sobre o envio antes de se apaixonar."
        ],
        "kortti": {
         "myy": "Luminárias e castiçais de pinho kelo e chifre de rena",
         "tekee": "Faz as peças em Äkäslompolo",
         "matka": "Em exposição em um café na vila de Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "É por causa da carne de rena que as peles existem. A receita do poronkäristys, o refogado de rena, está no [Lapland Food](https://laplandfood.com/br/poronkaristys/).",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/br/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "É ético comprar pele de rena?",
      "vastaus": "A pele é um subproduto da produção de carne, e parte das peles ficou sem nenhum uso. A compra dá valor a um material que, de outro modo, pode acabar no lixo. Se você não usa nenhum produto de origem animal, um subproduto também é de origem animal."
     },
     {
      "id": "k2",
      "kysymys": "Quanto tempo dura uma pele de rena?",
      "vastaus": "Segundo a Pokka, uma pele bem cuidada pode durar gerações. Manuseie com cuidado, porque o pelo oco quebra com facilidade."
     },
     {
      "id": "k3",
      "kysymys": "Dá para usar a pele de rena ao ar livre?",
      "vastaus": "Como assento em um passeio, sim. Não a deixe do lado de fora, porque a pele deve ficar seca e protegida do sol."
     }
    ]
   },
   "zh-CN": {
    "title": "驯鹿毛皮和驯鹿角，保养与购买地点",
    "kuvaus": "驯鹿毛皮为什么会掉毛，该怎么吸尘，在拉普兰哪里能买到驯鹿毛皮，或者直接向制作者买驯鹿角首饰，本页都有说明。",
    "h1": "来自拉普兰的驯鹿毛皮和驯鹿角",
    "johdanto": "驯鹿的毛是空心的，所以毛皮很保暖，也会掉毛。知道毛皮适合放在哪里、怎么吸尘，就能用上很多年。页面后半部分介绍加工驯鹿角的手艺人，在他们那里能买到小巧轻便的礼物。",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "毛皮从哪里来",
      "kappaleet": [
       "驯鹿毛皮是肉类生产的副产品。芬兰广播公司 Yle 报道过，有一年秋天，几万张毛皮因为找不到买家，最后成了废料。所以，养驯鹿并不是为了毛皮。"
      ]
     },
     {
      "id": "karva",
      "h2": "会掉毛，这很正常",
      "kappaleet": [
       "罗瓦涅米的 Pokka 从 1969 年起加工毛皮，他们说的，和每位毛皮主人发现的一样。空心的毛容易断，所以新毛皮会掉几个月的毛。之后会慢下来，但不会完全停止。所以，穿着深色裤子坐铺了毛皮的椅子，不是个好主意。"
      ]
     },
     {
      "id": "hoito",
      "h2": "怎样保养毛皮",
      "luettelo": [
       "用带刷毛的吸头吸尘，功率调到最低，顺着毛的方向吸。",
       "把毛皮放在凉爽干燥的地方，避开阳光直射。",
       "不要让沉重的家具一直压在上面。",
       "如果铺在地上，请不时翻动一下。",
       "留意家里的狗和猫，别让它们凑过来把毛扯掉。"
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "平放最适合毛皮，因为这样皮板不会受到多余的拉力。很多人还是把它挂在墙上，这也可以。"
      ]
     },
     {
      "id": "taljat",
      "h2": "在哪里买毛皮",
      "kappaleet": [
       "Pokka 在罗瓦涅米的工厂没有门市，不用专程开车过去。毛皮在纪念品店有卖。"
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska，罗瓦涅米",
        "kappaleet": [
         "这是市中心最方便的地址，店在中心广场边上的 Sampokeskus 里。把毛皮留到当天最后再买，就不用一直扛着那一卷。"
        ],
        "kortti": {
         "myy": "礼品、贺卡、驯鹿毛皮和姆明产品",
         "tekee": "销售其他制作者的产品",
         "matka": "罗瓦涅米中心广场的 Sampokeskus 内",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House，圣诞老人村",
        "kappaleet": [
         "在圣诞老人村，Christmas House 的商店里就有毛皮，摆在毛绒玩具旁边。公交站就在门口，拿着大包裹会方便很多。"
        ],
        "kortti": {
         "myy": "毛绒玩具、驯鹿毛皮和北极圈证书",
         "tekee": "销售其他制作者的产品",
         "matka": "圣诞老人村，公交站旁边",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel，莱维",
        "kappaleet": [
         "在莱维，毛皮可以去 Wood Jewel 买，那里还有用驯鹿毛皮做的小坐垫。在野外的篝火棚里或滑雪途中歇脚时，垫上它坐着就暖和，而且放得进背包。"
        ],
        "kortti": {
         "myy": "小刀、kuksa 木杯和驯鹿角制品",
         "tekee": "在科拉里的自家工坊制作",
         "matka": "莱维中心的步行街上",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "驯鹿角，轻便的礼物",
      "kappaleet": [
       "驯鹿角可以做成纽扣、吊坠、钥匙扣和刀柄。直接向制作者买，您想问什么都可以当面问。"
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop，圣诞老人村",
        "kappaleet": [
         "Markku Valkama 做的钥匙扣，连星座图案都有。想给八位同事各送一份小礼物，在这里就能办好，每一个都带上各自的名字。"
        ],
        "kortti": {
         "myy": "驯鹿角首饰、钥匙扣和 kuksa 木杯",
         "tekee": "自家制作驯鹿角制品",
         "matka": "圣诞老人村，北极圈标线旁边",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts，罗瓦涅米",
        "kappaleet": [
         "Lauri 的首饰只用拉普兰的驯鹿角制作。另外还有纽扣、针，以及送给吉他手的雕刻拨片。"
        ],
        "kortti": {
         "myy": "小刀、kuksa 木杯和驯鹿角首饰",
         "tekee": "在自家工坊制作",
         "matka": "罗瓦涅米市中心附近",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver，埃农泰基厄",
        "kappaleet": [
         "在赫塔的这间银饰工坊，驯鹿角与银结合在一起。工坊制作吊坠和徽章，您可以要求加上自己的图案或文字。"
        ],
        "kortti": {
         "myy": "银饰、驯鹿角吊坠和本地针织品",
         "tekee": "自家制作首饰",
         "matka": "埃农泰基厄的赫塔村",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo，阿卡斯隆波洛",
        "kappaleet": [
         "您在这些页面上能找到的最大一件鹿角作品，是一盏吊灯。它很难塞进行李箱，所以在爱上它之前，先问问怎么寄送。"
        ],
        "kortti": {
         "myy": "kelo 枯松木和驯鹿角做的灯具、烛台",
         "tekee": "在阿卡斯隆波洛亲手制作",
         "matka": "陈列在阿卡斯隆波洛村的咖啡馆里",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "有驯鹿毛皮，是因为人们吃驯鹿肉。经典炒驯鹿肉的做法在 [Lapland Food](https://laplandfood.com/cn/poronkaristys/) 上。",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/cn/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "买驯鹿毛皮合乎道德吗？",
      "vastaus": "毛皮是肉类生产的副产品，有些毛皮完全没有得到利用。购买它，就是让本来可能变成废料的材料有了价值。如果您完全不用动物产品，那么副产品也仍然是动物产品。"
     },
     {
      "id": "k2",
      "kysymys": "驯鹿毛皮能用多久？",
      "vastaus": "Pokka 说，保养得当的毛皮可以传用好几代人。请小心对待，因为空心的毛容易断。"
     },
     {
      "id": "k3",
      "kysymys": "驯鹿毛皮适合在户外用吗？",
      "vastaus": "出游时当坐垫没问题。不要把它留在室外，因为毛皮要放在干燥、晒不到太阳的地方。"
     }
    ]
   },
   "ko": {
    "title": "순록 털가죽과 순록 뿔, 관리법과 구입처",
    "kuvaus": "순록 털가죽에서 털이 빠지는 이유와 청소기로 관리하는 방법, 라플란드에서 털가죽을 사거나 순록 뿔 장신구를 만든 사람에게 직접 살 수 있는 곳을 알려 드립니다.",
    "h1": "라플란드의 순록 털가죽과 순록 뿔",
    "johdanto": "순록의 털은 속이 비어 있어서 털가죽이 따뜻하지만, 바로 그 때문에 털이 빠지기도 합니다. 어디에 두면 좋은지, 청소기를 어떻게 쓰는지 알면 여러 해 쓸 수 있습니다. 페이지 뒤쪽에는 순록 뿔을 다루는 제작자들이 나오니, 작고 가벼운 선물을 찾는다면 참고하세요.",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "털가죽은 어디에서 올까",
      "kappaleet": [
       "순록 털가죽은 고기를 생산하면서 나오는 부산물입니다. 핀란드 방송사 Yle는 어느 해 가을, 살 사람을 찾지 못한 털가죽 수만 장이 쓰레기가 되었다고 보도했습니다. 그러니 털가죽을 얻으려고 순록을 기르는 것은 아닙니다."
      ]
     },
     {
      "id": "karva",
      "h2": "털이 빠지는 것은 정상입니다",
      "kappaleet": [
       "로바니에미의 Pokka는 1969년부터 털가죽을 만들어 왔는데, 털가죽을 가진 사람이라면 누구나 느끼는 점을 똑같이 이야기합니다. 속이 빈 털은 쉽게 끊어지기 때문에 새 털가죽은 몇 달 동안 털이 빠집니다. 그 뒤로는 줄어들지만 완전히 멈추지는 않습니다. 그러니 어두운색 바지를 입는다면 의자에 털가죽을 까는 것은 좋은 생각이 아닙니다."
      ]
     },
     {
      "id": "hoito",
      "h2": "털가죽을 잘 관리하는 법",
      "luettelo": [
       "청소기에 솔 노즐을 끼우고, 가장 약한 세기로 털이 난 방향을 따라 미세요.",
       "직사광선이 닿지 않는 서늘하고 건조한 곳에 두세요.",
       "위에 무거운 가구를 올려 두지 마세요.",
       "바닥에 깔았다면 가끔 돌려 놓으세요.",
       "개나 고양이가 털을 뜯지 못하게 살펴보세요."
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "털가죽에는 평평하게 눕혀 두는 자리가 가장 좋습니다. 가죽에 불필요한 부담이 가지 않기 때문입니다. 그래도 벽에 거는 사람이 많고, 그렇게 써도 됩니다."
      ]
     },
     {
      "id": "taljat",
      "h2": "털가죽을 살 수 있는 곳",
      "kappaleet": [
       "로바니에미의 Pokka 공장에는 매장이 없으니 그곳까지 찾아가지는 마세요. 털가죽은 기념품점에서 팝니다."
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska, 로바니에미",
        "kappaleet": [
         "시내에서 가장 찾아가기 쉬운 곳으로, 중앙 광장 가장자리의 Sampokeskus 안에 있습니다. 털가죽은 하루 일정의 마지막에 사세요. 그러면 둘둘 만 털가죽을 들고 다니지 않아도 됩니다."
        ],
        "kortti": {
         "myy": "선물, 카드, 순록 털가죽, 무민 제품",
         "tekee": "다른 제작자의 제품 판매",
         "matka": "로바니에미 중앙 광장의 Sampokeskus 안",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, 산타클로스 마을",
        "kappaleet": [
         "산타클로스 마을에서는 Christmas House 상점의 봉제 인형 옆에서 털가죽을 팝니다. 버스 정류장이 문 앞에 있어서 큰 꾸러미를 들고 갈 때 도움이 됩니다."
        ],
        "kortti": {
         "myy": "봉제 인형, 순록 털가죽, 북극권 통과 증명서",
         "tekee": "다른 제작자의 제품 판매",
         "matka": "산타클로스 마을, 버스 정류장 옆",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, 레비",
        "kappaleet": [
         "레비에서는 Wood Jewel이 털가죽을 팔고, 순록 털가죽으로 만든 작은 방석도 갖추고 있습니다. 숲속 쉼터에서나 스키를 타다 쉴 때 따뜻하게 앉을 수 있고, 배낭에도 들어갑니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 쿡사 컵, 순록 뿔 공예품",
         "tekee": "콜라리의 자체 공방에서 직접 제작",
         "matka": "레비 중심가의 보행자 거리",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "가벼운 선물, 순록 뿔",
      "kappaleet": [
       "순록 뿔로는 단추와 펜던트, 열쇠고리, 칼 손잡이를 만듭니다. 만든 사람에게 사면 무엇이든 물어볼 수 있습니다."
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, 산타클로스 마을",
        "kappaleet": [
         "Markku Valkama의 열쇠고리에는 별자리가 들어간 것도 있습니다. 직장 동료 여덟 명에게 줄 작은 선물이 필요하다면 여기서 해결되고, 하나하나에 각자의 이름이 들어갑니다."
        ],
        "kortti": {
         "myy": "순록 뿔 장신구, 열쇠고리, 쿡사 컵",
         "tekee": "순록 뿔 제품을 직접 제작",
         "matka": "산타클로스 마을, 북극권 경계선 옆",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, 로바니에미",
        "kappaleet": [
         "Lauri는 라플란드에서 난 순록 뿔로만 장신구를 만듭니다. 단추와 바늘, 그리고 기타 연주자를 위해 조각을 새긴 피크도 있습니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 쿡사 컵, 순록 뿔 장신구",
         "tekee": "자체 공방에서 직접 제작",
         "matka": "로바니에미 시내 근처",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, 에논테키외",
        "kappaleet": [
         "헤타의 은세공 공방에서는 순록 뿔과 은이 만납니다. 공방은 펜던트와 핀 배지를 만들고, 원하는 무늬나 글자를 넣어 달라고 부탁할 수 있습니다."
        ],
        "kortti": {
         "myy": "은 장신구, 순록 뿔 펜던트, 현지 니트",
         "tekee": "장신구를 직접 제작",
         "matka": "에논테키외의 헤타 마을",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, 애캐슬롬폴로",
        "kappaleet": [
         "이 사이트에서 찾을 수 있는 가장 큰 순록 뿔 작품은 샹들리에입니다. 가방에는 잘 들어가지 않으니, 반하기 전에 배송이 되는지 물어보세요."
        ],
        "kortti": {
         "myy": "켈로 소나무와 순록 뿔로 만든 조명, 촛대",
         "tekee": "애캐슬롬폴로에서 직접 제작",
         "matka": "애캐슬롬폴로 마을의 카페에 전시",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "털가죽은 순록 고기를 얻는 과정에서 나옵니다. 순록 고기볶음(poronkäristys) 만드는 법은 [Lapland Food](https://laplandfood.com/kr/poronkaristys/)에 있습니다.",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/kr/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "순록 털가죽을 사는 것은 윤리적인가요?",
      "vastaus": "털가죽은 고기를 생산하면서 나오는 부산물이고, 일부는 전혀 쓰이지 못한 채 남았습니다. 털가죽을 사면 자칫 쓰레기가 될 수 있는 재료에 가치를 주게 됩니다. 동물성 제품을 전혀 쓰지 않는 분이라면 부산물도 동물성 제품이라는 점을 기억하세요."
     },
     {
      "id": "k2",
      "kysymys": "순록 털가죽은 얼마나 오래가나요?",
      "vastaus": "Pokka에 따르면 잘 관리한 털가죽은 여러 세대에 걸쳐 쓸 수 있습니다. 속이 빈 털은 쉽게 끊어지니 조심해서 다루세요."
     },
     {
      "id": "k3",
      "kysymys": "순록 털가죽을 야외에서 써도 되나요?",
      "vastaus": "나들이할 때 방석으로 쓰는 것은 괜찮습니다. 털가죽은 건조하고 햇볕이 닿지 않는 곳에 보관해야 하므로 밖에 두지는 마세요."
     }
    ]
   },
   "fr": {
    "title": "Peau et bois de renne, entretien et où acheter",
    "kuvaus": "Pourquoi une peau de renne perd ses poils, comment l’aspirer et où acheter en Laponie une peau ou un bijou en bois de renne à l’atelier.",
    "h1": "Peaux et bois de renne de Laponie",
    "johdanto": "Le poil du renne est creux, c’est pourquoi une peau tient chaud, et c’est aussi pourquoi elle perd ses poils. Si vous savez où la mettre dans la maison et comment l’aspirer, elle dure des années. Plus bas, vous trouverez des ateliers qui travaillent le bois de renne, pour un cadeau petit et léger.",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "D’où vient la peau",
      "kappaleet": [
       "La peau de renne est un sous-produit de la viande. La radiotélévision finlandaise Yle a rapporté qu’un automne, des dizaines de milliers de peaux avaient fini aux déchets faute d’acheteurs. On n’élève pas les rennes pour leur peau."
      ]
     },
     {
      "id": "karva",
      "h2": "Elle perd ses poils, et c’est normal",
      "kappaleet": [
       "Pokka, à Rovaniemi, prépare des peaux depuis 1969 et confirme ce que tout le monde constate chez soi. Le poil creux casse facilement, une peau neuve en perd donc pendant quelques mois. Ensuite cela diminue, sans jamais s’arrêter tout à fait. Un pantalon foncé et une peau sur la chaise ne font pas bon ménage."
      ]
     },
     {
      "id": "hoito",
      "h2": "Comment l’entretenir",
      "luettelo": [
       "Aspirez-la avec la brosse, à la puissance minimale, dans le sens du poil.",
       "Gardez la peau au frais et au sec, à l’abri du soleil direct.",
       "Ne laissez pas de meuble lourd posé dessus.",
       "Retournez-la de temps en temps si elle est au sol.",
       "Surveillez les chiens et les chats, qui aiment en arracher les poils."
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "Une peau est mieux à plat, car le cuir n’est alors pas tendu inutilement. Beaucoup l’accrochent pourtant au mur, et cela va aussi."
      ]
     },
     {
      "id": "taljat",
      "h2": "Où acheter une peau",
      "kappaleet": [
       "L’usine Pokka de Rovaniemi n’a pas de boutique, n’y allez donc pas. Les peaux se vendent dans les boutiques de cadeaux."
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska, Rovaniemi",
        "kappaleet": [
         "C’est l’adresse la plus simple du centre, au Sampokeskus, sur la place centrale. Achetez la peau en dernier, vous n’aurez pas à porter le rouleau toute la journée."
        ],
        "kortti": {
         "myy": "Cadeaux, cartes, peaux et produits Moomin",
         "tekee": "Vend les produits d’autres fabricants",
         "matka": "Au Sampokeskus, sur la place centrale de Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Village du Père Noël",
        "kappaleet": [
         "Au village, on trouve des peaux à la boutique Christmas House, à côté des peluches. Le bus s’arrête devant la porte, ce qui aide avec un gros paquet."
        ],
        "kortti": {
         "myy": "Peluches, peaux et certificats du cercle polaire",
         "tekee": "Vend les produits d’autres fabricants",
         "matka": "Au Village du Père Noël, à côté de l’arrêt de bus",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi",
        "kappaleet": [
         "À Levi, Wood Jewel vend des peaux et aussi de petites assises en peau de renne. On s’y assoit au chaud près du feu ou pendant une pause à ski, et elles tiennent dans un sac à dos."
        ],
        "kortti": {
         "myy": "Couteaux, kuksas et objets en bois de renne",
         "tekee": "Fabriqué dans son atelier de Kolari",
         "matka": "Dans la rue piétonne, au centre de Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "Le bois de renne, un cadeau léger",
      "kappaleet": [
       "On en fait des boutons, des pendentifs, des porte-clés et des manches de couteau. Achetez-le à l’atelier et vous pourrez poser toutes vos questions."
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Village du Père Noël",
        "kappaleet": [
         "Les porte-clés de Markku Valkama existent même avec les signes du zodiaque. S’il vous faut de petits cadeaux pour huit collègues, c’est ici, avec un nom différent sur chacun."
        ],
        "kortti": {
         "myy": "Bijoux en bois de renne, porte-clés et kuksas",
         "tekee": "Fabrique ses objets en bois de renne",
         "matka": "Au Village du Père Noël, à côté de la ligne du cercle polaire",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Lauri fabrique ses bijoux uniquement avec du bois de renne de Laponie. Il y a aussi des boutons, des aiguilles et un médiator gravé pour les guitaristes."
        ],
        "kortti": {
         "myy": "Couteaux, kuksas et bijoux en bois de renne",
         "tekee": "Fabriqué dans son propre atelier",
         "matka": "Près du centre de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "Dans cet atelier d’argenterie de Hetta, le bois de renne rencontre l’argent. On y fait des pendentifs et des épingles, et vous pouvez demander votre propre motif ou votre propre texte."
        ],
        "kortti": {
         "myy": "Bijoux en argent, pendentifs en bois de renne et tricots locaux",
         "tekee": "Fabrique ses bijoux",
         "matka": "Au village de Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Äkäslompolo",
        "kappaleet": [
         "La plus grande pièce en bois de renne de ces pages est un lustre. Il n’entrera pas dans une valise, renseignez-vous donc sur l’envoi avant d’en tomber amoureux."
        ],
        "kortti": {
         "myy": "Lampes et bougeoirs en kelo et en bois de renne",
         "tekee": "Fait à la main à Äkäslompolo",
         "matka": "Exposé dans un café du village d’Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Sans viande de renne, il n’y aurait pas de peaux. La recette du renne sauté, le grand classique, est sur [Lapland Food](https://laplandfood.com/fr/poronkaristys/).",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/fr/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Acheter une peau de renne, est-ce éthique ?",
      "vastaus": "La peau est un sous-produit de la viande, et certaines ne servent à rien. En acheter une donne de la valeur à une matière qui finit parfois aux déchets. Si vous évitez tout produit animal, un sous-produit en reste un."
     },
     {
      "id": "k2",
      "kysymys": "Combien de temps dure une peau de renne ?",
      "vastaus": "Selon Pokka, une peau bien entretenue peut durer des générations. Manipulez-la avec douceur, car le poil creux casse facilement."
     },
     {
      "id": "k3",
      "kysymys": "Peut-on utiliser une peau de renne dehors ?",
      "vastaus": "Pour s’asseoir en sortie, oui. Ne la laissez pas dehors, car une peau doit rester au sec et à l’abri du soleil."
     }
    ]
   },
   "it": {
    "title": "Pelle e corno di renna, cura e dove comprare",
    "kuvaus": "Perché una pelle di renna perde il pelo, come passarci l’aspirapolvere e dove comprare in Lapponia una pelle o un gioiello di corno in laboratorio.",
    "h1": "Pelli e corno di renna dalla Lapponia",
    "johdanto": "Il pelo della renna è cavo, per questo una pelle tiene caldo e per questo perde pelo. Se sa dove metterla in casa e come passarci l’aspirapolvere, dura anni. Più sotto trova i laboratori che lavorano il corno, per un regalo piccolo e leggero.",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "Da dove viene la pelle",
      "kappaleet": [
       "La pelle di renna è un sottoprodotto della carne. L’emittente finlandese Yle ha raccontato che in un autunno decine di migliaia di pelli finirono tra i rifiuti perché nessuno le comprava. Le renne non si allevano per la pelle."
      ]
     },
     {
      "id": "karva",
      "h2": "Perde il pelo, ed è normale",
      "kappaleet": [
       "Pokka, a Rovaniemi, lavora le pelli dal 1969 e conferma quello che nota chiunque ne abbia una. Il pelo cavo si spezza facilmente, quindi una pelle nuova ne perde per qualche mese. Poi diminuisce, ma non smette mai del tutto. Pantaloni scuri e una pelle sulla sedia non vanno d’accordo."
      ]
     },
     {
      "id": "hoito",
      "h2": "Come averne cura",
      "luettelo": [
       "Passi l’aspirapolvere con la spazzola alla potenza minima, nel verso del pelo.",
       "Tenga la pelle al fresco e all’asciutto, lontano dal sole diretto.",
       "Non ci lasci sopra mobili pesanti.",
       "La giri ogni tanto se sta sul pavimento.",
       "Tenga d’occhio cani e gatti, a cui piace strappare il pelo."
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "Una pelle sta meglio distesa, perché così non viene tirata inutilmente. Molti la appendono comunque al muro, e va bene anche così."
      ]
     },
     {
      "id": "taljat",
      "h2": "Dove comprare una pelle",
      "kappaleet": [
       "La fabbrica Pokka di Rovaniemi non ha un negozio, quindi non ci vada. Le pelli si vendono nei negozi di regali."
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska, Rovaniemi",
        "kappaleet": [
         "È l’indirizzo più semplice in centro, al Sampokeskus, sulla piazza centrale. Compri la pelle per ultima, così non dovrà portarsi dietro il rotolo tutto il giorno."
        ],
        "kortti": {
         "myy": "Regali, biglietti, pelli e prodotti dei Mumin",
         "tekee": "Vende prodotti di altri",
         "matka": "Al Sampokeskus, sulla piazza centrale di Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Villaggio di Babbo Natale",
        "kappaleet": [
         "Al villaggio le pelli si trovano nel negozio Christmas House, accanto ai peluche. L’autobus ferma davanti alla porta, e con un pacco grande è comodo."
        ],
        "kortti": {
         "myy": "Peluche, pelli e certificati del Circolo Polare",
         "tekee": "Vende prodotti di altri",
         "matka": "Al Villaggio di Babbo Natale, accanto alla fermata dell’autobus",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi",
        "kappaleet": [
         "A Levi Wood Jewel vende pelli e anche piccole sedute in pelle di renna. Ci si siede al caldo accanto al fuoco o durante una pausa sugli sci, e stanno nello zaino."
        ],
        "kortti": {
         "myy": "Coltelli, kuksa e oggetti in corno",
         "tekee": "Produce nel proprio laboratorio di Kolari",
         "matka": "Nella via pedonale, nel centro di Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "Il corno è un regalo leggero",
      "kappaleet": [
       "Con il corno si fanno bottoni, ciondoli, portachiavi e manici di coltello. Lo compri in laboratorio e potrà chiedere tutto quello che vuole."
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Villaggio di Babbo Natale",
        "kappaleet": [
         "I portachiavi di Markku Valkama ci sono persino con i segni zodiacali. Se Le servono piccoli regali per otto colleghi, è il posto giusto, con un nome diverso su ognuno."
        ],
        "kortti": {
         "myy": "Gioielli in corno, portachiavi e kuksa",
         "tekee": "Fa da sé gli oggetti in corno",
         "matka": "Al Villaggio di Babbo Natale, accanto alla linea del Circolo Polare",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Lauri fa i suoi gioielli solo con corno di renne della Lapponia. Ci sono anche bottoni, aghi e un plettro inciso per chi suona la chitarra."
        ],
        "kortti": {
         "myy": "Coltelli, kuksa e gioielli in corno di renna",
         "tekee": "Produce nel proprio laboratorio",
         "matka": "Vicino al centro di Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "In questo laboratorio d’argento di Hetta il corno incontra l’argento. Si fanno ciondoli e spille, e può chiedere un motivo o un testo Suo."
        ],
        "kortti": {
         "myy": "Gioielli d’argento, ciondoli in corno e maglieria locale",
         "tekee": "Fa da sé i gioielli",
         "matka": "Nel paese di Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Äkäslompolo",
        "kappaleet": [
         "Il pezzo in corno più grande di queste pagine è un lampadario. In valigia non entra, quindi chieda della spedizione prima di innamorarsene."
        ],
        "kortti": {
         "myy": "Lampade e portacandele in kelo e corno",
         "tekee": "Fatto a mano ad Äkäslompolo",
         "matka": "Esposto in un caffè del villaggio di Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Senza la carne di renna non ci sarebbero nemmeno le pelli. La ricetta classica della renna saltata in padella è su [Lapland Food](https://laplandfood.com/it/poronkaristys/).",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/it/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Comprare una pelle di renna è etico?",
      "vastaus": "La pelle è un sottoprodotto della carne, e alcune restano del tutto inutilizzate. Comprandone una si dà valore a un materiale che altrimenti può finire tra i rifiuti. Se evita del tutto i prodotti animali, anche un sottoprodotto lo è."
     },
     {
      "id": "k2",
      "kysymys": "Quanto dura una pelle di renna?",
      "vastaus": "Secondo Pokka una pelle ben tenuta può durare per generazioni. La maneggi con delicatezza, perché il pelo cavo si spezza facilmente."
     },
     {
      "id": "k3",
      "kysymys": "Si può usare una pelle di renna all’aperto?",
      "vastaus": "Per sedersi durante una gita, sì. Non la lasci fuori, perché una pelle va tenuta all’asciutto e lontano dal sole."
     }
    ]
   },
   "nl": {
    "title": "Rendierhuid en rendiergewei, onderhoud en winkels",
    "kuvaus": "Waarom een rendierhuid haren verliest, hoe u hem stofzuigt en waar u in Lapland een rendiervel of een sieraad van gewei direct bij de maker koopt.",
    "h1": "Rendierhuiden en rendiergewei uit Lapland",
    "johdanto": "Rendierhaar is hol. Daarom houdt een rendierhuid warm, maar daarom verliest hij ook haren. Als u weet op welke plek een huid past en hoe u hem stofzuigt, gaat hij jaren mee. Verderop op de pagina vindt u de makers die met rendiergewei werken, voor een klein en licht cadeau.",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "Waar de huid vandaan komt",
      "kappaleet": [
       "Een rendierhuid is een bijproduct van de vleesproductie. De Finse omroep Yle heeft bericht dat er in een bepaald najaar tienduizenden huiden bij het afval zijn beland, omdat er geen koper voor was. Rendieren worden dus niet gehouden om hun huid."
      ]
     },
     {
      "id": "karva",
      "h2": "Er komen haren af, en dat is normaal",
      "kappaleet": [
       "Pokka uit Rovaniemi bewerkt al sinds 1969 rendierhuiden en vertelt wat elke eigenaar zelf ook merkt. Holle haren breken makkelijk, dus een nieuwe huid verliest een paar maanden lang haren. Daarna wordt het minder, maar helemaal ophouden doet het nooit. Een huid op de stoel en een donkere broek gaan dus slecht samen."
      ]
     },
     {
      "id": "hoito",
      "h2": "Rendierhuid onderhouden",
      "luettelo": [
       "Stofzuig met een borstelmondstuk op de laagste stand, met de haren mee.",
       "Houd de huid koel en droog, uit de directe zon.",
       "Laat er geen zware meubels op staan.",
       "Draai de huid af en toe als hij op de vloer ligt.",
       "Let op dat uw hond of kat er geen haren uit plukt."
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "Plat liggen is voor een rendierhuid het best, omdat er dan geen onnodige spanning op het vel komt. Toch hangen veel mensen de huid aan de muur, en ook dat kan."
      ]
     },
     {
      "id": "taljat",
      "h2": "Waar u een rendierhuid koopt",
      "kappaleet": [
       "De fabriek van Pokka in Rovaniemi heeft geen winkel, dus daar hoeft u niet naartoe te rijden. Rendierhuiden zijn te koop in souvenirwinkels."
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska, Rovaniemi",
        "kappaleet": [
         "Het makkelijkste adres in het centrum, want de winkel zit in Sampokeskus aan het centrale plein. Koop de huid als laatste van de dag, dan hoeft u niet met de rol rond te sjouwen."
        ],
        "kortti": {
         "myy": "Cadeaus, kaarten, rendierhuiden en Moominproducten",
         "tekee": "Verkoopt producten van anderen",
         "matka": "In Sampokeskus, aan het centrale plein van Rovaniemi",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Kerstmandorp",
        "kappaleet": [
         "In het Kerstmandorp liggen de rendierhuiden in de winkel van Christmas House, naast de knuffels. De bushalte is voor de deur, en dat is handig met een groot pakket."
        ],
        "kortti": {
         "myy": "Knuffels, rendierhuiden en poolcirkelcertificaten",
         "tekee": "Verkoopt producten van anderen",
         "matka": "In het Kerstmandorp, naast de bushalte",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi",
        "kappaleet": [
         "In Levi koopt u rendierhuiden bij Wood Jewel, dat ook kleine zitmatjes van rendierhuid verkoopt. Daarop zit u warm in een schuilhut of tijdens een pauze op de loipe, en zo’n matje past in uw rugzak."
        ],
        "kortti": {
         "myy": "Messen, kuksa’s en producten van gewei",
         "tekee": "Zelf gemaakt in de werkplaats in Kolari",
         "matka": "Aan de voetgangersstraat in het centrum van Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "Rendiergewei is een licht souvenir",
      "kappaleet": [
       "Van gewei worden knopen, hangers, sleutelhangers en mesheften gemaakt. Koopt u bij de maker, dan kunt u alles vragen."
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Kerstmandorp",
        "kappaleet": [
         "Bij de sleutelhangers van Markku Valkama zitten zelfs sterrenbeelden. Zoekt u een klein cadeau voor acht collega’s, dan bent u hier zo klaar, en op elk cadeau komt een eigen naam."
        ],
        "kortti": {
         "myy": "Sieraden van gewei, sleutelhangers en kuksa’s",
         "tekee": "Maakt de producten van gewei zelf",
         "matka": "In het Kerstmandorp, naast de poolcirkellijn",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "De sieraden van Lauri worden alleen van rendiergewei uit Lapland gemaakt. Er zijn ook knopen, naalden en een gegraveerd plectrum voor wie gitaar speelt."
        ],
        "kortti": {
         "myy": "Messen, kuksa’s en sieraden van rendiergewei",
         "tekee": "Zelf gemaakt in de eigen werkplaats",
         "matka": "Vlak bij het centrum van Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "In de zilverwerkplaats in Hetta komen gewei en zilver samen. De werkplaats maakt hangers en pins, en u kunt om een eigen motief of tekst vragen."
        ],
        "kortti": {
         "myy": "Zilveren sieraden, hangers van gewei en lokaal breiwerk",
         "tekee": "Maakt de sieraden zelf",
         "matka": "In het dorp Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Äkäslompolo",
        "kappaleet": [
         "Het grootste werk van gewei dat u op deze pagina’s vindt, is een kroonluchter. Die past slecht in een koffer, dus vraag naar de verzending voordat u er verliefd op wordt."
        ],
        "kortti": {
         "myy": "Lampen en kandelaars van verweerd dennenhout en gewei",
         "tekee": "Zelf gemaakt in Äkäslompolo",
         "matka": "Te zien in een café in het dorp Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Rendiervlees is de reden dat er rendierhuiden zijn. Het recept voor käristys, dun gesneden rendiervlees uit de pan, staat op [Lapland Food](https://laplandfood.com/nl/poronkaristys/).",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/nl/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Is het ethisch om een rendierhuid te kopen?",
      "vastaus": "Een rendierhuid is een bijproduct van de vleesproductie, en een deel van de huiden is helemaal niet gebruikt. Met een aankoop geeft u waarde aan materiaal dat anders bij het afval kan belanden. Gebruikt u helemaal geen dierlijke producten, dan is ook een bijproduct een dierlijk product."
     },
     {
      "id": "k2",
      "kysymys": "Hoelang gaat een rendierhuid mee?",
      "vastaus": "Volgens Pokka kan een goed verzorgde huid generaties meegaan. Ga er voorzichtig mee om, want de holle haren breken makkelijk."
     },
     {
      "id": "k3",
      "kysymys": "Kan ik een rendierhuid buiten gebruiken?",
      "vastaus": "Als zitmatje op een tocht wel. Laat de huid niet buiten liggen, want hij moet droog en uit de zon worden bewaard."
     }
    ]
   },
   "sv": {
    "title": "Renskinn och renhorn, skötsel och butiker i Lappland",
    "kuvaus": "Varför ett renskinn fäller hår, hur du dammsuger det och var i Lappland du köper ett renskinn eller ett smycke av renhorn direkt av den som har gjort det.",
    "h1": "Renskinn och renhorn från Lappland",
    "johdanto": "Renens hår är ihåligt, och därför värmer skinnet men fäller också hår. När du vet var skinnet passar och hur du dammsuger det, håller en renfäll i många år. Längre ner på sidan hittar du dem som arbetar med renhorn, om du vill ha en liten och lätt present.",
    "osiot": [
     {
      "id": "alkupera",
      "h2": "Var skinnet kommer ifrån",
      "kappaleet": [
       "Renskinn är en biprodukt från köttproduktionen. Finska public service-bolaget Yle har rapporterat att tiotusentals skinn en höst blev avfall när ingen ville köpa dem. Renar föds alltså inte upp för skinnens skull."
      ]
     },
     {
      "id": "karva",
      "h2": "Det fäller hår, och det är normalt",
      "kappaleet": [
       "Pokka i Rovaniemi har berett renskinn sedan 1969 och säger samma sak som alla ägare märker. Det ihåliga håret går lätt av, så ett nytt skinn fäller i några månader. Sedan avtar det, men helt slutar det aldrig. Mörka byxor och ett renskinn på stolen är alltså ingen bra kombination."
      ]
     },
     {
      "id": "hoito",
      "h2": "Så håller sig skinnet fint",
      "luettelo": [
       "Dammsug medhårs med borstmunstycke och på lägsta effekt.",
       "Förvara skinnet svalt och torrt, inte i direkt solljus.",
       "Låt inte tunga möbler stå på det.",
       "Vänd på skinnet då och då om det ligger på golvet.",
       "Se till att hunden eller katten inte kommer åt att dra i håret."
      ],
      "luettelo_tyyppi": "pallot",
      "kappaleet_luettelon_jalkeen": [
       "Skinnet mår bäst av att ligga plant, för då belastas huden inte i onödan. Många hänger ändå upp det på väggen, och det går också bra."
      ]
     },
     {
      "id": "taljat",
      "h2": "Här kan du köpa renskinn",
      "kappaleet": [
       "Pokkas fabrik i Rovaniemi har ingen butik, så det är ingen idé att åka dit. Renskinn säljs i souvenirbutikerna."
      ],
      "paikat": [
       {
        "id": "lahjapuoti-tiinuska",
        "h3": "Lahjapuoti Tiinuska, Rovaniemi",
        "kappaleet": [
         "Den enklaste adressen i centrum, för butiken ligger i Sampokeskus vid det centrala torget. Köp skinnet sist på dagen, så slipper du bära runt på rullen."
        ],
        "kortti": {
         "myy": "Presenter, kort, renskinn och Muminprodukter",
         "tekee": "Säljer andra tillverkares produkter",
         "matka": "I Sampokeskus vid Rovaniemis centrala torg",
         "linkki": "https://www.tiinuska.fi",
         "aukiolo_linkki": "https://www.tiinuska.fi/pages.php?page=yhteystiedot"
        }
       },
       {
        "id": "christmas-house-shop",
        "h3": "Christmas House, Santa Claus Village",
        "kappaleet": [
         "I Santa Claus Village säljs renskinn i butiken i Christmas House, granne med gosedjuren. Bussen stannar vid dörren, vilket underlättar med ett stort paket."
        ],
        "kortti": {
         "myy": "Gosedjur, renskinn och polcirkelcertifikat",
         "tekee": "Säljer andra tillverkares produkter",
         "matka": "I Santa Claus Village, vid busshållplatsen",
         "linkki": "https://christmashousesanta.fi",
         "aukiolo_linkki": "https://christmashousesanta.fi/opening-hours-christmas-house-santa-in-santa-claus-village-rovaniemi/"
        }
       },
       {
        "id": "wood-jewel-levi",
        "h3": "Wood Jewel, Levi",
        "kappaleet": [
         "I Levi finns renskinnen hos Wood Jewel, som också säljer små sittunderlag av renskinn. På ett sådant sitter du varmt i vindskyddet eller när du tar paus i skidspåret, och det får plats i ryggsäcken."
        ],
        "kortti": {
         "myy": "Knivar, kuksor och hornslöjd",
         "tekee": "Tillverkar själv i verkstaden i Kolari",
         "matka": "På gågatan i centrala Levi",
         "linkki": "https://woodjewel.fi",
         "aukiolo_linkki": "https://woodjewel.fi/pages/yhteystiedot"
        },
        "kuva": "kuvat/kortti-wood-jewel.jpg"
       }
      ]
     },
     {
      "id": "sarvi",
      "h2": "Renhorn är en lätt present",
      "kappaleet": [
       "Av horn görs knappar, hängen, nyckelringar och knivskaft. Köper du av den som har gjort dem får du fråga om allt."
      ],
      "paikat": [
       {
        "id": "rovaniemi-souvenirs-shop",
        "h3": "Rovaniemi Souvenirs Shop, Santa Claus Village",
        "kappaleet": [
         "Bland Markku Valkamas nyckelringar finns till och med stjärntecken. Behöver du små presenter till åtta kollegor löser du det här, och alla får sitt eget namn."
        ],
        "kortti": {
         "myy": "Smycken av renhorn, nyckelringar och kuksor",
         "tekee": "Tillverkar sin egen hornslöjd",
         "matka": "I Santa Claus Village, intill polcirkelns linje",
         "linkki": "https://www.rovaniemisouvenirsshop.fi",
         "aukiolo_linkki": "https://www.rovaniemisouvenirsshop.fi"
        }
       },
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts, Rovaniemi",
        "kappaleet": [
         "Lauris smycken görs bara av renhorn från Lappland. Här finns också knappar, nålar och ett graverat plektrum till gitarristen."
        ],
        "kortti": {
         "myy": "Knivar, kuksor och smycken av renhorn",
         "tekee": "Tillverkar själv i egen verkstad",
         "matka": "Nära centrum i Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       },
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver, Enontekiö",
        "kappaleet": [
         "I silververkstaden i Hetta möter hornet silvret. Verkstaden gör hängen och pins, och du kan be om ett eget mönster eller en egen text."
        ],
        "kortti": {
         "myy": "Silversmycken, hängen av renhorn och lokalt stickat",
         "tekee": "Tillverkar sina egna smycken",
         "matka": "I byn Hetta i Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       },
       {
        "id": "unikelo",
        "h3": "UniKelo, Äkäslompolo",
        "kappaleet": [
         "Det största hornarbetet du hittar på de här sidorna är en ljuskrona. Den får knappast plats i väskan, så fråga om frakt innan du blir förälskad."
        ],
        "kortti": {
         "myy": "Lampor och ljusstakar av torrfura och renhorn",
         "tekee": "Tillverkar själv i Äkäslompolo",
         "matka": "Visas på ett kafé i byn Äkäslompolo",
         "linkki": "https://unikelo.fi/"
        }
       }
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Renköttet är själva anledningen till att skinnen finns. Receptet på renskav hittar du på [Lapland Food](https://laplandfood.com/sv/poronkaristys/).",
     "ankkuri": "Lapland Food",
     "osoite": "https://laplandfood.com/sv/poronkaristys/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Är det etiskt att köpa renskinn?",
      "vastaus": "Renskinn är en biprodukt från köttproduktionen, och en del skinn har aldrig kommit till användning. När du köper ett ger du värde åt ett material som annars kan bli avfall. Undviker du animaliska produkter helt är en biprodukt också en animalisk produkt."
     },
     {
      "id": "k2",
      "kysymys": "Hur länge håller ett renskinn?",
      "vastaus": "Enligt Pokka kan ett väl skött skinn hålla i generationer. Hantera det varsamt, för det ihåliga håret går lätt av."
     },
     {
      "id": "k3",
      "kysymys": "Kan man använda ett renskinn utomhus?",
      "vastaus": "Som sittunderlag på utflykten går det bra. Lämna det inte ute, för skinnet ska förvaras torrt och skyddat från solen."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/taljat-ja-sarvi.jpg",
   "mob": "/images/store/taljat-ja-sarvi-390.jpg",
   "alt": {
    "en": "Reindeer antlers against a wall at a reindeer farm in Inari.",
    "fi": "Poronsarvia porotilan seinustalla Inarissa.",
    "de": "Rentiergeweihe an einer Wand auf einer Rentierfarm in Inari.",
    "ja": "イナリのトナカイ牧場で、壁際に置かれたトナカイの角。",
    "es": "Astas de reno junto a la pared de una granja de renos en Inari.",
    "pt-BR": "Chifres de rena junto à parede de uma fazenda de renas em Inari.",
    "zh-CN": "伊纳里一处驯鹿农场，墙边的驯鹿角。",
    "ko": "이나리의 순록 농장 벽에 기대 놓은 순록 뿔.",
    "fr": "Des bois de renne contre un mur, dans une ferme de rennes à Inari.",
    "it": "Corna di renna contro una parete in un allevamento di renne a Inari.",
    "nl": "Rendiergeweien tegen de muur van een rendierboerderij in Inari.",
    "sv": "Renhorn mot en vägg på en rengård i Enare."
   },
   "caption": {
    "en": "Reindeer antlers against a wall at a reindeer farm in Inari.",
    "fi": "Poronsarvia porotilan seinustalla Inarissa.",
    "de": "Rentiergeweihe an einer Wand auf einer Rentierfarm in Inari.",
    "ja": "イナリのトナカイ牧場で、壁際に置かれたトナカイの角。",
    "es": "Astas de reno junto a la pared de una granja de renos en Inari.",
    "pt-BR": "Chifres de rena junto à parede de uma fazenda de renas em Inari.",
    "zh-CN": "伊纳里一处驯鹿农场，墙边的驯鹿角。",
    "ko": "이나리의 순록 농장 벽에 기대 놓은 순록 뿔.",
    "fr": "Des bois de renne contre un mur, dans une ferme de rennes à Inari.",
    "it": "Corna di renna contro una parete in un allevamento di renne a Inari.",
    "nl": "Rendiergeweien tegen de muur van een rendierboerderij in Inari.",
    "sv": "Renhorn mot en vägg på en rengård i Enare."
   },
   "tekija": "Manfred Werner (Tsui)",
   "lisenssi": "CC BY-SA 3.0",
   "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/3.0/",
   "lahde": "https://commons.wikimedia.org/wiki/File:Reindeer_farm,_Inari,_Suomi_-_Finland_2013-03-10_d.jpg"
  },
  "inline": [
   {
    "osio": "karva",
    "src": "/images/store/taljat-b.jpg",
    "mob": "/images/store/taljat-b-390.jpg",
    "tekija": "Nemo bis",
    "lisenssi": "CC BY-SA 4.0",
    "lisenssin_osoite": "https://creativecommons.org/licenses/by-sa/4.0/",
    "lahde": "https://commons.wikimedia.org/wiki/File:2018-07_Ivalo_073.jpg",
    "alt": {
     "en": "Reindeer hides on a wooden bench in Ivalo.",
     "fi": "Porontaljoja puupenkillä Ivalossa.",
     "de": "Rentierfelle auf einer Holzbank in Ivalo.",
     "ja": "イヴァロの木のベンチに置かれたトナカイの毛皮。",
     "es": "Pieles de reno en un banco de madera en Ivalo.",
     "pt-BR": "Peles de rena em um banco de madeira em Ivalo.",
     "zh-CN": "伊瓦洛，木长椅上的驯鹿毛皮。",
     "ko": "이발로의 나무 벤치에 놓인 순록 털가죽.",
     "fr": "Des peaux de renne sur un banc en bois, à Ivalo.",
     "it": "Pelli di renna su una panca di legno a Ivalo.",
     "nl": "Rendierhuiden op een houten bank in Ivalo.",
     "sv": "Renskinn på en träbänk i Ivalo."
    },
    "caption": {
     "en": "Reindeer hides on a wooden bench in Ivalo.",
     "fi": "Porontaljoja puupenkillä Ivalossa.",
     "de": "Rentierfelle auf einer Holzbank in Ivalo.",
     "ja": "イヴァロの木のベンチに置かれたトナカイの毛皮。",
     "es": "Pieles de reno en un banco de madera en Ivalo.",
     "pt-BR": "Peles de rena em um banco de madeira em Ivalo.",
     "zh-CN": "伊瓦洛，木长椅上的驯鹿毛皮。",
     "ko": "이발로의 나무 벤치에 놓인 순록 털가죽.",
     "fr": "Des peaux de renne sur un banc en bois, à Ivalo.",
     "it": "Pelli di renna su una panca di legno a Ivalo.",
     "nl": "Rendierhuiden op een houten bank in Ivalo.",
     "sv": "Renskinn på en träbänk i Ivalo."
    }
   }
  ],
  "cardImgs": {
   "kortti-wood-jewel.jpg": {
    "src": "/images/kortit/kortti-wood-jewel-1000.webp",
    "alt": {
     "en": "The Wood Jewel shop window in Levi.",
     "fi": "Wood Jewelin näyteikkuna Levillä.",
     "de": "Das Schaufenster von Wood Jewel in Levi.",
     "ja": "The Wood Jewel shop window in Levi.",
     "es": "The Wood Jewel shop window in Levi.",
     "pt-BR": "The Wood Jewel shop window in Levi.",
     "zh-CN": "The Wood Jewel shop window in Levi.",
     "ko": "The Wood Jewel shop window in Levi.",
     "fr": "La vitrine de Wood Jewel à Levi.",
     "it": "La vetrina di Wood Jewel a Levi.",
     "nl": "The Wood Jewel shop window in Levi.",
     "sv": "The Wood Jewel shop window in Levi."
    },
    "caption": {
     "en": "The Wood Jewel shop window in Levi.",
     "fi": "Wood Jewelin näyteikkuna Levillä.",
     "de": "Das Schaufenster von Wood Jewel in Levi.",
     "ja": "The Wood Jewel shop window in Levi.",
     "es": "The Wood Jewel shop window in Levi.",
     "pt-BR": "The Wood Jewel shop window in Levi.",
     "zh-CN": "The Wood Jewel shop window in Levi.",
     "ko": "The Wood Jewel shop window in Levi.",
     "fr": "La vitrine de Wood Jewel à Levi.",
     "it": "La vetrina di Wood Jewel a Levi.",
     "nl": "The Wood Jewel shop window in Levi.",
     "sv": "The Wood Jewel shop window in Levi."
    },
    "tekija": "LaplandVibes",
    "lisenssi": "oma kuva 14.10.2026",
    "lisenssin_osoite": null,
    "lahde": null
   }
  }
 },
 "pajat": {
  "key": "pajat",
  "slug": "workshops",
  "path": "/workshops/",
  "langs": {
   "en": {
    "title": "Craft workshops in Lapland you can visit",
    "kuvaus": "Four workshops in Rovaniemi, Inari and Hetta where you can see where a knife or a silver brooch is made, and one where you make the souvenir yourself.",
    "h1": "Lapland craft workshops with an open door",
    "johdanto": "Plenty of shops talk about handicrafts, but few let you look behind the counter. This page includes only workshops that say themselves that they welcome visitors. None of them promises a demonstration, so read first when you are most likely to meet the maker.",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "Knives and antler in Rovaniemi",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "The Lauri workshop works with wood, antler, silver and leather. Visitors are welcome on regular working days, so come on a weekday. The shop is open on Saturdays too, but the workshop side may then be quiet. Ask for Jouko, who has worked here since 1999. The original knife factory was destroyed in the Lapland War, and the log house you see today was moved here from the village of Alanampa in 1968. The workshop is on Pohjolankatu, close to the centre."
        ],
        "kortti": {
         "myy": "Knives, kuksa cups and reindeer antler jewellery",
         "tekee": "Made in its own workshop",
         "matka": "Close to Rovaniemi city centre",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "Two smiths in one village in Inari",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "The Samekki workshop is open to the public on weekday afternoons, and Sami Laiti is often there in the morning too. Phone first if you plan to come early. Besides silver, the workshop uses reindeer antler. Remember that this is one person’s place of work. Say hello, take your time and ask before you take photos."
        ],
        "kortti": {
         "myy": "Silver brooches, rings and other duodji",
         "tekee": "Handmade by the silversmith",
         "matka": "In Inari village",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "At times you can watch the goldsmith at work from the shop. A visit goes well with the exhibition at Siida, just across the road. Ask which pieces contain Lemmenjoki gold."
        ],
        "kortti": {
         "myy": "Silver and gold jewellery, some with Lemmenjoki gold",
         "tekee": "Made by the goldsmith",
         "matka": "Opposite Siida in Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "A silver workshop in Hetta that is also a museum",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "The shelves and walls hold about 250 old tools and household objects, among them home-made planes and irons forged by the village blacksmith. There is no entrance fee. The workshop calls itself the oldest silver workshop in Enontekiö. If you travel with a blunt knife, bring it along, because they sharpen knives and axes. You will find it in Hetta village at Ruijantie 15. No opening hours are given online, so call before a long drive."
        ],
        "kortti": {
         "myy": "Silver jewellery, antler pendants and local knitwear",
         "tekee": "Makes its own jewellery",
         "matka": "In Hetta village, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Make your own souvenir",
      "kappaleet": [
       "Taveämmi is a craftswoman from Inari who teaches people to use local natural materials. In two hours you see where the materials are gathered and how they are prepared, and you make a piece of your own from start to finish. Book through Visit Inari, because the workshop runs only on certain evenings in the winter season. It is for ages ten and up, and children aged 10 to 15 need an adult with them. Bring your reading glasses, the organisers advise."
      ]
     },
     {
      "id": "tavat",
      "h2": "Good manners in a workshop",
      "kappaleet": [
       "A workshop is not an attraction but somebody’s workroom. Do not touch tools or unfinished pieces without asking. If you buy nothing, say thank you for the time all the same. Even a small purchase helps the maker more than a picture on social media."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "For other cultural activities on the same days, see [Lapland Activities](https://laplandactivities.fi/categories/culture/).",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Which workshops can I visit without booking?",
      "vastaus": "You can drop in at Lauri, Samekki and Inarin Hopea during opening hours. Call Hetta Silver first, and always book Taveämmi’s workshop."
     },
     {
      "id": "k2",
      "kysymys": "Will I definitely see someone at work?",
      "vastaus": "No, nobody can promise that. A weekday gives you the best chance, and a phone call before you set off can save a wasted trip."
     }
    ]
   },
   "fi": {
    "title": "Lapin käsityöpajat, joihin saa tulla käymään",
    "kuvaus": "Neljä pajaa Rovaniemellä, Inarissa ja Hetassa, joissa näet missä puukko tai hopeakoru syntyy, ja yksi, jossa teet matkamuiston itse.",
    "h1": "Lapin käsityöpajat, joissa ovi on auki",
    "johdanto": "Moni liike puhuu käsityöstä, mutta harva päästää katsomaan. Tälle sivulle on otettu vain ne pajat, jotka kertovat itse ottavansa kävijöitä. Työnäytöstä yksikään ei lupaa, joten lue ensin, milloin tekijän tapaa todennäköisimmin.",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "Rovaniemellä veitsiä ja sarvea",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Laurin pajassa työstetään puuta, sarvea, hopeaa ja nahkaa. Kävijät ovat tervetulleita tavallisina työpäivinä, joten tule arkena. Kauppa on auki lauantainakin, mutta silloin pajan puolella voi olla hiljaista. Kysy Joukosta, joka on tehnyt täällä töitä vuodesta 1999. Alkuperäinen veitsitehdas tuhoutui Lapin sodassa, ja nykyinen hirsitalo siirrettiin pihaan Alanammalta vuonna 1968. Paja on keskustan tuntumassa Pohjolankadulla."
        ],
        "kortti": {
         "myy": "Puukkoja, kuksia ja poronsarvikoruja",
         "tekee": "Tekee itse omassa pajassa",
         "matka": "Rovaniemen keskustan tuntumassa",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "Inarissa kaksi seppää samassa kylässä",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Samekin paja on auki yleisölle arki-iltapäivisin, ja usein Sami Laiti on paikalla jo aamulla. Soita, jos tulet aikaisin. Hopean lisäksi hän käyttää poronsarvea. Pajassa on hyvä muistaa, että se on yhden ihmisen työpaikka. Tervehdi, katso rauhassa ja kysy ennen kuin kuvaat."
        ],
        "kortti": {
         "myy": "Hopeariskuja, sormuksia ja muuta duodjia",
         "tekee": "Hopeaseppä tekee itse",
         "matka": "Inarin kirkonkylällä",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Kultasepän työtä voi seurata ajoittain myymälän puolelta. Käynti sopii samaan reissuun kuin Siidan näyttely, joka on tien toisella puolella. Kysy, missä korussa on Lemmenjoen kultaa."
        ],
        "kortti": {
         "myy": "Hopea- ja kultakoruja, osassa Lemmenjoen kultaa",
         "tekee": "Kultaseppä tekee itse",
         "matka": "Vastapäätä Siidaa Inarissa",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "Hetassa hopeapaja, joka on myös museo",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "Pajan hyllyillä ja seinillä on noin 250 vanhaa työkalua ja käyttöesinettä, joukossa itse tehtyjä höyliä ja kyläsepän takomia rautoja. Näyttelyyn ei ole pääsymaksua. Paja kutsuu itseään Enontekiön vanhimmaksi hopeapajaksi. Ota tylsä puukko mukaan, sillä täällä teroitetaan puukot ja kirveet. Paja on Hetan kylällä osoitteessa Ruijantie 15. Aukioloa ei kerrota verkossa, joten soita ennen pitkää ajoa."
        ],
        "kortti": {
         "myy": "Hopeakoruja, sarviriipuksia ja paikallisia neuleita",
         "tekee": "Tekee korut itse",
         "matka": "Hetan kylällä Enontekiöllä",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Tee matkamuisto itse",
      "kappaleet": [
       "Taveämmi on inarilainen käsityöntekijä, joka opettaa käyttämään paikallisia luonnonmateriaaleja. Kahden tunnin aikana näet, mistä aineet kerätään ja miten ne valmistellaan, ja teet oman työn alusta loppuun. Paikka varataan Visit Inarilta, sillä paja järjestetään vain tiettyinä iltoina talvikaudella. Mukaan pääsevät kymmenen vuotta täyttäneet, ja alle 16-vuotias tarvitsee aikuisen seurakseen. Ota lukulasit mukaan, neuvoo järjestäjä."
      ]
     },
     {
      "id": "tavat",
      "h2": "Hyviä tapoja pajassa",
      "kappaleet": [
       "Paja ei ole nähtävyys vaan jonkun työhuone. Älä koske työkaluihin tai keskeneräisiin töihin lupaa kysymättä. Jos et osta mitään, kiitä silti ajasta. Pienikin ostos auttaa tekijää enemmän kuin kuva somessa."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Muuta kulttuuriohjelmaa samoille päiville löydät [laplandactivitiesistä](https://laplandactivities.fi/fi/categories/culture/).",
     "ankkuri": "laplandactivitiesistä",
     "osoite": "https://laplandactivities.fi/fi/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Mihin käsityöpajaan pääsee ilman varausta?",
      "vastaus": "Laurille, Samekkiin ja Inarin Hopeaan voi tulla aukioloaikana. Hetta Silveriin kannattaa soittaa ensin, ja Taveämmin paja on aina varattava."
     },
     {
      "id": "k2",
      "kysymys": "Näkeekö pajassa varmasti käsityöntekijän työssä?",
      "vastaus": "Ei varmasti. Paras mahdollisuus on arkena, ja puhelinsoitto ennen lähtöä säästää turhan matkan."
     }
    ]
   },
   "de": {
    "title": "Handwerkstätten in Lappland, die Sie besuchen können",
    "kuvaus": "Vier Werkstätten in Rovaniemi, Inari und Hetta, in denen Messer oder Silberbroschen entstehen, und eine, in der Sie Ihr Mitbringsel selbst machen.",
    "h1": "Werkstätten in Lappland mit offener Tür",
    "johdanto": "Von Handwerk reden viele Läden, aber nur wenige lassen Sie hinter die Theke schauen. Hier stehen nur Werkstätten, die selbst sagen, dass Besuch willkommen ist. Keine davon verspricht eine Vorführung, lesen Sie also zuerst, wann Sie am ehesten jemanden bei der Arbeit antreffen.",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "Messer und Geweih in Rovaniemi",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "In der Werkstatt von Lauri wird mit Holz, Geweih, Silber und Leder gearbeitet. Besuch ist an normalen Arbeitstagen willkommen, kommen Sie also unter der Woche. Der Laden öffnet auch samstags, doch in der Werkstatt kann es dann still sein. Fragen Sie nach Jouko, der hier seit 1999 arbeitet. Die ursprüngliche Messerfabrik wurde im Lapplandkrieg zerstört, und das heutige Blockhaus wurde 1968 aus dem Dorf Alanampa hierher versetzt. Die Werkstatt liegt an der Pohjolankatu, nah am Zentrum."
        ],
        "kortti": {
         "myy": "Messer, Kuksas und Schmuck aus Rentiergeweih",
         "tekee": "Fertigt in der eigenen Werkstatt",
         "matka": "Nah am Zentrum von Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "Zwei Schmuckwerkstätten in einem Dorf, Inari",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Die Werkstatt von Samekki ist an Wochentagen nachmittags für alle geöffnet, und oft ist Sami Laiti schon am Vormittag da. Rufen Sie vorher an, wenn Sie früh kommen möchten. Neben Silber wird auch Rentiergeweih verarbeitet. Denken Sie daran, dass hier jemand seinen Arbeitsplatz hat. Grüßen Sie, lassen Sie sich Zeit und fragen Sie, bevor Sie fotografieren."
        ],
        "kortti": {
         "myy": "Silberbroschen, Ringe und anderes Duodji",
         "tekee": "Handarbeit aus der eigenen Silberwerkstatt",
         "matka": "Im Dorf Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Vom Laden aus können Sie manchmal bei der Goldschmiedearbeit zusehen. Der Besuch passt gut zur Ausstellung in Siida, gleich gegenüber. Fragen Sie, in welchen Stücken Gold vom Lemmenjoki steckt."
        ],
        "kortti": {
         "myy": "Silber- und Goldschmuck, teils mit Gold vom Lemmenjoki",
         "tekee": "Fertigt in der eigenen Goldschmiedewerkstatt",
         "matka": "Gegenüber von Siida in Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "Eine Silberwerkstatt in Hetta, die auch Museum ist",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "In den Regalen und an den Wänden sind rund 250 alte Werkzeuge und Gebrauchsgegenstände zu sehen, darunter selbst gebaute Hobel und Bügeleisen vom Dorfschmied. Eintritt wird nicht verlangt. Nach eigenen Angaben ist es die älteste Silberwerkstatt in Enontekiö. Haben Sie ein stumpfes Messer dabei, bringen Sie es mit, denn hier werden Messer und Äxte geschärft. Sie finden die Werkstatt im Dorf Hetta, Ruijantie 15. Öffnungszeiten stehen nicht im Internet, rufen Sie also vor einer langen Fahrt an."
        ],
        "kortti": {
         "myy": "Silberschmuck, Geweihanhänger und Strickwaren aus der Region",
         "tekee": "Fertigt den Schmuck selbst",
         "matka": "Im Dorf Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Das Mitbringsel selbst machen",
      "kappaleet": [
       "Taveämmi ist eine Handwerkerin aus Inari und zeigt, wie man mit Naturmaterialien aus der Gegend arbeitet. In zwei Stunden sehen Sie, wo die Materialien gesammelt und wie sie vorbereitet werden, und machen ein eigenes Stück von Anfang bis Ende. Buchen Sie über Visit Inari, denn der Workshop findet nur an bestimmten Abenden in der Wintersaison statt. Er ist ab zehn Jahren geeignet, und Kinder von 10 bis 15 Jahren brauchen eine erwachsene Begleitung. Bringen Sie Ihre Lesebrille mit, rät der Veranstalter."
      ]
     },
     {
      "id": "tavat",
      "h2": "Gutes Benehmen in der Werkstatt",
      "kappaleet": [
       "Eine Werkstatt ist keine Sehenswürdigkeit, sondern ein Arbeitsraum. Fassen Sie Werkzeug und unfertige Stücke nicht ungefragt an. Wenn Sie nichts kaufen, bedanken Sie sich trotzdem für die Zeit. Auch ein kleiner Einkauf hilft mehr als ein Bild in den sozialen Medien."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Weitere Kulturangebote für dieselben Tage finden Sie bei [Lapland Activities](https://laplandactivities.fi/de/categories/culture/).",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/de/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Welche Werkstätten kann ich ohne Anmeldung besuchen?",
      "vastaus": "Bei Lauri, Samekki und Inarin Hopea können Sie während der Öffnungszeiten einfach vorbeikommen. Rufen Sie bei Hetta Silver vorher an, und buchen Sie den Workshop von Taveämmi immer im Voraus."
     },
     {
      "id": "k2",
      "kysymys": "Sehe ich auf jeden Fall jemanden bei der Arbeit?",
      "vastaus": "Nein, das kann niemand versprechen. An einem Wochentag sind die Chancen am besten, und ein Anruf vor der Abfahrt erspart Ihnen vielleicht einen vergeblichen Weg."
     }
    ]
   },
   "ja": {
    "title": "見学できるラップランドの手工芸工房",
    "kuvaus": "ロヴァニエミ、イナリ、ヘッタで、プーッコナイフや銀のジュエリーが生まれる場所を見られる4つの工房と、自分の手でお土産を作れる工房1か所を紹介します。",
    "h1": "扉を開けて迎えてくれる、ラップランドの工房",
    "johdanto": "手仕事をうたう店は多くても、作業場を見せてくれる店は多くありません。このページに載せたのは、見学を受け入れていると自ら伝えている工房だけです。ただし、実演を約束しているところは一つもありません。作り手に会える可能性がいちばん高いのはいつか、先に読んでおきましょう。",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "ロヴァニエミでナイフと角を",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Lauriの工房では、木、角、銀、革を加工しています。通常の営業日なら見学を歓迎しているので、平日に訪ねましょう。店は土曜日も開いていますが、工房のほうは静かかもしれません。1999年からここで働いているJoukoさんに声をかけてみてください。最初のナイフ工場はラップランド戦争で失われ、今の丸太造りの家は1968年にAlanampa村から移築されたものです。工房は中心部に近いPohjolankatuにあります。"
        ],
        "kortti": {
         "myy": "ナイフ、ククサ、トナカイの角のジュエリー",
         "tekee": "自社工房で制作",
         "matka": "ロヴァニエミ中心部の近く",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "イナリでは同じ村に職人が2人",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Samekkiの工房は平日の午後に一般公開されていて、Sami Laitiさんは午前中からいることもよくあります。早い時間に訪ねるときは、電話をしてください。銀のほかに、トナカイの角も使っています。ここは一人の職人の仕事場だということを忘れずに。あいさつをして、ゆっくり見て、写真を撮る前にはひとこと聞きましょう。"
        ],
        "kortti": {
         "myy": "銀のrisku（ブローチ）、指輪などのドゥオッジ",
         "tekee": "銀細工師が自ら制作",
         "matka": "イナリ村",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "店の側から金細工師の仕事を見られることがあります。道の向かいにあるSiidaの展示と、あわせて訪ねるのにちょうどよい場所です。どのジュエリーにレンメンヨキの金が使われているか、聞いてみてください。"
        ],
        "kortti": {
         "myy": "金銀のジュエリー、一部にレンメンヨキの金",
         "tekee": "金細工師が自ら制作",
         "matka": "イナリ、Siidaの向かい",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "博物館でもある、ヘッタの銀工房",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "工房の棚と壁には、約250点の古い道具や生活用品が並んでいます。手作りのかんなや、村の鍛冶屋が打った鉄の道具もあります。入場料はかかりません。工房は、エノンテキオでいちばん古い銀工房を名乗っています。ナイフや斧の研ぎもしてくれるので、切れなくなったナイフがあれば持っていきましょう。場所はヘッタ村のRuijantie 15です。営業時間はネットに載っていないので、長い距離を運転する前に電話をしてください。"
        ],
        "kortti": {
         "myy": "シルバージュエリー、トナカイの角のペンダント、地元のニット",
         "tekee": "ジュエリーを自ら制作",
         "matka": "エノンテキオのヘッタ村",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "お土産を自分で作る",
      "kappaleet": [
       "Taveämmiさんはイナリの手工芸作家で、地元の自然素材の使い方を教えています。2時間のあいだに、素材をどこで集め、どう下ごしらえするかを見て、自分の作品を最初から最後まで作ります。開催は冬のシーズンの決まった夜だけなので、Visit Inariで予約してください。参加できるのは10歳以上で、16歳未満の方には大人の付き添いが必要です。老眼鏡など手元用の眼鏡も持ってくるよう、主催者は勧めています。"
      ]
     },
     {
      "id": "tavat",
      "h2": "工房でのマナー",
      "kappaleet": [
       "工房は観光名所ではなく、誰かの仕事場です。道具や作りかけの品には、許可なく触らないでください。何も買わないときも、時間を割いてもらったお礼は伝えましょう。小さな買い物でも、SNSに載せる写真より作り手の助けになります。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "同じ日に楽しめるほかの文化体験は、[Lapland Activities](https://laplandactivities.fi/ja/categories/culture/)で探せます。",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/ja/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "予約なしで訪ねられる工房はどこですか？",
      "vastaus": "Lauri、Samekki、Inarin Hopeaには、営業時間中ならそのまま訪ねられます。Hetta Silverには先に電話をしましょう。Taveämmiさんの工房は必ず予約が必要です。"
     },
     {
      "id": "k2",
      "kysymys": "工房に行けば、必ず職人の作業を見られますか？",
      "vastaus": "必ずではありません。いちばん可能性が高いのは平日です。出かける前に電話をしておけば、無駄足を防げます。"
     }
    ]
   },
   "es": {
    "title": "Talleres de artesanía de Laponia que se pueden visitar",
    "kuvaus": "Cuatro talleres de Rovaniemi, Inari y Hetta donde verá dónde nace un puukko o una joya de plata, y uno donde hará usted su propio recuerdo.",
    "h1": "Talleres de artesanía de Laponia con la puerta abierta",
    "johdanto": "Muchas tiendas hablan de artesanía, pero pocas le dejan pasar a mirar. En esta página solo están los talleres que dicen ellos mismos que reciben visitas. Ninguno promete una demostración, así que lea antes cuándo es más probable encontrar al artesano.",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "Cuchillos y asta en Rovaniemi",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "En el taller de Lauri se trabajan la madera, el asta, la plata y el cuero. Las visitas son bienvenidas en los días laborables normales, así que vaya entre semana. La tienda abre también los sábados, pero entonces puede haber poco movimiento en el taller. Pregunte por Jouko, que trabaja aquí desde 1999. La fábrica de cuchillos original quedó destruida en la Guerra de Laponia, y la casa de troncos actual se trasladó al patio desde Alanampa en 1968. El taller está en Pohjolankatu, cerca del centro."
        ],
        "kortti": {
         "myy": "Cuchillos, kuksas y joyas de asta de reno",
         "tekee": "Se hace en su propio taller",
         "matka": "Cerca del centro de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "En Inari, un platero y un orfebre en el mismo pueblo",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "El taller de Samekki abre al público por las tardes de lunes a viernes, y Sami Laiti suele estar allí ya por la mañana. Llame si va temprano. Además de plata, Laiti usa asta de reno. Conviene recordar que el taller es el lugar de trabajo de una sola persona. Salude, mire con calma y pregunte antes de hacer fotos."
        ],
        "kortti": {
         "myy": "Riskus (broches de plata), anillos y otro duodji",
         "tekee": "Las hace a mano el propio platero",
         "matka": "En el pueblo de Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "A veces se puede seguir el trabajo del orfebre desde la tienda. La visita combina bien con la exposición de Siida, que está al otro lado de la carretera. Pregunte qué joyas llevan oro de Lemmenjoki."
        ],
        "kortti": {
         "myy": "Joyas de plata y oro, algunas con oro de Lemmenjoki",
         "tekee": "Las hace el propio orfebre",
         "matka": "Enfrente de Siida, en Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "En Hetta, un taller de plata que también es museo",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "En los estantes y las paredes del taller hay unas 250 herramientas y objetos cotidianos antiguos, entre ellos cepillos de carpintero de fabricación casera y hierros forjados por el herrero del pueblo. La exposición es gratuita. El taller se presenta como el taller de plata más antiguo de Enontekiö. Si tiene un puukko (cuchillo finlandés) sin filo, tráigalo, porque aquí afilan puukkos y hachas. El taller está en el pueblo de Hetta, en Ruijantie 15. No indica su horario en internet, así que llame antes de un viaje largo en coche."
        ],
        "kortti": {
         "myy": "Joyas de plata, colgantes de asta y prendas de punto locales",
         "tekee": "Hace sus propias joyas",
         "matka": "En el pueblo de Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Haga su propio recuerdo",
      "kappaleet": [
       "Taveämmi es una artesana de Inari que enseña a usar los materiales naturales de la zona. En dos horas verá dónde se recogen los materiales y cómo se preparan, y hará una pieza propia de principio a fin. La plaza se reserva en Visit Inari, porque el taller se organiza solo ciertas tardes de la temporada de invierno. Se admite a partir de los 10 años, y los menores de 16 necesitan la compañía de una persona adulta. Lleve las gafas de leer, aconseja la organización."
      ]
     },
     {
      "id": "tavat",
      "h2": "Buenos modales en el taller",
      "kappaleet": [
       "El taller no es una atracción, sino el lugar de trabajo de alguien. No toque las herramientas ni las piezas a medio hacer sin pedir permiso. Si no compra nada, dé las gracias igualmente por el tiempo. Hasta una compra pequeña ayuda más al artesano que una foto en las redes sociales."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Para otros planes culturales en los mismos días, visite [Lapland Activities](https://laplandactivities.fi/es/categories/culture/).",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/es/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "¿Qué talleres se pueden visitar sin reserva?",
      "vastaus": "A Lauri, a Samekki y a Inarin Hopea puede ir en horario de apertura. A Hetta Silver conviene llamar antes, y el taller de Taveämmi hay que reservarlo siempre."
     },
     {
      "id": "k2",
      "kysymys": "¿Es seguro que veré al artesano trabajando?",
      "vastaus": "No, no es seguro. La mejor oportunidad es entre semana, y una llamada antes de salir le ahorra un viaje en balde."
     }
    ]
   },
   "pt-BR": {
    "title": "Oficinas de artesanato da Lapônia abertas a visitas",
    "kuvaus": "Quatro oficinas em Rovaniemi, Inari e Hetta onde dá para ver de onde saem facas e joias de prata, e uma em que a lembrança é você quem faz.",
    "h1": "Oficinas de artesanato na Lapônia, de portas abertas",
    "johdanto": "Muita loja fala em artesanato, mas poucas deixam ver como se faz. Nesta página estão só as oficinas que dizem, elas mesmas, receber visitantes. Nenhuma promete demonstração, então leia antes quando é mais provável encontrar o artesão.",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "Facas e chifre de rena em Rovaniemi",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "A oficina da Lauri trabalha com madeira, chifre, prata e couro. Os visitantes são bem-vindos nos dias normais de trabalho, então venha em dia útil. A loja abre também aos sábados, mas nesse dia a oficina pode estar parada. Pergunte por Jouko, que trabalha aqui desde 1999. A fábrica de facas original foi destruída na Guerra da Lapônia, e a casa de troncos atual foi trazida de Alanampa para o pátio em 1968. A oficina fica perto do centro, na Pohjolankatu."
        ],
        "kortti": {
         "myy": "Facas, kuksas e joias de chifre de rena",
         "tekee": "Faz as peças na própria oficina",
         "matka": "Perto do centro de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "Em Inari, dois ourives na mesma vila",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "A oficina da Samekki abre ao público nas tardes de dias úteis, e muitas vezes Sami Laiti já está lá pela manhã. Ligue antes se for chegar cedo. Além da prata, Laiti usa chifre de rena. Na visita, lembre que ali é o local de trabalho de uma pessoa só. Cumprimente, olhe com calma e pergunte antes de fotografar."
        ],
        "kortti": {
         "myy": "Riskus (broches de prata), anéis e outras peças duodji",
         "tekee": "Ourives de prata que faz as próprias peças",
         "matka": "Na vila de Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "De vez em quando dá para acompanhar, de dentro da loja, o trabalho de ourivesaria. A visita combina com a exposição do Siida, que fica do outro lado da rua. Pergunte quais joias têm ouro de Lemmenjoki."
        ],
        "kortti": {
         "myy": "Joias de prata e ouro, algumas com ouro de Lemmenjoki",
         "tekee": "Ourives que faz as próprias peças",
         "matka": "Em frente ao Siida, em Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "Em Hetta, uma oficina de prata que também é museu",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "Nas prateleiras e paredes da oficina há cerca de 250 ferramentas e utensílios antigos, entre eles plainas feitas em casa e ferros forjados pelo ferreiro da vila. A entrada na exposição é gratuita. A casa se apresenta como a oficina de prata mais antiga de Enontekiö. Se você tem um puukko (faca finlandesa) cego, leve junto, porque aqui afiam puukkos e machados. A oficina fica na vila de Hetta, na Ruijantie 15. O horário não está na internet, então ligue antes de encarar uma viagem longa."
        ],
        "kortti": {
         "myy": "Joias de prata, pingentes de chifre e malhas locais",
         "tekee": "Faz as próprias joias",
         "matka": "Na vila de Hetta, em Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Faça sua própria lembrança",
      "kappaleet": [
       "Taveämmi é uma artesã de Inari que ensina a usar materiais naturais da região. Em duas horas, você vê onde os materiais são colhidos e como são preparados, e faz uma peça do começo ao fim. A reserva é feita com a Visit Inari, porque a oficina só acontece em certas noites da temporada de inverno. Podem participar pessoas a partir de 10 anos, e menores de 16 precisam da companhia de um adulto. Leve seus óculos de leitura, aconselha a organização."
      ]
     },
     {
      "id": "tavat",
      "h2": "Boas maneiras na oficina",
      "kappaleet": [
       "A oficina não é ponto turístico, e sim o local de trabalho de alguém. Não toque em ferramentas nem em peças inacabadas sem pedir licença. Se não comprar nada, agradeça pelo tempo mesmo assim. Até uma compra pequena ajuda o artesão mais do que uma foto nas redes sociais."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Para outros programas culturais nos mesmos dias, veja o [Lapland Activities](https://laplandactivities.fi/br/categories/culture/).",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/br/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Quais oficinas dá para visitar sem reserva?",
      "vastaus": "Na Lauri, na Samekki e na Inarin Hopea, você pode entrar no horário de funcionamento. Para a Hetta Silver, é bom ligar antes, e a oficina de Taveämmi sempre precisa de reserva."
     },
     {
      "id": "k2",
      "kysymys": "É garantido ver um artesão trabalhando?",
      "vastaus": "Não. A melhor chance é em dia útil, e um telefonema antes de sair evita uma viagem perdida."
     }
    ]
   },
   "zh-CN": {
    "title": "拉普兰可以参观的手工坊",
    "kuvaus": "在罗瓦涅米、伊纳里和赫塔的四间工坊，您能看到芬兰小刀和银饰在哪里诞生。另有一间工坊，可以自己动手做纪念品。",
    "h1": "拉普兰敞开大门的手工坊",
    "johdanto": "许多店家都把手工挂在嘴边，愿意让人进去看的却不多。本页只收录自己表示欢迎访客的工坊。没有一家承诺现场演示，所以请先看看，什么时候最可能遇到制作者。",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "罗瓦涅米，刀具与驯鹿角",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Lauri 的工坊加工木头、驯鹿角、银和皮革。普通工作日都欢迎参观，所以请选工作日来。商店周六也开，但那时工坊里可能很安静。可以找 Jouko，这位师傅从 1999 年起就在这里工作。最初的制刀厂毁于拉普兰战争，现在的原木房是 1968 年从 Alanampa 村搬到院子里的。工坊在 Pohjolankatu 街上，离市中心不远。"
        ],
        "kortti": {
         "myy": "小刀、kuksa 木杯和驯鹿角首饰",
         "tekee": "在自家工坊制作",
         "matka": "罗瓦涅米市中心附近",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "伊纳里，同村的两位匠人",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Samekki 的工坊在工作日下午对公众开放，Sami Laiti 往往上午就在。如果来得早，请先打电话。除了银，Laiti 也用驯鹿角。请记得，这里是一个人工作的地方。先打个招呼，慢慢看，拍照前先问一声。"
        ],
        "kortti": {
         "myy": "银胸针 risku、戒指和其他 duodji",
         "tekee": "银匠亲手制作",
         "matka": "伊纳里村内",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "有时可以在店面这边看金匠工作。Siida 的展览就在马路对面，正好安排在同一趟。不妨问问，哪些首饰里有莱门约基的黄金。"
        ],
        "kortti": {
         "myy": "金银首饰，部分使用莱门约基的黄金",
         "tekee": "金匠亲手制作",
         "matka": "伊纳里，Siida 对面",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "赫塔，兼做博物馆的银饰工坊",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "工坊的架子和墙上，摆着约 250 件老工具和日用器物，其中有自制的刨子和村里铁匠锻打的铁器。参观不收门票。工坊自称是埃农泰基厄最老的银饰工坊。有用钝了的芬兰小刀 puukko，就带上，因为这里可以磨小刀和斧头。工坊在赫塔村，地址是 Ruijantie 15。网上没有公布营业时间，远道开车前请先打电话。"
        ],
        "kortti": {
         "myy": "银饰、驯鹿角吊坠和本地针织品",
         "tekee": "自家制作首饰",
         "matka": "埃农泰基厄的赫塔村",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "自己动手做纪念品",
      "kappaleet": [
       "Taveämmi 是伊纳里的手工艺人，教大家使用当地的天然材料。两小时里，您会看到材料从哪里采集、怎样处理，并从头到尾完成一件自己的作品。请通过 Visit Inari 预订，因为工坊只在冬季的特定晚上举办。年满 10 岁可以参加，未满 16 岁要有成人陪同。主办方提醒，请带上老花镜。"
      ]
     },
     {
      "id": "tavat",
      "h2": "工坊里的礼貌",
      "kappaleet": [
       "工坊不是景点，而是别人工作的地方。没有得到允许，请不要碰工具和没做完的作品。什么都不买，也请感谢对方花的时间。哪怕只买一件小东西，对制作者的帮助也比在社交媒体上发张照片大。"
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "同样的日子还想参加其他文化活动，请看 [Lapland Activities](https://laplandactivities.fi/cn/categories/culture/)。",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/cn/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "哪些工坊不用预约就能参观？",
      "vastaus": "Lauri、Samekki 和 Inarin Hopea 在营业时间可以直接去。Hetta Silver 请先打电话，Taveämmi 的工坊一定要预约。"
     },
     {
      "id": "k2",
      "kysymys": "在工坊一定能看到手艺人工作吗？",
      "vastaus": "不一定。工作日去机会最大，出发前打个电话，可以免得白跑一趟。"
     }
    ]
   },
   "ko": {
    "title": "방문할 수 있는 라플란드의 수공예 공방",
    "kuvaus": "로바니에미와 이나리, 헤타에서 푸코 나이프나 은 장신구가 만들어지는 곳을 볼 수 있는 공방 네 곳, 그리고 기념품을 직접 만들어 보는 공방 한 곳을 소개합니다.",
    "h1": "문이 열려 있는 라플란드의 수공예 공방",
    "johdanto": "수공예를 내세우는 가게는 많지만 안을 보여 주는 곳은 드뭅니다. 이 페이지에는 방문객을 받는다고 스스로 밝힌 공방만 실었습니다. 작업 시연을 약속하는 곳은 하나도 없으니, 언제 가야 만드는 사람을 만날 가능성이 가장 높은지 먼저 읽어 보세요.",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "로바니에미의 칼과 순록 뿔",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Lauri의 공방에서는 나무와 순록 뿔, 은, 가죽을 다룹니다. 보통 근무일이면 방문객을 반기니 평일에 오세요. 가게는 토요일에도 열지만 그때 공방 쪽은 조용할 수 있습니다. 1999년부터 이곳에서 일해 온 Jouko를 찾아보세요. 원래 있던 칼 공장은 라플란드 전쟁 때 파괴되었고, 지금의 통나무집은 1968년에 알라남파(Alanampa)에서 마당으로 옮겨 온 것입니다. 공방은 시내에서 가까운 Pohjolankatu에 있습니다."
        ],
        "kortti": {
         "myy": "푸코 나이프, 쿡사 컵, 순록 뿔 장신구",
         "tekee": "자체 공방에서 직접 제작",
         "matka": "로바니에미 시내 근처",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "이나리, 한 마을에 세공사 두 명",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Samekki의 공방은 평일 오후에 누구에게나 열려 있고, Sami Laiti는 아침부터 나와 있는 날도 많습니다. 일찍 온다면 먼저 전화하세요. 은뿐 아니라 순록 뿔도 씁니다. 공방은 한 사람의 일터라는 점을 기억하세요. 인사하고, 천천히 둘러보고, 사진을 찍기 전에 물어보세요."
        ],
        "kortti": {
         "myy": "은 브로치 리스쿠, 반지, 그 밖의 두오지",
         "tekee": "은세공사가 직접 제작",
         "matka": "이나리 마을",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "가끔 매장 쪽에서 금세공사가 일하는 모습을 볼 수 있습니다. 길 건너편에 있는 Siida의 전시와 함께 들르기 좋습니다. 어느 장신구에 렘멘요키의 금이 들어 있는지 물어보세요."
        ],
        "kortti": {
         "myy": "은과 금 장신구, 일부는 렘멘요키의 금 사용",
         "tekee": "금세공사가 직접 제작",
         "matka": "이나리, Siida 맞은편",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "헤타의 은세공 공방 겸 박물관",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "공방의 선반과 벽에는 오래된 연장과 생활용품이 약 250점 있고, 그중에는 손수 만든 대패와 마을 대장장이가 벼린 쇠붙이도 있습니다. 전시는 입장료가 없습니다. 공방은 스스로를 에논테키외에서 가장 오래된 은세공 공방이라고 부릅니다. 이곳에서는 핀란드 칼 푸코(puukko)와 도끼를 갈아 주니, 무뎌진 푸코가 있다면 가져오세요. 공방은 헤타 마을의 Ruijantie 15번지에 있습니다. 영업시간은 온라인에 나와 있지 않으니 먼 길을 운전하기 전에 전화하세요."
        ],
        "kortti": {
         "myy": "은 장신구, 순록 뿔 펜던트, 현지 니트",
         "tekee": "장신구를 직접 제작",
         "matka": "에논테키외의 헤타 마을",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "기념품 직접 만들기",
      "kappaleet": [
       "Taveämmi는 이나리의 공예가로, 지역의 자연 재료를 쓰는 법을 가르칩니다. 두 시간 동안 재료를 어디에서 모으고 어떻게 손질하는지 보고, 자기 작품을 처음부터 끝까지 만듭니다. 공방은 겨울철 정해진 저녁에만 열리므로 Visit Inari에서 자리를 예약하세요. 만 10세부터 참여할 수 있고, 만 16세 미만은 어른과 함께 와야 합니다. 주최 측은 돋보기안경을 가져오라고 권합니다."
      ]
     },
     {
      "id": "tavat",
      "h2": "공방에서 지킬 예의",
      "kappaleet": [
       "공방은 관광 명소가 아니라 누군가의 작업실입니다. 허락 없이 연장이나 작업 중인 물건을 만지지 마세요. 아무것도 사지 않더라도 시간을 내준 데 대해 고맙다고 인사하세요. 작은 것이라도 하나 사는 편이 SNS에 올린 사진보다 만드는 사람에게 더 도움이 됩니다."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "같은 날 즐길 만한 다른 문화 프로그램은 [Lapland Activities](https://laplandactivities.fi/kr/categories/culture/)에서 찾아보세요.",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/kr/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "예약 없이 갈 수 있는 공방은 어디인가요?",
      "vastaus": "Lauri와 Samekki, Inarin Hopea는 영업시간에 그냥 들르면 됩니다. Hetta Silver는 먼저 전화하는 것이 좋고, Taveämmi의 공방은 반드시 예약해야 합니다."
     },
     {
      "id": "k2",
      "kysymys": "공방에 가면 공예가가 일하는 모습을 꼭 볼 수 있나요?",
      "vastaus": "꼭 그렇지는 않습니다. 평일이 가장 가능성이 높고, 출발하기 전에 전화해 보면 헛걸음을 막을 수 있습니다."
     }
    ]
   },
   "fr": {
    "title": "Ateliers d’artisans à visiter en Laponie",
    "kuvaus": "Quatre ateliers à Rovaniemi, Inari et Hetta où naissent un couteau ou une broche en argent, et un autre où vous fabriquez vous-même votre souvenir.",
    "h1": "Des ateliers de Laponie qui ouvrent leur porte",
    "johdanto": "Beaucoup de boutiques parlent d’artisanat, mais peu vous laissent regarder derrière le comptoir. Cette page ne cite que des ateliers qui disent eux-mêmes accueillir les visiteurs. Aucun ne promet de démonstration, lisez donc d’abord quand vous avez le plus de chances de trouver quelqu’un au travail.",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "Couteaux et bois de renne à Rovaniemi",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "L’atelier Lauri travaille le bois, le bois de renne, l’argent et le cuir. On y entre les jours ouvrés, venez donc en semaine. La boutique ouvre aussi le samedi, mais l’atelier peut alors être calme. Demandez Jouko, qui travaille ici depuis 1999. La première fabrique de couteaux a été détruite pendant la guerre de Laponie, et la maison en rondins d’aujourd’hui a été déplacée ici en 1968 depuis le village d’Alanampa. L’atelier est sur Pohjolankatu, près du centre."
        ],
        "kortti": {
         "myy": "Couteaux, kuksas et bijoux en bois de renne",
         "tekee": "Fabriqué dans son propre atelier",
         "matka": "Près du centre de Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "Deux ateliers de bijoux dans un même village, Inari",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "L’atelier Samekki est ouvert au public les après-midi de semaine, et Sami Laiti y est souvent dès le matin. Téléphonez avant si vous pensez venir tôt. En plus de l’argent, on y travaille le bois de renne. N’oubliez pas que quelqu’un gagne sa vie ici. Dites bonjour, prenez votre temps et demandez avant de photographier."
        ],
        "kortti": {
         "myy": "Broches en argent, bagues et autre duodji",
         "tekee": "Fait à la main dans l’atelier",
         "matka": "Au village d’Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Depuis la boutique, on peut parfois regarder le travail d’orfèvrerie. La visite va bien avec l’exposition de Siida, juste en face. Demandez quelles pièces contiennent de l’or de la Lemmenjoki."
        ],
        "kortti": {
         "myy": "Bijoux en argent et en or, certains avec de l’or de la Lemmenjoki",
         "tekee": "Fabriqué dans son atelier d’orfèvrerie",
         "matka": "En face de Siida, à Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "À Hetta, un atelier d’argenterie qui est aussi un musée",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "Les étagères et les murs portent environ 250 outils et objets anciens, dont des rabots faits maison et des fers à repasser forgés par le forgeron du village. L’entrée est gratuite. L’atelier se présente comme le plus ancien atelier d’argenterie d’Enontekiö. Si vous voyagez avec un couteau émoussé, apportez-le, car on y affûte couteaux et haches. Il est au village de Hetta, à Ruijantie 15. Les horaires ne sont pas indiqués en ligne, appelez donc avant un long trajet."
        ],
        "kortti": {
         "myy": "Bijoux en argent, pendentifs en bois de renne et tricots locaux",
         "tekee": "Fabrique ses bijoux",
         "matka": "Au village de Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Fabriquer son propre souvenir",
      "kappaleet": [
       "Taveämmi, artisane d’Inari, apprend à utiliser les matières naturelles de la région. En deux heures, vous voyez où les matières sont récoltées et comment elles sont préparées, et vous réalisez votre propre objet du début à la fin. Réservez auprès de Visit Inari, car l’atelier n’a lieu que certains soirs de la saison d’hiver. Il est ouvert à partir de dix ans, et les enfants de 10 à 15 ans doivent venir avec un adulte. Apportez vos lunettes de lecture, conseillent les organisateurs."
      ]
     },
     {
      "id": "tavat",
      "h2": "Bien se tenir dans un atelier",
      "kappaleet": [
       "Un atelier n’est pas une attraction, c’est le lieu de travail de quelqu’un. Ne touchez pas aux outils ni aux pièces en cours sans demander. Si vous n’achetez rien, remerciez quand même pour le temps accordé. Même un petit achat aide davantage qu’une photo sur les réseaux sociaux."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Pour d’autres sorties culturelles les mêmes jours, voyez [Lapland Activities](https://laplandactivities.fi/fr/categories/culture/).",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/fr/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Quels ateliers visiter sans réserver ?",
      "vastaus": "Chez Lauri, Samekki et Inarin Hopea, vous pouvez passer pendant les heures d’ouverture. Appelez Hetta Silver avant de venir, et réservez toujours l’atelier de Taveämmi."
     },
     {
      "id": "k2",
      "kysymys": "Est-on sûr de voir quelqu’un travailler ?",
      "vastaus": "Non, personne ne peut le promettre. C’est en semaine que vous avez le plus de chances, et un coup de fil avant le départ peut vous éviter un trajet pour rien."
     }
    ]
   },
   "it": {
    "title": "Laboratori artigiani da visitare in Lapponia",
    "kuvaus": "Quattro laboratori a Rovaniemi, Inari e Hetta in cui nascono un coltello o una spilla d’argento, e uno in cui il souvenir lo fa Lei.",
    "h1": "Laboratori artigiani della Lapponia a porta aperta",
    "johdanto": "Di artigianato parlano molti negozi, ma pochi lasciano guardare dietro il banco. In questa pagina ci sono solo laboratori che dicono loro stessi di accogliere visitatori. Nessuno promette una dimostrazione, quindi legga prima quando è più probabile trovare qualcuno al lavoro.",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "Coltelli e corno a Rovaniemi",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "Nel laboratorio Lauri si lavorano legno, corno, argento e pelle. Le visite sono benvenute nei normali giorni di lavoro, quindi venga in settimana. Il negozio apre anche il sabato, ma il laboratorio può essere silenzioso. Chieda di Jouko, che lavora qui dal 1999. La prima fabbrica di coltelli fu distrutta nella guerra di Lapponia, e la casa di tronchi di oggi fu portata qui nel 1968 dal villaggio di Alanampa. Il laboratorio è in Pohjolankatu, vicino al centro."
        ],
        "kortti": {
         "myy": "Coltelli, kuksa e gioielli in corno di renna",
         "tekee": "Produce nel proprio laboratorio",
         "matka": "Vicino al centro di Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "Due laboratori di gioielli in un solo paese, Inari",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Il laboratorio Samekki è aperto al pubblico nei pomeriggi feriali, e spesso Sami Laiti c’è già al mattino. Telefoni prima se pensa di arrivare presto. Oltre all’argento si lavora il corno di renna. Ricordi che è il posto di lavoro di una persona. Saluti, si prenda il Suo tempo e chieda prima di fotografare."
        ],
        "kortti": {
         "myy": "Spille d’argento, anelli e altro duodji",
         "tekee": "Fatto a mano nel laboratorio",
         "matka": "Nel paese di Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Dal negozio a volte si può guardare il lavoro di oreficeria. La visita si abbina bene alla mostra di Siida, proprio di fronte. Chieda quali pezzi contengono oro del Lemmenjoki."
        ],
        "kortti": {
         "myy": "Gioielli d’argento e d’oro, alcuni con oro del Lemmenjoki",
         "tekee": "Fatti nel laboratorio orafo interno",
         "matka": "Di fronte a Siida, a Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "Un laboratorio d’argento a Hetta che è anche museo",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "Su scaffali e pareti ci sono circa 250 vecchi attrezzi e oggetti d’uso, tra cui pialle fatte in casa e ferri da stiro forgiati dal fabbro del paese. L’ingresso è gratuito. Il laboratorio si definisce il più antico laboratorio d’argento di Enontekiö. Se viaggia con un coltello che non taglia più, lo porti, perché qui affilano coltelli e asce. Lo trova nel paese di Hetta, in Ruijantie 15. Online non sono indicati gli orari, quindi telefoni prima di un viaggio lungo."
        ],
        "kortti": {
         "myy": "Gioielli d’argento, ciondoli in corno e maglieria locale",
         "tekee": "Fa da sé i gioielli",
         "matka": "Nel paese di Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Il souvenir fatto con le Sue mani",
      "kappaleet": [
       "Taveämmi è un’artigiana di Inari che insegna a usare i materiali naturali della zona. In due ore vede dove si raccolgono i materiali e come si preparano, e realizza un pezzo Suo dall’inizio alla fine. Prenoti tramite Visit Inari, perché il laboratorio si tiene solo in alcune sere della stagione invernale. È adatto dai dieci anni in su, e i ragazzi da 10 a 15 anni devono venire con un adulto. Porti gli occhiali da lettura, consigliano gli organizzatori."
      ]
     },
     {
      "id": "tavat",
      "h2": "Le buone maniere in laboratorio",
      "kappaleet": [
       "Un laboratorio non è un’attrazione, è il posto di lavoro di qualcuno. Non tocchi attrezzi o pezzi non finiti senza chiedere. Se non compra nulla, ringrazi comunque per il tempo dedicato. Anche un piccolo acquisto aiuta più di una foto sui social."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Per altre attività culturali negli stessi giorni c’è [Lapland Activities](https://laplandactivities.fi/it/categories/culture/).",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/it/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Quali laboratori si visitano senza prenotare?",
      "vastaus": "Da Lauri, Samekki e Inarin Hopea può passare durante l’orario di apertura. Telefoni prima a Hetta Silver, e prenoti sempre il laboratorio di Taveämmi."
     },
     {
      "id": "k2",
      "kysymys": "Vedrò di sicuro qualcuno al lavoro?",
      "vastaus": "No, non lo può promettere nessuno. Nei giorni feriali ha più possibilità, e una telefonata prima di partire può evitarLe un viaggio a vuoto."
     }
    ]
   },
   "nl": {
    "title": "Ambachtelijke werkplaatsen in Lapland die u kunt bezoeken",
    "kuvaus": "Zie waar een Fins mes of een zilveren sieraad ontstaat in vier werkplaatsen in Rovaniemi, Inari en Hetta, en maak in de vijfde zelf een souvenir.",
    "h1": "Werkplaatsen in Lapland waar de deur openstaat",
    "johdanto": "Veel winkels hebben het over handwerk, maar weinig winkels laten u meekijken. Op deze pagina staan alleen werkplaatsen die zelf zeggen dat ze bezoekers ontvangen. Geen ervan belooft een demonstratie, dus lees eerst wanneer u de meeste kans hebt om de maker te treffen.",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "Messen en gewei in Rovaniemi",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "In de werkplaats van Lauri wordt gewerkt met hout, gewei, zilver en leer. Bezoekers zijn welkom op gewone werkdagen, dus kom doordeweeks. De winkel is ook op zaterdag open, maar dan kan het in de werkplaats stil zijn. Vraag naar Jouko, die hier al sinds 1999 werkt. De oorspronkelijke messenfabriek werd verwoest in de Laplandoorlog, en het huidige blokhuis werd in 1968 vanuit het dorp Alanampa hierheen verplaatst. De werkplaats zit vlak bij het centrum, aan de Pohjolankatu."
        ],
        "kortti": {
         "myy": "Messen, kuksa’s en sieraden van rendiergewei",
         "tekee": "Zelf gemaakt in de eigen werkplaats",
         "matka": "Vlak bij het centrum van Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "Twee edelsmeden in het dorp Inari",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "De werkplaats van Samekki is op werkdagen ’s middags open voor publiek, en vaak is Sami Laiti er ’s ochtends al. Bel als u vroeg komt. Naast zilver gebruikt Laiti ook rendiergewei. Bedenk dat dit de werkplek van één persoon is. Zeg gedag, kijk rustig rond en vraag het eerst als u foto’s wilt maken."
        ],
        "kortti": {
         "myy": "Zilveren broches, ringen en andere duodji",
         "tekee": "Gemaakt door de zilversmid zelf",
         "matka": "In het dorp Inari",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Vanuit de winkel kunt u de goudsmid af en toe aan het werk zien. Een bezoek is goed te combineren met de tentoonstelling in Siida, aan de overkant van de weg. Vraag in welk sieraad goud uit Lemmenjoki zit."
        ],
        "kortti": {
         "myy": "Zilveren en gouden sieraden, soms met goud uit Lemmenjoki",
         "tekee": "Gemaakt door de goudsmid zelf",
         "matka": "Tegenover Siida in Inari",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "Een zilverwerkplaats en museum in Hetta",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "Op de planken en aan de muren van de werkplaats vindt u zo’n 250 oude gereedschappen en gebruiksvoorwerpen, waaronder zelfgemaakte schaven en ijzers die de dorpssmid heeft gesmeed. U betaalt geen entree. De werkplaats noemt zichzelf de oudste zilverwerkplaats van Enontekiö. Neem een botte puukko, een Fins mes, gerust mee, want hier worden puukko’s en bijlen geslepen. De werkplaats zit in het dorp Hetta, op Ruijantie 15. De openingstijden staan niet op internet, dus bel voordat u een lange rit maakt."
        ],
        "kortti": {
         "myy": "Zilveren sieraden, hangers van gewei en lokaal breiwerk",
         "tekee": "Maakt de sieraden zelf",
         "matka": "In het dorp Hetta, Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Maak zelf een souvenir",
      "kappaleet": [
       "Taveämmi is een ambachtsvrouw uit Inari die u leert werken met natuurlijke materialen uit de streek. In twee uur ziet u waar de materialen worden verzameld en hoe ze worden voorbereid, en maakt u een eigen werkstuk van begin tot eind. Boek via Visit Inari, want de workshop is er alleen op bepaalde avonden in het winterseizoen. Meedoen kan vanaf tien jaar, en wie jonger is dan 16 moet een volwassene bij zich hebben. Neem uw leesbril mee, adviseert de organisatie."
      ]
     },
     {
      "id": "tavat",
      "h2": "Goede manieren in de werkplaats",
      "kappaleet": [
       "Een werkplaats is geen bezienswaardigheid maar iemands werkruimte. Raak geen gereedschap of onaf werk aan zonder het te vragen. Koopt u niets, bedank dan toch voor de tijd. Zelfs een kleine aankoop helpt de maker meer dan een foto op sociale media."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Andere culturele activiteiten voor dezelfde dagen vindt u op [Lapland Activities](https://laplandactivities.fi/nl/categories/culture/).",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/nl/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Welke werkplaatsen kan ik zonder reservering bezoeken?",
      "vastaus": "Bij Lauri, Samekki en Inarin Hopea kunt u tijdens openingstijden binnenlopen. Bel eerst als u naar Hetta Silver wilt. De workshop van Taveämmi moet u altijd boeken."
     },
     {
      "id": "k2",
      "kysymys": "Zie ik in een werkplaats zeker iemand aan het werk?",
      "vastaus": "Nee, dat is niet zeker. Op een werkdag hebt u de meeste kans, en een telefoontje vooraf voorkomt een vergeefse rit."
     }
    ]
   },
   "sv": {
    "title": "Verkstäder i Lappland där hantverkarna tar emot besök",
    "kuvaus": "Fyra verkstäder i Rovaniemi, Enare och Hetta där du ser var en kniv eller ett silversmycke blir till, och en workshop där du gör souveniren själv.",
    "h1": "Hantverk i Lappland, verkstäder med öppen dörr",
    "johdanto": "Många butiker talar om hantverk, men få släpper in dig för att titta. Här har vi bara tagit med verkstäder som själva säger att de tar emot besökare. Ingen av dem lovar att du får se arbetet, så läs först när chansen är störst att träffa hantverkaren.",
    "osiot": [
     {
      "id": "rovaniemi",
      "h2": "Knivar och horn i Rovaniemi",
      "paikat": [
       {
        "id": "lauri-handicrafts",
        "h3": "Lauri Handicrafts",
        "kappaleet": [
         "I Lauris verkstad arbetar man med trä, horn, silver och läder. Besökare är välkomna på vanliga arbetsdagar, så kom på en vardag. Butiken har öppet även på lördagar, men då kan det vara tyst på verkstadssidan. Fråga efter Jouko, som har arbetat här sedan 1999. Den ursprungliga knivfabriken förstördes i Lapplandskriget, och timmerhuset som står här i dag flyttades hit från byn Alanampa 1968. Verkstaden ligger nära centrum, på Pohjolankatu."
        ],
        "kortti": {
         "myy": "Knivar, kuksor och smycken av renhorn",
         "tekee": "Tillverkar själv i egen verkstad",
         "matka": "Nära centrum i Rovaniemi",
         "linkki": "https://www.laurihouse.com",
         "aukiolo_linkki": "https://www.laurihouse.com/shop"
        }
       }
      ]
     },
     {
      "id": "inari",
      "h2": "Två smeder i byn Enare",
      "paikat": [
       {
        "id": "samekki",
        "h3": "Samekki",
        "kappaleet": [
         "Samekkis verkstad är öppen för allmänheten på vardagseftermiddagar, och ofta är Sami Laiti på plats redan på morgonen. Ring om du kommer tidigt. Utöver silver använder Laiti renhorn. Kom ihåg att verkstaden är en enda persons arbetsplats. Hälsa, titta i lugn och ro och fråga innan du fotograferar."
        ],
        "kortti": {
         "myy": "Silverbroscher, ringar och annan duodji",
         "tekee": "Silversmeden tillverkar själv",
         "matka": "I byn Enare",
         "linkki": "https://samekki.fi",
         "aukiolo_linkki": "https://samekki.fi/pages/paja"
        }
       },
       {
        "id": "inarin-hopea",
        "h3": "Inarin Hopea",
        "kappaleet": [
         "Då och då kan du följa guldsmedens arbete från butiken. Besöket passar ihop med utställningen på Siida, som ligger på andra sidan vägen. Fråga vilka smycken som innehåller guld från Lemmenjoki."
        ],
        "kortti": {
         "myy": "Silver- och guldsmycken, en del med guld från Lemmenjoki",
         "tekee": "Guldsmeden tillverkar själv",
         "matka": "Mitt emot Siida i Enare",
         "linkki": "https://www.inarinhopea.fi",
         "aukiolo_linkki": "https://www.inarinhopea.fi/page/10/yhteystiedot--sijainti"
        }
       }
      ]
     },
     {
      "id": "hetta",
      "h2": "En silververkstad i Hetta som också är museum",
      "paikat": [
       {
        "id": "hetta-silver",
        "h3": "Hetta Silver",
        "kappaleet": [
         "På verkstadens hyllor och väggar finns omkring 250 gamla verktyg och bruksföremål, bland dem hemgjorda hyvlar och järn som bysmeden har smitt. Det kostar inget att se utställningen. Verkstaden kallar sig den äldsta silververkstaden i Enontekiö. Har du en slö kniv, ta med den, för här slipas knivar och yxor. Verkstaden ligger i byn Hetta, på Ruijantie 15. Öppettiderna finns inte på nätet, så ring innan du kör långt."
        ],
        "kortti": {
         "myy": "Silversmycken, hängen av renhorn och lokalt stickat",
         "tekee": "Tillverkar sina egna smycken",
         "matka": "I byn Hetta i Enontekiö",
         "linkki": "https://hettasilver.com",
         "aukiolo_linkki": "https://hettasilver.com/yhteystiedot/"
        }
       }
      ]
     },
     {
      "id": "itse",
      "h2": "Gör souveniren själv",
      "kappaleet": [
       "Taveämmi är en hantverkare från Enare som lär ut hur man använder lokala naturmaterial. På två timmar ser du var materialen samlas in och hur de förbereds, och du gör ett eget arbete från början till slut. Platsen bokar du hos Visit Inari, för workshoppen hålls bara vissa kvällar under vintersäsongen. Du måste ha fyllt tio år för att vara med, och den som är under 16 år behöver ha en vuxen med sig. Ta med läsglasögon, råder arrangören."
      ]
     },
     {
      "id": "tavat",
      "h2": "Så uppför du dig i en verkstad",
      "kappaleet": [
       "En verkstad är ingen sevärdhet utan någons arbetsrum. Rör inte verktyg eller halvfärdiga arbeten utan att fråga om lov. Köper du inget, tacka ändå för tiden. Även ett litet köp hjälper hantverkaren mer än en bild i sociala medier."
      ]
     }
    ],
    "verkostolinkki": {
     "teksti": "Annat kulturprogram för samma dagar hittar du på [Lapland Activities](https://laplandactivities.fi/sv/categories/culture/).",
     "ankkuri": "Lapland Activities",
     "osoite": "https://laplandactivities.fi/sv/categories/culture/"
    },
    "kysymykset": [
     {
      "id": "k1",
      "kysymys": "Vilka verkstäder kan jag besöka utan att boka?",
      "vastaus": "Till Lauri, Samekki och Inarin Hopea kan du komma under öppettiderna. Ring Hetta Silver först, och boka alltid Taveämmis workshop i förväg."
     },
     {
      "id": "k2",
      "kysymys": "Får jag garanterat se en hantverkare i arbete?",
      "vastaus": "Nej, det är inte säkert. Chansen är störst på en vardag, och ett samtal innan du åker kan bespara dig en onödig resa."
     }
    ]
   }
  },
  "hero": {
   "src": "/images/store/pajat.jpg",
   "mob": "/images/store/pajat-390.jpg",
   "alt": {
    "en": "The Inarin Hopea workshop and shop in Inari.",
    "fi": "Inarin Hopean paja ja myymälä Inarissa.",
    "de": "Werkstatt und Laden von Inarin Hopea in Inari.",
    "ja": "イナリにあるInarin Hopeaの工房とショップ。",
    "es": "El taller y la tienda de Inarin Hopea en Inari.",
    "pt-BR": "A oficina e a loja da Inarin Hopea, em Inari.",
    "zh-CN": "伊纳里的 Inarin Hopea 工坊和店铺。",
    "ko": "이나리에 있는 Inarin Hopea의 공방과 매장.",
    "fr": "L’atelier et la boutique d’Inarin Hopea, à Inari.",
    "it": "Il laboratorio e il negozio di Inarin Hopea a Inari.",
    "nl": "De werkplaats en winkel van Inarin Hopea in Inari.",
    "sv": "Inarin Hopeas verkstad och butik i Enare."
   },
   "caption": {
    "en": "The Inarin Hopea workshop and shop in Inari.",
    "fi": "Inarin Hopean paja ja myymälä Inarissa.",
    "de": "Werkstatt und Laden von Inarin Hopea in Inari.",
    "ja": "イナリにあるInarin Hopeaの工房とショップ。",
    "es": "El taller y la tienda de Inarin Hopea en Inari.",
    "pt-BR": "A oficina e a loja da Inarin Hopea, em Inari.",
    "zh-CN": "伊纳里的 Inarin Hopea 工坊和店铺。",
    "ko": "이나리에 있는 Inarin Hopea의 공방과 매장.",
    "fr": "L’atelier et la boutique d’Inarin Hopea, à Inari.",
    "it": "Il laboratorio e il negozio di Inarin Hopea a Inari.",
    "nl": "De werkplaats en winkel van Inarin Hopea in Inari.",
    "sv": "Inarin Hopeas verkstad och butik i Enare."
   },
   "tekija": "LaplandVibes",
   "lisenssi": "oma kuva",
   "lisenssin_osoite": null,
   "lahde": null
  },
  "inline": [],
  "cardImgs": {}
 }
};

export const SIVUJARJESTYS = ['etusivu','rovaniemi','pajakyla','levi','yllas','saariselka','inari','saamenkasityo','puukko','kuksa','taljat-ja-sarvi','pajat'] as const;
export type SivuKey = (typeof SIVUJARJESTYS)[number];
export const MUU_POLKU: Record<string, string> = {
  rovaniemi: 'rovaniemi', pajakyla: 'santa-claus-village', levi: 'levi', yllas: 'yllas',
  saariselka: 'saariselka', inari: 'inari', saamenkasityo: 'sami-handicraft', puukko: 'puukko',
  kuksa: 'kuksa', 'taljat-ja-sarvi': 'reindeer-hides-and-antler', pajat: 'workshops',
};
