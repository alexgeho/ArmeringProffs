/**
 * SEO-våg 31.12.2026 – två nya guider efter sökvolym (Google Ads via DataForSEO, SE, 31.12.2026):
 * galvaniserat armeringsnät (110) + armeringsnät galvaniserat (70) + galvat armeringsnät (50),
 * finmaskigt armeringsnät (50) + armeringsnät 100x100 (90) + armeringsnät 50x50 (90).
 * Inga priser. Hero = Recraft (public/images/foto/<slug>.webp), övriga bilder = befintliga foton.
 * Vikter och areor är räknade ur tråddiametern (stål 7 850 kg/m³), samma metod som tabellerna för 5150–10150.
 */
import type { Post } from "@/config/blog";

export const batch20261231: Post[] = [
  {
    slug: "galvaniserat-armeringsnat",
    title: "Galvaniserat armeringsnät – när behövs det och när räcker svart?",
    metaTitle: "Galvaniserat armeringsnät – när behövs det?",
    metaDescription:
      "Galvaniserat armeringsnät: vad zinken skyddar mot, varför nät som gjuts in sällan behöver galvas, när rostfritt är rätt och hur galvat nät kapas.",
    excerpt:
      "Ovan jord gör zinken stor skillnad – ingjutet i betong oftast mindre än man tror. Så väljer du mellan svart, galvat och rostfritt nät, och så hanterar du galvat nät på bygget.",
    date: "2026-12-31",
    readingMinutes: 7,
    target: { href: "/produkter/armeringsnat", label: "Begär offert på armeringsnät" },
    category: "guider",
    related: ["rostfri-armering", "armeringsnat-i-tradgarden", "finmaskigt-armeringsnat"],
    keywords: [
      "galvaniserat armeringsnät",
      "armeringsnät galvaniserat",
      "galvat armeringsnät",
      "galvaniserad armering",
      "förzinkat armeringsnät",
      "varmförzinkat armeringsnät",
    ],
    answer: [
      { type: "p", text: "Galvaniserat armeringsnät är ett svetsat stålnät som har fått ett lager zink, oftast genom varmförzinkning. Zinken skyddar stålet där det står fritt i luft och väta – spaljéer, staket, djurhägn och nät i puts. Ett nät som gjuts in i betong behöver normalt ingen galvanisering: betongens basiska porvatten och ett tillräckligt täckskikt skyddar stålet. I miljöer med klorider från vägsalt eller havsvatten föreskriver konstruktören i stället ofta rostfri armering." },
    ],
    content: [
      { type: "p", text: "Galvat armeringsnät känns igen på den ljust silvergrå ytan. Det vanliga, obehandlade nätet kallas ofta svart nät – det är mörkt från valsningen och får snabbt en brun yta av lätt ytrost. Båda är svetsade nät med raka trådar i två riktningar. Skillnaden sitter i ytskyddet och avgör hur länge nätet håller där det inte är skyddat av betong." },
      { type: "p", text: "Den här guiden reder ut när galvaniseringen gör nytta, när den inte gör det och vad du ska välja i stället. Vill du jämföra med rostfritt stål finns en egen genomgång i [rostfri armering – när behövs den](/blogg/rostfri-armering)." },

      { type: "h2", text: "Vad gör zinken?" },
      { type: "p", text: "Zink skyddar stål på två sätt. Det fungerar som ett tätt skikt som håller fukt och syre borta från stålet, och om skiktet skadas i en liten repa offrar sig zinken i stället för stålet. Därför rostar ett galvaniserat nät mycket långsammare än ett svart nät utomhus – zinkskiktet nöts ner först, sedan börjar stålet rosta." },
      { type: "p", text: "Skyddet är alltså en sliten yta som förbrukas med tiden. Hur länge det räcker beror på skiktets tjocklek och miljön. Nära havet och vid saltade vägar går det fortare än i en skyddad trädgård i inlandet." },
      { type: "photo", src: "/images/foto/armeringsnat-i-tradgarden-2-v2.webp", alt: "Klätterskärm av armeringsnät på trästolpar vid en uteplats", caption: "Nät som står fritt i väder och vind – här gör ytskyddet skillnad. Obehandlat nät rostar till en brun yta." },

      { type: "h2", text: "Svart, galvaniserat eller rostfritt nät – jämförelse" },
      { type: "table",
        caption: "Förenklad jämförelse. I konstruktioner av betong avgör ritningen och exponeringsklassen vilket stål som ska användas.",
        head: ["Nät", "Ytskydd", "Ingjutet i betong", "Ovan jord", "Vanlig användning"],
        rows: [
          ["Svart (obehandlat)", "Inget – skyddas av betongen", "Standard i plattor, golv och väggar", "Rostar till en brun yta", "Platta på mark, garage, golv, pågjutning"],
          ["Galvaniserat", "Zinkskikt", "Bara om ritningen föreskriver det", "Håller länge utan synlig rost", "Staket, spaljé, djurhägn, putsnät"],
          ["Rostfritt", "Stålet självt är korrosionsbeständigt", "I kloridmiljö, ofta i ytterskiktet", "Rostar inte", "Broar, kajer, parkeringsdäck, balkonger"],
        ],
      },
      { type: "p", text: "För den stora mängden plattor och golv är svart nät det normala valet. Det är just den basiska miljön i betongen som gör att armeringen inte rostar, så länge täckskiktet är tätt och tillräckligt tjockt. Hur täckskiktet väljs efter miljön står i [täckskikt och exponeringsklass](/blogg/tackskikt-exponeringsklass)." },

      { type: "h2", text: "Behöver armeringsnät i betong vara galvaniserat?" },
      { type: "p", text: "Normalt inte. I en platta på mark, ett garagegolv eller en källarvägg skyddas stålet av betongen. Det som får armering att rosta är för litet täckskikt, sprickor och klorider – och mot klorider i hög halt hjälper galvanisering bara en tid. Där klorider från havsvatten eller vägsalt angriper konstruktionen, i exponeringsklass XD och XS, föreskriver konstruktören därför ofta rostfri armering eller större täckskikt." },
      { type: "p", text: "Galvaniserad armering används ändå i vissa betongelement, till exempel tunna fasadelement eller detaljer där täckskiktet blir litet. Då är det ett val som konstruktören gör och anger på ritningen, tillsammans med hur armeringen ska hanteras. Byt aldrig själv mellan svart, galvat och rostfritt nät i en bärande konstruktion." },
      { type: "photo", src: "/images/foto/rostfri-armering.webp", alt: "Rostfria armeringsjärn monterade i närbild", caption: "I kloridmiljö väljer konstruktören oftare rostfri armering än galvaniserad." },

      { type: "h2", text: "Där galvaniserat nät gör mest nytta" },
      { type: "ul", items: [
        "Spaljéer, klätterskärmar och odlingsbågar där nätet står fritt och man inte vill ha rostbrunt.",
        "Staket, grindar och djurhägn som ska hålla i många år utan underhåll.",
        "Putsnät på fasader och murar – ett tunt nät som bäddas in i putsen enligt putstillverkarens system.",
        "Nät i flytspackel – tunt nät som ingår i spackeltillverkarens system, se [armering i flytspackel](/blogg/armering-flytspackel).",
        "Gabioner, stenkorgar och skyddsgaller som står i väder och vind.",
      ] },
      { type: "p", text: "Många av de här näten har tunnare tråd och tätare ruta än armeringsnät till betong. Rutstorlekar som 50 × 50 och 100 × 100 mm går vi igenom i [finmaskigt armeringsnät](/blogg/finmaskigt-armeringsnat). Vill du använda vanligt svart armeringsnät i trädgården i stället – det blir rostbrunt men håller länge – se [armeringsnät i trädgården](/blogg/armeringsnat-i-tradgarden)." },
      { type: "photo", src: "/images/foto/armeringsnat-i-tradgarden.webp", alt: "Spaljé av armeringsnät med klätterväxter i en trädgård", caption: "Svart nät i trädgården rostar till en brun yta. Galvat nät behåller den ljusa färgen längre." },

      { type: "h2", text: "Kapa, bocka och svetsa galvat nät" },
      { type: "p", text: "Ett galvaniserat nät hanteras på bygget nästan som ett svart, men zinken ställer några egna krav. Det mesta handlar om att inte förstöra skyddet och att inte andas in zinkrök." },
      { type: "ul", items: [
        "Kapa med bultsax när det går. Snittytan blir oskyddad – bättra den med zinkfärg om nätet ska stå utomhus.",
        "Vinkelslip ger gnistor och bränner zinken runt snittet. Använd skyddsglasögon, hörselskydd och handskar.",
        "Bocka med mjuk radie. Snäva bockar kan spräcka zinkskiktet på utsidan av bocken.",
        "Svetsa inte galvat stål utan punktutsug eller andningsskydd – zinkrök är hälsofarlig. Svetsfogen behöver bättras efteråt.",
        "Lagra galvat och svart nät åtskilt och på trästöd, så att ytan inte skadas och vatten inte blir stående mellan arken.",
      ] },
      { type: "p", text: "När armering får svetsas över huvud taget – och varför najning är det normala – förklaras i [svetsa armering](/blogg/svetsa-armering). Vill du kapa svart nät eller järn själv finns verktygen i [kapa armeringsjärn](/blogg/kapa-armeringsjarn)." },
      { type: "photo", src: "/images/foto/kapa-armeringsjarn.webp", alt: "Kapade ändar av armeringsjärn i en bunt", caption: "Kapade ändar saknar ytskydd. På galvat stål bättras snittet med zinkfärg." },

      { type: "h2", text: "Vanliga misstag" },
      { type: "ul", items: [
        "Att köpa galvat nät till en vanlig platta på mark ”för säkerhets skull” – täckskiktet gör jobbet.",
        "Att tro att galvanisering ersätter täckskiktet. Ett nät som ligger på marken under plattan är fel placerat oavsett ytskydd.",
        "Att välja galvat där ritningen kräver rostfritt i kloridmiljö.",
        "Att svetsa galvat stål inomhus utan utsug.",
        "Att lämna kapade ändar obehandlade på ett nät som står utomhus.",
      ] },
      { type: "photo", src: "/images/foto/rostigt-armeringsjarn.webp", alt: "Bunt med armeringsjärn med ytrost på trästöd utomhus", caption: "Lätt ytrost på svart armering är normalt och påverkar inte vidhäftningen till betongen." },

      { type: "h2", text: "Armeringsnät till din platta – offert efter ritning" },
      { type: "p", text: "Vi levererar [armeringsnät](/produkter/armeringsnat) av vanligt armeringsstål – lagernät 5150–8150 och nät kapade till plattans mått – tillsammans med distanser och kantjärn. Föreskriver ritningen rostfritt tar vi fram [rostfri armering](/produkter/rostfri-armering) efter behov och samlevererar den med övrig armering. Står galvaniserad armering på ritningen: skicka den, så svarar vi vad vi kan offerera. [Skicka ritningen eller plattans mått och få offert](/offert)." },
    ],
    faqs: [
      { q: "Vad är galvaniserat armeringsnät?", a: "Ett svetsat stålnät med ett skyddande lager zink, oftast varmförzinkat. Zinken gör att nätet rostar mycket långsammare när det står fritt i luft och väta." },
      { q: "Behöver armeringsnät i en platta på mark vara galvaniserat?", a: "Normalt inte. Ingjutet i betong skyddas stålet av betongens basiska miljö och täckskiktet. Det viktiga är att nätet ligger på distanser med rätt täckskikt." },
      { q: "Är galvaniserat eller rostfritt bäst i saltmiljö?", a: "I konstruktioner som angrips av klorider från havsvatten eller vägsalt föreskriver konstruktören ofta rostfri armering. Galvanisering fördröjer korrosionen men skyddar bara tills zinken är förbrukad." },
      { q: "Rostar galvat armeringsnät?", a: "Till slut, men långsamt. Zinken nöts ner först och offrar sig vid repor. Kapade ändar och svetsfogar saknar skydd och bör bättras med zinkfärg om nätet står utomhus." },
      { q: "Kan man svetsa galvaniserat armeringsnät?", a: "Det går, men zinkröken är hälsofarlig – svetsa bara med utsug eller andningsskydd och bättra fogen efteråt. Bärande armering svetsas bara när ritningen tillåter det." },
      { q: "Vilket nät ska jag välja till spaljé eller staket?", a: "Galvat nät behåller den ljusa ytan, svart armeringsnät rostar till en brun yta men håller ändå länge. Båda fungerar – valet handlar mest om utseende och hur länge ytan ska se ny ut." },
      { q: "Levererar ni galvaniserat armeringsnät?", a: "Vi levererar armeringsnät av vanligt armeringsstål och rostfri armering efter ritning. Står galvaniserad armering på ritningen – skicka den, så svarar vi vad vi kan offerera." },
    ],
  },

  {
    slug: "finmaskigt-armeringsnat",
    title: "Finmaskigt armeringsnät – 100 × 100 och 50 × 50 mm ruta",
    metaTitle: "Finmaskigt armeringsnät – 100x100 och 50x50 mm",
    metaDescription:
      "Finmaskigt armeringsnät 100x100 och 50x50 mm: area och vikt per m², när tät ruta behövs i betong, puts och flytspackel och hur du beställer specialnät.",
    excerpt:
      "Lagernäten har 150 mm ruta. Ett finmaskigt nät med 100 × 100 eller 50 × 50 mm ruta används i tunna pågjutningar, i puts och flytspackel och där ritningen kräver tätare armering. Så skiljer sig näten åt.",
    date: "2026-12-31",
    readingMinutes: 7,
    target: { href: "/produkter/svetsad-armering", label: "Begär offert på specialnät med tät ruta" },
    category: "dimensioner",
    related: ["armeringsnat-storlekar-och-matt", "armering-flytspackel", "galvaniserat-armeringsnat"],
    keywords: [
      "finmaskigt armeringsnät",
      "armeringsnät 100x100",
      "armeringsnät 50x50",
      "armeringsnät finmaskigt",
      "armeringsnät små rutor",
      "tunt armeringsnät",
    ],
    answer: [
      { type: "p", text: "Finmaskigt armeringsnät har tätare ruta än lagernätens 150 mm – vanligast 100 × 100 mm och 50 × 50 mm. Ett nät 5100 (Ø5 mm tråd, 100 mm ruta) ger 196 mm² stål per meter och väger cirka 3,1 kg/m². Tät ruta med tunn tråd används i tunna pågjutningar, i puts och flytspackel och där konstruktören vill begränsa sprickbredden. Till betong tillverkas finmaskiga nät som specialnät efter ritningen." },
    ],
    content: [
      { type: "p", text: "Lagernät som 5150 och 6150 har 150 mm mellan trådarna. Det räcker för de flesta plattor på mark och golv. Men ibland behövs ett nät där trådarna sitter tätare: i ett tunt skikt där en grov tråd inte får plats, där sprickorna ska hållas små eller där nätet ska bära upp något mindre, som golvvärmeslingor eller puts." },
      { type: "p", text: "Ett finmaskigt nät är inte automatiskt starkare. Det som avgör bärförmågan är hur mycket stål det finns per meter – tråddiametern och rutan tillsammans. Därför börjar vi med siffrorna. Grunderna om nätbeteckningar och lagernät finns i [armeringsnät – storlekar och mått](/blogg/armeringsnat-storlekar-och-matt)." },

      { type: "h2", text: "Så läser du beteckningen" },
      { type: "p", text: "Beteckningen fungerar på samma sätt som för lagernäten: första siffran är tråddiametern i millimeter, resten är rutan. 5100 betyder Ø5 mm tråd med 100 mm mellan trådarna, och 4050 betyder Ø4 mm tråd med 50 mm ruta. Samma nät skrivs ibland 5x100, Ø5 c/c 100 eller – när bara rutan anges – armeringsnät 100x100. Står bara rutan i en förfrågan måste tråddiametern alltid anges också." },
      { type: "table",
        caption: "Teoretisk area per meter i varje riktning och vikt per m² utan överlapp, räknat ur tråddiametern. Ritningen avgör vilket nät som krävs.",
        head: ["Nät", "Tråd / ruta", "Area mm²/m", "Vikt kg/m²"],
        rows: [
          ["4100", "Ø4 / 100 mm", "126", "1,97"],
          ["5100", "Ø5 / 100 mm", "196", "3,08"],
          ["6100", "Ø6 / 100 mm", "283", "4,44"],
          ["8100", "Ø8 / 100 mm", "503", "7,89"],
          ["3050", "Ø3 / 50 mm", "141", "2,22"],
          ["4050", "Ø4 / 50 mm", "251", "3,95"],
          ["6150 (jämförelse)", "Ø6 / 150 mm", "188", "2,96"],
        ],
      },
      { type: "p", text: "Jämför 5100 och 6150: det finmaskiga nätet har nästan samma stålarea per meter men tunnare tråd och kortare avstånd mellan trådarna. Det är just den kombinationen som gör finmaskiga nät intressanta i tunna skikt." },
      { type: "photo", src: "/images/foto/armeringsnat-storlekar-och-matt.webp", alt: "Staplade armeringsnät med kvadratiska rutor i närbild", caption: "Lagernät med 150 mm ruta. Finmaskiga nät har samma uppbyggnad men tätare trådar." },

      { type: "h2", text: "Armeringsnät 100x100 – när används det?" },
      { type: "p", text: "Nät med 100 mm ruta är det vanligaste finmaskiga nätet i betong. Det används i pågjutningar och tunnare plattor där ett 150-nät med grov tråd tar för mycket plats på höjden, och där ritningen kräver mer stål per meter än ett klent lagernät ger. Det kan också väljas där sprickorna ska hållas små: med tunnare järn på kortare avstånd blir sprickorna fler men smalare, vilket är grundtanken bakom sprickbegränsningen i Eurokod 2." },
      { type: "ul", items: [
        "Pågjutningar på befintlig platta eller bjälklag, där skiktet är för tunt för grov tråd.",
        "Tunna plattor och element där ritningen anger tät ruta.",
        "Golv där konstruktören vill ha små sprickbredder – se [sprickarmering](/blogg/sprickarmering).",
        "Trädgård: spaljé för mindre växter där 150 mm ruta blir för gles.",
      ] },
      { type: "photo", src: "/images/foto/armeringsnat-10150.webp", alt: "Armeringsnät utlagt över makadam inför gjutning", caption: "Nät i betong ligger på distanser – en tätare ruta ändrar inte kravet på täckskikt." },

      { type: "h2", text: "Armeringsnät 50x50 – puts, flytspackel och skydd" },
      { type: "p", text: "Med 50 mm ruta närmar man sig nät som inte är konstruktiv armering i vanlig mening. Den tunna tråden – ofta 2–4 mm – bäddas in i ett tunt skikt för att hålla ihop det, inte för att bära last. Sådana nät är ofta galvaniserade och ingår i ett system från putsens eller spacklets tillverkare." },
      { type: "ul", items: [
        "Putsnät på fasader och murar, där nätet bäddas in i putsen enligt putssystemet.",
        "Nät i flytspackel på träbjälklag och runt golvvärmeslingor – se [armering i flytspackel](/blogg/armering-flytspackel).",
        "Djurhägn, galler och skydd där smådjur inte ska ta sig igenom.",
      ] },
      { type: "p", text: "Varför många av de här näten är zinkbelagda förklaras i [galvaniserat armeringsnät](/blogg/galvaniserat-armeringsnat). Nätet till puts och spackel köper du med fördel tillsammans med putsen eller spacklet, så att hela systemet stämmer med tillverkarens anvisning." },
      { type: "photo", src: "/images/foto/armering-flytspackel.webp", alt: "Tunt nät med små rutor fäst på ett undergolv inför flytspackling", caption: "Tunt nät med små rutor i ett flytspackelsystem – det ska ligga plant och vara fäst i underlaget." },

      { type: "h2", text: "Tät ruta och betongens stenstorlek" },
      { type: "p", text: "Ju tätare rutan är, desto viktigare blir det att betongen kan flyta igenom nätet. Enligt Eurokod 2 (SS-EN 1992-1-1, avsnitt 8.2) ska det fria avståndet mellan parallella järn vara minst det största av järnets diameter, ballastens största stenstorlek plus 5 mm och 20 mm. Ett nät 5100 har cirka 95 mm fritt mellan trådarna och klarar det med god marginal." },
      { type: "p", text: "Med 50 mm ruta blir marginalen mindre, och i betong med grov sten kan nätet sila bort stenen så att det bildas håligheter under nätet. Därför är 50 × 50 mm ovanligt i konstruktionsbetong och vanligare i puts och spackel. Kraven på [täckskikt och distanser](/blogg/distanser-tackskikt-armering) gäller på samma sätt som för lagernät." },
      { type: "photo", src: "/images/foto/armeringsnat-platta-pa-mark.webp", alt: "Armeringsnät utlagt över cellplast i formen till en platta på mark", caption: "Nätet ska ligga på distanser i betongen – oavsett rutans storlek." },

      { type: "h2", text: "Lagernät eller specialnät?" },
      { type: "p", text: "Lagernäten till betong har 150 mm ruta. Ett finmaskigt nät till en betongkonstruktion tillverkas därför som specialnät med den tråd och ruta som ritningen anger. Fördelen är att nätet kan göras i rätt format för ytan, med färre skarvar och utan kap på bygget. Överlappen räknas på samma sätt som för andra nät – minst två rutor – se [skarvlängd och överlapp](/blogg/skarvlangd-armering)." },
      { type: "ul", items: [
        "Ange tråddiameter och ruta i båda riktningarna – till exempel Ø5 c/c 100 / Ø5 c/c 100.",
        "Ange arkets mått, eller skicka ytans mått så räknar vi antal ark med överlapp.",
        "Ange stålkvalitet om ritningen gör det, och om nätet ska vara rostfritt.",
        "Ange om nätet ska bockas – då gäller större dorndiameter för svetsade nät, se [dorndiameter enligt Eurokod 2](/blogg/dorndiameter-armering).",
      ] },
      { type: "photo", src: "/images/foto/svetsa-armering.webp", alt: "Armeringsnät svetsas på ett svetsbord i en verkstad", caption: "Specialnät svetsas efter ritningens tråd, ruta och mått." },

      { type: "h2", text: "Beställ finmaskigt nät efter ritning" },
      { type: "p", text: "Vi tillverkar [specialnät och svetsad armering](/produkter/svetsad-armering) med den maskvidd och tråd som ritningen kräver, och levererar dem tillsammans med [armeringsnät](/produkter/armeringsnat), distanser och kantjärn. Skicka ritningen eller ytans mått och ange nätet – så får du offert med frakt efter mängd och ort. [Begär offert](/offert)." },
    ],
    faqs: [
      { q: "Vad är finmaskigt armeringsnät?", a: "Ett armeringsnät med tätare ruta än lagernätens 150 mm, oftast 100 × 100 eller 50 × 50 mm. Tråden är ofta tunnare, så stålmängden per meter blir ungefär densamma som i ett vanligt nät." },
      { q: "Hur mycket väger armeringsnät 100x100?", a: "Det beror på tråden: 4100 väger cirka 2,0 kg/m², 5100 cirka 3,1 kg/m² och 6100 cirka 4,4 kg/m², utan överlapp." },
      { q: "Vad används armeringsnät 50x50 till?", a: "Främst som tunt nät i puts och flytspackel, i galler och djurhägn. I konstruktionsbetong är 50 mm ruta ovanligt, eftersom betongens sten måste kunna passera mellan trådarna." },
      { q: "Är ett finmaskigt nät starkare än 6150?", a: "Inte automatiskt. Bärförmågan styrs av stålarean per meter. 5100 har 196 mm²/m och 6150 har 188 mm²/m – nästan lika mycket stål, men tunnare tråd på kortare avstånd." },
      { q: "Finns finmaskigt armeringsnät som lagernät?", a: "Lagernäten till betong har 150 mm ruta. Nät med 100 eller 50 mm ruta till en betongkonstruktion tillverkas som specialnät efter ritningens tråd och ruta." },
      { q: "Vilket nät ska jag ha i flytspackel?", a: "Det nät som ingår i spackeltillverkarens system – oftast ett tunt galvaniserat stålnät eller glasfibernät. Armeringsnät av kamstål hör hemma i pågjutningar av betong." },
      { q: "Hur stor överlapp behöver ett finmaskigt nät?", a: "Minst två rutor och enligt ritningen. Med 100 mm ruta blir det minst cirka 200 mm, men skarvlängden kan bli längre beroende på tråd och läge." },
    ],
  },
];
