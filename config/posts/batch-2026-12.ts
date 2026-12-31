/** SEO-batch 2026-12-10 (KP SE 10.12): armerad betong, armeringsnät i trädgården (100–1K), skjuvarmering (10–100). */
import type { Post } from "@/config/blog";

export const batch202612: Post[] = [
  {
    slug: "armering",
    title: "Armering – typer, dimensioner och hur du armerar betong",
    metaTitle: "Armering – typer, dimensioner & hur du armerar",
    metaDescription:
      "Armering förklarad: armeringsjärn, nät, byglar och korgar, dimensioner med vikt per meter, täckskikt och hur du armerar betong steg för steg.",
    excerpt:
      "Allt om armering på ett ställe: vilka typer som finns, vilka dimensioner som används till vad och hur du armerar en platta, kantbalk eller mur steg för steg.",
    date: "2026-12-12",
    readingMinutes: 9,
    target: { href: "/prefab-armering", label: "Begär offert på armering efter ritning" },
    category: "guider",
    related: ["armering-platta-pa-mark", "armeringsjarn-dimensioner", "armeringsnat-storlekar-och-matt"],
    keywords: [
      "armering",
      "armering betong",
      "armera betong",
      "typer av armering",
      "armering dimensioner",
      "hur armerar man",
    ],
    answer: [
      { type: "p", text: "Armering är stål som gjuts in i betong för att ta upp dragkrafter. De vanligaste typerna är armeringsjärn (kamstål B500B, Ø6–Ø32), armeringsnät, bockade byglar och färdiga armeringskorgar. Armeringen ska ligga på distanser med rätt täckskikt och skarvas med föreskriven överlapp – dimension, avstånd och läge står på konstruktörens ritning." },
    ],
    content: [
      { type: "p", text: "Betong tål stort tryck men spricker redan vid litet drag. Därför armeras nästan all gjuten betong: plattor, kantbalkar, plintar, väggar, balkar och pelare. Den här guiden ger överblicken – typer, dimensioner, regler och arbetsgång – och länkar vidare till de detaljerade guiderna för varje del." },
      { type: "p", text: "Vill du förstå samverkan mellan stål och betong mer i detalj finns guiden [armerad betong](/blogg/armerad-betong). Har du redan en ritning kan du få stålet färdigt som [prefab armering](/prefab-armering), kapat, bockat och märkt per position." },

      { type: "h2", text: "Vad gör armeringen?" },
      { type: "ul", items: [
        "Tar upp dragkrafter där betongen böjs – i underkant av en balk, i överkant över ett stöd, på jordsidan av en stödmur.",
        "Fördelar krympning och temperaturrörelser så att sprickorna blir många och fina i stället för få och breda.",
        "Håller ihop konstruktionen vid ojämna laster och sättningar i marken.",
        "Tar tvärkraft (skjuvning) i balkar via byglar, och hindrar att tryckta järn i pelare knäcks ut.",
      ] },

      { type: "h2", text: "Typer av armering" },
      { type: "table",
        caption: "De vanligaste armeringstyperna i husbygge och anläggning. Ritningen avgör vilken som används.",
        head: ["Typ", "Vad det är", "Används till"],
        rows: [
          ["Armeringsjärn (kamstål)", "Raka stänger B500B/K500C-T, Ø6–Ø32", "Kantbalkar, plintar, väggar, balkar"],
          ["Armeringsnät", "Svetsade ark, t.ex. 5150 och 6150", "Plattor och golv"],
          ["Klippt och bockad armering", "Järn kapade och bockade efter bockningslista", "Allt med hörn, krokar och skarvar"],
          ["Byglar", "Bockade järn som omsluter huvudjärnen", "Kantbalkar, balkar, pelare"],
          ["Armeringskorgar", "Huvudjärn och byglar monterade till färdig korg", "Pelare, balkar, pålar, plintar"],
          ["Fiberarmering", "Stål- eller plastfibrer i betongen", "Vissa golv, mot krympsprickor"],
          ["Rostfri och kompositarmering", "Rostfritt stål eller glasfiber (GFRP)", "Kloridmiljö, särskilda krav"],
        ],
      },
      { type: "p", text: "Läs mer om varje typ: [armeringsjärn – dimensioner](/blogg/armeringsjarn-dimensioner), [armeringsnät – storlekar](/blogg/armeringsnat-storlekar-och-matt), [klippt och bockad armering](/blogg/klippt-bockad-armering), [armeringsbyglar](/blogg/armeringsbyglar), [armeringskorgar](/blogg/armeringskorgar-palarmering), [fiberarmering eller nät](/blogg/fiberarmering-eller-armeringsnat) och [rostfri armering](/blogg/rostfri-armering)." },
      { type: "figure", illustration: "bending-shapes", caption: "Bockade former anges med typform och mått – så beskrivs varje järn i bockningslistan." },

      { type: "h2", text: "Armering dimensioner och vikt" },
      { type: "p", text: "Armeringsjärn anges med nominell diameter i millimeter. Vikten per meter är 0,00617 × Ø² kg. Tabellen visar de vanligaste dimensionerna och var de brukar användas." },
      { type: "table",
        caption: "Teoretisk vikt för kamstål. Hela tabellen till Ø32 finns i [armeringsstål – vikt per meter](/blogg/armeringsstal).",
        head: ["Dimension", "Vikt kg/m", "Vanlig användning"],
        rows: [
          ["Ø6", "0,222", "Byglar, nät"],
          ["Ø8", "0,395", "Byglar, kantbalksbyglar"],
          ["Ø10", "0,617", "Byglar, plattor, väggar"],
          ["Ø12", "0,888", "Kantjärn, plattor, plintar"],
          ["Ø16", "1,58", "Balkar, grundsulor"],
          ["Ø20", "2,47", "Balkar, pelare"],
          ["Ø25", "3,85", "Tunga konstruktioner"],
        ],
      },
      { type: "p", text: "Armeringsnät benämns efter tråd och maskvidd: 5150 är Ø5 med 150 mm ruta och väger cirka 2,06 kg/m², 6150 är Ø6 med 150 mm ruta och väger cirka 2,96 kg/m². Ett vanligt ark är cirka 2,35 × 5 m. Varje dimension har en egen guide, till exempel [armeringsjärn 12 mm](/blogg/armeringsjarn-12-mm) och [armeringsnät 6150](/blogg/armeringsnat-6150)." },
      { type: "figure", illustration: "rebar-diameters", caption: "Vanliga dimensioner av kamstål i jämförelse." },

      { type: "h2", text: "Hur du armerar betong – steg för steg" },
      { type: "ol", items: [
        "Utgå från konstruktörens ritning. Den anger dimension, centrumavstånd, täckskikt, skarvar och extra järn – läs den med hjälp av [så läser du en armeringsritning](/blogg/lasa-armeringsritning).",
        "Gör en [bockningslista](/blogg/bockningslista-sa-gor-du) med typform, mått och antal per position, eller låt leverantören ta fram den.",
        "Ställ form eller kantelement och lägg ut [distanser](/blogg/distanser-tackskikt-armering) så att armeringen får rätt täckskikt.",
        "Montera byglar och längsgående järn i kantbalkar och förtjockningar, sedan hörnjärn.",
        "Lägg nät eller järn i fältet med föreskriven överlapp – se [skarvlängd](/blogg/skarvlangd-armering) och [förankringslängd](/blogg/forankringslangd-armering).",
        "[Naja armeringen](/blogg/naja-armering) i skarvar och korsningar så att inget flyttar sig vid gjutningen.",
        "Förstärk runt öppningar, hörn och golvbrunnar enligt ritningen.",
        "Kontrollera allt mot ritningen innan betongen kommer – checklistan finns i [kontroll före gjutning](/blogg/kontroll-fore-gjutning-armering).",
      ] },

      { type: "h2", text: "Armering till olika konstruktioner" },
      { type: "table",
        caption: "Typisk armering per byggdel. Siffrorna är vanliga i småhus – ritningen gäller alltid.",
        head: ["Byggdel", "Typisk armering"],
        rows: [
          ["Platta på mark", "Nät 5150/6150 i fält, kantbalk med kantjärn och byglar"],
          ["Kantbalk", "Kantjärn Ø10–Ø12 i över- och underkant, byglar Ø8"],
          ["Betongplatta utan isolering", "Nät, ibland två lager"],
          ["Plintar", "Plintkorg eller bottennät med startjärn"],
          ["Stödmur", "Vertikala järn mot jordsidan, fördelningsjärn"],
          ["Balk och pelare", "Längsjärn och byglar, ofta som korg"],
        ],
      },

      { type: "p", text: "Detaljerna per byggdel finns i guiderna [armering platta på mark](/blogg/armering-platta-pa-mark), [kantbalksarmering](/blogg/armering-kantbalk), [armering till betongplatta](/blogg/armering-till-betongplatta), [armering till plintar](/blogg/armering-till-plintar), [armera stödmur](/blogg/armera-stodmur) och [armering till balk](/blogg/armering-till-balk)." },

      { type: "h2", text: "Täckskikt, skarvar och förankring" },
      { type: "p", text: "Tre regler avgör om armeringen gör nytta. Täckskiktet – betongen utanför stålet – skyddar mot rost: mot cellplast eller form ofta 25–35 mm, direkt mot jord minst 75 mm. Skarvarna måste vara så långa att kraften förs över mellan järnen. Och järnen måste förankras i hörn och ändar, annars släpper de när betongen belastas. Kraven per miljö finns i [täckskikt och exponeringsklass](/blogg/tackskikt-exponeringsklass)." },
      { type: "figure", illustration: "mesh-overlap", caption: "Nät skarvas med överlapp – längden står på ritningen." },

      { type: "h2", text: "Hur mycket armering går åt?" },
      { type: "p", text: "En villa- eller garageplatta med nät 6150 och armerad kantbalk landar ofta på 6–8 kg stål per m². Nätet beställs som plattans yta plus 10–20 % för överlapp och spill. Ett komplett räkneexempel finns i [armeringsåtgång per m²](/blogg/armering-atgang-per-m2), och du kan räkna själv i [armeringskalkylatorn](/armeringskalkylator)." },

      { type: "h2", text: "Vanliga fel" },
      { type: "ul", items: [
        "Nät som ligger direkt på marken eller cellplasten utan distanser.",
        "För korta skarvar och järn som slutar i hörn utan hörnjärn.",
        "Byglar som bockats för hand med olika mått, så att huvudjärnen inte passar.",
        "Glömd extra armering under bärande väggar och runt öppningar.",
      ] },
      { type: "p", text: "Fler exempel finns i [vanliga fel vid armering](/blogg/vanliga-fel-armering). Okända ord förklaras i [armeringsordlistan](/blogg/armeringsordlista)." },

      { type: "h2", text: "Köpa armering – lösa järn eller färdigt från fabrik" },
      { type: "p", text: "Raka järn och nät kan du kapa och bocka själv, men det tar tid och måtten blir ojämna. Med [klippt och bockad armering](/produkter/klippt-och-bockad) kommer varje järn färdigt efter ritningen, märkt per position. Byglar, korgar och nät levereras i samma leverans, med frakt efter mängd och ort i hela Sverige. Hur en beställning går till står i [beställa armering](/blogg/bestalla-armering). [Skicka ritningen och få offert](/offert)." },
    ],
    faqs: [
      { q: "Vad är armering?", a: "Stål som gjuts in i betong för att ta upp dragkrafter. Vanligast är kamstål B500B i form av raka järn, nät, byglar och korgar." },
      { q: "Vilka typer av armering finns?", a: "Armeringsjärn (kamstål), armeringsnät, klippt och bockad armering med byglar, färdiga armeringskorgar samt fiberarmering, rostfri armering och kompositarmering för särskilda krav." },
      { q: "Vilken dimension på armering ska jag välja?", a: "Den står på ritningen. Som riktvärde används Ø6–Ø10 till byglar och nät, Ø10–Ø12 till plattor och kantbalkar och Ø16 och grövre till balkar och pelare." },
      { q: "Hur djupt ska armeringen ligga i betongen?", a: "Täckskiktet beror på miljön: mot cellplast eller form ofta 25–35 mm, direkt mot jord minst 75 mm. Armeringen hålls på plats med distanser." },
      { q: "Hur mycket armering går det åt till en platta?", a: "En villa- eller garageplatta hamnar ofta på 6–8 kg stål per m². Exakt mängd räknas fram ur ritningen." },
      { q: "Kan jag köpa armeringen färdigbockad?", a: "Ja. Skicka ritning eller bockningslista så får du offert på nät, järn, byglar och korgar, kapade, bockade och märkta per position." },
    ],
  },

  {
    slug: "armerad-betong",
    title: "Armerad betong – så samverkar stål och betong",
    metaTitle: "Armerad betong – så fungerar stål i betong",
    metaDescription:
      "Armerad betong: varför betong behöver stål, hur armeringen placeras, täckskikt, typer av armerad betong och hur mycket stål som går åt per m³.",
    excerpt:
      "Betong klarar tryck men spricker av drag. Stålet tar draget, betongen skyddar stålet. Så fungerar armerad betong – och vad det betyder för dig som ska gjuta.",
    date: "2026-12-10",
    readingMinutes: 8,
    target: { href: "/prefab-armering", label: "Begär offert på prefab armering" },
    category: "guider",
    keywords: [
      "armerad betong",
      "armering i betong",
      "betong armering",
      "vad är armerad betong",
      "slakarmerad betong",
      "förspänd betong",
    ],
    content: [
      { type: "p", text: "Armerad betong är betong med ingjutet stål – oftast kamstål B500B eller svetsat nät – som tar upp de dragkrafter betongen inte klarar själv. Betongen bär trycket och skyddar stålet mot rost, stålet håller ihop konstruktionen när den böjs, krymper eller belastas ojämnt. Nästan alla gjutna plattor, väggar, balkar och fundament i Sverige är gjorda av armerad betong." },
      { type: "p", text: "Den här guiden förklarar hur samverkan fungerar, var armeringen ska ligga och vilka typer av armerad betong som finns. Har du redan en ritning kan du få stålet färdigt som [prefab armering](/prefab-armering): kapat, bockat och märkt per position." },

      { type: "h2", text: "Varför betong behöver armering" },
      { type: "p", text: "Betongens draghållfasthet är bara ungefär en tiondel av tryckhållfastheten. En oarmerad balk som belastas uppifrån spricker därför i underkant långt innan överkanten är i närheten av att krossas. Samma sak händer i en platta som torkar och krymper: krympningen ger dragspänningar, och utan stål samlas de i några få breda sprickor." },
      { type: "p", text: "Stålet har ungefär samma draghållfasthet som tryckhållfasthet och klarar många gånger mer drag än betongen. När sprickan uppstår tar stålet över kraften och fördelar den. Resultatet blir många fina sprickor i stället för en enda bred – och det är just sprickbredden som avgör om konstruktionen håller tätt och om armeringen rostar." },
      { type: "photo", src: "/images/foto/armerad-betong-1-v2.webp", alt: "Armerad betong i en balk: tryck i överkant tas av betongen, drag i underkant tas av armeringen", caption: "Betongen tar trycket i överkant, armeringen i underkant tar draget och håller ihop sprickorna." },

      { type: "h2", text: "Därför fungerar stål och betong ihop" },
      { type: "ul", items: [
        "Vidhäftning – kammarna på kamstålet låser fast i betongen så att stål och betong töjs lika mycket.",
        "Samma värmeutvidgning – stål och betong utvidgas nästan lika mycket vid temperaturändringar, så inga inre spänningar byggs upp när det blir varmt eller kallt.",
        "Korrosionsskydd – betongen är starkt basisk och bildar en skyddande hinna på stålet. Så länge täckskiktet är tätt och tillräckligt tjockt rostar armeringen inte.",
        "Brandskydd – betongen isolerar stålet, som annars tappar hållfasthet vid höga temperaturer.",
      ] },
      { type: "photo", src: "/images/foto/armerad-betong-2-v2.webp", alt: "Nygjuten platta på mark av armerad betong med kantelement runt om", caption: "Platta på mark – den vanligaste formen av armerad betong i villabygge." },

      { type: "h2", text: "Var armeringen ska ligga" },
      { type: "p", text: "Armeringen gör bara nytta där betongen dras. I en fritt upplagd balk är det underkanten, över ett stöd är det överkanten, i en stödmur är det sidan mot jorden. Därför ritar konstruktören ut läget för varje järn – och därför spelar det stor roll att armeringen ligger kvar på rätt höjd när betongen pumpas in." },
      { type: "table",
        caption: "Förenklad bild. Ritningen avgör läge, dimension och antal lager.",
        head: ["Konstruktion", "Var draget finns", "Typisk armering"],
        rows: [
          ["Platta på mark", "Krympning och ojämn last – över hela ytan", "Nät i ett eller två lager, kamstål i kantbalk"],
          ["Balk", "Underkant i fält, överkant vid stöd", "Längsjärn i under- och överkant, byglar"],
          ["Bjälklag", "Underkant i fält, överkant över väggar", "Nät eller järn i två riktningar, extra järn över stöd"],
          ["Stödmur", "Sidan mot jorden och i foten", "Vertikala järn mot jordsidan, horisontella fördelningsjärn"],
          ["Pelare", "Tryck, men böjning och knäckning ger drag", "Längsjärn i hörnen, byglar runt om"],
        ],
      },
      { type: "p", text: "Avståndet från stålets yta till betongens yta kallas täckskikt. Det är täckskiktet som skyddar stålet, och kravet ökar med hur fuktig och aggressiv miljön är. Mot cellplast eller form räcker ofta 25–35 mm, direkt mot jord krävs minst 75 mm. Tabeller per exponeringsklass finns i guiden [täckskikt och exponeringsklass](/blogg/tackskikt-exponeringsklass). Täckskiktet hålls med [distanser](/produkter/distanser) – armering som ligger direkt på marken gör nästan ingen nytta." },

      { type: "h2", text: "Typer av armerad betong" },
      { type: "h3", text: "Slakarmerad betong" },
      { type: "p", text: "Den vanligaste typen. Armeringen läggs i formen utan förspänning och börjar arbeta först när betongen belastas och töjs. Plattor, grundbalkar, väggar och de flesta balkar i småhus och flerbostadshus är slakarmerade. Det är den här armeringen vi tillverkar: [klippt och bockad armering](/produkter/klippt-och-bockad), [armeringsnät](/produkter/armeringsnat) och färdiga [armeringskorgar](/produkter/armeringskorgar)." },
      { type: "h3", text: "Förspänd betong" },
      { type: "p", text: "Linor eller stänger av höghållfast stål spänns innan eller efter gjutningen. Förspänningen trycker ihop betongen i förväg, så att den aldrig – eller sällan – utsätts för drag. Det ger längre spännvidder och tunnare bjälklag, till exempel i håldäck och broar. Förspänd betong tillverkas i fabrik eller med särskild utrustning på plats." },
      { type: "h3", text: "Fiberarmerad betong" },
      { type: "p", text: "Korta fibrer av stål eller plast blandas i betongen. Fibrerna begränsar krympsprickor och kan ersätta nät i vissa industrigolv och plattor, men de kan sällan ersätta huvudarmering i balkar och kantbalkar. Jämförelsen finns i [fiberarmering eller armeringsnät](/blogg/fiberarmering-eller-armeringsnat)." },

      { type: "h2", text: "Hur mycket armering går det åt?" },
      { type: "p", text: "Mängden anges ofta i kilo stål per kubikmeter betong. En villaplatta på mark ligger ofta kring 30–70 kg/m³, grundbalkar och bjälklag kring 80–150 kg/m³ och balkar och pelare ännu högre. Siffrorna är riktvärden för tidiga kalkyler – den verkliga mängden räknas fram ur ritningen. Fler värden och ett räkneexempel finns i [armering kg per m³](/blogg/armering-kg-per-m3)." },
      { type: "p", text: "Ett nätlager 6150 väger cirka 2,96 kg/m². I en 100 mm tjock platta motsvarar det knappt 30 kg/m³, utan överlapp. Kantjärn, hörnjärn och extra järn under bärande väggar kommer till. Räkna nät för din yta i [nätkalkylatorn](/natkalkylator) och stålvikt per dimension i [viktkalkylatorn](/viktkalkylator)." },

      { type: "h2", text: "Hållfasthet och regler" },
      { type: "p", text: "Betongen anges i hållfasthetsklass, till exempel C25/30 eller C30/37: första siffran är cylinderhållfastheten och andra kubhållfastheten i MPa. Armeringsstålet i Sverige är oftast B500B med karakteristisk sträckgräns 500 MPa, enligt SS-EN 10080 och SS 212540. Armerad betong dimensioneras enligt Eurokod 2 (SS-EN 1992-1-1) med de nationella val som Boverket anger i BFS 2024:6." },
      { type: "p", text: "Normal armerad betong väger omkring 25 kN/m³, alltså cirka 2,5 ton per kubikmeter – det värde konstruktörer räknar med för egenvikten. Mer om reglerna för armeringsarbete finns i guiden [Eurokod 2 och armering](/blogg/eurokod-2-armering)." },

      { type: "h2", text: "Vanliga fel som försvagar armerad betong" },
      { type: "ul", items: [
        "För tunt täckskikt – stålet rostar, rosten sväller och spräcker loss betongen.",
        "Nät som trampas ner till botten av plattan och inte längre tar krympningen.",
        "För korta skarvar – kraften förs inte över mellan järnen, se [skarvlängd](/blogg/skarvlangd-armering).",
        "Järn som slutar i hörn utan hörnjärn eller förankring, se [förankringslängd](/blogg/forankringslangd-armering).",
        "Smutsig, oljig eller kraftigt flagnande armering som inte får vidhäftning.",
        "Dålig vibrering – luftfickor runt stålet ger både sämre vidhäftning och sämre rostskydd.",
      ] },
      { type: "p", text: "Inför gjutningen finns en checklista i [kontroll före gjutning](/blogg/kontroll-fore-gjutning-armering)." },

      { type: "h2", text: "Från ritning till färdig armering" },
      { type: "p", text: "För dig som bygger handlar armerad betong i praktiken om tre saker: rätt stål, på rätt plats, i tid till gjutningen. Vi tillverkar armeringen efter din ritning eller [bockningslista](/tjanster/bockningslista) – nät, kamstål, byglar och korgar – och märker varje bunt per position så att den är lätt att hitta på bygget. Frakten räknas efter mängd och ort, och vi levererar i hela Sverige. [Skicka ritningen och få offert](/offert)." },
    ],
    faqs: [
      { q: "Vad är armerad betong?", a: "Betong med ingjutet stål, oftast kamstål eller svetsat nät. Betongen tar trycket och skyddar stålet, stålet tar dragkrafterna som betongen inte klarar." },
      { q: "Varför armerar man betong?", a: "Betongens draghållfasthet är bara ungefär en tiondel av tryckhållfastheten. Utan armering spricker betongen när den böjs eller krymper." },
      { q: "Hur tjockt täckskikt behöver armerad betong?", a: "Det beror på miljön. Mot cellplast eller form ofta 25–35 mm, direkt mot jord minst 75 mm. Ritningen och exponeringsklassen avgör." },
      { q: "Vad är skillnaden mellan slakarmerad och förspänd betong?", a: "I slakarmerad betong ligger armeringen utan förspänning och börjar arbeta när betongen belastas. I förspänd betong spänns stålet så att betongen är ihoptryckt redan innan den belastas." },
      { q: "Hur mycket väger armerad betong?", a: "Omkring 25 kN/m³, alltså cirka 2,5 ton per kubikmeter, vilket är det värde som används för egenvikten vid dimensionering." },
      { q: "Kan jag köpa armeringen färdig till min gjutning?", a: "Ja. Skicka ritning eller bockningslista så får du offert på nät, kamstål, byglar och korgar, kapade, bockade och märkta per position. Frakten räknas efter mängd och ort." },
    ],
  },

  {
    slug: "armeringsnat-i-tradgarden",
    title: "Armeringsnät i trädgården – spaljé, odlingsbåge och insynsskydd",
    metaTitle: "Armeringsnät i trädgården – spaljé, båge och skydd",
    metaDescription:
      "Armeringsnät i trädgården: spaljé, odlingsbåge, tomatbur och insynsskydd. Vilket nät, hur du kapar och böjer det och när nätet ska gjutas in.",
    excerpt:
      "Rostbrunt armeringsnät är billigt, starkt och passar bra för klätterväxter. Så använder du nätet ovan jord – och vad som gäller när det ska gjutas in i en platta.",
    date: "2026-12-10",
    updated: "2026-12-31",
    readingMinutes: 8,
    target: { href: "/produkter/armeringsnat", label: "Begär offert på armeringsnät" },
    category: "guider",
    keywords: [
      "armeringsnät trädgård",
      "armeringsnät i trädgården",
      "armeringsnät spaljé",
      "armeringsnät klätterväxter",
      "odlingsbåge armeringsnät",
      "insynsskydd armeringsnät",
    ],
    content: [
      { type: "p", text: "Armeringsnät i trädgården används på två helt olika sätt. Ovan jord blir nätet spaljé för klätterväxter, odlingsbåge, tomatbur eller luftigt insynsskydd – det rostar till en brun yta och håller i många år. Under jord, ingjutet i betong, är det huvudarmeringen i uteplatsen, gången eller förrådsplattan. Den här guiden handlar mest om det första: hur du väljer, kapar, böjer och monterar armeringsnät i trädgården." },
      { type: "p", text: "Ska nätet gjutas in? Då gäller andra regler för läge och överlapp – se [armeringsmatta till platta och uteplats](/armeringsmatta). Vill du hellre ha raka stänger som staket finns [staket av armeringsjärn](/armeringsjarn-staket)." },

      { type: "h2", text: "Därför passar armeringsnät i trädgården" },
      { type: "ul", items: [
        "Styvt – ett ark står själv mellan två stolpar och bär tunga klätterväxter som humle, klematis och bönor.",
        "Stora rutor – 150 mm ger plats för handen när du skördar, binder upp eller rensar.",
        "Rostar jämnt – obehandlat stål får en brun yta som smälter in bland växterna och inte behöver målas.",
        "Billigt per kvadratmeter – jämfört med färdiga spaljéer i trä eller lackerad metall.",
        "Lätt att forma – nätet går att kapa till mått och böja till bågar och cylindrar.",
      ] },

      { type: "h2", text: "Vilket nät ska du välja?" },
      { type: "p", text: "Lagernäten har 150 mm ruta och skiljer sig i trådtjocklek. För trädgård räcker nästan alltid det klenaste nätet. Grövre nät är tyngre att hantera och svårare att böja, men står styvare i långa fria spann." },
      { type: "table",
        caption: "Teoretiska vikter. Ett vanligt ark är cirka 2,35 × 5 m (11,75 m²), formatet varierar mellan leverantörer.",
        head: ["Nät", "Tråd / ruta", "Vikt kg/m²", "Helt ark ca", "Passar i trädgården till"],
        rows: [
          ["5150", "Ø5 / 150 mm", "2,06", "24 kg", "Spaljé, odlingsbåge, tomatbur"],
          ["6150", "Ø6 / 150 mm", "2,96", "35 kg", "Insynsskydd och spaljé med långa fria spann"],
          ["7150", "Ø7 / 150 mm", "4,03", "47 kg", "Sällan ovan jord – främst plattor"],
        ],
      },
      { type: "p", text: "Vill du ha tätare ruta, till exempel 100 mm för mindre växter, tillverkar vi [specialnät efter mått](/produkter/svetsad-armering) – se [finmaskigt armeringsnät](/blogg/finmaskigt-armeringsnat). Ska nätet behålla en ljus yta utomhus finns skillnaderna i [galvaniserat armeringsnät](/blogg/galvaniserat-armeringsnat). Ett helt ark är tungt och otympligt – är ni två blir det betydligt lättare, och vi kan leverera nätet kapat till dina mått." },

      { type: "h2", text: "Spaljé av armeringsnät" },
      { type: "p", text: "Spaljén är den vanligaste användningen. Ett halvt eller helt ark skruvas fast mot stolpar eller mot väggen, och klätterväxterna får fäste direkt i rutorna." },
      { type: "ol", items: [
        "Bestäm höjd och bredd. Ett ark kapat på mitten ger två spaljéer på ca 2,35 × 2,5 m.",
        "Sätt stolpar eller reglar. Mot en vägg: lämna några centimeters luft mellan nät och fasad så att fasaden torkar upp efter regn.",
        "Fäst nätet med skruv och bricka, buntband eller najtråd vid varje stolpe och korsning.",
        "Lägg grus eller jord närmast nätet i stället för stenplattor – rostvatten kan missfärga sten och ljusa fasader.",
      ] },

      { type: "h2", text: "Odlingsbåge och tomatbur" },
      { type: "p", text: "En remsa armeringsnät böjd i en båge över en odlingslåda ger en tunnel för bönor, ärtor, gurka eller pumpa. Skörden hänger inuti bågen och är lätt att plocka. Nätet kan också rullas till en cylinder runt en tomatplanta och bli en tomatbur som klarar tunga plantor." },
      { type: "ul", items: [
        "Kapa remsan så att bågen blir hög nog att gå under, eller så låg att den bara täcker lådan.",
        "Böj gradvis över en rund form, till exempel en tunna eller en stolpe, i stället för i en skarp vinkel.",
        "Låt de kapade trådändarna gå ner i jorden eller fäst dem mot lådans insida – då står bågen stadigt.",
        "En tomatbur: rulla ett stycke nät till en cylinder med ca 50 cm diameter och naja ihop kanten.",
      ] },
      { type: "photo", src: "/images/foto/armeringsnat-i-tradgarden-1-v2.webp", alt: "Odlingsbåge av armeringsnät med 150 mm rutor över en odlingslåda", caption: "Odlingsbåge av ett böjt nät – växterna klättrar upp av sig själva." },

      { type: "h2", text: "Insynsskydd och avgränsning" },
      { type: "p", text: "Armeringsnät i en ram av trä eller stål blir en lätt skärm mot grannen eller runt uteplatsen. Nätet i sig skymmer inte mycket – insynsskyddet kommer från växterna som klättrar upp. Räkna med att det tar en eller ett par säsonger innan skärmen är tät." },
      { type: "p", text: "Höga skärmar tar vind när växterna har vuxit till, så stolparna behöver stå stadigt – gärna i gjutna plintar. Hur plintar armeras finns i [armering till stolpfundament](/blogg/armering-till-stolpfundament). Bygglov för staket och plank beskrivs på sidan om [staket av armeringsjärn](/armeringsjarn-staket)." },
      { type: "photo", src: "/images/foto/armeringsnat-i-tradgarden-2-v2.webp", alt: "Klätterskärm av armeringsnät med 150 mm rutor på trästolpar vid en uteplats", caption: "Nät på stolpar som skärm vid uteplatsen – växterna gör skyddet tätt." },

      { type: "h2", text: "Kapa och böja armeringsnät" },
      { type: "ul", items: [
        "5150 och 6150 kapas med en kraftig bultsax. Klipp nära en korsning så att ändarna blir korta.",
        "Med vinkelslip går det snabbare, men det ger gnistor – skyddsglasögon, hörselskydd och handskar.",
        "Kapade ändar är vassa. Vik in dem, fila av dem eller sätt skyddshattar där barn eller djur rör sig.",
        "Böj tråd för tråd med ett rör som hävarm, eller lägg nätet över en kant och tryck försiktigt.",
        "Bär ett helt ark två och två – håll i varsin kortsida och använd handskar, trådarna har kammar.",
      ] },

      { type: "h2", text: "Rost, livslängd och alternativ" },
      { type: "p", text: "Vanligt armeringsnät är obehandlat. Ytrosten kommer snabbt utomhus och skyddar inte stålet på samma sätt som betong gör, så nätet rostar långsamt vidare. Klena trådar i fuktig jord rostar fortast – låt därför gärna nätet sluta en bit ovanför marken eller stå på en stolpe." },
      { type: "p", text: "Vill du ha en blank yta som inte rostar och inte färgar av sig tar vi fram [rostfri armering](/produkter/rostfri-armering) efter behov. Den kostar mer än vanligt stål, och priset och leveranstiden anges i offerten." },

      { type: "h2", text: "När nätet ska gjutas in i trädgården" },
      { type: "p", text: "Uteplats, gång, förrådsplatta eller grund till växthus – då är nätet armering och ska ligga i betongen, inte på marken. Det ska vila på distanser, skarvas med minst två rutors överlapp (ca 300 mm för 150-nät) och ha täckskikt mot mark. Mer finns i [armering till uteplats](/blogg/armering-uteplats-betong) och [armering till friggebod](/blogg/armering-friggebod). Räkna antal ark med överlapp i [nätkalkylatorn](/natkalkylator)." },

      { type: "h2", text: "Beställ armeringsnät till trädgården" },
      { type: "p", text: "Vi levererar [armeringsnät](/produkter/armeringsnat) i hela ark eller kapat till dina mått, även i små mängder. Frakten räknas efter mängd och ort, utan fast fraktavgift. Skriv vad nätet ska användas till och vilka mått du behöver i [offertformuläret](/offert), så får du pris och leveranstid." },
    ],
    faqs: [
      { q: "Vilket armeringsnät passar i trädgården?", a: "Till spaljé, odlingsbåge och tomatbur räcker 5150 (Ø5 mm, 150 mm ruta). Till insynsskydd med långa fria spann kan 6150 vara styvare." },
      { q: "Hur mycket väger ett armeringsnät?", a: "5150 väger cirka 2,06 kg/m² och 6150 cirka 2,96 kg/m². Ett ark på cirka 2,35 × 5 m väger då ungefär 24 respektive 35 kg." },
      { q: "Rostar armeringsnät i trädgården?", a: "Ja. Obehandlat nät får ytrost snabbt och en jämn brun yta. Rostvatten kan missfärga sten och ljusa fasader, så lägg grus eller jord närmast nätet." },
      { q: "Hur kapar man armeringsnät?", a: "Med en kraftig bultsax eller vinkelslip. Använd handskar och skyddsglasögon, och vik in eller fila av de vassa ändarna." },
      { q: "Kan man böja armeringsnät till en odlingsbåge?", a: "Ja. Böj gradvis över en rund form och låt trådändarna gå ner i jorden eller fäst dem mot odlingslådan så att bågen står stadigt." },
      { q: "Kan jag få armeringsnät kapat till mått?", a: "Ja. Vi levererar hela ark eller nät kapat till dina mått, även små beställningar, med frakt efter mängd och ort." },
    ],
  },

  {
    slug: "skjuvarmering",
    title: "Skjuvarmering – byglar och tvärkraft i balkar och plattor",
    metaTitle: "Skjuvarmering – byglar, tvärkraft och Eurokod 2",
    metaDescription:
      "Skjuvarmering enligt Eurokod 2: när den behövs, byglar eller uppbockade järn, minimiarmering, största bygelavstånd och ett räkneexempel för en balk.",
    excerpt:
      "Skjuvarmering tar tvärkraften nära stöden, där en balk annars spricker snett. Så fungerar den, vad Eurokod 2 kräver och hur byglarna ska utformas.",
    date: "2026-12-10",
    readingMinutes: 9,
    target: { href: "/produkter/byglar-och-hakar", label: "Begär offert på byglar och skjuvarmering" },
    category: "guider",
    keywords: [
      "skjuvarmering",
      "tvärkraftsarmering",
      "skjuvarmering balk",
      "byglar tvärkraft",
      "skjuvarmering eurokod 2",
      "genomstansning armering",
    ],
    content: [
      { type: "p", text: "Skjuvarmering – eller tvärkraftsarmering – är den armering som tar upp tvärkraften i en betongkonstruktion. I balkar består skjuvarmeringen nästan alltid av byglar runt längsjärnen, ibland kompletterade med uppbockade järn. Den behövs mest nära stöden, där tvärkraften är störst och betongen annars spricker snett." },
      { type: "p", text: "Guiden riktar sig till dig som läser eller tar fram en ritning: hur skjuvarmering fungerar, vad Eurokod 2 kräver och hur byglarna ska utformas. Dimensioneringen görs alltid av konstruktören. Byglarna tillverkar vi färdigbockade som [byglar och hakar](/produkter/byglar-och-hakar) eller monterade i [armeringskorgar](/produkter/armeringskorgar)." },

      { type: "h2", text: "Vad gör skjuvarmeringen?" },
      { type: "p", text: "En belastad balk böjs, och nära stöden verkar dessutom en tvärkraft som försöker skjuva balken. Kombinationen ger dragspänningar snett genom livet. Betongen spricker då i cirka 45° från stödet och uppåt – en skjuvspricka. Utan armering som korsar sprickan kan balken gå sönder plötsligt, utan att först böja sig synligt." },
      { type: "p", text: "Med skjuvarmering fungerar balken som ett fackverk: betongen mellan sprickorna bildar snedställda trycksträvor, byglarna fungerar som vertikala dragband, dragarmeringen i underkant som underramstång och betongens tryckzon (med överkantsjärnen) som överramstång. Därför måste byglarna omsluta längsjärnen och vara väl förankrade – annars kan fackverket inte bära." },
      { type: "photo", src: "/images/foto/skjuvarmering-1-v2.webp", alt: "Skjuvarmering i tvärsnitt: sluten bygel med 135°-krokar, längsjärn i hörnen, najtråd och distanser", caption: "Tvärsnitt: den slutna bygeln omsluter längsjärnen, täckskiktet mäts till bygelns utsida." },

      { type: "h2", text: "Typer av skjuvarmering" },
      { type: "table",
        caption: "Ritningen avgör typ, dimension och avstånd.",
        head: ["Typ", "Var den används", "Kommentar"],
        rows: [
          ["Slutna byglar", "Balkar, pelare, kantbalkar", "Vanligast. Omsluter längsjärnen och håller korgen ihop."],
          ["Öppna byglar (U-byglar)", "Balkar som gjuts ihop med bjälklag, prefab", "Stängs med överkantsjärn eller hake på plats."],
          ["Uppbockade järn", "Balkar med stora tvärkrafter", "Längsjärn som bockas upp i 45°. Kompletterar byglar."],
          ["Byglar och dubbar i plattor", "Bjälklag vid pelare (genomstansning)", "Dubbskenor är systemprodukter; byglar kan bockas."],
        ],
      },
      { type: "p", text: "Eurokod 2 kräver att minst hälften av den skjuvarmering som behövs i en balk utgörs av byglar. Uppbockade järn kan alltså bara ersätta en del. Mer om bygeltyperna och deras typformer finns i guiden [armeringsbyglar](/blogg/armeringsbyglar)." },

      { type: "h2", text: "När behövs skjuvarmering enligt Eurokod 2?" },
      { type: "p", text: "Konstruktören jämför den dimensionerande tvärkraften V_Ed med betongens egen bärförmåga utan skjuvarmering, V_Rd,c (SS-EN 1992-1-1, avsnitt 6.2). V_Rd,c beror på betongklass, effektiv höjd, livets bredd och hur mycket längsarmering som finns." },
      { type: "ul", items: [
        "V_Ed ≤ V_Rd,c – ingen beräknad skjuvarmering behövs. Balkar ska ändå ha minimiarmering i form av byglar.",
        "V_Ed > V_Rd,c – skjuvarmering dimensioneras så att den ensam bär tvärkraften.",
        "Plattor kan ofta klara sig utan skjuvarmering, men inte alltid vid pelare och koncentrerade laster, där genomstansning kontrolleras.",
      ] },
      { type: "p", text: "Med vertikala byglar blir bärförmågan V_Rd,s = (A_sw / s) · z · f_ywd · cot θ, där A_sw är byglarnas area per bygelrad, s bygelavståndet, z inre hävarmen (ofta ca 0,9·d), f_ywd byglarnas dimensionerande hållfasthet och θ trycksträvans lutning. Eurokod 2 anger 1 ≤ cot θ ≤ 2,5. Samtidigt får tvärkraften inte överstiga trycksträvornas kapacitet, V_Rd,max." },

      { type: "h2", text: "Räkneexempel: byglar i en balk" },
      { type: "p", text: "Ett förenklat exempel för att visa storleksordningen – inte för dimensionering. Balk 300 × 500 mm, effektiv höjd d = 450 mm, betong C30/37, byglar B500B." },
      { type: "table",
        caption: "Förenklat exempel. Konstruktören kontrollerar alltid även V_Rd,max, förankring och längsarmering.",
        head: ["Steg", "Beräkning", "Resultat"],
        rows: [
          ["Byglar Ø8, tvåskäriga", "2 × 50,3 mm²", "A_sw = 100,5 mm²"],
          ["Inre hävarm", "0,9 × 450 mm", "z = 405 mm"],
          ["Dimensionerande hållfasthet", "500 / 1,15", "f_ywd ≈ 435 MPa"],
          ["Bygelavstånd s = 200 mm, cot θ = 2,5", "100,5/200 × 405 × 435 × 2,5", "V_Rd,s ≈ 221 kN"],
          ["Samma byglar, s = 300 mm", "100,5/300 × 405 × 435 × 2,5", "V_Rd,s ≈ 148 kN"],
        ],
      },
      { type: "p", text: "Exemplet visar varför byglarna sitter tätare nära stöden: där är tvärkraften störst, och ett kortare bygelavstånd ger direkt högre bärförmåga. Längre in mot fältmitt sjunker tvärkraften, och avståndet kan ökas upp till det största tillåtna." },

      { type: "h2", text: "Minimiarmering och största bygelavstånd" },
      { type: "p", text: "Även när betongen klarar tvärkraften själv kräver Eurokod 2 minsta skjuvarmering i balkar (avsnitt 9.2.2). Den uttrycks som armeringsandel: ρ_w,min = 0,08 · √f_ck / f_yk." },
      { type: "ul", items: [
        "C30/37 och B500B: ρ_w,min = 0,08 · √30 / 500 ≈ 0,088 %.",
        "Balk med bredd 300 mm och byglar c/c 200: A_sw,min ≈ 0,00088 × 200 × 300 ≈ 53 mm² – tvåskäriga byglar Ø6 (57 mm²) räcker.",
        "Största avstånd mellan byglar längs balken: s_l,max = 0,75 · d för vertikala byglar, alltså ca 340 mm när d = 450 mm.",
        "Största avstånd mellan bygelskänklar tvärs balken: 0,75 · d, högst 600 mm. Breda balkar kan därför behöva flerskäriga byglar.",
      ] },
      { type: "p", text: "Värdena ovan är Eurokodens rekommenderade värden. I Sverige gäller Eurokod 2 med de nationella val som Boverket anger i BFS 2024:6 – konstruktören använder de gällande värdena." },

      { type: "h2", text: "Så ska byglarna utformas" },
      { type: "ul", items: [
        "Byglarna ska omsluta dragarmeringen och förankras i tryckzonen – med 135°-krok runt ett hörnjärn eller med 90°-vinkel och längre rak ände, enligt ritningen.",
        "Bockningsradien får inte vara för snäv. För kamstål upp till Ø16 är minsta dorndiameter 4Ø, se [dorndiameter](/blogg/dorndiameter-armering).",
        "Byglarna ska sitta vinkelräta mot balkens axel och vara najade vid varje hörn så att avståndet inte ändras vid gjutning.",
        "Täckskiktet räknas till bygeln, som ligger ytterst – inte till längsjärnen.",
        "Uppbockade järn bockas normalt i 45° och förankras i tryckzonen.",
      ] },

      { type: "h2", text: "Genomstansning i plattor" },
      { type: "p", text: "I ett pelardäck eller en platta på pelare koncentreras tvärkraften runt pelaren. Risken är att pelaren stansar igenom plattan längs en kon. Konstruktören kontrollerar genomstansning enligt avsnitt 6.4 i Eurokod 2 och kan behöva skjuvarmering i ringar runt pelaren – byglar, uppbockade järn eller dubbskenor. Tjockare platta, pelarhuvud eller högre betongklass är alternativ som ibland gör skjuvarmeringen onödig." },

      { type: "h2", text: "Beställ skjuvarmering efter ritning" },
      { type: "p", text: "Vi tillverkar byglar i alla vanliga typformer, uppbockade järn och färdiga [balk- och pelarkorgar](/produkter/pelar-och-balkkorgar) där byglarna redan sitter på rätt avstånd. Allt märks per position, så att skjuvarmeringen med tätare byglar mot stöden hamnar rätt. Är du konstruktör finns mer på [armering för konstruktörer](/armering-for-konstruktorer). Skicka ritning eller [bockningslista](/tjanster/bockningslista) via [offertformuläret](/offert) – frakten räknas efter mängd och ort." },
    ],
    faqs: [
      { q: "Vad är skjuvarmering?", a: "Armering som tar upp tvärkraft i en betongkonstruktion. I balkar är det oftast byglar runt längsjärnen, ibland kompletterade med uppbockade järn." },
      { q: "När behövs skjuvarmering?", a: "När den dimensionerande tvärkraften är större än betongens egen bärförmåga V_Rd,c enligt Eurokod 2. Balkar ska dessutom alltid ha minsta skjuvarmering i form av byglar." },
      { q: "Varför sitter byglarna tätare nära stöden?", a: "Tvärkraften är störst vid stöden. Kortare bygelavstånd ger mer skjuvarmering per meter och därmed högre bärförmåga där den behövs." },
      { q: "Hur stort får bygelavståndet vara?", a: "Enligt Eurokod 2:s rekommenderade värde högst 0,75 · d för vertikala byglar i balkar. Ritningen och de svenska nationella valen gäller." },
      { q: "Kan uppbockade järn ersätta byglar?", a: "Bara delvis. Minst hälften av den skjuvarmering som behövs i en balk ska vara byglar." },
      { q: "Tillverkar ni skjuvarmering?", a: "Ja. Byglar i alla vanliga typformer, uppbockade järn och färdiga balk- och pelarkorgar efter ritning, märkta per position." },
    ],
  },
];
