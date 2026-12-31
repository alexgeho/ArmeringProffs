/**
 * Våg 1, 20.12.2026 – fem nya guider efter sökvolym (Google Ads via DataForSEO, SE, 20.12.2026):
 * armera lecablock (90) + armering lecablock (90) + murverksarmering (70),
 * armering flytspackel (320) + armeringsnät flytspackel (320),
 * kapa armeringsjärn (90) + klippa armeringsjärn (40) + armeringssax/armeringsklippare (30/30),
 * svetsa armeringsjärn (70) + svetsa armeringsnät (70),
 * armeringsnät rostigt (40) + armeringsjärn rost (30) + rostigt armeringsjärn (20) + armeringskorrosion (20).
 * Inga priser. Bilder: hero = Recraft (public/images/foto/<slug>.webp), övriga = befintliga foton.
 */
import type { Post } from "@/config/blog";

export const batch20261220: Post[] = [
  {
    slug: "armera-lecablock",
    title: "Armera lecablock – armering i fogar, kanaler och ringbalk",
    metaTitle: "Armera lecablock – murverksarmering och kamstål",
    metaDescription:
      "Armera lecablock: murverksarmering i liggfogarna, kamstål i fyllda kanaler, ringbalk och överliggare, startjärn från grunden och vanliga fel.",
    excerpt:
      "En mur av lecablock armeras på två sätt: tunn murverksarmering i liggfogarna och kamstål i kanaler, ringbalkar och överliggare som fylls med betong. Så hänger delarna ihop.",
    date: "2026-12-20",
    readingMinutes: 7,
    target: { href: "/produkter/klippt-och-bockad", label: "Begär offert på kapat och bockat kamstål" },
    category: "armering-till",
    related: ["armera-stodmur", "armering-kallarvagg", "armering-till-murfundament"],
    keywords: [
      "armera lecablock",
      "armering lecablock",
      "lecablock armering",
      "murverksarmering",
      "armera blockmur",
      "armering lättklinkerblock",
    ],
    answer: [
      { type: "p", text: "Lecablock (block av lättklinkerbetong) armeras med murverksarmering i liggfogarna och, där konstruktören kräver det, med kamstål i kanaler, U-block och ringbalkar som fylls med betong. Murverksarmeringen tar sprickor och horisontell last, kamstålet binder ihop muren med grunden och bär över öppningar. Var och hur mycket står på ritningen – den följer Eurokod 6 för murverk." },
    ],
    content: [
      { type: "p", text: "Lecablock används till källarväggar, garage, stödmurar och hela hus. Blocken bär stora tryck men tål drag och böjning dåligt – precis som betong. Därför behöver en blockmur armering på de ställen där den böjs, där den riskerar att spricka och där den ska förankras i grunden." },
      { type: "p", text: "Den här guiden förklarar de två typerna av armering i en blockmur, var de används och hur kamstålet beställs. Den ersätter inte konstruktörens beräkning och blocktillverkarens anvisningar – men den gör det lättare att läsa ritningen och att få rätt delar levererade." },

      { type: "h2", text: "Två typer av armering i en blockmur" },
      { type: "table",
        caption: "Översikt. Ritningen och blocktillverkarens anvisningar avgör typ, mängd och placering.",
        head: ["Typ", "Var den ligger", "Vad den gör"],
        rows: [
          ["Murverksarmering", "I liggfogarna, ofta i vart eller vartannat skift", "Begränsar sprickor, tar horisontell last och fördelar laster över öppningar"],
          ["Kamstål i kanaler", "Vertikalt i block med hål eller i ursparingar som fylls med betong", "Tar böjning, t.ex. från jordtryck mot en källarvägg"],
          ["Kamstål i U-block", "Horisontellt i ringbalk och överliggare", "Bär över fönster och dörrar, binder ihop murens krön"],
          ["Startjärn", "Ingjutna i grunden, sticker upp i murens första skift", "Förankrar muren i grundsulan eller plattan"],
        ],
      },

      { type: "h2", text: "Murverksarmering i liggfogarna" },
      { type: "p", text: "Murverksarmering är en prefabricerad armering av två tunna längsgående trådar som hålls ihop av tvärtrådar, ungefär som en stege eller ett fackverk. Den läggs i bruket i liggfogen mellan två skift och följer muren i hela dess längd. Produkterna följer standarden SS-EN 845-3 och väljs efter fogens bredd och miljö: i fuktig miljö och utomhus används rostfri eller korrosionsskyddad murverksarmering." },
      { type: "ul", items: [
        "Lägg armeringen mitt i fogen med bruk runt om – den får inte ligga direkt på blocket.",
        "Skarva med den överlapp som tillverkaren anger och för armeringen runt hörn med färdiga hörnstycken eller böjda ändar.",
        "Avbryt den inte vid öppningar utan låt den fortsätta förbi enligt ritningen.",
        "Över och under fönster läggs ofta extra murverksarmering för att fördela lasten och minska sprickor i hörnen.",
        "Murverksarmeringen är en systemprodukt som hör till blocken och köps hos blockleverantören eller bygghandeln. Kamstålet i grund, kanaler, ringbalk och överliggare går däremot att få kapat och bockat efter ritningen.",
      ] },

      { type: "h2", text: "Kamstål i kanaler och U-block" },
      { type: "p", text: "När muren ska ta jordtryck, som en källarvägg eller en stödmur, räcker inte fogarmeringen. Då armeras muren vertikalt med kamstål som står i blockens kanaler eller i ursparingar, och kanalerna fylls med betong. Järnen ligger på den sida av muren där den dras. I en källarvägg som hålls av bjälklaget dras normalt insidan; i en fristående stödmur jordsidan." },
      { type: "p", text: "Horisontellt används U-block, block formade som en ränna. I rännan läggs längsgående kamstål och ofta byglar, och sedan fylls den med betong. Så görs ringbalkar på murens krön och överliggare över öppningar. Dimension, antal järn och upplagslängd på varje sida om öppningen räknas fram av konstruktören." },
      { type: "photo", src: "/images/foto/armeringsstal.webp", alt: "Armeringsjärn av kamstål i närbild", caption: "Kamstål – samma järn används i kanaler, ringbalkar och överliggare." },

      { type: "h2", text: "Startjärn – så förankras muren i grunden" },
      { type: "p", text: "Den vertikala armeringen i muren måste få fäste i grunden. Därför gjuts startjärn in i grundsulan eller plattan på samma centrumavstånd som murens armerade kanaler. Startjärnen bockas ofta som ett L med den korta skänkeln i sulan och den långa uppåt, så att de skarvas med murens järn med föreskriven skarvlängd." },
      { type: "p", text: "Det vanligaste felet är att startjärnen hamnar fel i sidled och inte passar blockens kanaler. Mät ut kanalernas läge från första skiftet innan grunden gjuts och använd en mall av en bräda med borrade hål. Skarvlängder och förankring förklaras i [skarvlängd för armering](/blogg/skarvlangd-armering) och [förankringslängd](/blogg/forankringslangd-armering)." },
      { type: "photo", src: "/images/foto/armera-lecablock-1.webp", alt: "Mur av lecablock murad på gjuten grund intill ett hus under uppförande", caption: "Lecablock murade på gjuten grund – armeringen läggs i liggfogarna och i U-block enligt ritningen." },

      { type: "h2", text: "Arbetsgång – så armerar du en lecamur" },
      { type: "ol", items: [
        "Läs ritningen: var murverksarmering ska ligga, vilka kanaler som armeras, dimension och centrumavstånd på kamstålet, ringbalk och överliggare.",
        "Gjut grunden med startjärn på rätt läge och med rätt täckskikt mot mark och form.",
        "Mura första skiftet i bruk, kontrollera att startjärnen hamnar i kanalerna och lägg murverksarmering enligt ritningen.",
        "Mura vidare skift för skift och lägg fogarmeringen där den ska ligga.",
        "Sätt de vertikala järnen i kanalerna och skarva dem med startjärnen.",
        "Fyll kanalerna med betong i etapper enligt blocktillverkarens anvisning, så att blocken inte trycks isär.",
        "Lägg U-block för ringbalk och överliggare, montera kamstål och byglar på distanser och fyll med betong.",
      ] },
      { type: "p", text: "Ska muren stå mot jord behöver den också fuktskydd och dränering på utsidan. Hur en gjuten vägg mot jord armeras jämförs i [armering till källarvägg](/blogg/armering-kallarvagg), och en fristående mur i trädgården beskrivs i [armera stödmur](/blogg/armera-stodmur)." },

      { type: "h2", text: "Vanliga fel" },
      { type: "ul", items: [
        "Murverksarmeringen ligger torrt på blocket i stället för inbäddad i bruk.",
        "Startjärn som inte passar kanalerna – de bockas då i sidled och förlorar sin verkan.",
        "Kanaler som fylls utan att betongen packas, så att det blir hålrum runt järnen.",
        "För kort upplag för överliggaren, så att lasten inte förs ner i muren bredvid öppningen.",
        "Vanlig murverksarmering i fuktig miljö där ritningen kräver rostfri.",
      ] },

      { type: "h2", text: "Beställ kamstålet färdigt efter ritningen" },
      { type: "p", text: "Startjärn, vertikala järn, byglar till ringbalken och raka järn till överliggarna går att få [kapade och bockade](/produkter/klippt-och-bockad), märkta per position så att varje del hamnar rätt. Har du ingen bockningslista räcker konstruktörens ritning – vi tar fram [armeringsspecifikationen](/tjanster/armeringsspecifikation) från den. Grundsulan under muren beskrivs i [armering till murfundament](/blogg/armering-till-murfundament). Vi levererar i hela Sverige med frakt efter mängd och ort. [Skicka ritningen och få offert](/offert)." },
    ],
    faqs: [
      { q: "Måste man armera lecablock?", a: "Det beror på muren. En lätt, låg mur kan klara sig med murverksarmering i fogarna, medan källarväggar, stödmurar och väggar med stora öppningar nästan alltid kräver armering efter konstruktörens beräkning." },
      { q: "Vad är murverksarmering?", a: "En prefabricerad armering av tunna trådar i form av en stege eller ett fackverk som läggs i liggfogarna. Den begränsar sprickor och hjälper muren att ta horisontell last." },
      { q: "Hur ofta läggs murverksarmering?", a: "Det står på ritningen eller i blocktillverkarens anvisning. Vanligt är i vart eller vartannat skift, och extra över och under öppningar." },
      { q: "Vilket kamstål används i lecablock?", a: "Kamstål B500B i den dimension och det centrumavstånd som ritningen anger. Järnen står i kanaler eller ligger i U-block som fylls med betong." },
      { q: "Behöver muren startjärn från grunden?", a: "Ja, om muren är vertikalt armerad. Startjärnen gjuts in i grunden och skarvas med murens järn så att muren förankras." },
      { q: "Kan jag beställa armeringen till en blockmur färdigbockad?", a: "Ja, kamstålet: startjärn, vertikala järn, byglar och järn till ringbalk och överliggare. Skicka ritningen så får du offert." },
    ],
  },

  {
    slug: "armering-flytspackel",
    title: "Armering i flytspackel – nät, fiber eller armerad pågjutning?",
    metaTitle: "Armering i flytspackel – armeringsnät eller fiber?",
    metaDescription:
      "Armering flytspackel: när behövs armering i flytspackel, vilket armeringsnät passar, golvvärme, skikttjocklek och när golvet blir en armerad pågjutning?",
    excerpt:
      "Armering i flytspackel behövs ofta över ett träbjälklag eller ingjuten golvvärme. Men nätet i spacklet är inte samma sak som armeringsnät till betong. Så väljer du rätt.",
    date: "2026-12-20",
    updated: "2026-12-31",
    readingMinutes: 7,
    target: { href: "/produkter/armeringsnat", label: "Armeringsnät till betonggolv och pågjutning" },
    category: "armering-till",
    related: ["armering-till-betonggolv", "armering-platta-golvvarme", "fiberarmering-eller-armeringsnat"],
    keywords: [
      "armering flytspackel",
      "armeringsnät flytspackel",
      "armeringsnät till flytspackel",
      "flytspackel armering",
      "armeringsnät för flytspackel",
      "nät i flytspackel",
    ],
    answer: [
      { type: "p", text: "Flytspackel armeras med ett tunt nät när underlaget rör sig, till exempel ett träbjälklag, och ofta när golvvärmeslingor gjuts in. Nätet ingår i spackeltillverkarens system och bestämmer tillsammans med skikttjockleken om golvet håller. Blir skiktet tjockt och golvet ska bära som en betongplatta är det i stället en pågjutning av betong – då används armeringsnät av kamstål enligt ritning." },
    ],
    content: [
      { type: "p", text: "Flytspackel är ett självutjämnande bruk som läggs i tunna skikt för att få ett plant golv. Det används ovanpå betong, på träbjälklag i äldre hus och runt golvvärmeslingor. Själva spacklet är sprött i tunna skikt. Om underlaget sviktar eller rör sig med fukt och temperatur spricker det – och sprickan syns sedan i klinkern eller parketten ovanpå." },
      { type: "p", text: "Armering i flytspackel handlar därför främst om att hålla ihop ett tunt skikt på ett rörligt underlag. Det är en annan uppgift än armering i ett betonggolv, som ska bära last och ta krympning i en tjock platta. Den skillnaden avgör vilket nät du ska ha." },

      { type: "h2", text: "När behöver flytspackel armeras?" },
      { type: "ul", items: [
        "På träbjälklag och golvspånskivor – underlaget sviktar och rör sig med fukt.",
        "När golvvärmeslingor eller elslingor gjuts in och skiktet blir tjockare och varmare.",
        "På underlag med sprickor eller skarvar som kan röra sig, t.ex. gamla golv av olika material.",
        "När spackeltillverkarens system kräver nät för den skikttjocklek du ska lägga.",
      ] },
      { type: "p", text: "På ett stabilt, sprickfritt betongunderlag behövs normalt ingen armering i ett tunt avjämningsskikt. Där räcker primer och rätt skikttjocklek. Avgörande är alltid tillverkarens systembeskrivning: den anger underlag, primer, nät, minsta tjocklek och torktid som en helhet." },

      { type: "h2", text: "Vilket nät används i flytspackel?" },
      { type: "p", text: "Nätet i ett flytspackelsystem är tunt, oftast galvaniserat stål med små maskor eller ett glasfibernät (se [finmaskigt armeringsnät](/blogg/finmaskigt-armeringsnat)). Det skruvas eller häftas i underlaget så att det ligger plant och inte flyter upp när spacklet hälls ut. Tjockt armeringsnät av kamstål, som 5150 med 5 mm tråd och 150 mm ruta, passar inte i ett skikt på några få centimeter – det tar för stor plats och får inte tillräckligt med spackel runt sig." },
      { type: "table",
        caption: "Förenklad jämförelse. Tillverkarens systembeskrivning och golvets konstruktion avgör.",
        head: ["Golv", "Typisk armering", "Vem bestämmer"],
        rows: [
          ["Tunt flytspackel på stabil betong", "Ingen eller fiberarmerat spackel", "Spackeltillverkarens system"],
          ["Flytspackel på träbjälklag", "Tunt nät fäst i underlaget", "Spackeltillverkarens system"],
          ["Flytspackel med ingjuten golvvärme", "Nät eller fiber enligt systemet", "Spackel- och golvvärmetillverkaren"],
          ["Pågjutning av betong", "Armeringsnät av kamstål, t.ex. 5150 eller 6150", "Konstruktören"],
          ["Betongplatta på mark", "Armeringsnät och kamstål i kantbalk", "Konstruktören"],
        ],
      },
      { type: "photo", src: "/images/foto/armering-till-betonggolv.webp", alt: "Armeringsnät av kamstål utlagt inför gjutning av ett betonggolv", caption: "Armeringsnät av kamstål hör hemma i betonggolv och pågjutningar – inte i ett tunt flytspackelskikt." },

      { type: "h2", text: "Flytspackel och golvvärme" },
      { type: "p", text: "Golvvärmeslingor i flytspackel fästs på skivor, skenor eller på ett nät så att de ligger kvar på rätt avstånd när spacklet hälls. Skiktet ska täcka slingorna med den tjocklek som golvvärme- och spackeltillverkaren anger. Ett nät kan ha två uppgifter här: att hålla slingorna och att armera skiktet. Kontrollera att nätet du väljer är godkänt för båda." },
      { type: "p", text: "Ska golvvärmen ligga i en tjockare pågjutning eller i en ny platta på mark är det betong, inte flytspackel. Då fästs slingorna ofta på armeringsnätet, och plattans armering räknas fram av konstruktören. Det beskrivs i [armering i platta med golvvärme](/blogg/armering-platta-golvvarme)." },
      { type: "photo", src: "/images/foto/armeringsnat-platta-pa-mark.webp", alt: "Armeringsnät utlagt över en hel platta på mark inför gjutning", caption: "Armeringsnät utlagt över en hel platta på mark inför gjutning." },

      { type: "h2", text: "När blir det en armerad pågjutning?" },
      { type: "p", text: "Ju tjockare skiktet blir, desto mer liknar det ett betonggolv. En pågjutning av betong på ett befintligt bjälklag eller en gammal platta används när golvet ska höjas mer, bära mer eller få golvvärme i ett tjockare skikt. Pågjutningen armeras då med armeringsnät av kamstål på distanser, med överlapp i skarvarna och med den placering som konstruktören anger." },
      { type: "p", text: "Pågjutningen ökar också vikten på bjälklaget. På ett träbjälklag i ett äldre hus behöver bärförmågan kontrolleras innan du gjuter. Ett betonggolv med armeringsnät beskrivs steg för steg i [armering till betonggolv](/blogg/armering-till-betonggolv), och skillnaden mellan fibrer och nät i [fiberarmering eller armeringsnät](/blogg/fiberarmering-eller-armeringsnat)." },
      { type: "photo", src: "/images/foto/armeringsnat-6150.webp", alt: "Armeringsnät utlagt över isolering inför gjutning", caption: "Armeringsnät till en pågjutning eller platta kan kapas till golvets mått." },

      { type: "h2", text: "Vanliga fel med nät i flytspackel" },
      { type: "ul", items: [
        "Nätet ligger löst och flyter upp till ytan – fäst det i underlaget enligt anvisningen.",
        "Nätskarvar utan överlapp, så att sprickan börjar i skarven.",
        "För tunt skikt över nät och slingor – tjockleken räknas från överkant av det som gjuts in.",
        "Nät av fel material: tjockt armeringsnät i ett tunt skikt, eller ett nät som inte ingår i spackelsystemet.",
        "Rörligt underlag som inte förstärkts innan spacklet läggs – nätet kan inte ersätta ett styvt bjälklag.",
      ] },

      { type: "h2", text: "Armeringsnät till pågjutning och betonggolv" },
      { type: "p", text: "Nätet till själva flytspacklet köper du tillsammans med spacklet, så att hela systemet stämmer. Blir det en pågjutning eller ett nytt betonggolv levererar vi [armeringsnät](/produkter/armeringsnat) kapat till golvets mått, distanser och kamstål till kanter och förstärkningar i samma leverans. Skicka ritningen eller golvets mått, så får du offert. Frakten räknas efter mängd och ort i hela Sverige. [Begär offert](/offert)." },
    ],
    faqs: [
      { q: "Måste man ha armeringsnät i flytspackel?", a: "Inte alltid. På stabil betong behövs normalt ingen armering i ett tunt skikt. På träbjälklag och med ingjuten golvvärme kräver spackelsystemen oftast nät eller fiberarmerat spackel." },
      { q: "Vilket armeringsnät ska man ha till flytspackel?", a: "Det nät som ingår i spackeltillverkarens system – oftast ett tunt galvaniserat stålnät eller glasfibernät. Armeringsnät av kamstål som 5150 är för grovt för ett tunt skikt." },
      { q: "Kan man använda armeringsnät 5150 i flytspackel?", a: "Det är avsett för betong. Med 5 mm tråd kräver det ett tjockt skikt med betong runt om. I ett tunt flytspackel används i stället systemets tunna nät." },
      { q: "Hur fäster man nätet?", a: "Nätet skruvas, häftas eller klamras i underlaget så att det ligger plant och inte flyter upp när spacklet hälls ut. Skarvarna överlappas enligt anvisningen." },
      { q: "Behövs nät när man har golvvärme i flytspacklet?", a: "Ofta. Nätet kan både hålla slingorna på plats och armera skiktet. Golvvärme- och spackeltillverkarens anvisningar avgör." },
      { q: "När ska man gjuta betong i stället för flytspackel?", a: "När golvet ska höjas mycket, bära mer eller få golvvärme i ett tjockt skikt. Då blir det en pågjutning av betong med armeringsnät, och bjälklagets bärförmåga behöver kontrolleras." },
    ],
  },

  {
    slug: "kapa-armeringsjarn",
    title: "Kapa armeringsjärn – vinkelslip, armeringssax eller kapat på mått",
    metaTitle: "Kapa armeringsjärn – vinkelslip, sax eller klipp",
    metaDescription:
      "Kapa armeringsjärn och armeringsnät: vinkelslip, armeringssax eller elektrisk armeringsklipp, mått och spill, säkerhet och när du ska beställa kapat.",
    excerpt:
      "Kamstål kapas med vinkelslip, armeringssax eller elektrisk klipp. Vilket verktyg som passar beror på dimension och antal – och ibland lönar det sig att inte kapa alls.",
    date: "2026-12-20",
    readingMinutes: 7,
    target: { href: "/produkter/klippt-och-bockad", label: "Begär offert på armering kapad på mått" },
    category: "guider",
    related: ["bocka-armeringsjarn", "prefab-eller-bocka-sjalv", "bockningslista-sa-gor-du"],
    keywords: [
      "kapa armeringsjärn",
      "klippa armeringsjärn",
      "armeringssax",
      "armeringsklippare",
      "klippa armeringsnät",
      "kapa armeringsnät",
      "vinkelslip armeringsjärn",
    ],
    answer: [
      { type: "p", text: "Armeringsjärn kapas med vinkelslip och kapskiva för stål, med armeringssax för klena dimensioner eller med en elektrisk armeringsklipp när det är många järn. Mät längderna från bockningslistan, kapa med skyddsglasögon, hörselskydd och handskar, och skydda utstickande ändar. Är det många järn är det ofta enklare att beställa dem kapade på mått." },
    ],
    content: [
      { type: "p", text: "Armeringsjärn levereras som raka stänger, oftast 6 eller 12 meter. Nästan alla gjutningar kräver kortare bitar: kantjärn som går jämnt ut i plattan, startjärn, byglar och skarvjärn. Kapningen ser enkel ut, men den avgör både spillet och om järnen passar när de ska monteras." },
      { type: "p", text: "Här jämförs verktygen, hur du räknar längder och minskar spillet, och vad som gäller för säkerheten. Ska järnen även bockas finns nästa steg i [bocka armeringsjärn](/blogg/bocka-armeringsjarn)." },

      { type: "h2", text: "Verktyg för att kapa armeringsjärn" },
      { type: "table",
        caption: "Vilken dimension ett verktyg klarar står i tillverkarens anvisning.",
        head: ["Verktyg", "Passar för", "Att tänka på"],
        rows: [
          ["Vinkelslip med kapskiva", "Alla dimensioner, enstaka kap", "Gnistor och buller, skivan ska vara för stål och skyddskåpan på"],
          ["Armeringssax / bultsax", "Klena dimensioner och nät", "Långa skänklar ger kraft, kräver fast underlag"],
          ["Elektrisk armeringsklipp", "Många kap i samma dimension", "Rakt snitt utan gnistor, väg upp mot kostnaden för maskinen"],
          ["Kapmaskin eller bandsåg för metall", "Serier i verkstad", "Exakta längder, järnet ska spännas fast"],
        ],
      },
      { type: "p", text: "Vinkelslipen är det verktyg de flesta redan har. Den klarar alla dimensioner men ger gnistor och värmer järnets ände. Armeringssaxen är tyst och snabb på klena järn och armeringsnät, men kräver kraft och blir tung på grövre dimensioner. En elektrisk armeringsklipp – ofta hydraulisk – klipper rakt och utan gnistor och lönar sig när det är många kap." },
      { type: "photo", src: "/images/foto/armeringsjarn-8-mm.webp", alt: "Bunt med kapade raka armeringsjärn på en träregel, ändarna synliga", caption: "Kapade raka järn i bunt – ändarna ska vara raka och rena." },

      { type: "h2", text: "Mät rätt – längder, skarvar och spill" },
      { type: "p", text: "Längderna kommer från ritningen eller bockningslistan. För raka järn är det enkelt: längd minus täckskikt i båda ändar. För järn som ska bockas räknas den utvecklade längden, alltså summan av skänklarna med avdrag för bockarna. Det beskrivs i [bockningslista – så gör du](/blogg/bockningslista-sa-gor-du)." },
      { type: "ul", items: [
        "Lägg ut alla längder du behöver av samma dimension och se hur de går ut i 6 eller 12 meter innan du börjar kapa.",
        "Kapa de längsta bitarna först och använd resterna till korta startjärn och skarvjärn.",
        "Räkna med skarvlängden där järnen överlappar – se [skarvlängd för armering](/blogg/skarvlangd-armering).",
        "Märk bitarna med position direkt, annars blandas likadana längder ihop på bygget.",
      ] },

      { type: "h2", text: "Kapa armeringsnät" },
      { type: "p", text: "Armeringsnät kapas för att gå jämnt ut i plattan, runt hörn och vid öppningar. Klipp trådarna med armeringssax eller bultsax så nära korsningen som möjligt, så att inga långa spetsar sticker ut. Vinkelslip fungerar också men är långsammare på ett helt ark med många trådar." },
      { type: "p", text: "Planera kapningen så att skarvarna får full överlapp och att kapade bitar kommer till nytta runt öppningar och i hörn. Hur näten skarvas och hur mycket som går åt i överlapp står i [armeringsnät – storlekar och mått](/blogg/armeringsnat-storlekar-och-matt). Nät kan även beställas kapade till plattans mått." },
      { type: "photo", src: "/images/foto/armeringsnat.webp", alt: "Armeringsnät i ark utlagda på ett bygge", caption: "Planera kapningen av näten så att skarvarna får full överlapp." },

      { type: "h2", text: "Säkerhet när du kapar" },
      { type: "ul", items: [
        "Skyddsglasögon eller visir, hörselskydd och handskar – vid vinkelslip även kläder som tål gnistor.",
        "Kontrollera att skivan är avsedd för stål och klarar maskinens varvtal, och att skyddskåpan sitter på.",
        "Spänn fast eller stöd järnet på båda sidor om snittet, så att skivan inte nyps fast.",
        "Rikta gnistorna bort från dig själv, andra personer och brännbart material.",
        "Skydda utstickande järnändar på bygget med skyddshattar så att ingen skadar sig på dem.",
      ] },

      { type: "h2", text: "Kapa själv eller beställa kapat på mått?" },
      { type: "p", text: "Några enstaka järn kapar du snabbast själv. När listan innehåller tiotals positioner, flera dimensioner och bockade former blir det annorlunda: kapningen tar dagar, spillet växer och måtten varierar. Då är det ofta enklare att få järnen färdiga. Jämförelsen finns i [prefab eller bocka själv](/blogg/prefab-eller-bocka-sjalv)." },
      { type: "p", text: "Vi kapar och bockar armering efter din ritning eller bockningslista. Varje bunt märks med position och levereras samlad, tillsammans med nät och byglar. Läs mer om [klippt och bockad armering](/produkter/klippt-och-bockad) eller [skicka listan och få offert](/offert)." },
      { type: "photo", src: "/images/foto/armeringsjarn-12m-lager.webp", alt: "Raka armeringsjärn liggande i långa längder på lager", caption: "Raka stänger i 6 eller 12 meter – varje kap på bygget kostar tid och ger spill." },
    ],
    faqs: [
      { q: "Vad är bästa sättet att kapa armeringsjärn?", a: "För enstaka kap: vinkelslip med kapskiva för stål. För klena järn och nät: armeringssax eller bultsax. För många kap i samma dimension: en elektrisk armeringsklipp." },
      { q: "Kan man kapa armeringsjärn med bultsax?", a: "Ja, klena dimensioner och armeringsnät. På grövre järn blir det tungt, och vilken dimension saxen klarar står i tillverkarens anvisning." },
      { q: "Försämras järnet när man kapar med vinkelslip?", a: "Bara änden värms upp. Snittet påverkar inte järnet i övrigt, men vänta tills änden svalnat innan du tar i den." },
      { q: "Hur minskar jag spillet?", a: "Lägg ut alla längder per dimension och se hur de går ut i 6 eller 12 meter, kapa de längsta först och använd resterna till korta järn." },
      { q: "Hur kapar man armeringsnät?", a: "Klipp trådarna med armeringssax eller bultsax nära korsningen. Planera kapningen så att skarvarna får full överlapp." },
      { q: "Kan jag beställa armeringsjärnen kapade på mått?", a: "Ja. Skicka ritningen eller bockningslistan så får du offert på kapad och bockad armering, märkt per position." },
    ],
  },

  {
    slug: "svetsa-armering",
    title: "Svetsa armering – får man svetsa armeringsjärn och armeringsnät?",
    metaTitle: "Svetsa armeringsjärn – när det är tillåtet",
    metaDescription:
      "Svetsa armeringsjärn och armeringsnät: när svetsning är tillåten, SS-EN ISO 17660, svetsade nät och korgar, risker med heftsvets och när najning räcker.",
    excerpt:
      "B500B går att svetsa, men i en bärande konstruktion är svetsning ett beslut för konstruktören. Här är skillnaden mellan svetsade nät från fabrik, svets på bygget och najning.",
    date: "2026-12-20",
    readingMinutes: 7,
    target: { href: "/produkter/svetsad-armering", label: "Svetsad armering och specialnät efter mått" },
    category: "guider",
    related: ["naja-armering", "b500b-k500c-t", "armeringskorgar-palarmering"],
    keywords: [
      "svetsa armeringsjärn",
      "svetsa armeringsnät",
      "svetsa armering",
      "svetsad armering",
      "svetsbart armeringsstål",
      "heftsvets armering",
    ],
    answer: [
      { type: "p", text: "Armeringsstål B500B är svetsbart, men i en bärande konstruktion får armeringen bara svetsas om konstruktören har föreskrivit det. Svetsningen görs då enligt SS-EN ISO 17660 av svetsare som är kvalificerade för armering. På bygget najas armeringen normalt. Svetsade nät och korgar tillverkas i fabrik under kontrollerade former." },
    ],
    content: [
      { type: "p", text: "Svets verkar vara ett snabbt sätt att hålla ihop armering: en punkt i varje korsning och korgen står stadigt. Men en svets förändrar stålet runt fogen. Fel utförd kan den göra järnet sprödare och minska förmågan att töja sig innan det går av – den egenskap som gör att armerad betong varnar innan den brister." },
      { type: "p", text: "Därför skiljer man på armering som svetsas i fabrik efter en provad metod, svets på bygget som konstruktören har föreskrivit och najning, som är standard för att hålla ihop armeringen. Den här guiden går igenom alla tre." },

      { type: "h2", text: "Vilket armeringsstål går att svetsa?" },
      { type: "p", text: "Det vanliga armeringsstålet i Sverige, kamstål B500B, är ett svetsbart stål. Det betyder att stålets sammansättning tillåter svetsning med rätt metod. Det betyder inte att varje järn får svetsas var som helst. Skillnaderna mellan stålsorterna förklaras i [B500B, K500C-T och andra stålsorter](/blogg/b500b-k500c-t)." },
      { type: "p", text: "Standarden för svetsning av armeringsstål är SS-EN ISO 17660. Del 1 gäller lastbärande svetsförband, del 2 förband som bara håller armeringen på plats. Standarden ställer krav på svetsmetod, provning, svetsarens kvalifikation och på var svetsen får placeras, bland annat i förhållande till bockade delar." },
      { type: "photo", src: "/images/foto/prefab-armering.webp", alt: "Svetsade armeringsnät i fabrik med jämn maskvidd", caption: "Armeringsnät svetsas i fabrik med en provad metod i varje korsning." },

      { type: "h2", text: "Svetsat i fabrik: nät och korgar" },
      { type: "p", text: "Armeringsnät är svetsade i varje korsning. Svetsningen görs i maskin med samma inställning för hela arket, och nätets egenskaper är provade som en produkt. Samma sak gäller svetsade armeringskorgar: de tillverkas efter ritning, och om korgen får svetsas framgår av ritningen eller konstruktörens besked." },
      { type: "p", text: "En svetsad korg är styvare än en najad och klarar lyft och transport bättre. En najad korg kan behöva extra stag eller fler lyftpunkter. Mer om korgarna finns i [armeringskorgar och pålarmering](/blogg/armeringskorgar-palarmering), och specialnät med annan maskvidd eller tråd under [svetsad armering](/produkter/svetsad-armering)." },
      { type: "photo", src: "/images/foto/armeringsnat-storlekar-och-matt.webp", alt: "Staplade armeringsnät i närbild", caption: "Armeringsnät staplade på lager." },

      { type: "h2", text: "Svetsa armering på bygget" },
      { type: "ul", items: [
        "Kontrollera ritningen: står det inget om svetsning ska armeringen najas.",
        "Svetsar konstruktören in skarvar eller förankringar ska svetsmetod och svetsare uppfylla SS-EN ISO 17660.",
        "Heftsvets för att hålla korsningar på plats är också en svets – den kräver samma tillstånd.",
        "Svetsa inte i eller nära bockade delar av järnet om ritningen inte uttryckligen tillåter det.",
        "Galvaniserad armering ger giftig zinkrök vid svetsning – kräver punktutsug och andningsskydd.",
      ] },
      { type: "p", text: "Svets på armering i en bärande konstruktion är alltså inget man improviserar för att spara tid. Har du fått frågan om korgarna kan svetsas ihop på plats: fråga konstruktören och få svaret skriftligt innan arbetet börjar." },

      { type: "h2", text: "Najning – standard för att hålla ihop armeringen" },
      { type: "p", text: "Najtråd binder järnen i korsningar och skarvar så att armeringen ligger kvar när betongen hälls och vibreras. Najningen bär ingen last – det gör skarvlängden och betongen runt järnen. Därför påverkar najningen inte stålets egenskaper, och den behöver inget särskilt tillstånd. Teknik, verktyg och hur tätt man najar står i [naja armering](/blogg/naja-armering)." },

      { type: "h2", text: "Svetsa armeringsnät utanför betongen" },
      { type: "p", text: "Armeringsnät används också i trädgården till spaljéer, insynsskydd och odlingsbågar. Där bär nätet ingen konstruktion och kan svetsas med vanlig MIG/MAG- eller elektrodsvets för att foga ihop ark eller fästa beslag. Slipa bort rost och glödskal vid fogen först. Idéer och mått finns i [armeringsnät i trädgården](/blogg/armeringsnat-i-tradgarden)." },
      { type: "photo", src: "/images/foto/armeringsnat-i-tradgarden-2-v2.webp", alt: "Klätterskärm av armeringsnät på trästolpar vid en uteplats", caption: "Nät utanför betongen bär ingen konstruktion – här går det bra att svetsa ihop ark och beslag." },

      { type: "h2", text: "Beställ svetsat eller najat efter ritningen" },
      { type: "p", text: "Vi levererar [armeringskorgar](/produkter/armeringskorgar) svetsade eller najade enligt ritning, [specialnät efter mått](/produkter/svetsad-armering) och [klippt och bockad armering](/produkter/klippt-och-bockad). Skriv i förfrågan om ritningen tillåter svetsning och hur delarna ska lyftas. Frakten räknas efter mängd och ort i hela Sverige. [Skicka ritningen och få offert](/offert)." },
    ],
    faqs: [
      { q: "Får man svetsa armeringsjärn?", a: "B500B är svetsbart, men i en bärande konstruktion bara om konstruktören föreskrivit det. Svetsningen görs då enligt SS-EN ISO 17660 av kvalificerade svetsare." },
      { q: "Kan man heftsvetsa armering i stället för att naja?", a: "Bara om ritningen tillåter det. En heftsvets är också en svets som påverkar stålet, och den kräver samma tillstånd som andra svetsförband." },
      { q: "Varför najar man armering i stället för att svetsa?", a: "Najning håller järnen på plats utan att påverka stålet. Svets ändrar stålet runt fogen och kan göra det sprödare om den utförs fel." },
      { q: "Är armeringsnät svetsade?", a: "Ja. Näten svetsas i fabrik i varje korsning med en provad metod, och nätets egenskaper gäller produkten som helhet." },
      { q: "Kan man svetsa ihop armeringsnät i trädgården?", a: "Ja. Där bär nätet ingen konstruktion och kan svetsas med vanlig MIG/MAG- eller elektrodsvets. Slipa bort rost vid fogen först." },
      { q: "Kan jag beställa svetsade armeringskorgar?", a: "Ja, om ritningen tillåter svetsning. Annars levereras korgarna najade. Skicka ritningen så får du offert." },
    ],
  },

  {
    slug: "rostigt-armeringsjarn",
    title: "Rostigt armeringsjärn – går det att gjuta in?",
    metaTitle: "Rostigt armeringsjärn – ytrost, lös rost och korrosion",
    metaDescription:
      "Rostigt armeringsjärn eller armeringsnät rostigt? Så bedömer du ytrost, vad som ska bort före gjutning och varför armering rostar i betong.",
    excerpt:
      "Nästan all armering får ytrost på bygget – och det är normalt. Lös rost, flagor och avfrätt stål är en annan sak. Så skiljer du dem åt, och därför rostar armering i gammal betong.",
    date: "2026-12-20",
    readingMinutes: 7,
    target: { href: "/produkter/armeringsjarn", label: "Armeringsjärn levererat när du ska montera" },
    category: "guider",
    related: ["lagring-hantering-armering", "tackskikt-exponeringsklass", "rostfri-armering"],
    keywords: [
      "rostigt armeringsjärn",
      "armeringsjärn rost",
      "armeringsnät rostigt",
      "rostig armering",
      "armeringskorrosion",
      "ytrost armering",
    ],
    answer: [
      { type: "p", text: "Ett armeringsjärn eller armeringsnät med jämn, fast ytrost går att gjuta in – rosten påverkar inte vidhäftningen till betongen. Lös rost som flagnar, glödskal som lossnar, lera, olja och is ska bort före gjutning. Har rosten frätt så att järnet blivit tunnare ska det bedömas av konstruktören eller bytas." },
    ],
    content: [
      { type: "p", text: "Armering är obehandlat kolstål. Så fort det ligger ute i regn och fukt får det en tunn brunorange yta. Många blir oroliga när leveransen kommer och järnen redan har bytt färg – men ytrosten är inget fel. Problemet uppstår först när rosten blir så kraftig att den lossnar eller äter av stålet." },
      { type: "p", text: "Den här guiden skiljer på rost på bygget, som du kan hantera, och korrosion i färdig betong, som är en skada. Lagring och hantering av armering beskrivs mer i detalj i [lagring och hantering av armering](/blogg/lagring-hantering-armering)." },

      { type: "h2", text: "Ytrost, lös rost eller avfrätt stål?" },
      { type: "table",
        caption: "Bedömning på bygget. Vid tvekan: fråga konstruktören innan du gjuter.",
        head: ["Tillstånd", "Hur det ser ut", "Vad du gör"],
        rows: [
          ["Ytrost (flygrost)", "Jämn, fast brunorange hinna, ribborna syns tydligt", "Gjut in som det är"],
          ["Lös rost", "Flagor eller pulver som lossnar när du stryker med handen", "Borsta bort med stålborste"],
          ["Löst glödskal", "Mörka flagor från valsningen som släpper", "Borsta bort"],
          ["Avfrätt stål", "Gropar, tunnare järn, ribbor som nästan försvunnit", "Bedöms av konstruktören, byts ofta"],
          ["Smuts, olja, is", "Lera, formolja, frost på järnen", "Tvätta, torka eller tina bort"],
        ],
      },
      { type: "p", text: "Testet är enkelt: stryk med handen eller en trasa längs järnet. Följer bara lite färg med är det ytrost. Lossnar flagor, eller ser du gropar i stålet, behöver järnet åtgärdas. Gäller det ett helt rostigt armeringsnät är bedömningen densamma: trådarna ska ha kvar sin tjocklek och svetspunkterna ska vara hela." },

      { type: "h2", text: "Varför rostar inte armeringen inne i betongen?" },
      { type: "p", text: "Porvattnet i betong är starkt basiskt. I den miljön bildas en tunn skyddande hinna på stålet som gör att det inte rostar, även om det hade lite ytrost när det gjöts in. Skyddet håller så länge betongen runt järnet är tät och basisk och täckskiktet är så tjockt som ritningen anger." },
      { type: "p", text: "Två saker kan bryta skyddet. Karbonatisering: koldioxid från luften tränger långsamt in och sänker betongens pH från ytan och inåt. Klorider: salt från havsvatten eller vägsalt tränger in och angriper stålet även i basisk betong. Därför kräver ritningen tjockare täckskikt och tätare betong i utsatta miljöer – se [täckskikt och exponeringsklass](/blogg/tackskikt-exponeringsklass)." },
      { type: "photo", src: "/images/foto/rostigt-armeringsjarn-1.webp", alt: "Rostfläckar längs kanten av en äldre balkongplatta i betong", caption: "Rostfläckar längs kanten av en äldre balkongplatta – ett tecken på att armering eller infästningar rostar och behöver undersökas." },

      { type: "h2", text: "Tecken på armeringskorrosion i gammal betong" },
      { type: "ul", items: [
        "Bruna rostfläckar som rinner ut från sprickor eller kanter.",
        "Sprickor som följer armeringens riktning.",
        "Betong som spjälkas av och blottar rostigt stål – rosten tar större plats än stålet och spränger loss täckskiktet.",
        "Ihåligt ljud när du knackar på betongytan nära kanter och hörn.",
      ] },
      { type: "p", text: "Korrosion i en bärande del, som en balkong, ett bjälklag eller en pelare, ska utredas av en konstruktör innan den lagas. Lagningen kräver att skadad betong tas bort, att stålet rensas eller kompletteras och att täckskiktet byggs upp igen. Behöver delar av armeringen ersättas kan ny armering tas fram efter konstruktörens ritning." },

      { type: "h2", text: "Förebygg rost på bygget" },
      { type: "ul", items: [
        "Beställ armeringen så att den kommer kort före montaget, inte veckor i förväg.",
        "Lägg buntarna på reglar över marken, aldrig direkt i lera eller vatten.",
        "Täck gärna med presenning vid lång lagring, men låt luften cirkulera.",
        "Måla eller olja inte armering som ska gjutas in – det försämrar vidhäftningen.",
        "Kontrollera armeringen dagen före gjutning och borsta bort lös rost och smuts.",
      ] },
      { type: "photo", src: "/images/foto/armeringsjarn-12m-lager.webp", alt: "Raka armeringsjärn i 12 meter på lager med lätt ytrost", caption: "Lätt ytrost på raka järn i lager – helt normalt och inget hinder för gjutning." },

      { type: "h2", text: "Rostfri armering – när rosten inte får komma" },
      { type: "p", text: "I konstruktioner med salt, som kajer, broar, parkeringsdäck och vissa balkonger, föreskriver konstruktören ibland rostfri armering i de mest utsatta delarna. Den kostar mer men tål klorider bättre. När den behövs och hur den kombineras med vanligt stål står i [rostfri armering](/blogg/rostfri-armering)." },

      { type: "h2", text: "Få armeringen levererad när du ska montera" },
      { type: "p", text: "Vi levererar [armeringsjärn](/produkter/armeringsjarn), nät och [kapad och bockad armering](/produkter/klippt-och-bockad) efter ritning till hela Sverige, märkt per position. Skriv önskat leveransdatum i förfrågan så planerar vi leveransen efter ditt montage. Frakten räknas efter mängd och ort. [Begär offert](/offert)." },
    ],
    faqs: [
      { q: "Kan man gjuta in rostigt armeringsjärn?", a: "Ja, om det bara är jämn, fast ytrost. Lös rost, flagnande glödskal och smuts ska borstas bort. Har stålet frätts tunnare ska det bedömas av konstruktören." },
      { q: "Är ytrost på armeringsnät farligt?", a: "Nej. Ytrost är normalt på obehandlat nät och påverkar inte vidhäftningen. Kontrollera att trådarna har kvar sin tjocklek och att svetspunkterna är hela." },
      { q: "Hur tar man bort rost från armering?", a: "Lös rost och flagor tas bort med stålborste. Fast ytrost behöver inte tas bort." },
      { q: "Varför rostar armering i betong?", a: "Normalt skyddas stålet av betongens basiska porvatten. Karbonatisering eller klorider från salt kan bryta skyddet, särskilt om täckskiktet är för tunt eller betongen spricker." },
      { q: "Hur ser armeringskorrosion ut?", a: "Rostfläckar som rinner ut ur sprickor, sprickor längs armeringen och betong som spjälkas av så att rostigt stål syns." },
      { q: "Ska man måla armeringsjärn mot rost?", a: "Inte armering som ska gjutas in – färg och olja försämrar vidhäftningen. Skydda i stället med kort lagringstid och lagring över mark." },
    ],
  },
];
