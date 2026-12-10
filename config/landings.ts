/**
 * Fristående landningssidor i roten (/armeringsleverantor, /armering-pris …).
 * Samma struktur som tjänster. Plan: docs/PLAN-sidor-2026-10.md.
 */
import type { Service } from "@/config/services";
import { b2bLandings } from "@/config/landings-b2b";

export type Landing = Service;

const baseLandings: Landing[] = [
  {
    slug: "armeringsleverantor",
    name: "Armeringsleverantör",
    h1: "Armeringsleverantör för entreprenörer och prefabindustri",
    metaTitle: "Armeringsleverantör för entreprenörer & prefab",
    metaDescription:
      "Armeringsleverantör för byggföretag och prefabindustri: spec från ritning, märkning per position, leveransplan efter tidplan och leverans i hela Sverige.",
    intro:
      "Vi är armeringsleverantör till byggentreprenörer, betongentreprenörer och prefabindustri. Skicka ritning eller spec – vi tillverkar klippt och bockad armering, korgar och nät i B500B, märker per position och levererar efter er tidplan i hela Sverige.",
    keywords: [
      "armeringsleverantör",
      "armering leverantör",
      "armering grossist",
      "armering till byggföretag",
      "armering entreprenör",
      "armering prefabindustri",
      "armeringsfabrik",
      "stålleverantör armering",
      "armering företag",
    ],
    includes: [
      "Spec från ritning (PDF, DWG, IFC)",
      "Märkning per position och element",
      "Leveransplan efter er tidplan",
      "Klippt och bockat, korgar och nät",
      "Montage i hela Sverige",
      "Leverans i hela Sverige inkl. Norrland",
      "Materialcertifikat 3.1 och EPD",
    ],
    body: [
      {
        heading: "En leverantör från ritning till bygge",
        text: "För en entreprenör är armering en kedja: specning, tillverkning, leverans och montage. Vi tar hela kedjan eller de delar ni behöver. Har ni bara konstruktionsritningen tar vi fram [armeringsspecifikationen](/tjanster/armeringsspecifikation). Har ni färdig spec tillverkar vi direkt som [inläggningsfärdig ILF-armering](/tjanster/ilf-armering) – märkt, buntad och sorterad per element. Ni har en kontakt från första frågan om ritningen till sista bunten på bygget.",
      },
      {
        heading: "Det här levererar vi",
        text: "Allt i kamstål B500B enligt SS-EN 10080 och SS 212540, Ø6–Ø32. Hela sortimentet finns samlat under [prefab armering](/prefab-armering).",
        items: [
          "[Klippt och bockad armering](/produkter/klippt-och-bockad) efter bockningslista",
          "[Pelar- och balkkorgar](/produkter/pelar-och-balkkorgar), [plintkorgar](/produkter/plintkorgar) och [pålarmering](/produkter/palarmering)",
          "[Armeringsnät](/produkter/armeringsnat) 5150–8150 och [specialnät](/produkter/svetsad-armering) efter mått",
          "[Armeringsjärn](/produkter/armeringsjarn) i 6 och 12 m",
          "[Distanser](/produkter/distanser), [najtråd](/produkter/najtrad-och-tillbehor) och [lyftöglor](/produkter/lyftoglor)",
          "[Armeringsmontage](/tjanster/armeringsmontage) på plats",
        ],
      },
      {
        heading: "Underlag för offert eller anbud",
        text: "Vi lämnar offert på hela projektets armering eller per etapp, beroende på hur ni handlar upp. Ju mer av underlaget ni skickar, desto säkrare blir mängder och leveransplan:",
        items: [
          "Konstruktionsritningar som PDF, DWG eller IFC – eller färdig spec/bockningslista",
          "Förfrågningsunderlag och eventuella krav på dokumentation",
          "Tidplan eller önskad leveransordning per etapp",
          "Leveransadress och förutsättningar för lossning",
        ],
      },
      {
        heading: "Leveransplan efter er tidplan",
        text: "Stora projekt gjuts i etapper – då ska armeringen komma i samma takt. Vi planerar leveranser per etapp, bjälklag eller element enligt överenskommelse, så att arbetsplatsen inte fylls med material som ligger i vägen. Leveranstider och upplägg anges i offerten utifrån projektets omfattning och ort. Ändras tidplanen stämmer vi av nästa leverans, så att armeringen kommer när formen är klar.",
        image: {
          src: "/images/foto/armeringsleverantor-leverans.webp",
          alt: "Bunt med armeringsjärn lyfts med stroppar från en lastbil på en byggarbetsplats",
        },
      },
      {
        heading: "Leverans och lossning på arbetsplatsen",
        text: "Transporten anpassas efter mängd, dimension och ort. Ange i förfrågan hur arbetsplatsen nås, om det finns kran eller om leveransen behöver lossas från bilen, och var materialet ska ställas upp. Korgar och långa buntar lastas så att de går att lyfta av i den ordning de ska användas. Lagring på trästöd och skydd mot smuts beskrivs i [lagring och hantering av armering](/blogg/lagring-hantering-armering).",
      },
      {
        heading: "Märkning som sparar tid på plats",
        text: "Varje bunt och korg märks med positionsnummer, dimension och form – samma nummer som på ritningen. Montörerna hittar rätt detalj direkt och kontrollen före gjutning går snabbare. Leveransen sorteras per element eller etapp, så att det som ska läggas först ligger överst. Behöver ni folk på plats utför vi [armeringsmontage](/tjanster/armeringsmontage) i hela Sverige.",
      },
      {
        heading: "Dokumentation och spårbarhet",
        text: "Materialcertifikat 3.1 enligt SS-EN 10204 och EPD kan följa med leveransen, vilket underlättar egenkontroll och klimatdeklaration. Armeringsstål har i regel ingen CE-märkning eftersom SS-EN 10080 inte är harmoniserad – i Sverige hänvisar man i stället till SS 212540 och materialcertifikat. Vad ni kan begära står i [CE-märkning och certifikat för armering](/blogg/ce-markning-certifikat-armering) och [armeringens klimatavtryck](/blogg/armering-klimatavtryck). Utförandet på plats följer SS-EN 13670 och dimensioneringen Eurokod 2, som i Sverige tillämpas med Boverkets föreskrifter BFS 2024:6.",
      },
      {
        heading: "Så väljer ni armeringsleverantör",
        text: "Jämför mer än kilopriset. Fråga om leverantören tar fram spec från ritning, hur märkningen går till, om leveranser kan följa etapperna, vilken dokumentation som följer med och hur frakten räknas till just er ort. En offert som anger pris per position, frakt och leveranstid är lättare att jämföra än ett totalbelopp. Hela beställningsgången finns i [beställa armering steg för steg](/blogg/bestalla-armering).",
      },
      {
        heading: "Branscher vi levererar till",
        text: "Mer om hur vi jobbar med [byggentreprenörer](/armering-for-byggentreprenorer), [markentreprenörer](/armering-for-markentreprenorer) och [betongelementfabriker](/armering-for-prefabindustri). Vi levererar också grundpaket till [husfabriker](/armering-for-husfabriker), poolarmering till [poolbyggare](/armering-for-poolbyggare), armering till [lantbruk](/armering-for-lantbruk), tillverkning efter ritning åt [konstruktörer](/armering-for-konstruktorer) och armering med dokumentation för [offentlig upphandling](/armering-offentlig-upphandling).",
      },
      {
        heading: "Hela Sverige – även norrut",
        text: "Vi levererar till arbetsplatser i hela landet, inklusive [Norrland](/armering-norrland). Frakten räknas efter mängd och ort och anges i offerten – ingen fast fraktavgift. Läs [så räknas armeringens pris](/armering-pris), eller skicka ritning, spec eller förfrågningsunderlag och [få offert med leveransplan](/offert).",
      },
    ],
    faqs: [
      { q: "Levererar ni till byggföretag och prefabtillverkare?", a: "Ja. Vi levererar klippt och bockad armering, korgar och nät till entreprenörer och prefabindustri i hela Sverige." },
      { q: "Kan leveranserna följa vår tidplan?", a: "Ja, leveranser kan planeras per etapp, bjälklag eller element enligt överenskommelse. Upplägget anges i offerten." },
      { q: "Kan ni ta fram spec från våra ritningar?", a: "Ja. Skicka ritningarna som PDF, DWG eller IFC så tar vi fram armeringsspecifikationen, som ni granskar innan tillverkning." },
      { q: "Kan ni lämna pris inför ett anbud?", a: "Ja. Skicka förfrågningsunderlaget så lämnar vi offert på hela armeringen eller per etapp." },
      { q: "Hur snabbt får vi offert?", a: "Skicka underlaget via offertformuläret så återkommer vi normalt inom en arbetsdag med pris och leveranstid." },
      { q: "Hur räknas frakten?", a: "Efter mängd och leveransort, utan fast fraktavgift. Frakten anges i offerten." },
      { q: "Får vi materialcertifikat?", a: "Ja. Materialcertifikat 3.1 enligt SS-EN 10204 och EPD kan följa med leveransen." },
      { q: "Kan ni även lägga armeringen?", a: "Ja. Armeringsmontage i hela Sverige står som en egen post i offerten." },
    ],
  },
  {
    slug: "prefab-armering",
    name: "Prefab armering",
    h1: "Prefab armering – färdig att lägga på bygget",
    metaTitle: "Prefab armering – prefabricerad armering efter ritning",
    metaDescription:
      "Prefab armering i B500B: klippt och bockad armering, korgar, nät och grundarmering efter ritning – märkt per position, levererad i hela Sverige.",
    intro:
      "Prefab armering, eller prefabricerad armering, betyder att armeringen tillverkas färdig innan den kommer till bygget – kapad, bockad, sammanfogad till korgar eller svetsad till nät. Här hittar du allt vi tillverkar, från enstaka byglar till kompletta grundpaket, levererat i hela Sverige.",
    keywords: [
      "prefab armering",
      "prefabricerad armering",
      "prefab armering leverantör",
      "färdig armering",
      "prefabricerade armeringskorgar",
      "armeringskorg",
      "prefab armering villa",
      "armering prefab sverige",
    ],
    includes: [
      "Klippt och bockad armering Ø6–Ø32",
      "Korgar till balk, pelare, plint och påle",
      "Armeringsnät och specialnät",
      "Kompletta grundpaket",
      "Distanser och najtråd",
      "Leverans i hela Sverige",
    ],
    body: [
      {
        heading: "Varför prefab?",
        text: "Att kapa och bocka armering på bygget tar tid, kräver utrymme och ger spill. Med prefab görs jobbet i verkstad efter ritningen, och på bygget återstår bara att lägga och naja. Det ger rätt mått, mindre spill och kortare montagetid. Grunden är [klippt och bockad armering](/produkter/klippt-och-bockad) i kamstål B500B – levererad märkt per position, eller som [inläggningsfärdig ILF-armering](/tjanster/ilf-armering). Det passar både villabyggare och [byggentreprenörer](/armering-for-byggentreprenorer).",
        table: {
          head: ["Moment", "Prefab armering", "Kapa och bocka på bygget"],
          rows: [
            ["Kapning och bockning", "Görs i verkstad efter lista", "Görs på plats med bockare"],
            ["Spill", "Längder optimeras över hela listan", "Restbitar från standardlängder"],
            ["Mått", "Avstämda mot ritningen före tillverkning", "Beror på den som bockar"],
            ["Montage", "Lägga och naja – märkt per position", "Kapa, bocka, sortera, lägga och naja"],
            ["Grova dimensioner", "Bockas i maskin", "Kräver maskin även på plats"],
          ],
          caption: "Vad som lönar sig beror på projektet – räkna på det i [prefab eller bocka själv](/blogg/prefab-eller-bocka-sjalv).",
        },
      },
      {
        heading: "Det här ingår i prefab armering",
        text: "Sortimentet täcker allt från en enskild bygel till hela grundens armering:",
        items: [
          "[Klippt och bockad armering](/produkter/klippt-och-bockad) och [byglar och hakar](/produkter/byglar-och-hakar) efter bockningslista",
          "[Armeringskorgar](/produkter/armeringskorgar): balk-, pelar-, plint- och pålkorgar",
          "[Armeringsnät](/produkter/armeringsnat) och [specialnät](/produkter/svetsad-armering) efter mått",
          "[Grundarmering](/produkter/grundarmering) som paket till platta på mark",
          "[3D-bockning](/produkter/3d-bockning) och [lyftöglor](/produkter/lyftoglor) till element",
          "[Distanser](/produkter/distanser) och [najtråd](/produkter/najtrad-och-tillbehor) i samma leverans",
        ],
      },
      {
        heading: "Prefabricerade armeringskorgar",
        text: "En armeringskorg är längsjärn och byglar som fogats ihop till en färdig enhet – svetsad eller najad – och lyfts på plats i formen eller borrhålet. Det sparar mest tid där armeringen är tät och arbetsläget trångt: balkar, pelare, plintar och pålar. Korgarna byggs efter konstruktionsritningen och märks per element. Se [pelar- och balkkorgar](/produkter/pelar-och-balkkorgar), [plintkorgar](/produkter/plintkorgar) och [pålarmering](/produkter/palarmering), eller läs om typerna i [armeringskorg – typer och användning](/blogg/armeringskorgar-palarmering).",
        image: {
          src: "/images/foto/prefab-armering-korg-lyft.webp",
          alt: "Prefabricerad armeringskorg till en betongbalk lyfts med kran på en byggarbetsplats",
        },
      },
      {
        heading: "Till grund och platta",
        text: "För platta på mark levererar vi [grundarmering](/produkter/grundarmering) som paket: [armeringsnät](/produkter/armeringsnat), [kantbalkskorgar](/produkter/villakorg-kantbalksarmering), [distanser](/produkter/distanser) och [najtråd](/produkter/najtrad-och-tillbehor). Plintar och stolpfundament får färdiga [plintkorgar](/produkter/plintkorgar), och pooler en komplett [poolarmering](/produkter/poolarmering). Nätmängden räknas med överlapp, och allt kommer i en leverans märkt per position. Du får en offert för hela grunden i stället för att beställa från flera håll.",
      },
      {
        heading: "Prefab armering till villa, garage och attefallshus",
        text: "För en villa- eller garageplatta består armeringen oftast av nät över ytan, kantbalksbyglar och kantjärn längs kanterna, förstärkning under bärande väggar och distanser som håller allt i rätt höjd. Med prefab kommer allt detta färdigt och märkt, så att plattan armeras betydligt snabbare. Skicka grundritningen eller plattans mått så räknar vi mängderna. Exempel på hur plattor armeras finns i [armering till garageplatta](/blogg/armering-till-garage), [armering till attefallshus](/blogg/armering-attefallshus) och [armering till betongplatta](/blogg/armering-till-betongplatta).",
      },
      {
        heading: "Till stomme och anläggning",
        text: "För stommar tillverkar vi pelar- och balkkorgar och övriga [armeringskorgar](/produkter/armeringskorgar), för grundläggning på pålar pålarmering. Specialformer bockas med 3D-bockning, nät efter mått levereras som svetsad armering och betongelement kan förses med lyftöglor. För entreprenörer med större volymer och etappleveranser finns mer under [armeringsleverantör](/armeringsleverantor), och för betongelementfabriker under [armering för prefabindustri](/armering-for-prefabindustri).",
      },
      {
        heading: "Råmaterial och enskilda detaljer",
        text: "Behöver du bara raka järn eller byglar? Vi levererar [armeringsjärn](/produkter/armeringsjarn) i standardlängder, byglar och hakar efter mått och [armering i ringar](/produkter/armering-i-ringar) för egen bockning. Raka järn passar dig som har egen bockningsmaskin eller bara behöver komplettera. Allt är kamstål B500B enligt SS 212540, Ø6–Ø32, och kan levereras tillsammans med distanser och najtråd.",
      },
      {
        heading: "Kvalitet och normer",
        text: "Kamstålet följer SS-EN 10080 och SS 212540. Bockningsradier följer Eurokod 2 (SS-EN 1992-1-1), som i Sverige tillämpas med Boverkets föreskrifter BFS 2024:6, eller den större radie som ritningen anger. Toleranser och utförande på plats regleras av SS-EN 13670. Materialcertifikat 3.1 enligt SS-EN 10204 och EPD kan följa med leveransen, vilket ofta efterfrågas i [offentliga projekt](/armering-offentlig-upphandling). Dimensioneringen är konstruktörens – vi tillverkar exakt efter ritningen och stämmer av oklarheter innan tillverkning. Mer för dig som ritar finns under [armering för konstruktörer](/armering-for-konstruktorer).",
      },
      {
        heading: "Så beställer du",
        text: "Skicka bockningslista, spec eller ritning. Har du bara ritningen tar vi fram [armeringsspecifikationen](/tjanster/armeringsspecifikation), har du måtten kan du bygga listan i vårt [bockningslisteverktyg](/tjanster/bockningslista). Ett foto av en skiss räcker för att komma igång.",
      },
      {
        heading: "Pris och leverans i hela Sverige",
        text: "Stålet kostar detsamma oavsett om du bockar själv, men prefab inkluderar bearbetningen – i gengäld sparar du arbetstid, verktyg och spill. Frakten räknas efter mängd och ort, utan fast avgift, och vi levererar i hela landet, även till [Norrland](/armering-norrland). Läs [vad som påverkar priset](/armering-pris), räkna på [prefab eller bocka själv](/blogg/prefab-eller-bocka-sjalv) eller [skicka underlaget och få offert](/offert).",
      },
    ],
    faqs: [
      { q: "Vad är prefab armering?", a: "Armering som tillverkas färdig i verkstad – kapad, bockad, sammanfogad till korgar eller svetsad till nät – och levereras märkt så att den bara ska läggas på bygget." },
      { q: "Vad är skillnaden mellan prefab och ILF-armering?", a: "ILF, inläggningsfärdig armering, är klippt och bockad armering märkt per position. Prefab är det bredare begreppet och omfattar också korgar och nät efter mått." },
      { q: "Är prefab armering dyrare än att bocka själv?", a: "Stålet kostar detsamma, men för prefab tillkommer bearbetningen. I gengäld sparar du arbetstid, verktyg och spill på bygget. Vad som lönar sig beror på projektet." },
      { q: "Kan jag beställa prefab armering som privatperson?", a: "Ja, vi levererar till både privatpersoner och företag i hela Sverige." },
      { q: "Vad behöver ni för att lämna offert?", a: "Bockningslista, armeringsspecifikation eller konstruktionsritning. Har du bara mått eller ett foto av en skiss räcker det för att starta – vi tar fram mängderna." },
      { q: "Är armeringskorgarna svetsade eller najade?", a: "Båda utförandena går. Ritningen eller konstruktören avgör vilket som gäller." },
      { q: "Kan ni leverera hela grunden i en leverans?", a: "Ja. Nät, kantbalkskorgar, distanser och najtråd till platta på mark kommer i samma leverans, märkt per position." },
      { q: "Levererar ni prefab armering till Norrland?", a: "Ja, vi levererar i hela Sverige. Frakt och leveranstid anges i offerten utifrån mängd och ort." },
    ],
  },
  {
    slug: "armering-pris",
    name: "Armering pris",
    h1: "Armering pris – så räknas din offert",
    metaTitle: "Armering pris – så räknas offerten",
    metaDescription:
      "Vad påverkar priset på armering? Mängd i kg, dimensioner, bockningsgrad och frakt efter mängd och ort. Så räknar vi din offert – utan fast fraktavgift.",
    intro:
      "Priset på armering räknas i grunden per kilo stål – men bearbetning, dimensioner och frakt avgör slutsumman. Här förklarar vi vad som påverkar priset och hur vi räknar fram din offert, så att du kan jämföra på rätt sätt.",
    keywords: [
      "armering offert pris",
      "bockad armering pris",
      "armeringsnät pris",
      "prefab armering pris",
      "frakt armering",
      "vad påverkar armeringspris",
    ],
    includes: [
      "Pris efter mängd i kg",
      "Dimensioner och antal positioner",
      "Bockningsgrad och korgar",
      "Frakt efter mängd och ort",
      "Ingen fast fraktavgift",
      "Allt specificerat i offerten",
    ],
    body: [
      {
        heading: "Mängd i kilo – grunden för priset",
        text: "Armering prissätts i första hand efter vikt. Vikten räknas som längd gånger vikt per meter: Ø8 väger 0,395 kg/m, Ø10 0,617, Ø12 0,888 och Ø16 1,58 kg/m. Tio meter Ø12 är alltså knappt 9 kg. Ø20 väger 2,47 kg/m och Ø25 3,85 kg/m. Därför börjar varje offert med en mängdberäkning från ritningen eller [armeringsspecifikationen](/tjanster/armeringsspecifikation). Vill du uppskatta själv, prova [armeringskalkylatorn](/armeringskalkylator).",
      },
      {
        heading: "Dimensioner och bearbetning",
        text: "Raka järn i standardlängder är enklast att leverera. Varje kapning, bockning och korgmontering är bearbetning som tillkommer, så en order med många små byglar kostar mer per kilo än raka järn. Samtidigt sparar [klippt och bockad armering](/produkter/klippt-och-bockad) arbetstid och spill på bygget. Färdiga [korgar](/produkter/armeringskorgar) har högst bearbetningsgrad men kortast montagetid. Antalet unika positioner påverkar också, eftersom varje ny form innebär omställning i tillverkningen.",
      },
      {
        heading: "Frakt efter mängd och ort",
        text: "Vi har ingen fast fraktavgift. Frakten räknas efter mängd och leveransort och anges separat i offerten, så att du ser vad den kostar. Det gör att en liten leverans inte straffas med en hög minimiavgift, och att längre transporter – till exempel till [Norrland](/armering-norrland) – räknas efter verklig sträcka och vikt. Ju mer som samlas i samma leverans, desto lägre blir fraktkostnaden per kilo.",
      },
      {
        heading: "Jämför offerter rätt",
        text: "När du jämför priser: kontrollera att samma mängd, dimensioner och bearbetning ingår, och om frakt, distanser och najtråd är med. Ett lågt kilopris på raka järn kan bli dyrt om du själv ska kapa och bocka. Mer om prisnivåer och marknad finns i guiden [vad kostar armering](/blogg/vad-kostar-armering). Fråga också vem som tar fram bockningslistan och om märkning per position ingår. Det påverkar tiden på bygget.",
      },
      {
        heading: "Så får du ett exakt pris",
        text: "Skicka bockningslista, spec eller ritning – eller mått på plattan om det gäller en [grundarmering](/produkter/grundarmering). Offerten specificerar mängd per dimension, bearbetning, tillbehör och frakt var för sig, så att du kan jämföra med andra leverantörer. Saknar du underlag hjälper vi till att ta fram det från ritningen. [Skicka underlaget och få ditt pris](/offert).",
      },
    ],
    faqs: [
      { q: "Hur räknas priset på armering?", a: "Efter mängd i kilo, dimensioner och bearbetning (kapning, bockning, korgar), plus frakt efter mängd och ort. Allt specificeras i offerten." },
      { q: "Är bockad armering dyrare än raka järn?", a: "Per kilo ja, eftersom bearbetning tillkommer. Totalt kan det ändå bli billigare tack vare mindre arbetstid och spill på bygget." },
      { q: "Har ni en fast fraktavgift?", a: "Nej. Frakten räknas efter mängd och leveransort och anges i offerten." },
      { q: "Vad behöver jag skicka för att få pris?", a: "Bockningslista, armeringsspecifikation eller konstruktionsritning – men ett foto av en skiss räcker för att starta förfrågan." },
    ],
  },
  {
    slug: "armeringsmatta",
    name: "Armeringsmatta",
    h1: "Armeringsmatta – nät till platta, uteplats och trädgård",
    metaTitle: "Armeringsmatta – köp nät till platta & trädgård",
    metaDescription:
      "Armeringsmatta 5150–8150 till uteplats, förråd, uterum och garage. Vi räknar antal mattor med överlapp och levererar även små beställningar. Begär offert.",
    intro:
      "Armeringsmatta är ett annat namn på armeringsnät: svetsade ståltrådar i ett rutnät som gjuts in i betongplattan. Till förråd, uterum och mindre plattor räcker ofta 5150, till garage och villaplatta 6150. Skicka plattans mått så räknar vi antal mattor med överlapp och levererar – även små beställningar.",
    keywords: [
      "armeringsmatta",
      "armeringsmattor",
      "köpa armeringsmatta",
      "armeringsmatta 5150",
      "armeringsmatta 6150",
      "armeringsnät trädgård",
      "armeringsmatta uteplats",
      "armeringsmatta förråd",
    ],
    includes: [
      "Mattor 5150, 6150, 7150 och 8150",
      "Mattor kapade till plattans mått",
      "Antal mattor räknat med överlapp",
      "Distanser i samma leverans",
      "Även små beställningar",
      "Frakt efter mängd och ort",
    ],
    table: {
      after: 0,
      head: ["Matta", "Tråd / ruta", "Vikt kg/m²", "Vanlig användning"],
      rows: [
        ["5150", "Ø5 / 150 mm", "2,06", "Uterum, förråd, mindre plattor"],
        ["6150", "Ø6 / 150 mm", "2,96", "Garageplatta, villaplatta på mark"],
        ["7150", "Ø7 / 150 mm", "4,03", "Plattor med högre krav på sprickbredd"],
        ["8150", "Ø8 / 150 mm", "5,27", "Verkstads- och lagergolv, uppfarter"],
      ],
      caption: "Teoretiska vikter utan överlapp. Ritningen avgör vilken matta som krävs.",
    },
    body: [
      {
        heading: "Armeringsmatta eller armeringsnät?",
        text: "Samma sak. Beteckningen anger tråd och ruta: 6150 är Ø6 mm tråd med 150 mm mellan trådarna. Mattorna säljs i ark, ofta cirka 2,35 × 5 m – formatet varierar mellan leverantörer. Mer om storlekar finns i guiden [armeringsnät – storlekar och mått](/blogg/armeringsnat-storlekar-och-matt).",
      },
      {
        heading: "Armeringsmatta till trädgården",
        text: "Gjutna ytor i trädgården armeras oftast med ett lager matta: [uteplats och altan](/blogg/armering-uteplats-betong), platta till [friggebod](/blogg/armering-friggebod) eller [attefallshus](/blogg/armering-attefallshus), [uterum](/blogg/armering-uterum) och [carport](/blogg/armering-carport). Mattan ska ligga i betongen på distanser, inte direkt på marken – annars gör den nästan ingen nytta och rostar lätt. Till staket och insynsskydd används i stället raka järn – se [staket av armeringsjärn](/armeringsjarn-staket). Ska nätet stå ovan jord som spaljé eller odlingsbåge finns tips i [armeringsnät i trädgården](/blogg/armeringsnat-i-tradgarden).",
      },
      {
        heading: "Så många mattor behöver du",
        text: "Mattorna skarvas med minst två rutors överlapp, för 150-nät ca 300 mm. Antalet ark beror därför på både yta och hur arken går ut i plattans mått. Räkna själv i [nätkalkylatorn](/natkalkylator) eller skicka måtten, så räknar vi antal mattor, distanser och kantjärn åt dig.",
      },
      {
        heading: "Mindre rutor eller annan tråd?",
        text: "Lagermattorna har 150 mm ruta. Behöver du tätare ruta eller annan tråd tillverkar vi [specialnät efter mått](/produkter/svetsad-armering). Mer om nättyper, fingerskarvnät och korrosionsskydd finns under [armeringsnät](/produkter/armeringsnat).",
      },
      {
        heading: "Pris och leverans",
        text: "Priset beror på mattyp, antal och leveransort. Frakten räknas efter mängd och ort – ingen fast fraktavgift – så även några få mattor går att leverera, i hela Sverige. [Skicka plattans mått – få offert på mattorna](/offert).",
      },
    ],
    faqs: [
      { q: "Vad är en armeringsmatta?", a: "Ett armeringsnät: svetsade ståltrådar i ett rutnät som gjuts in i betong för att hålla ihop plattan och begränsa sprickor. Namnen används om samma produkt." },
      { q: "Vilken armeringsmatta till uteplats eller förråd?", a: "Till uteplats används ofta 5150 eller 6150 i ett lager, till förråd och mindre plattor ofta 5150. Ritningen eller leverantörens anvisning gäller." },
      { q: "Hur stor är en armeringsmatta?", a: "Ofta cirka 2,35 × 5 m, men formatet varierar mellan leverantörer. Vi kapar också mattor till plattans mått." },
      { q: "Hur mycket ska armeringsmattor överlappa?", a: "Minst två rutor, för 150-nät ca 300 mm, och skarven najas." },
      { q: "Kan jag beställa bara några mattor?", a: "Ja. Frakten räknas efter mängd och ort, så även en liten beställning går att leverera." },
      { q: "Kan mattan läggas direkt på marken?", a: "Nej. Den ska ligga på distanser så att den hamnar i betongen. Distanser kan skickas i samma leverans." },
    ],
  },
  {
    slug: "armeringsjarn-staket",
    name: "Armeringsjärn till staket",
    h1: "Armeringsjärn till staket – kamstål kapat till mått",
    metaTitle: "Armeringsjärn till staket – kapat till mått",
    metaDescription:
      "Staket av armeringsjärn: kamstål B500B Ø12–Ø25 i 6 och 12 m eller kapat till mått. Räkna järn per meter staket och få offert med leverans i hela Sverige.",
    intro:
      "Ett staket av armeringsjärn – raka kamstänger som står tätt i en rad och får rosta till en jämn brun yta – är både insynsskydd och rabattkant. Vi levererar kamstål B500B i 6 och 12 m eller kapat till dina mått, även bockat, till både privatpersoner och företag i hela Sverige.",
    keywords: [
      "armeringsjärn staket",
      "staket av armeringsjärn",
      "armeringsjärnsstaket",
      "armeringsjärn trädgård",
      "rostigt staket armeringsjärn",
      "armeringsjärn insynsskydd",
      "armeringsjärn kapat till mått",
    ],
    includes: [
      "Kamstål B500B Ø12–Ø25",
      "Rakstål i 6 m och 12 m",
      "Kapat till staketets mått",
      "Bockat efter skiss",
      "Frakt efter mängd och ort",
      "Leverans i hela Sverige",
    ],
    table: {
      after: 2,
      head: ["Dimension", "Vikt kg/m", "Järn à 2,0 m", "10 m staket, c/c 100 mm"],
      rows: [
        ["Ø12", "0,888", "1,78 kg", "101 järn · 202 m · ca 179 kg"],
        ["Ø16", "1,58", "3,16 kg", "101 järn · 202 m · ca 319 kg"],
        ["Ø20", "2,47", "4,94 kg", "101 järn · 202 m · ca 499 kg"],
        ["Ø25", "3,85", "7,70 kg", "101 järn · 202 m · ca 778 kg"],
      ],
      caption: "Nominell vikt enligt 0,00617 × Ø² kg/m. Exemplet: 1,5 m synlig höjd + 0,5 m i fundamentet.",
    },
    body: [
      {
        heading: "Därför armeringsjärn som staket",
        text: "Armeringsjärn är stål med kammar – samma kamstål som gjuts in i husgrunder. I trädgården blir de räfflade stängerna ett staket som släpper igenom ljus men bryter insyn, särskilt när man tittar snett längs raden. Järnen rostar till en brun patina utan att du behöver måla dem. De passar som insynsskydd mot uteplatsen, som avgränsning mot grannen, runt en rabatt eller som stöd för klätterväxter. Formen bestämmer du själv: raka järn i jämn höjd, järn i olika höjder som bildar en våg, eller bockade järn som bågar och byglar.",
      },
      {
        heading: "Vilken dimension till staketet?",
        text: "Vi levererar kamstål B500B i dimensionerna Ø12, Ø16, Ø20 och Ø25 mm som passar till staket, i 6 eller 12 m eller kapat till mått. Klenare järn blir luftigare och lättare att hantera men fjädrar mer när de står fritt. Grövre järn ger ett tyngre uttryck och står styvare, men väger mer och kostar mer per meter. Ju högre staketet är och ju glesare järnen står, desto grövre dimension brukar man välja. Vikt och area för varje dimension finns under [armeringsjärn och kamstål](/produkter/armeringsjarn).",
      },
      {
        heading: "Så räknar du antal järn per meter staket",
        text: "Antalet järn = staketets längd ÷ avståndet mellan järnens mittlinjer (c/c) + 1. Längden per järn = synlig höjd + den del som ska sitta i fundamentet eller i en bottenregel. Exempel: ett 10 m långt staket med c/c 100 mm ger 10 000 ÷ 100 + 1 = 101 järn. Med 1,5 m synlig höjd och 0,5 m i fundamentet blir varje järn 2,0 m, totalt 202 m. Ett 12 m-järn räcker då till sex bitar à 2,0 m. Tabellen visar vikten för samma staket i olika dimensioner – räkna egna mått i [viktkalkylatorn](/viktkalkylator).",
      },
      {
        heading: "Kapat till mått eller bockat",
        text: "Du kan köpa rakstål i 6 eller 12 m och kapa själv, men med många järn går det snabbare att beställa dem färdigkapade i rätt längd. Vill du ha bågar, U-formade byglar eller järn med vinklad överdel tillverkar vi dem som [klippt och bockad armering](/produkter/klippt-och-bockad) efter din skiss. Ett U-format järn med båda benen i marken ger en rundad överkant i stället för två vassa ändar. Vill du bocka själv beskriver guiden [bocka armeringsjärn](/blogg/bocka-armeringsjarn) hur det går till.",
      },
      {
        heading: "Rostig patina eller rostfritt",
        text: "Vanligt kamstål är obehandlat. Ute får det snabbt ytrost, och efter några månader har stängerna ofta en jämn brun yta. Rosten kan färga av sig på stenplattor, betong och ljusa fasader, så planera för ett dränerande grus- eller jordband närmast järnen. Vill du ha en blank yta som inte rostar tar vi fram [rostfri armering](/produkter/rostfri-armering) efter behov. Den kostar mer än vanligt kamstål och kan ha längre leveranstid – båda anges i offerten.",
      },
      {
        heading: "Montera staketet – grunderna",
        text: "Järnen kan gjutas in i en betongsträng eller i plintar, eller fästas i en bottenregel av stål eller trä. Hur djupt och hur kraftigt fundamentet ska vara beror på höjd, dimension, vind och mark – och på om marken tjälar. Står järnen tätt i ett högt staket tar raden mycket vind, så räkna med det när du dimensionerar fundamentet. Mer om ingjutna stolpar och plintar finns i guiden [armering till stolpfundament](/blogg/armering-till-stolpfundament).",
        items: [
          "Spänn ett snöre för rak linje och använd en mall för jämnt c/c-avstånd",
          "Kontrollera lodet på varje järn innan betongen börjar binda",
          "Kapade ändar är vassa: slipa av graderna eller sätt skyddshattar på ändarna",
          "Använd handskar och skyddsglasögon när du kapar och hanterar järnen",
        ],
      },
      {
        heading: "Bygglov: staket eller plank?",
        text: "Enligt Boverket kräver ett vanligt staket inte bygglov. Ett staket är oftast lägre och glesare än ett plank eller en mur. Står järnen så tätt att staketet blir ett plank gäller plankreglerna: inom detaljplan behövs inget bygglov om planket är högst 1,8 m och står inom 3,6 m från en byggnad, eller högst 1,2 m och står längre från byggnaden än 3,6 m. Vill du bygga utan bygglov närmare tomtgränsen än 4,5 m behöver du grannens skriftliga medgivande. Kommunen kan ha utökad lovplikt i detaljplanen, och staketet får inte skymma sikten vid utfarter och hörntomter. Fråga byggnadsnämnden i din kommun om du är osäker. Källa: Boverket, [Mur, plank, altan och annat](https://www.boverket.se/sv/byggande/bygglov-rivningslov-marklov-och-anmalan/vad-far-jag-bygga-utan-bygglov/mur-plank-altan-och-annat/).",
      },
      {
        heading: "Armeringsnät i trädgården",
        text: "Ska du gjuta en uteplats, en platta till förrådet eller en gång i trädgården är det armeringsnät som behövs, inte lösa järn. Mattor, storlekar och hur många du behöver finns under [armeringsmatta till trädgården](/armeringsmatta). Nät som spaljé, odlingsbåge eller insynsskydd beskrivs i [armeringsnät i trädgården](/blogg/armeringsnat-i-tradgarden).",
      },
      {
        heading: "Så beställer du",
        text: "Skicka en lista eller en enkel skiss via [offertformuläret](/offert). Du får offert med pris, frakt och leveranstid – normalt inom en arbetsdag. Frakten räknas efter mängd och ort, utan fast fraktavgift, och vi levererar i hela Sverige. 12 m-järn kräver plats och oftast hjälp vid lossning, så ange hur leveransadressen nås.",
        items: [
          "Dimension, t.ex. Ø16 B500B",
          "Längd per järn och antal – eller staketets längd, höjd och c/c",
          "Raka järn eller bockade enligt skiss",
          "Leveransadress och hur bilen kommer fram",
        ],
      },
    ],
    faqs: [
      { q: "Vilken dimension på armeringsjärn passar till staket?", a: "Vi levererar Ø12, Ø16, Ø20 och Ø25 mm. Klenare järn blir luftigare men fjädrar mer; till högre staket väljer man oftast en grövre dimension." },
      { q: "Hur många armeringsjärn går det åt per meter staket?", a: "Dela längden med c/c-avståndet och lägg till ett. Med c/c 100 mm blir det tio järn per meter plus ett i slutet – 101 järn till ett 10 m staket." },
      { q: "Kan jag få järnen kapade till rätt längd?", a: "Ja. Vi levererar rakstål i 6 och 12 m eller kapat till de längder du anger. Bågar och byglar bockas efter din skiss." },
      { q: "Hur lång tid tar det innan järnen rostar?", a: "Obehandlat kamstål får ytrost snabbt utomhus. Hur fort det blir en jämn brun yta beror på väder och läge." },
      { q: "Färgar rosten av sig?", a: "Ja, rostvatten kan missfärga stenplattor, betong och ljusa fasader. Ett grus- eller jordband närmast järnen minskar problemet." },
      { q: "Behöver jag bygglov för ett staket av armeringsjärn?", a: "Ett vanligt staket kräver inte bygglov enligt Boverket. Blir det så tätt att det räknas som plank gäller plankreglerna, och kommunen kan ha utökad lovplikt – fråga byggnadsnämnden vid tveksamhet." },
      { q: "Säljer ni till privatpersoner?", a: "Ja. Skicka mått eller en skiss via offertformuläret så får du offert med pris, frakt och leveranstid." },
      { q: "Vad kostar frakten?", a: "Frakten räknas efter mängd och leveransort, utan fast fraktavgift, och anges i offerten. Vi levererar i hela Sverige." },
    ],
  },
  {
    slug: "armering-norrland",
    name: "Armering Norrland",
    h1: "Armering i Norrland – leverans till hela norra Sverige",
    metaTitle: "Armering i Norrland – leverans till norra Sverige",
    metaDescription:
      "Armering i Norrland: prefab till Umeå, Luleå, Sundsvall, Östersund, Skellefteå och Kiruna – klippt och bockad, korgar och nät. Frakt efter mängd och ort.",
    intro:
      "Vi levererar prefab armering till hela Norrland – från Sundsvall och Östersund till Umeå, Luleå och Kiruna. Klippt och bockad armering, korgar och nät tillverkas efter din ritning och levereras till arbetsplatsen, med frakt efter mängd och ort.",
    keywords: [
      "armering norrland",
      "armering leverans norrland",
      "armering luleå",
      "armering östersund",
      "armering skellefteå",
      "armering kiruna",
      "armeringsnät norrland",
    ],
    includes: [
      "Leverans i hela Norrland",
      "Frakt efter mängd och ort",
      "Ingen fast fraktavgift",
      "Klippt och bockat, korgar och nät",
      "Märkning per position",
      "Leveransplan efter tidplan",
    ],
    body: [
      {
        heading: "Hela norra Sverige",
        text: "Vi levererar till Västernorrland, Jämtland, Västerbotten och Norrbotten – bland annat [Sundsvall](/armering/sundsvall), [Umeå](/armering/umea), Östersund, Örnsköldsvik, Skellefteå, Luleå, Piteå, Gällivare och Kiruna. Leveransen går direkt till arbetsplatsen. Hela sortimentet finns under [prefab armering](/prefab-armering), från [armeringsnät](/produkter/armeringsnat) till färdiga korgar. Tillverkningen sker efter din ritning eller bockningslista, och allt märks per position så att det är lätt att hitta rätt detalj när leveransen kommer fram.",
      },
      {
        heading: "Frakt efter mängd och ort",
        text: "Vi har ingen fast fraktavgift – vi räknar frakten efter mängd och leveransort och anger den i offerten. Det gör att du ser exakt vad transporten kostar, oavsett om det gäller en villagrund i Östersund eller en stomme i Luleå. Läs mer om [hur priset räknas](/armering-pris).",
      },
      {
        heading: "Planera för säsong och avstånd",
        text: "Längre transporter och kort byggsäsong gör att planeringen är viktigare i norr. Beställ i god tid och samla armering, [distanser](/produkter/distanser) och [najtråd](/produkter/najtrad-och-tillbehor) i samma leverans, så blir frakten per kilo lägre. För större projekt kan leveranser delas upp per etapp – se [armeringsleverantör för entreprenörer](/armeringsleverantor). Leveranstid anges i offerten. Tjäle och snö påverkar när det går att gjuta – stäm av leveransdatum mot din gjutning.",
      },
      {
        heading: "Från villagrund till industri",
        text: "Privatpersoner beställer ofta [grundarmering](/produkter/grundarmering) till platta på mark eller garage. Entreprenörer och industri beställer [klippt och bockad armering](/produkter/klippt-och-bockad), [pelar- och balkkorgar](/produkter/pelar-och-balkkorgar) och [pålarmering](/produkter/palarmering) efter ritning. Allt märks per position så att montaget går fort även när säsongen är kort. Behöver du hjälp att lägga armeringen kan du fråga om [armeringsmontage](/tjanster/armeringsmontage).",
      },
      {
        heading: "Begär offert",
        text: "Skicka ritning, bockningslista eller mått tillsammans med leveransort. Har du bara konstruktionsritningen tar vi fram [armeringsspecifikationen](/tjanster/armeringsspecifikation). Ange leveransadress och önskat datum. Har du flera adresser kan de samlas i samma förfrågan. Offerten visar frakten norrut som egen post – [begär offert med leveransort](/offert).",
      },
    ],
    faqs: [
      { q: "Levererar ni armering till Norrland?", a: "Ja, vi levererar till hela Norrland – bland annat Sundsvall, Östersund, Umeå, Skellefteå, Luleå och Kiruna." },
      { q: "Vad kostar frakten till Norrland?", a: "Frakten räknas efter mängd och leveransort, utan fast fraktavgift, och anges i offerten." },
      { q: "Hur lång är leveranstiden norrut?", a: "Det beror på mängd, bearbetning och ort. Leveranstiden anges i offerten." },
    ],
  },
];

export const landings: Landing[] = [...baseLandings, ...b2bLandings];

export const getLanding = (slug: string) => landings.find((l) => l.slug === slug);
