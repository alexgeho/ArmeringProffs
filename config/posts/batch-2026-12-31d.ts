/**
 * SEO-våg 31.12.2026 (d) – två guider efter GSC 90 dagar (t.o.m. 29.12.2026), plan ~/sites-hub/_data/2026-12-31/next-batch-betong.md:
 * armeringsarea-tabell: «armeringsarea» 196 visn. / pos 7,9, «armeringsarea tabell» 133 / 12,0, del av «armeringstabell» 240 / 7,0
 *   – visningarna låg utspridda på ~30 URL:er, ingen egen sida.
 * overkantsarmering: «överkantsarmering» 110 / 11,7, «överkantsstöd» 34 / 11,4 (mest på armering-bjalklag).
 * Inga priser. Areor räknade ur nominell diameter (A = π·d²/4), avrundade till heltal mm² (under 100 mm²: en decimal).
 * Normhänvisningar: SS-EN 1992-1-1 (Eurokod 2), rekommenderade värden – svenska nationella val gäller i projektet.
 * Bilder: hero + ritningar = egna SVG-ritningar (→ webp), övriga = befintliga foton. Ingen bildgenerering.
 */
import type { Post } from "@/config/blog";

export const batch20261231d: Post[] = [
  {
    slug: "armeringsarea-tabell",
    title: "Armeringsarea – tabell för Ø6–Ø32 per järn och per meter",
    metaTitle: "Armeringsarea tabell – Ø6–Ø32 per järn och per meter",
    metaDescription:
      "Armeringsarea i tabell: area per järn Ø6–Ø32, mm²/m vid c/c 100–300, area för 2–10 järn och för nät 5150–10150 – med formel och räkneexempel.",
    excerpt:
      "Hur mycket stålarea ger Ø12 s150 – eller fyra Ø16 i en balk? Här är tabellerna för alla vanliga dimensioner, formeln bakom dem och hur du går från erforderlig area till järn på ritningen.",
    date: "2026-12-31",
    readingMinutes: 8,
    target: { href: "/tjanster/armeringsspecifikation", label: "Har du ritningen? Skicka den – vi gör armeringsspecifikation och offert" },
    category: "dimensioner",
    related: ["armeringsjarn-dimensioner", "armeringsnat-storlekar-och-matt", "lasa-armeringsritning"],
    keywords: [
      "armeringsarea",
      "armeringsarea tabell",
      "armeringstabell",
      "area armeringsjärn",
      "armeringsarea per meter",
      "stålarea armering",
      "mm2 per meter armering",
    ],
    answer: [
      { type: "p", text: "Armeringsarea är tvärsnittsarean av armeringen. För ett järn är A = π · d² / 4: Ø12 har 113 mm² och Ø16 har 201 mm². I plattor och väggar anges arean per meter bredd – Ø12 s150 ger 1 000 / 150 × 113 = 754 mm²/m. Tabellerna nedan visar Ø6–Ø32 per järn, per meter vid c/c 100–300 mm och för 2–10 järn." },
    ],
    content: [
      { type: "p", text: "Konstruktören räknar fram hur mycket stål som behövs – den erforderliga armeringsarean – och översätter den till dimension och avstånd på ritningen. Du som läser ritningen behöver arean åt andra hållet: när ett järn ska bytas, när nät ska jämföras med lösa järn eller när du kontrollerar en armeringsspecifikation. Vilken dimension som brukar användas till vad står i [armeringsjärn – dimensioner](/blogg/armeringsjarn-dimensioner)." },
      { type: "p", text: "Två enheter förekommer. Area per järn anges i mm², area per meter i mm²/m. Vissa tabeller och beräkningsprogram använder cm² – 1 cm² är 100 mm², så 754 mm²/m är samma sak som 7,54 cm²/m." },

      { type: "h2", text: "Så räknas armeringsarea", id: "formel" },
      { type: "p", text: "Arean för ett järn räknas ur den nominella diametern: A = π · d² / 4. Kamstålets ribbor räknas inte med – det är den nominella arean konstruktören använder i beräkningen, och den som står i tabellerna nedan." },
      { type: "p", text: "Per meter räknar du antalet järn per meter gånger arean per järn: As = A · 1 000 / s, där s är centrumavståndet i mm. Ø12 s150 ger 1 000 / 150 = 6,67 järn per meter och 6,67 × 113 = 754 mm²/m. Arean gäller ett lager i en riktning." },
      { type: "photo", src: "/images/foto/armeringsarea-tabell-1.webp", alt: "Ritning av platta i tvärsnitt med Ø12 i underkant på 150 mm avstånd och uträkning av area per meter", caption: "Ø12 s150: 6,67 järn per meter bredd ger 754 mm²/m." },

      { type: "h2", text: "Tabell 1: area per järn", id: "area-per-jarn" },
      { type: "table",
        caption: "Area enligt nominell diameter, kamstål Ø6–Ø32.",
        head: ["Dimension", "Area mm²", "Area cm²"],
        rows: [
          ["Ø6", "28,3", "0,28"],
          ["Ø8", "50,3", "0,50"],
          ["Ø10", "78,5", "0,79"],
          ["Ø12", "113", "1,13"],
          ["Ø16", "201", "2,01"],
          ["Ø20", "314", "3,14"],
          ["Ø25", "491", "4,91"],
          ["Ø32", "804", "8,04"],
        ],
      },
      { type: "p", text: "Arean växer med diametern i kvadrat. Ett Ø16 har fyra gånger så stor area som ett Ø8, och ett Ø32 lika mycket som sexton Ø8. Därför ger ett steg upp i dimension betydligt mer stål än ett tätare avstånd med samma järn." },
      { type: "photo", src: "/images/foto/armeringsjarn-dimensioner.webp", alt: "Kapade ändar av armeringsjärn i olika dimensioner i en bunt", caption: "Grövre järn ger mycket mer area – arean växer med diametern i kvadrat." },

      { type: "h2", text: "Tabell 2: armeringsarea per meter (mm²/m)", id: "area-per-meter" },
      { type: "table",
        caption: "Area i mm² per meter bredd, ett lager i en riktning. Dela med 100 för cm²/m: Ø12 s150 = 754 mm²/m = 7,54 cm²/m.",
        head: ["Dimension", "c/c 100", "c/c 125", "c/c 150", "c/c 200", "c/c 250", "c/c 300"],
        rows: [
          ["Ø6", "283", "226", "188", "141", "113", "94"],
          ["Ø8", "503", "402", "335", "251", "201", "168"],
          ["Ø10", "785", "628", "524", "393", "314", "262"],
          ["Ø12", "1 131", "905", "754", "565", "452", "377"],
          ["Ø16", "2 011", "1 608", "1 340", "1 005", "804", "670"],
          ["Ø20", "3 142", "2 513", "2 094", "1 571", "1 257", "1 047"],
          ["Ø25", "4 909", "3 927", "3 272", "2 454", "1 963", "1 636"],
          ["Ø32", "8 042", "6 434", "5 362", "4 021", "3 217", "2 681"],
        ],
      },
      { type: "p", text: "Tabellen visar också vilka kombinationer som ger ungefär samma area. Ø10 s150 (524 mm²/m) och Ø12 s200 (565 mm²/m) ligger nära varandra, liksom Ø8 s100 (503 mm²/m). Står det ”ök+uk” på ritningen gäller arean för varje lager för sig – överkant och underkant ska var för sig ha den area som anges." },
      { type: "p", text: "Avståndet får inte väljas fritt. Eurokod 2 (SS-EN 1992-1-1, avsnitt 9.3.1.1) rekommenderar i plattor ett största centrumavstånd på 3h, dock högst 400 mm, för huvudarmeringen och 3,5h, dock högst 450 mm, för fördelningsarmeringen, där h är plattans tjocklek. Vid koncentrerade laster och där momentet är störst är gränserna snävare: 2h, dock högst 250 mm, för huvudarmeringen." },
      { type: "photo", src: "/images/foto/armeringsspecifikation.webp", alt: "Armeringsritningar och linjal på ett arbetsbord", caption: "Ritningen anger dimension och centrumavstånd – arean per meter räknas ur dem." },

      { type: "h2", text: "Tabell 3: area för antal järn – balkar och kantbalkar", id: "area-antal-jarn" },
      { type: "table",
        caption: "Total area i mm² för 2–10 järn av samma dimension.",
        head: ["Dimension", "2 st", "3 st", "4 st", "5 st", "6 st", "8 st", "10 st"],
        rows: [
          ["Ø6", "57", "85", "113", "141", "170", "226", "283"],
          ["Ø8", "101", "151", "201", "251", "302", "402", "503"],
          ["Ø10", "157", "236", "314", "393", "471", "628", "785"],
          ["Ø12", "226", "339", "452", "565", "679", "905", "1 131"],
          ["Ø16", "402", "603", "804", "1 005", "1 206", "1 608", "2 011"],
          ["Ø20", "628", "942", "1 257", "1 571", "1 885", "2 513", "3 142"],
          ["Ø25", "982", "1 473", "1 963", "2 454", "2 945", "3 927", "4 909"],
          ["Ø32", "1 608", "2 413", "3 217", "4 021", "4 825", "6 434", "8 042"],
        ],
      },
      { type: "p", text: "I balkar och kantbalkar anges armeringen som antal järn, till exempel ”3 Ø16 uk”, vilket ger 603 mm². Behövs 900 mm² kan det lösas med 3 Ø20 (942 mm²), 5 Ø16 (1 005 mm²) eller 8 Ø12 (905 mm²). Färre grova järn är snabbare att montera, men kräver längre förankring och skarvar." },
      { type: "p", text: "Järnen måste också få plats. Eurokod 2 (avsnitt 8.2) rekommenderar ett fritt avstånd mellan parallella järn som är minst det största av tre värden: järnets diameter, ballastens största kornstorlek plus 5 mm och 20 mm. Åtta Ø12 i ett lager kräver alltså en bred balk – annars läggs de i två lager, och då minskar den effektiva höjden." },
      { type: "photo", src: "/images/foto/armering-till-balk.webp", alt: "Armerad balk med längsjärn och byglar i formen på en byggarbetsplats", caption: "I balkar summeras arean av längsjärnen i varje lager." },

      { type: "h2", text: "Armeringsnät – area per meter", id: "armeringsnat-area" },
      { type: "table",
        caption: "Kvadratiska nät med samma tråd i båda riktningarna – arean gäller per riktning.",
        head: ["Nät", "Tråd / ruta", "Area mm²/m"],
        rows: [
          ["5150", "Ø5 / 150 mm", "131"],
          ["6150", "Ø6 / 150 mm", "188"],
          ["7150", "Ø7 / 150 mm", "257"],
          ["8150", "Ø8 / 150 mm", "335"],
          ["10150", "Ø10 / 150 mm", "524"],
        ],
      },
      { type: "p", text: "Ett nät har samma area som lösa järn med samma tråddiameter och ruta: 8150 ger lika mycket stål som Ø8 s150 i båda riktningarna. Skillnaden är att nätet läggs på en gång, medan lösa järn ska läggas och najas korsvis. Mått, vikt och arkformat finns i [armeringsnät – storlekar och mått](/blogg/armeringsnat-storlekar-och-matt), och nät med 100 eller 50 mm ruta i [finmaskigt armeringsnät](/blogg/finmaskigt-armeringsnat)." },
      { type: "photo", src: "/images/foto/armeringsnat-storlekar-och-matt.webp", alt: "Staplade ark av svetsat armeringsnät med 150 mm ruta", caption: "Nätets area per meter beror på tråddiametern och rutan." },

      { type: "h2", text: "Räkneexempel: från erforderlig area till järn", id: "rakneexempel" },
      { type: "p", text: "Ett förenklat exempel för att visa arbetsgången – inte för dimensionering. En 250 mm tjock platta med effektiv höjd d = 200 mm i betong C30/37 ska ha minst minimiarmering. Eurokod 2 (avsnitt 9.2.1.1, som även gäller plattor enligt 9.3.1.1) rekommenderar As,min = 0,26 · fctm / fyk · b · d, men minst 0,0013 · b · d. Med fctm = 2,9 MPa för C30/37 och fyk = 500 MPa för B500B blir det 0,26 × 2,9 / 500 × 1 000 × 200 ≈ 302 mm²/m. Det är mer än 0,0013 × 1 000 × 200 = 260 mm²/m, så 302 mm²/m gäller." },
      { type: "ol", items: [
        "Ta den erforderliga arean från beräkningen eller ritningen – här 302 mm²/m.",
        "Leta i tabell 2 efter kombinationer som ger minst så mycket: Ø8 s150 (335), Ø10 s250 (314) eller Ø12 s300 (377).",
        "Kontrollera största tillåtna avstånd – i en 250 mm tjock platta är gränsen för huvudarmeringen 400 mm, så alla tre går.",
        "Väg in sprickbredd och montage: tätare och klenare järn begränsar sprickor bättre, glesare och grövre järn går fortare att lägga.",
        "Kontrollera [förankringslängd](/blogg/forankringslangd-armering) och [skarvlängd](/blogg/skarvlangd-armering) – båda växer med diametern.",
      ] },
      { type: "p", text: "Konstruktören gör valet och skriver det på ritningen. Ur ritningen blir det sedan järn i bestämda längder och antal – det är det som armeringsspecifikationen listar per position." },
      { type: "photo", src: "/images/foto/armeringsspecifikation-exempel.webp", alt: "Buntar med raka armeringsjärn och ritningsunderlag på ett arbetsbord", caption: "Arean blir järn med längd och antal – i specifikationen per position." },

      { type: "h2", text: "Byta dimension – vad arean säger och inte säger", id: "byta-dimension" },
      { type: "ul", items: [
        "Den nya kombinationen ska ge minst samma area per meter eller per lager.",
        "Färre och grövre järn ger bredare sprickor än fler och klenare – ett byte kan försämra sprickbegränsningen trots samma area.",
        "Grövre järn kräver längre förankring och skarvar, och de tar mer plats i höjdled, så att den effektiva höjden minskar.",
        "Avståndet måste fortfarande hålla sig inom största och minsta tillåtna avstånd.",
        "I en bärande konstruktion ska bytet alltid godkännas av konstruktören.",
      ] },
      { type: "p", text: "Ett vanligt byte är Ø10 s150 (524 mm²/m) mot Ø12 s200 (565 mm²/m): mer area och färre järn att lägga. Det kan vara helt rätt – men det är konstruktörens beslut, inte montörens. Ritningsbeteckningarna går vi igenom i [läsa armeringsritning](/blogg/lasa-armeringsritning)." },
      { type: "photo", src: "/images/foto/armeringsjarn-12m-lager.webp", alt: "Raka armeringsjärn i 12-metersstänger på ett lager", caption: "Ett dimensionsbyte påverkar mer än arean: förankring, skarvar och sprickor." },

      { type: "h2", text: "Vanliga fel med armeringsarea" },
      { type: "ul", items: [
        "mm² och cm² blandas ihop – skillnaden är en faktor 100.",
        "Area per järn används där ritningen avser area per meter, eller tvärtom.",
        "Nätets area räknas dubbelt. 6150 har 188 mm²/m i varje riktning, inte 377 mm²/m totalt.",
        "Avståndet tolkas som fritt mått mellan järnen. ”s150” och ”c/c 150” betyder centrumavstånd.",
        "Överkant och underkant summeras, fast varje lager ska klara sin egen area.",
      ] },

      { type: "h2", text: "Skicka ritningen – vi gör armeringsspecifikationen", id: "skicka-ritningen" },
      { type: "p", text: "Har du konstruktionsritningen men ingen specifikation? Vi tar fram [armeringsspecifikationen](/tjanster/armeringsspecifikation) från ritningen – varje position med form, mått, dimension, antal och vikt – och lämnar offert i samma svar. Du godkänner specen innan något tillverkas. Sedan klipper och bockar vi järnen som [klippt och bockad armering](/produkter/klippt-och-bockad), märkta per position. Är du konstruktör finns mer om samarbetet på [armering för konstruktörer](/armering-for-konstruktorer). [Skicka ritningen via offertformuläret](/offert)." },
    ],
    faqs: [
      { q: "Hur räknar man ut armeringsarea?", a: "För ett järn: A = π · d² / 4 med diametern i mm. Per meter: A · 1 000 / s, där s är centrumavståndet i mm. Ø12 s150 ger 113 × 1 000 / 150 = 754 mm²/m." },
      { q: "Vilken area har ett Ø12?", a: "113 mm², alltså 1,13 cm². Ø10 har 78,5 mm² och Ø16 201 mm²." },
      { q: "Hur mycket area ger Ø12 s150?", a: "754 mm² per meter bredd i ett lager och en riktning. Ø12 s200 ger 565 mm²/m." },
      { q: "Hur omvandlar jag mm²/m till cm²/m?", a: "Dela med 100. 754 mm²/m är 7,54 cm²/m." },
      { q: "Vilken area har armeringsnät 6150?", a: "188 mm² per meter i varje riktning – samma som lösa järn Ø6 s150." },
      { q: "Får jag byta dimension om arean blir lika stor?", a: "Bara om konstruktören godkänner det. Samma area räcker inte alltid – sprickbredd, förankring, skarvar och effektiv höjd påverkas också." },
    ],
  },

  {
    slug: "overkantsarmering",
    title: "Överkantsarmering – vad ÖK är och var den behövs",
    metaTitle: "Överkantsarmering (ÖK) – var den behövs och överkantsstöd",
    metaDescription:
      "Överkantsarmering: vad ÖK och UK betyder på ritningen, var drag i överkant uppstår – över stöd, i balkonger och konsoler – och hur överkantsstöd håller ÖK.",
    excerpt:
      "ÖK på ritningen betyder armering nära betongens ovansida. Så vet du var den behövs, hur långt den ska gå, hur överkantsstöden håller den på höjd och vilka fel som gör den verkningslös.",
    date: "2026-12-31",
    readingMinutes: 7,
    target: { href: "/tjanster/armeringsspecifikation", label: "Har du ritningen? Skicka den – vi gör armeringsspecifikation och offert" },
    category: "guider",
    related: ["armering-bjalklag", "distanser-tackskikt-armering", "lasa-armeringsritning"],
    keywords: [
      "överkantsarmering",
      "överkantsstöd",
      "ök armering",
      "ök uk armering",
      "armering överkant",
      "överkantsarmering bjälklag",
    ],
    answer: [
      { type: "p", text: "Överkantsarmering (ÖK) är armering som ligger nära betongens ovansida. Den behövs där konstruktionen får drag i överkant: över mellanstöd i bjälklag och balkar, vid inspända kanter och i hela balkonger och konsoler. På ritningen märks den ”ök”. Överkantsstöd håller den på rätt höjd under gjutningen, så att täckskiktet blir det ritningen anger." },
    ],
    content: [
      { type: "p", text: "Betong tål tryck bra men nästan inget drag. Armeringen läggs därför på den sida där konstruktionen dras isär. Mitt i ett fält böjer ett bjälklag nedåt och dras isär i underkant – där ligger underkantsarmeringen (UK). Över ett stöd vänder böjningen, och dragkraften hamnar i överkant. Där behövs överkantsarmering." },
      { type: "p", text: "Guiden förklarar var ÖK behövs, vad ritningen säger om den och hur den hålls på plats. Principen för hela bjälklaget finns i [armering till bjälklag](/blogg/armering-bjalklag). Dimensioneringen gör alltid konstruktören." },

      { type: "h2", text: "ÖK och UK på ritningen", id: "ok-uk-pa-ritningen" },
      { type: "p", text: "”Ø10 s150 ök” betyder Ø10 med 150 mm centrumavstånd i överkant. ”uk” är underkant, och ”ök+uk” betyder samma armering i båda. I bjälklag och tjocka plattor ritas överkant och underkant ofta på separata planer, så att det tydligt syns var ÖK börjar och slutar." },
      { type: "p", text: "Ø10 s150 ger 524 mm² per meter – areor för alla dimensioner och avstånd finns i [tabellen över armeringsarea](/blogg/armeringsarea-tabell). Övriga beteckningar på ritningen, som pos och c/c, går vi igenom i [läsa armeringsritning](/blogg/lasa-armeringsritning)." },
      { type: "photo", src: "/images/foto/lasa-armeringsritning.webp", alt: "Armeringsritningar med planer och sektioner på ett skrivbord", caption: "Överkant och underkant ritas ofta på separata planer." },

      { type: "h2", text: "Var behövs överkantsarmering?", id: "var-behovs-ok" },
      { type: "table",
        caption: "Översikt. Ritningen anger dimension, avstånd och längd.",
        head: ["Konstruktion", "Varför drag i överkant", "Typisk ÖK"],
        rows: [
          ["Bjälklag över mellanstöd", "Plattan går över stödet och böjs uppåt där", "Järn över stödet, utdragna en bit in i båda fälten"],
          ["Kant mot vägg eller balk", "Kanten hålls delvis fast även om den räknas som fritt upplagd", "Kortare ÖK längs kanten"],
          ["Balkong och konsol", "Hela utkragningen hänger i överkanten", "Huvudarmeringen i ök, förankrad in i bjälklaget"],
          ["Kontinuerlig balk", "Drag i överkant över stöden", "Överkantsjärn över stöden, byglar runt om"],
          ["Platta på pålar", "Plattan böjs uppåt över pålarna", "ÖK koncentrerad över pålhuvudena"],
          ["Platta på mark, garage", "Krympning och temperatur i ytan", "Nät i överkant eller två lager"],
        ],
      },
      { type: "p", text: "Även där beräkningen räknar med fritt upplag kan kanten i verkligheten hållas fast av väggen ovanpå. Eurokod 2 (SS-EN 1992-1-1, avsnitt 9.3.1.2) rekommenderar därför att en platta får överkantsarmering vid sådana kanter som klarar minst 25 % av det största fältmomentet och som går minst 0,2 gånger spännvidden in från stödets kant. För balkar är motsvarande rekommendation 15 % av fältmomentet (avsnitt 9.2.1.2)." },
      { type: "photo", src: "/images/foto/armering-platta-pa-palar.webp", alt: "Platta på pålar med armering och uppstickande järn över pålhuvudena", caption: "Över pålar och stöd får plattan drag i överkant – där ligger ÖK." },

      { type: "h2", text: "Hur långt ut ska ÖK gå?", id: "langd" },
      { type: "p", text: "Överkantsjärnen ska täcka hela området där momentet är negativt och dessutom förankras bortom det. I plattor förskjuts dragkraftskurvan med den effektiva höjden d (Eurokod 2, avsnitt 9.3.1.1: a_l = d), vilket gör järnen något längre än själva momentkurvan. I kontinuerliga bjälklag hamnar ÖK ofta en fjärdedel till en tredjedel av spännvidden ut i fältet på var sida – men ritningen anger längden." },
      { type: "p", text: "Kapas järnen kortare än ritningen uppstår sprickor i överkant en bit från stödet, just där ÖK tar slut. Därför märks ÖK-positionerna med längd i specifikationen och kontrolleras före gjutning. Hur förankringslängden räknas står i [förankringslängd armering](/blogg/forankringslangd-armering)." },
      { type: "photo", src: "/images/foto/armering-bjalklag.webp", alt: "Armering till bjälklag med nät och uppstickande järn på en byggarbetsplats", caption: "ÖK-järnens längd över stöden står på ritningen och i specifikationen." },

      { type: "h2", text: "Balkonger och konsoler", id: "balkong-konsol" },
      { type: "p", text: "En platsgjuten balkong eller konsol som kragar ut från ett bjälklag har drag i överkant hela vägen ut. ÖK är här huvudarmeringen, och den ska fortsätta in i bjälklaget med förankringslängd enligt ritningen. Underkanten är tryckt och får lättare armering." },
      { type: "p", text: "Det gör konsoler känsliga för montagefel. Trycks ÖK ned några centimeter minskar den inre hävarmen, och bärförmågan sjunker direkt. Stöden ska därför vara kraftiga, stå tätt och klara gångtrafik under gjutningen. Mer om utkragande plattor finns i [armering till balkong](/blogg/armering-balkong)." },
      { type: "photo", src: "/images/foto/overkantsarmering-2.webp", alt: "Ritning av en balkong som kragar ut från ett bjälklag med överkantsarmering förankrad in i bjälklaget", caption: "I en konsol ligger huvudarmeringen i överkant och förankras in i bjälklaget." },

      { type: "h2", text: "Överkantsstöd – så hålls ÖK på höjd", id: "overkantsstod" },
      { type: "p", text: "Överkantsstöd bär ÖK från det att den läggs tills betongen har härdat. De står antingen på formen eller underlaget, eller på underkantsarmeringen. Vanliga typer:" },
      { type: "ul", items: [
        "Bockade stöd av armeringsjärn – tillverkas i den höjd som behövs och klarar tunga lager.",
        "Distansstegar och linjestöd – bär ÖK längs hela raden i stället för i punkter.",
        "Stolar av plast eller stål för lägre höjder, till exempel nät i överkant av en platta på mark.",
        "Stöd med bred fot där underlaget är cellplast, så att de inte trycks ned i isoleringen.",
      ] },
      { type: "p", text: "Höjden räknas ur plattans tjocklek. Exempel: bjälklag 250 mm, täckskikt 25 mm i överkant och två lager Ø12 i ÖK (24 mm). Står stödet på formen ska det vara 250 − 25 − 24 = 201 mm, alltså cirka 200 mm. Står det på UK, som också består av två lager Ø12 med 25 mm täckskikt, blir stödet 201 − 49 = 152 mm. Hur tätt stöden ska stå anger ritningen eller stödets tillverkare – ÖK får inte svikta när man går på den." },
      { type: "p", text: "Vi levererar [överkantsstöd och distanser](/produkter/distanser) i rätt höjd och antal tillsammans med armeringen. Hur täckskiktet väljs i underkant och mot olika underlag beskrivs i [distanser och täckskikt](/blogg/distanser-tackskikt-armering)." },
      { type: "photo", src: "/images/foto/overkantsarmering-1.webp", alt: "Tvärsnitt av ett bjälklag med två lager överkantsarmering på överkantsstöd och två lager underkantsarmering på distanser", caption: "Stödets höjd = plattans tjocklek minus täckskikt i överkant och ÖK-lagrens tjocklek." },

      { type: "h2", text: "Täckskikt i överkant", id: "tackskikt-overkant" },
      { type: "p", text: "Täckskiktet mäts från betongytan till det yttersta järnet. Överkanten är ofta den mest utsatta ytan – i garage och parkeringsdäck når vägsalt och smältvatten den direkt, och exponeringsklassen kräver då större täckskikt än inomhus. Värdena per klass finns i [täckskikt och exponeringsklass](/blogg/tackskikt-exponeringsklass)." },
      { type: "p", text: "Ritningen anger det nominella täckskiktet, som är minsta täckskiktet plus en tolerans för avvikelser vid utförandet. Eurokod 2 rekommenderar 10 mm som tolerans (avsnitt 4.4.1.3); konstruktören använder det värde som gäller i projektet. Ligger ÖK för högt blir täckskiktet för litet, ligger den för lågt förlorar den bärförmåga – båda felen kommer från fel stödhöjd." },
      { type: "photo", src: "/images/foto/distanser-tackskikt-armering.webp", alt: "Distanser och stöd som håller armeringen på rätt höjd över underlaget", caption: "Rätt stödhöjd ger rätt täckskikt i överkant." },

      { type: "h2", text: "Vanliga fel med överkantsarmering" },
      { type: "ul", items: [
        "ÖK trampas ned under gjutningen – lägg ut gångbryggor och använd tillräckligt många stöd.",
        "ÖK kapas kortare än ritningen, så att den slutar där momentet fortfarande är negativt.",
        "ÖK- och UK-positioner förväxlas, till exempel när buntarna saknar märkning.",
        "Lagren ligger i fel ordning – vilken riktning som ligger överst står på ritningen.",
        "Balkongens ÖK förankras för kort in i bjälklaget.",
        "Stöd utan bred fot ställs direkt på cellplast och sjunker ned.",
      ] },

      { type: "h2", text: "ÖK, stöd och specifikation efter ritning", id: "bestall" },
      { type: "p", text: "Vi tar fram [armeringsspecifikationen](/tjanster/armeringsspecifikation) från ritningen, tillverkar ÖK- och UK-järnen som [klippt och bockad armering](/produkter/klippt-och-bockad) märkta per position och skickar stöd och distanser i rätt höjd i samma leverans. Behöver du hjälp på plats finns [armeringsmontage](/tjanster/armeringsmontage). [Skicka ritningen och få offert](/offert)." },
    ],
    faqs: [
      { q: "Vad är överkantsarmering?", a: "Armering som ligger nära betongens ovansida och tar dragkrafter i överkant – över stöd i bjälklag och balkar, vid inspända kanter och i balkonger och konsoler." },
      { q: "Vad betyder ök och uk på ritningen?", a: "ök betyder överkant och uk underkant. ”Ø10 s150 ök” är Ø10 med 150 mm centrumavstånd i överkant. ”ök+uk” betyder samma armering i båda." },
      { q: "Vad är ett överkantsstöd?", a: "Ett stöd som bär överkantsarmeringen på rätt höjd under gjutningen – bockade järnstöd, distansstegar eller stolar av plast eller stål." },
      { q: "Hur högt ska överkantsstödet vara?", a: "Plattans tjocklek minus täckskiktet i överkant och ÖK-lagrens tjocklek, om stödet står på formen. I ett 250 mm bjälklag med 25 mm täckskikt och två lager Ø12 blir det cirka 200 mm." },
      { q: "Hur långt ut ska överkantsarmeringen gå?", a: "Så långt ritningen anger – över hela området med negativt moment plus förankring. I kontinuerliga bjälklag ofta en fjärdedel till en tredjedel av spännvidden på var sida om stödet." },
      { q: "Behöver en platta på mark överkantsarmering?", a: "Ofta ligger nätet i plattans övre del för att begränsa sprickor i ytan. Plattor med punktlaster eller höga krav kan ha två lager. Ritningen avgör." },
    ],
  },
];
