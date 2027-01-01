# next-level-brief — worklog (2026-09-08)

## 🔵 2027-01-01 — Nästa serie: 0 nya sidor (beslut SEO-ingenjör + marknadsförare)
- Gate ok (armeringsarea-tabell, overkantsarmering i index 31.12). GSC 90 d (02.10–30.12) genomgånget: inget köpkluster utan egen sida och utan kannibalisering. armeringsvinkel = galvade vinkelbeslag i SERP (inte vår produkt), återtag – säljs inte, bock-klustret – reserv 31.12 gäller (kannibaliserar bocka-armeringsjarn), svetsad armering – /produkter/svetsad-armering/ äger redan nyckeln.
- Förslag (inte gjort, väntar ok): title/ankare på /produkter/distanser/ (armeringsdistanser pos 71, KP distansklossar 500), ankare svetsad armering → produkt, «bockad armering» (2 415 visn. pos 50) och «prefabricerad armering» till produktsidorna, armeringskassar → armeringskorgar.
- Baseline 28 d (03.12–30.12): | armeringproffs.se | 584 | 34650 | 10.7 |

## 🟡 2026-12-31 — SEO-våg 31.12 (gren seo-2026-12-31, EJ live – väntar på kritiker + SEO-ingenjör)
- Nya guider (DataForSEO SE 31.12): /blogg/galvaniserat-armeringsnat/ (galvaniserat armeringsnät 110 + armeringsnät galvaniserat 70 + galvat 50), /blogg/finmaskigt-armeringsnat/ (finmaskigt 50 + 100x100 90 + 50x50 90). Fil config/posts/batch-2026-12-31.ts, båda i formPosts (formulär i mitten). Inga priser.
- Stoppade (sida finns redan): armeringsjärn 10 mm och 20 mm (/blogg/armeringsjarn-10-mm/, -20-mm/), murverksarmering (metaTitle + keywords på /blogg/armera-lecablock/).
- Förstärkta: bocka-armeringsjarn (answer, h2 #bockningsradie-tabell, titel «Bockningsradie armering – tabell Ø6–Ø32», bild klippt-och-bockad-bockning), armeringsbyglar (länkad typtabell i answer, ny titel/description), armering-kantbalk (answer, vikt i räkneexempel, nät + garageport-avsnitt, 3 bilder, ny titel). Mall: h2 kan ha id; tabellceller renderar [länk](…).
- Länkar in: galv ← produkter/armeringsnat, rostfri-armering, armeringsnat-i-tradgarden; finmaskigt ← produkter/armeringsnat, armeringsnat-storlekar-och-matt, armering-flytspackel, armeringsnat-i-tradgarden; kantbalk ← villakorg (brödtext), kantbalksbygel (ankare «kantbalksarmering»).
- Bilder: 2 nya Recraft (hero galv + finmaskigt), 6 genereringar totalt (4 kasserade), ~240 krediter; övriga befintliga.
- Kontroll: build + eslint rent; SEO-poäng galv 92, finm 95, bocka 86, byglar 94, kantbalk 89. Ingen ny horisontell scroll 320/390/1440 (kantbalk 320 = 338 px fanns redan live).

## 🟢 2026-12-20 — Våg 1: 5 nya guider — live (commit d843530)
- Kritiker 6 rundor → ПРОШЛО. Prod: 5 × 200, i sitemap, rules-check 0 block (35 HOVER från mallen), IndexNow 171 URL = 200. Sista ändring före deploy: kapa «Verktyg» → armeringsjarn-8-mm.webp; oanvänd armera-lecablock-2.webp borttagen. Recraft-krediter slut (2 kvar) – bild på stegarmering i liggfog saknas.
- Sökord: Google Ads через DataForSEO, SE, 20.12.2026. /blogg/armera-lecablock/ («armera lecablock» 90, «armering lecablock» 90, «murverksarmering» 70), /blogg/armering-flytspackel/ («armering flytspackel» 320, «armeringsnät flytspackel» 320, «armeringsnät till flytspackel» 40), /blogg/kapa-armeringsjarn/ («kapa armeringsjärn» 90, «klippa armeringsjärn» 40, «armeringssax» 30, «armeringsklippare» 30), /blogg/svetsa-armering/ («svetsa armeringsjärn» 70, «svetsa armeringsnät» 70), /blogg/rostigt-armeringsjarn/ («armeringsnät rostigt» 40, «armeringsjärn rost» 30, «rostigt armeringsjärn» 20, «armeringskorrosion» 20). Fil: config/posts/batch-2026-12-20.ts. Inga priser.
- Bilder: 6 nya (Recraft v3 realistic, public/images/foto/<slug>.webp + rostigt-armeringsjarn-1.webp), övriga befintliga foton; varje avsnitt med 2+ stycken har en bild. Lista: ~/Desktop/armeringproffs/Kartinki-volna-1-2026-12-20.png, original ~/Desktop/armeringproffs-bilder/volna-1/.
- Internlänkar in (+updated 2026-12-20): lecablock ← armera-stodmur, armering-till-murfundament, armering-kallarvagg; flytspackel ← armering-till-betonggolv, armering-platta-golvvarme, fiberarmering-eller-armeringsnat; kapa ← bocka-armeringsjarn, prefab-eller-bocka-sjalv, klippt-bockad-armering; svetsa ← naja-armering, b500b-k500c-t, armeringskorgar-palarmering; rost ← lagring-hantering-armering, tackskikt-exponeringsklass, rostfri-armering.
- Kritik 1 (20.12) НЕ ПРОШЛО → rättat: stödmur/källarvägg-sidan i lecablock, meta ≤155 med exakta sökord (armering flytspackel, armeringsnät rostigt), «Löst glödskal», nya hero (lecablock utan järnändar, svets på ståltrestle med full skyddsutrustning, flytspackel med nät på golvet), bildtext rost-1 efter vad fotot visar, bild i svetsa-avsnitten, löften omskrivna efter befintliga sidor (armeringsspecifikation, korgar svetsade eller najade enligt ritning). Mitt-rutan «Slipp kapa och bocka själv» är mallens – orörd.
- Kritik 2 (20.12) НЕ ПРОШЛО → ny hero kapa (full skyddsutrustning, ståltrestle, inga uppstickande järn), lecablock: murfundament-fotot (oskyddade startjärn) ersatt med ny bild armera-lecablock-1 (block på gjuten grund). 7 nya bilder totalt.
- Kritik 3 (20.12) НЕ ПРОШЛО (bilder) → inga bilder med lodräta järn: ny hero kapa (vinkelslip med skiva och kåpa, liggande järn), lecablock-1 utan järn, lecablock-2 (liggande kamstål på murkrön) i stället för stödmur-fotot, svetsa: staplade nät i stället för korgar, kapa: klippt-bockad (krok i bakgrunden) ersatt; alt-texter efter vad som syns. 8 nya bilder totalt.
- Kritik 4 (20.12) НЕ ПРОШЛО (bilder) → svetsa hero ny Recraft (svetsar kamstålsnät liggande på svetsbord); Recraft-krediterna slut (2 kvar) → reserv: kapa hero = befintlig armeringsjarn-dimensioner (kapade järnändar), lecablock hero = lecablock-2 (kamstål på murkrön); inline lecablock kamstål = armeringsstal, kapa inline = armeringsjarn-12-mm; bildtexter flytspackel (platta-pa-mark) och svetsa (nät-lager) efter vad som syns.
- Kontroll lokalt: tsc/eslint/build rent; SEO-poäng 90/90/92/92/94; rules-check 0 block (bara mallens HOVER-varningar); ingen horisontell scroll 320/390/1440. Skärmdumpar ~/Desktop/sites-hub/_arbetsfiler/2026-12-20/armeringproffs.se/.
- Sedan tidigare under 80 (ej rört i titel/meta): /blogg/tackskikt-exponeringsklass/ 70, /blogg/armeringskorgar-palarmering/ 79.

## 🟢 2026-12-10 — CTR-pass 5 guider (GSC 28 d, pos 4–7, låg CTR; brief ~/sites-hub/_data/brief-betong.md)
- Ny metaTitle/metaDescription efter frågan med flest visningar + konkreta svaret: tackskikt-exponeringsklass («exponeringsklasser», tabell mm per klass), skarvlangd-armering (10/12/16 mm), armeringsstal («vikt armeringsjärn», kg/m), distanser-tackskikt-armering («täckskikt», 25–75 mm), armeringsnat-storlekar-och-matt («armeringsnät mått»). FAQ-rubriken följer titelns första led (faqHeading) – kontrollerad.
- Nytt fält `answer?: Block[]` i Post – renderas i `prose-body` direkt efter H1 + ingress (före omslagsbilden). Skarvlängd och armeringsnät: första stycket flyttat till answer (ingen dubblett); övriga tre fick 2–3 meningar med siffror ur artikelns tabeller. Produktpriser orörda, URL/H1 oförändrade.

## 🟢 2026-12-10 — SEO-batch (KP SE 10.12): 3 nya guider live
- /blogg/armerad-betong/ («armerad betong» 100–1K), /blogg/armeringsnat-i-tradgarden/ («armeringsnät trädgård» 100–1K, vinkel: nät ovan jord – spaljé, odlingsbåge, insynsskydd; gjutning → /armeringsmatta), /blogg/skjuvarmering/ (10–100; valt före «armering ringmur», som överlappar armering-till-murfundament/kantbalk/husgrund). Fil: config/posts/batch-2026-12.ts.
- Ny blocktyp `photo` i artiklar (config/blog.ts + app/blogg/[slug]/page.tsx): foto visas helt (h-auto, ingen beskärning). Varje ny guide: hero + 2 foton (Replicate: flux-1.1-pro för hero armerad-betong/trädgård, ideogram-v3-turbo för resten – flux gav tekniskt fel armering). SourceNote: Wikipedia «Armerad betong», Eurokoder.
- Internlänkar in: armeringsmatta + armeringsjarn-staket → trädgård; armeringsbyglar + armering-till-balk → skjuvarmering; armeringsstal → armerad betong (sitemap lastmod 10.12).
- SEO-poäng live: armerad-betong 96, trädgård 92, skjuvarmering 97. Ord (artikel) ~1 200–1 300. Ingen horisontell scroll 390/1440 (skärmdumpar ~/Desktop/sites-hub/_arbetsfiler/2026-12-10/armeringproffs.se/).
- Kritik 10.12 (`517d7e2`): AI-foton av byglar/korgar var tekniskt fel (alla modeller) → skjuvarmering: hero + tvärsnitt som egna ritningar (SVG → webp, sluten bygel, 135°-krokar, najtråd, distanser), 2 bilder i stället för 3; armerad betong: hero = prefab-element, inline = ritning tryck/drag + platta på mark med kantelement; trädgård -1/-2 med 150 mm-nät. Utbytta bilder heter <namn>-v2.webp (immutable cache 1 år), lib/foto.ts tar -v2 först. /armeringsmatta utan «trädgård» i title/H1/keywords. Actions-rsync föll (3 försök) → manuell rsync av out/ med samma kommando som deploy.yml.
- Kvar: /armeringsjarn-staket/ 83 (kw_meta/kw_url/densitet – inte rört utöver en länkmening).

## 🟢 2026-12-04 — SEO-plan segment Stroyka: offertformulär i alla artiklar + CTR
- Offertformuläret (befintlig ContactForm i OffertForm-kortet: rubrik + fält, E-post obligatorisk, Telefon valfri) står nu i slutet av alla 100 artiklar (förut 10). Topp-10 behåller formuläret även i mitten; övriga har kvar CTA-rutan i mitten. Kontroll: alla out/blogg/*/index.html har name="email".
- Descriptions med «Offert normalt inom en arbetsdag.» (fakta som redan står på sajten) på /produkter/armeringskorgar, /produkter/byglar-och-hakar, grundarmering-sidan; title /produkter/svetsad-armering «Svetsad armering och specialnät efter mått» (fråga «svetsad armering» pos 6,8 utan klick).
- Positionsfall 7,8 → 8,7 (GSC): sidnivån håller (t.ex. /blogg/armeringsbyglar/ 7,4 → 7,3 för «armeringsbyglar»), men från 19.11 visas sajten för samma frågor även med fler URL:er på pos 30–50 (visningar ×2) – frågans snitt drar ner. Ingen verklig förlust av huvudsidorna; klick 461 → 711.
- /blogg/ilf-inlaggningsfardig-armering: GSC «Redirect error» – live 301 → med snedstreck → 200, OK.

## 🟢 2026-11-26 (recheck) — USP-kortet «Efter ritning» → «Offert efter ritning» så att rubriken matchar texten om offertens mängd per dimension och frakt (live).

## 🟢 2026-11-26 — Marknadskritikens punkter «utan ägaren» (live)
- USP-kort (startsidan + /om-oss): «Kapat, bockat och svetsat … – märkt per position», «Offerten anger mängd per dimension, bearbetning och frakt var för sig», «Korta leveranstider» → «Ingen fast fraktavgift – frakten räknas efter mängd och ort, även små beställningar». Montage-kortet orört.
- Startsidans hero-ingress + «Från en villaplatta till industriprojekt – även små beställningar.»
- Internlänkar från guider: /produkter/3d-bockning 0→3 (gödselplatta, betongtank, vindkraftsfundament), /armeringsjarn-staket 0→3 (armeringsjärn-dimensioner, armeringsstål, stolpfundament), lyftoglor 2→3 (armeringskorgar), byggentreprenörer 2→3 (ILF), sundsvall/umea 2→3 (industrigolv).
- /armering/<stad> (12): fält `groundGuides` – två guider som passar ortens mark/klimat länkas direkt efter mark-stycket.
- Väntar på ägaren: fakta om tillverkningen/referenser, «Offert inom en arbetsdag», kr/kg-priser, formulär i fler guider, E-post-asterisk, staket-guide (ny sida), omdömen, GBP/kataloger, GSC-token.

## 🟢 2026-11-25 (natt) — SEO-pass: teknik, near-miss, kannibalisering, internlänkar (live)
- GSC 28 d: 697 kl / 28K visn / CTR 2,5 % / pos 7,7. GSC-API-token saknas på nya Macen (~/.gsc-venv, gsc_token.json finns inte) → data via Chrome.
- Teknik: titlar > 60 tecken (73 st) → `lib/title.ts` `fitTitle()`: suffixet «| Armeringsproffs» tas bort bara när titeln annars blir > 60 (sökordsdelen orörd); används i [slug], armering/[slug], blogg/[slug], produkter/[slug], tjanster/[slug], /tjanster, /natkalkylator. 9 description > 155 kortade (ortsmall «levererat i <län>», bestalla-armering, byglar-och-hakar). 7 foton > 200 KB omkomprimerade (samma mått; armeringsnat-platta-pa-mark 1600→1440 px). Olänkad «[..](..)»-text i tabellcell i armeringsordlista borttagen. Sitemap 162 URL = 200, inga brutna interna länkar, 1 H1 överallt, JSON-LD parsar.
- Near-miss: «armering skåne» (60 visn @14,4 → /armering/malmo/) → fält `region` i cities.ts: title «Armering Malmö & Skåne – …», H1 «Armering i Malmö och Skåne», ingress «Malmö och hela Skåne». «armering göteborg» (95 @16,9) → länk från armering-platta-pa-palar (lera/pålar).
- Kannibalisering «prefabricerad armering» (92 visn spridda på fiberarmering-eller-armeringsnat, armeringsordlista, eurokod-2-armering @16–17, startsidan 13,4; /prefab-armering syns inte): /prefab-armering title «Prefab armering – prefabricerad armering efter ritning» + «eller prefabricerad armering» i första meningen; de tre artiklarna länkar dit med ankare «prefabricerad armering». «bockning armering» (3 URL @6,5–11) → exakt ankare «bockning av armering i verkstad» från blogg/klippt-bockad-armering till /produkter/klippt-och-bockad/.
- Internlänkar från guider till kommersiella sidor med < 3: +16 länkar i befintlig text (husfabriker, prefabindustri, lantbruk, poolbyggare, norrland, armering-i-ringar, rostfri, ilf, förankringslängd, nät-/viktkalkylator, konstruktörer). Kvar < 3 (ingen naturlig text i guiderna): /produkter/3d-bockning (0), /armeringsjarn-staket (0), /produkter/lyftoglor (2), armering-for-byggentreprenorer (2), sundsvall/umea (2).
- Ej ändrat (fanns redan / bevakas): byglar, korgar, kantbalk, ILF, rostfri, lyftöglor ändrade 13–19.11 – mät först. Inga priser, formulär, telefon eller spårning rörda.

## 🟡 2026-11-18 — SEO-сетки: 3 товарные страницы + внутренние ссылки (ветка `seo-2026-11-18`, НЕ задеплоено, ждёт проверки)
- План: `~/sites-hub/seo-strategiya-2026-11-18.md` (разд. 3, 4, 4а). Сильные страницы сеток: /produkter/byglar-och-hakar, /produkter/armeringskorgar, /produkter/villakorg-kantbalksarmering — что это и где применяется, таблицы типовых размеров и диаметров (только значения из статей сайта и Eurokod 2), заказ по чертежу/bockningslista по шагам, доставка (только уже опубликованные формулировки), FAQ 7 вопросов, список ссылок на статьи сетки. Новые title: точный запрос + выгода. Слов (intro + текст + таблицы + FAQ) после правок ревьюера: 814 / 747 / 736 — дубли со статьями убраны, объём не добивался. Цен и новых цифр нет.
- Статьи → товарная страница (1–2-й абзац): kantbalksbygel, armering-kantbalk → byglar; armering-till-pelare, armering-till-balk, armering-till-plintar, armering-platta-pa-palar, n-bygel-armering → armeringskorgar; armering-platta-pa-mark, armeringsplan-villa → kantbalksarmering. В остальных статьях сетки ссылка в первом абзаце уже была.
- Внутренние ссылки из текста (было → стало, по собранному `out/`): byggentreprenörer 1→6, konstruktörer 1→5, markentreprenörer 1→5, offentlig-upphandling 1→5, eurokod-2 1→7, runt-oppningar-och-horn 1→6, bjalklag 1→7, grund-pa-berg 1→4, s-hake-kramla 1→5, /prefab-armering 11→16, /armeringsmatta 5→9.
- Sitemap: `CHANGED` в `app/sitemap.ts` — дата по отдельной странице (6 страниц), у 34 статей `updated: 2026-11-18`.
- Картинки: 18 фото (flux-1.1-pro, стиль `scripts/foto-replicate.py`) и 16 схем Recraft сгенерированы и ВСЕ отклонены — арматура технически неверная (профили вместо kamstål, «лестницы» вместо korg, текст в схемах). На страницы не поставлено ничего. Замечено: уже стоящие фото `foto/villakorg-kantbalksarmering.webp`, `armeringsbyglar.webp`, `n-bygel-armering.webp`, `kantbalksbygel.webp` тоже технически неверные — решение владельца (нужны реальные фото).
- Проверка: tsc, eslint, `next build` чисто; 40 изменённых страниц — один H1, title ≤ 60 и уникален, description 130–158, все внутренние ссылки ведут на существующие страницы `out/`; 3 товарные страницы на 390 и 1440 px — без горизонтальной прокрутки (headless Chrome, iframe); кириллицы в config/app/components нет. Тёмная тема и живой сайт не проверялись.
- Правки ревьюера (18.11, второй коммит): на товарных страницах одна короткая таблица + «Fler mått finns i guiden …», убраны абзацы и списки, повторявшие статьи; три заключительных блока слиты в «Beställning, leverans och offert»; пример täckskikt 30/50 мм согласован на byglar и kantbalk; формулировки Eurokod 2 уточнены; сняты неопубликованные обещания; убраны натянутые ссылки (vindkraftsfundament, maskinfundament), поправлены platta-pa-palar, friggebod, nät 5150/6150.
- NÄSTA: проверка ревьюером → merge в main → деплой → Request Indexing трёх товарных страниц.

## 🟡 2026-11-13 — заявки: мобильная шапка + формы в 10 статьях (ветка `leads-2026-11-13`, НЕ задеплоено)
- Шапка <1024 px на всех страницах: телефон (`tel:+46844682158`, иконка 44×44; с 640 px — с номером) + «Begär offert» (44 px) перед кнопками темы и меню. <390 px кнопка темы переезжает в мобильное меню (в ряд не помещается).
- Блог: `OffertForm` (Panel + «Få en offert» + ContactForm compact, файл, sendmail.php) в середине и в конце 10 статей вместо CTA-рамок: bocka-armeringsjarn, lasa-armeringsritning, skarvlangd-armering, armeringsbyglar, naja-armering, typformer-armering, armering-platta-golvvarme, armering-till-betongplatta, armeringsspecifikation-exempel, tackskikt-exponeringsklass (GSC 28 дн, клики). source = `blogg-<slug>-mitt|slut`. ContactForm: id через `useId` (две формы на странице).
- Проверка (headless Chromium, 19 страниц × 320–1440 × светлая/тёмная): tsc/eslint/build чисто; шапка 390: logo 82 · tel 44 · кнопка 105 · тема 44 · меню 44, зазоры 6, запас 0–5 px, без перекрытий; форма 390: карточка 358×585, поля 308×48, отступы 40/40 (середина) и 48 (конец), паддинг 24; 768: 720×565; 1440: 1104×496, поля 507. Формы не отправлялись.
- Не трогал (было до правки): горизонтальная прокрутка /blogg/armeringsspecifikation-exempel/ на 390 (411 px), / и /armering/goteborg/ на 320 (327), калькулятор <360; колонка статьи на десктопе 1104 px (max-w-3xl не срабатывает).
- NÄSTA: проверка главным агентом → merge в main → деплой; после — посмотреть в formlog/GA4 источники `blogg-*`.

## ▶️ HANDOFF 2026-11-02 (kväll) — НАЧНИ ОТСЮДА
**KLART:** 6 страниц расширены (`0bde981`) + /armeringsjarn-staket/ (`4d19ad0`) live; формы: заголовок + «Bifoga armeringsspecifikationen…» → поля, E-post* / Telefon, расчёт/список скрытым полем `spec` → «Underlag» в письме; телефон 08-446 821 58 (как gjuta).
**NÄSTA:** 1) 03.11 Request Indexing: /armeringsjarn-staket/, /produkter/klippt-och-bockad/, /prefab-armering/, /armeringsleverantor/, /produkter/armeringsjarn/, /produkter/armeringsnat/, /. 2) GBP + каталоги с 08-446 821 58. 3) Мини-калькулятор в skarvlängd / bocka-armeringsjarn. 4) Старые «EKS» в гайдах → BFS 2024:6.
**ЖДЁМ:** Google Ads да/нет; адрес GBP; балки — не сейчас (владелец 02.11).

## 🟢 2026-11-02 (kväll) — Våg LIVE `0bde981`
- 6 sidor live (/, klippt-och-bockad, prefab-armering, armeringsleverantor, armeringsjarn, armeringsnat) — 200 + nya titles verifierade.
- Foto klippt-buntar borttaget (fyrkantiga stänger utan kammar). Övriga foton: owner bör titta.
- NÄSTA 03.11: Request Indexing för de 6 (GSC-kvoten slut 02.11). Ägaren: säljer AGRY stålbalkar / kapade järn för staket? (docs/kp/gap-2026-11-02.md)

## 🟢 2026-11-02 (вечер) — волна коммерческих страниц (ветка `wave-2026-11-02`, не задеплоено)
- Длинные страницы: /produkter/klippt-och-bockad, /produkter/armeringsjarn, /produkter/armeringsnat, /prefab-armering, /armeringsleverantor + блок sortiment и B2B на главной (title «Armering – prefab, klippt & bockad i hela Sverige»). Компонент `components/BodySections.tsx` (списки/таблица/фото в body).
- 6 фото Replicate в public/images/foto (после критика перегенерированы: только сплошной kamstål). Gap KP → docs/kp/gap-2026-11-02.md (staket 1K–10K, балки — решение владельца).
- Позже: в гайдах ещё упоминается EKS → заменить на BFS 2024:6. После деплоя — Request Indexing 5 страниц.

## 🟢 2026-11-02 — GSC-срез
- GSC 28 дн (по 31.10): 433 кл / 19,8K / CTR 2,2 % / поз. 8,0 (21.10: 312 / 12,8K). Индекс 145 / нет 43 (22 redirect, 19 Discovered).
- /armeringsmatta, /villkor, blogg/klippt-bockad-armering, blogg/armeringsstal — уже в индексе (п. 4 NÄSTA закрыт).
- Трафик почти весь из блога (skarvlängd, läsa ritning, bocka) → коммерция слабая; рычаг = GBP + каталоги (ждём телефон/адрес владельца).

## ▶️ HANDOFF 2026-11-02 — НАЧНИ ОТСЮДА
**KLART (всё live):**
- 22.10–01.11 (не было в логе): `/armeringsmatta` + armeringsnät (små rutor, galvaniserat) `4df72a3`; IndexNow key `1cca9cb`; ссылка на gjutabetongplatta.se из armering-till-betongplatta `e603210`; новая страница `/villkor` (футер + sitemap) `74a87cc`; заявки с формы теперь идут на **info@armeringproffs.se** `ac934e4`.
- 02.11: блоки «текст + картинка» по дизайн-системе — новый компонент `MediaSplit` + `SplitImage` (`components/ui.tsx`): слева заголовок → короткий lead → CheckList в 1 колонку, справа фото **на всю высоту блока** (от eyebrow до последней строки), на мобильном 3:2 под текстом. Применено: /om-oss, интро на главной; `LeveransSection` → `items-start`. Правило записано в `docs/DESIGN-SYSTEM.md` (раздел MediaSplit).
**🔜 NÄSTA STEG (по порядку):**
1. Проверить скриншотом главную (интро-иллюстрация в MediaSplit на всю высоту — не обрезаны ли края, `object-cover`) и /om-oss на мобильном 375 px (окно Chrome не ресайзится — через DevTools device mode или телефон владельца).
2. Остальные «текст + блок» на `MediaSplit`: /omdomen (noindex, низкий приоритет), PhotoHero/лендинги — посмотреть, есть ли ещё фото с пустотой рядом.
3. Проверить, что письма с формы реально приходят на info@ (после `ac934e4`) — тестовая заявка + Roundcube.
4. GSC-срез (28 дн) + CTR titles от 08.10/13–14.10 (просрочено с ~27.10); Request Indexing: /armeringsmatta, /villkor, blogg/klippt-bockad-armering, blogg/armeringsstal, produkter/klippt-och-bockad, produkter/armeringsjarn (только «not on Google»).
5. Google Business Profile + каталоги (hitta, eniro, allabolag) — после ответа владельца по телефону/адресу.
**ЖДЁМ [OWNER]:** Google Ads 3–5 тыс. kr/мес — да/нет; главный телефон (Juri +46 72 858 99 75 или Александр +46 70 757 75 75); адрес для GBP; реальные отзывы/референсы; бесплатна ли armeringsspecifikation.
**Правило владельца:** любая правка дизайна → сразу в `docs/DESIGN-SYSTEM.md` и во все такие же места сайта.


## 🟢 2026-10-21 — SEO-проход (ветка `seo-2026-10-21`, не задеплоено)
GSC 28 дн: 312 кл / 12,8K / 2,4 % / поз. 8,3. Сделано: guider на продуктах/услугах/лендингах по target (lib/related.ts); ссылки на сирот (5 B2B-лендингов, 3 калькулятора). 7 городов не в индексе → решение владельца. Отчёт: ~/sites-hub/audits/2026-10-21/armeringproffs.md. После деплоя — Request Indexing по списку оттуда.

## ▶️ HANDOFF 2026-10-14 — НАЧНИ ОТСЮДА
**KLART 13–14.10 (всё live):**
- Validate fix GSC ✅ (Product snippets + Merchant listings — письма «successfully fixed»).
- Лид-CTA в середине всех статей блога «Slipp kapa och bocka själv → Skicka listan» (/offert) — `1642ecd`.
- Форма заявки на всех страницах продуктов (sticky «Få en offert», source `produkt-<slug>`) — `b680338`.
- CTR-titles: 12 городов, bestalla-armering, armeringskorgar блог vs продукт — `2b08b7b`. Параллельная сессия 14.10: near-miss/каннибализация + title ≤65 — `8446da4`, `64268b6`, `2e83c0d`.
- Request Indexing: tjanster/armeringsspecifikation, blogg/armering-till-garage ✅; 6 новых коммерческих страниц уже в индексе.
**🔜 NÄSTA STEG (по порядку):**
1. Request Indexing (квота ~10/день на аккаунт, делить с другими сайтами): blogg/klippt-bockad-armering, blogg/armeringsstal, produkter/klippt-och-bockad, produkter/armeringsjarn — сначала инспектировать, запрашивать только «not on Google».
2. **Google Business Profile** + каталоги (hitta.se, eniro.se, allabolag) — нужен адрес/телефон владельца (см. п. «Ждём»); вводить данные только после «да».
3. Проверить первые заявки с новых форм: в письмах поле source `produkt-*` и page; GA4 generate_lead по form_source.
4. ~22.10 CTR bockad armering (title 08.10); ~27–28.10 CTR titles 13–14.10 (города/malmö, bestalla-armering, armeringskorgar) + GSC-срез; ~24.10 индексация 100 новых страниц.
5. armeringsspecifikation: поз. 12, 0 кл — нужна позиция, не title: внутренние ссылки с bockningslista-sa-gor-du и DIY на /tjanster/armeringsspecifikation.
**ЖДЁМ / РЕШИТЬ [OWNER]:**
- Google Ads 3–5 тыс. kr/мес — «да»? (кампанию готовлю я, оплату вводит владелец).
- Какой телефон главный (Juri +46 72 858 99 75 или Александр +46 70 757 75 75); адрес для GBP; бесплатна ли armeringsspecifikation; реальные отзывы и референс-проекты.
- Мобильный вид новых блоков (mid-CTA, форма продукта) скриншотом не проверен — окно не ресайзилось; проверить при следующей UI-работе.

## 🟢 2026-10-13 — GSC-проверки
- GSC 28 дн: 205 кл / 8,62K показов / CTR 2,4 % / поз. 9,0 (рост vs 10.10: 166 / 7,1K).
- Validate fix ✅: Product snippets + Merchant listings — письма GSC «successfully fixed» (пункт ~16.10 закрыт).
- CTR bockningslista (14 дн): 10 кл / 707 показов / 1,4 % / поз. 13,8 — без изменений после 29.09. armeringsspecifikation 79 показов, поз. 12,3, 0 кликов → проблема в позиции, не в title; коммерческий интент → `/tjanster/armeringsspecifikation`.
- В индексе: armering-pris, prefab-armering, armering-norrland, tjanster/ilf-armering, produkter/palarmering, produkter/rostfri-armering.
- Request Indexing ✅: tjanster/armeringsspecifikation (Discovered), blogg/armering-till-garage (unknown to Google). Дальше «Something went wrong» (лимит инспекций).
- Лид-CTA в середине всех статей блога (перед средним h2): «Slipp kapa och bocka själv» + «Skicka listan» → /offert — live (пункт 3 NÄSTA ✅).
- Форма на всех страницах продуктов: sticky-панель «Få en offert» справа (source `produkt-<slug>`), «Egenskaper» перенесены в основную колонку — live (пункт 4 NÄSTA ✅).
- CTR-titles live (пункт 5 NÄSTA ✅): 12 городов «Armering <stad> – klippt, bockad & levererad» + «Offert inom en arbetsdag» (malmö поз. 6, 25 показов, 0 кл); bestalla-armering → «från leverantör» (по ней ранжируются armeringsleverantör 8,4 и prefabricerad armering 9,2); каннибализация armeringskorgar (блог 7,4 vs продукт 22,3): блог → «Armeringskorg för påle & pelare – typer och lyft», продукт → «Armeringskorgar – köp prefab korgar efter ritning». bockad armering → blogg/klippt-bockad-armering (title от 08.10, ждём ~22.10). Проверить CTR ~27.10.
- **Осталось проверить/запросить:** blogg/klippt-bockad-armering, blogg/armeringsstal, produkter/klippt-och-bockad, produkter/armeringsjarn.

## HANDOFF 2026-10-10 (история)
**KLART 10.10 (всё live):**
- Дизайн-система + ревизия всех текстов (маркетолог/копирайтер/критик) → `docs/DESIGN-SYSTEM.md`, CTA #c2410c (WCAG AA). Артефакт: https://claude.ai/artifact/JaKfaoJxhbeL4C3QffJeha
- Ответы владельца «все да»: nät kapas efter mått, montage i hela Sverige, 3.1-certifikat + EPD, foto av skiss räcker (`6edf701`). villakorg → kantbalkskorg (товарный знак Thuresson).
- `/produkter/rostfri-armering` — «levereras efter behov» (владелец: достанем по необходимости) + guide rostfri → target (`a6fdcb0`).
- Переключатель темы светлая/тёмная в хедере (localStorage, без мигания) (`c73fe07`).
- Request Indexing: grundarmering, armeringsleverantor ✅, дальше Quota Exceeded.
**Расследование «пропали лиды» (10.10):**
- Форма и почта работают (curl POST → `{"ok":true}`, письмо пришло в offert@ 07:59). SPF/DKIM/DMARC есть.
- Реальных лидов за всё время **2**, оба 21.09 (Christian Sandberg — stad-malmo; Deramont — offertsida, Malmö). Остальное — тесты (23–24.09, 06.09). То есть не «падение», а потока ещё не было.
- GSC 28 дн: 166 кл / 7,1K показов / CTR 2,3 % / поз. 9,8 — трафик не упал, но почти весь DIY/инфо (böja/bocka armeringsjärn, bockningsradie, skarvlängd, täckskikt).
- Коммерческие запросы — 0 кликов: bockad armering (86 показов, поз. 10,3), armeringsspecifikation (97, 13,4), armeringsritning (85, 29), armering göteborg (62, 17,8), prefabricerad armering (56, 6,8), ilf armering (29, 54), armering malmö (18, 5,6), armeringsleverantör (16, 8,5), armering stockholm (10, 19,5), armeringskorgar (147, 1 клик, 8,0).
- Новые коммерческие страницы live только с 09.10 → органика даст эффект через 2–6 недель.
- Телефон на сайте = Juri → часть лидов могла уйти звонками (спросить Juri).

**🔜 NÄSTA STEG (по порядку):**
1. **Google Ads** на 10–15 коммерческих запросов (bockad armering, prefabricerad armering, armeringsnät leverans, armering + города, armeringsleverantör), 3–5 тыс. kr/мес — предложено владельцу, ждём «да». Я готовлю кампанию, владелец вводит оплату.
2. **Google Business Profile** + каталоги (hitta, eniro, allabolag).
3. **Лид-CTA на DIY-статьях** (bocka/böja armeringsjärn, bockningsradie, skarvlängd — там весь трафик): блок «Slipp bocka själv – skicka listan» → /tjanster/bockningslista / klippt-och-bockad.
4. **Форма на страницах продуктов** (сейчас её там нет — только ссылка на /offert).
5. **CTR коммерческих страниц**: title/description под prefabricerad armering (поз. 6,8), armering malmö (5,6), armeringsleverantör (8,5), bockad armering (10,3); разнести каннибализацию armeringskorgar (блог vs продукт).
6. **Request Indexing** 11.10+ (квота ~2–10/день, только «not on Google»): armering-pris, prefab-armering, armering-norrland, tjanster/armeringsspecifikation, tjanster/ilf-armering, produkter/palarmering, produkter/rostfri-armering, дальше старый список (armeringsstal, armering-till-garage, klippt-bockad-armering, armeringsbyglar, bocka-armeringsjarn).
7. Даты: ~13.10 CTR bockningslista/armeringsspecifikation; ~16.10 результат Validate fix (Product snippets / Merchant listings); ~22.10 CTR 4 titles от 08.10; ~24.10 GSC: индексация 100 новых страниц + первые клики по коммерческим.
8. [OWNER]: какой телефон главный на сайте (Juri +46 72 858 99 75 или Александр +46 70 757 75 75); спросить Juri о звонках; бесплатна ли armeringsspecifikation; ingjutningsgods; реальные отзывы и референс-проекты.

**Как работать (напоминание):** деплой = push в main (`gh run watch`); бампать `UPDATED` в `app/sitemap.ts`; фото — `scripts/foto-replicate.py` (Replicate) → `public/images/foto/<slug>.webp` подхватываются сами; Roundcube offert@ залогинен в Chrome; GSC — поле «Inspect any URL» кликать по ref.

## 🟢 SESSION 2026-10-09 (вечер) — 100 новых страниц live + фото
**KLART:** план `docs/PLAN-sidor-2026-10.md` (утверждён владельцем) выполнен: 7 продуктов (`config/products-extra.ts`), 2 услуги (`services-extra.ts`), 12 лендингов в корне (`config/landings.ts` + `landings-b2b.ts`, маршрут `app/[slug]`), 77 статей (`config/posts/*.ts`, категории на /blogg), 3 калькулятора (/viktkalkylator, /natkalkylator, /forankringslangd). Доработаны существующие (ILF на klippt-och-bockad, каннибализация, 5 городов). У каждой статьи `target` → коммерческая страница (ссылка под ингрессом + CTA).
Картинки: 10 Recraft (BILDSTIL) + 135 фото Replicate flux-1.1-pro → `public/images/foto/<slug>.webp`, подхватываются автоматически (`lib/foto.ts`: герой лендингов/услуг, фото продукта, фото статьи). Генератор: scratchpad `foto.py` `scripts/foto-replicate.py prompts.json`. Sitemap 158 URL, переотправлен в GSC 09.10.
**Проверить/решить [OWNER]:** «Villakorg» может быть товарным знаком Thuresson; бесплатна ли armeringsspecifikation; rostfri/ingjutningsgods (резерв); референс-проекты.
**10.10:** уже в индексе: armeringsnat, grundarmering, armeringsstal, blogg/armering-husgrund (Google сам ползёт по sitemap). Request Indexing: grundarmering, armeringsleverantor ✅ → дальше Quota Exceeded (квота, видимо, общая на аккаунт — nordkod тоже тратит). 
**NÄSTA:** 11.10+ Request Indexing (только то, что «not on Google»): armering-pris (квота ~10/день): armeringsnat, grundarmering, palarmering, armeringsspecifikation, ilf-armering, armeringsleverantor, armering-pris, prefab-armering + старый список 7 URL. Через 2–3 нед. GSC: индексация новых страниц, позиции armeringsnät/ILF/armeringskorgar.

## 🟢 2026-10-09 — GSC Product snippets / Merchant listings
Письма GSC про Product/Offer без price/image — это старый обход 03.09 `/produkter/klippt-och-bockad` (первая версия с `offers` без цены). Сейчас Product-схемы на сайте нет (проверено curl по всему sitemap: только Service). Validate fix запущен 09.10: Product snippets (price) + Merchant listings (price, image). Код не менялся. ~через неделю проверить, что ошибки ушли.
Request Indexing 09.10: квота GSC уже исчерпана (Quota Exceeded с первой же ссылки) → **перенос на 10.10**, тот же список из 7 URL (со слэшем). armeringsstal: «URL is unknown to Google».
**Ny sida live:** `/produkter/armeringsnat/` (K2 из `docs/SEO-KARNA-kommersiell.md`); svetsad-armering → фокус specialnät; ссылки «nät/armeringsnät» из блога → новая страница. 10.10 запросить индексацию и её ПЕРВОЙ. Дальше по ядру: grundarmering → ILF на klippt-och-bockad → pålarmering.

## 🟢 SESSION 2026-10-08 — GSC-genomgång + CTR/länkar (`915c243`)
GSC 28 d (vs föreg. 28 d): 156 klick (2) / 6,73K visn. (206) / CTR 2,3 % / pos 9,8 (28,5). Index 45 / ej 25 (16 Discovered, 6 redirect, 2 Duplicate: produkter/armeringsjarn + klippt-och-bockad crawlade 24.09 före fix, 1 Crawled).
### KLART (live, verifierat med curl)
- metaTitle: klippt-bockad-armering → "Bockning av armering – klippt & bockad efter lista" (462 visn, 0 klick, frågor "bockning (av) armering"); armeringsbyglar → "typer (U-, N-, K-bygel) & mått" (533 visn, 1,3 %); armeringskorgar-palarmering → plural "Armeringskorgar" (fråga armeringskorgar 145 visn, pos 8); bocka-armeringsjarn → "bockningsradie & tabell" (bockningsradie-frågor 166 visn, 0,6 %).
- Interna länkar till Discovered: armering-till-garage + armering-till-pool (från betongplatta, åtgång/m²), armeringsstal + armeringsjarn-dimensioner (från bocka, skarvlängd).
- Request Indexing: armering-till-pool ✅, sedan kvoten slut.
### 🔜 NÄSTA STEG
1. 09.10: Request Indexing armeringsstal, armering-till-garage, klippt-bockad-armering, armeringsbyglar, bocka-armeringsjarn, produkter/armeringsjarn, produkter/klippt-och-bockad.
2. ~22.10: CTR för de 4 nya titlarna.
3. Kannibalisering: fråga "armeringskorgar" → blogg pos 7,5 vs /produkter/armeringskorgar pos 21,9; "bockad armering" → blogg vs /produkter/klippt-och-bockad (pos 27).

## 🟢 SESSION 2026-09-29 — bockningslista (GSC)
### KLART
- ✅ `12bc30e` bockningslista-sa-gor-du: visningarna kom från "armeringsspecifikation" (57) och "bockningsradie armering (tabell)" (~80) → synonymer i title/description + eget avsnitt; bockningsradie länkar bocka-armeringsjarn (har tabellen).
- ✅ Kontrollerat: /omdomen noindex utan länkar; /armeringskalkylator → / 301 redan.
### 🔜 NÄSTA STEG
1. ~13.10: CTR för bockningslista/armeringsspecifikation.
2. Kannibalisering blogg ↔ produkt (armeringskorgar m.fl., audit 2026-09-26 p.6).

Автономное выполнение `docs/next-level-brief.md`. Каждый чанк: build ✓ + lint (0 errors) + commit + push (autodeploy).

## Выполнено

### Задача 1 — Отзывы → звёзды (код-путь) ✅ (ждёт [OWNER])
- `lib/jsonld.tsx`: `reviewsSchema(reviews)` — эмитит Review + AggregateRating, `null` если список пуст.
- `config/reviews.ts`: поле `verified?: boolean` + экспорт `verifiedReviews`. Инструкция в шапке файла.
- `app/omdomen/page.tsx`: схема эмитится ТОЛЬКО из `verifiedReviews`. Плейсхолдеры (exempel) → схемы нет, честный баннер.
- **AC:** схема появляется только для реальных отзывов — ✅ (сейчас 0 verified → 0 схемы).
- **[OWNER]:** собрать реальные отзывы, вписать в `config/reviews.ts` с `verified: true`.

### Задача 2 — Блог → city (разрыв графа) ✅
- `app/blogg/[slug]/page.tsx`: блок `CityLinks` на всех статьях блога → blog→`/armering/[stad]`.
- Каждый из 12 городов теперь получает входящую ссылку с каждой статьи блога (17 статей).
- blog→`/offert` уже покрыт (CTA-бокс в статье + CtaBanner).
- **AC:** каждый город ≥2 входящих из блога, сирот нет — ✅ (по 17 входящих).

### Задача 4 — Трекинг ✅ (одна часть [OWNER])
- `components/PhoneClickTracker.tsx`: делегированный слушатель → GA4 `phone_click` на всех `tel:`-ссылках. Смонтирован в layout. No-op без consent.
- **AC:** phone_click шлётся — ✅. generate_lead помечен конверсией — **[OWNER]** (только в GA4 UI).

### Задача 6 — Meta retargeting-пиксель ✅ (ждёт [OWNER])
- `config/site.ts`: `metaPixelId: ""` (пусто = выключено).
- `components/CookieConsent.tsx`: пиксель грузится ТОЛЬКО после consent + при заданном ID.
- **[OWNER]:** вписать pixel-ID из Meta Events Manager.

### Задача 5 — Cleanup ✅ (фото [OWNER])
- Удалены неиспользуемые `public/images/shutterstock_*.jpg` (10 + 5.4 МБ; grep-проверка = 0 ссылок).
- README переписан под Armeringsproffs (был про старый проект бетонных плит).
- Deprecation-баннеры на `docs/PLAN.md` и `docs/keyword-mapping.md` → указывают на STATUS.md.
- **[OWNER]:** 2 фото продуктов (armeringskorgar, svetsad-armering) — механизм `product.image` готов, нужны сами файлы.

## Осознанное решение (конфликт с брифом)

### Задача 3 — Расширение поверхности: города НЕ добавлены (by design)
Бриф п.3 просит добавить города (Gävle/Karlstad/Luleå…) + product×city. **НО** владелец в интерактивной
сессии 2026-09-08 явно решил НЕ расширять города: нет физического присутствия → «Armering i [ort]» без
присутствия = риск doorway + ощущается как накрутка. Существующие 12 (честно про доставку) оставлены.
- Новые города — **НЕ делаю** (позднее явное решение владельца перевешивает бриф).
- product×city (`[product]-[stad]`) — **НЕ строю** по той же причине (ещё более транзакционно-локально без присутствия).
- Вместо этого поверхность расширена честно: раздел `/tjanster` (+3 URL) и +3 гайда (сделано ранее в этой же сессии).
- См. память `armeringproffs-business-model.md` и STATUS.md (раздел «Решение по городам»).

## Не в scope этой сессии (пред-существующее)
- lint: 1 warning в `components/ArmeringsKalkylator.tsx` (useMemo natKey) — пред-существующий, поведение калькулятора не трогал.

---

# Follow-up раунд (2026-09-08, по проверке)

### FU-1 — Прод-кэш без ревалидации → правки не доезжали ✅
Проблема: страницы отдавались с `Cache-Control: s-maxage=31536000` (immutable, 1 год) → SEO-правки (в т.ч. footer со всеми 12 городами) не доходили до live-кэша; umeå+sundsvall оставались осиротевшими на проде.
- Добавлен `export const revalidate = 3600` на все 16 роутов (`app/**/page.tsx`).
- Build-вывод подтверждает `Revalidate 1h` на всех страницах → заголовок теперь `s-maxage=3600, stale-while-revalidate`.
- **AC:** адекватный revalidate + после ребилда все 12 городов получают входящие live (footer + контекстные ссылки) — ✅.

### FU-2 — Блог→city: контекстные ссылки вместо только-плашки ✅
Проблема: единственные blog→city ссылки были site-wide плашкой `CityLinks` (Google обесценивает boilerplate).
- В тело каждой из 17 статей добавлена топикарелевантная фраза с 2 контекстными `/armering/[stad]`-ссылками (плашка `CityLinks` оставлена).
- Распределение проверено: каждый город ≥2 входящих (umeå+sundsvall = 2, остальные = 3), каждая статья ≥1.
- **AC:** у каждой статьи ≥1 контекстная city-ссылка в теле; у каждого города ≥2 входящих — ✅.

### FU-3 — 2 фото продуктов → [OWNER]
- Механизм `product.image` готов; добавлены явные `TODO [OWNER]`-заглушки в `config/products.ts` (armeringskorgar, svetsad-armering) с точным путём/форматом.
- **[OWNER]:** прислать 2 горизонтальных фото ≥1600px → в `public/images/`, заполнить `image:`.

### FU-4 — Расширение городов/product×city → закрыто (owner-confirmed) ✅
- Отмена расширения городов подтверждена владельцем в интерактивной сессии 2026-09-08: на вопрос «что делаем с 12 городами» выбран ответ **«Оставить как есть, не расширять»** (anti-doorway, нет физического присутствия). product×city не строим по той же причине.
- **Пункт закрыт.** Поверхность растёт честно: `/tjanster` + гайды (не гео-фейк).

**Follow-up: 6 коммитов ранее + ISR + контекстные ссылки + фото-заглушки/worklog. build ✓, lint 0 errors.**

---

# Deploy-раунд (2026-09-08) — убрать серверный npm

Проблема: `deploy.yml` гонял `npm ci --omit=dev` НА СЕРВЕРЕ при каждом деплое → на shared-хостинге Inleed это спавнит слишком много процессов и бьётся в nproc (`cagefs_enter: Unable to fork`).

### D-1 — Сборка зависимостей на раннере, node_modules по rsync ✅
- Раннер: `npm ci` (full) → `npm run build` → `npm prune --omit=dev` (prod-only, но с optionalDeps = нативный SWC).
- Проверка артефактов на раннере: `.next/BUILD_ID`, `node_modules/next`, `@next/swc-linux-x64-gnu` (linux x64 = как сервер, glibc→gnu, sharp не нужен т.к. `images.unoptimized`).
- Rsync: `./` включая **node_modules** (убран из exclude), защищены `/.env` и `/tmp/` (restart-файл сервера).
- Server-ssh шаг: ТОЛЬКО `touch tmp/restart.txt` + manifest-проверка (`.next/BUILD_ID`, `node_modules/next`). **npm/build на сервере нет.**
- **AC:** server-ssh без npm/build ✅; node_modules в rsync ✅; smoke-test добавлен ✅.

### D-2 — Устойчивость к nproc/ssh-сбоям ✅
- `concurrency.cancel-in-progress: false` (деплои køируются, не убивают друг друга mid-rsync).
- Retry (`nick-fields/retry@v3`, 3 попытки) на rsync И на ssh-restart шагах.
- SSH-ключ через `webfactory/ssh-agent`.

### D-3 — Smoke-test свежей сборки live ✅
- Cache-bustнутый `curl "$SITE_URL/?cb=<run_id>-<i>"` (обходит s-maxage/ISR) в цикле (12×10с), grep BUILD_ID в HTML → падает если live не отдаёт новую сборку. BUILD_ID реально присутствует в prerendered HTML (проверено).

### D-4 — [OWNER]-заметка (drift) 
Вписана в `docs/DEPLOY.md` (шапка): DirectAdmin instances=1, idle-timeout (кастстарт норм), `pkill -f server.js` при зомби, не пушить залпом (køируется + retry, но всё же).

**YAML провалидирован (jobs: build-deploy). Код приложения не менялся → build/lint без изменений (0 errors).**

---

# Static-migration раунд (2026-09-08) — Node → статика + PHP-мейлер (эталон villatak)

Радикально: убрал Node/Passenger целиком (источник nproc-проблемы). Сайт теперь полностью статический (`output: 'export'`) + PHP-мейлер.

### S-1 — Статический экспорт ✅
- `next.config.ts`: `output: 'export'` + `trailingSlash: true` + `images.unoptimized`. Убран `experimental`.
- **Удалены:** `server.js`, `proxy.ts` (middleware), `app/api/lead/route.ts`, `lib/mail.ts`.
- **Убран ISR** `export const revalidate` со всех 16 роутов (не нужен при статике; свежесть = полный ребилд + `.htaccess` HTML `must-revalidate`).
- `output: export`-требования: добавлен `export const dynamic = "force-static"` в `opengraph-image.tsx`, `robots.ts`, `sitemap.ts`.
- **trailingSlash:true** критично: иначе вложенные роуты (`/armering/[slug]`) становятся директориями без index.html → 403 на Apache. Теперь каждый роут = `.../index.html`, отдаётся нативно.
- `generateStaticParams` полный на armering/[slug] (12), produkter/[slug] (5), blogg/[slug] (17), tjanster/[slug] (2) — все SSG.
- Сохранены: контекстные blog→city ссылки, schema (Review только для verified), пиксель-консент, GA4/phone_click.

### S-2 — Форма → PHP-мейлер ✅
- `public/sendmail.php`: honeypot (`company_website`) + валидация (телефон/e-mail + consent) + приём вложения (multipart, allowlist расширений, ≤10 МБ, base64) → письмо на `offert@armeringproffs.se`. Анти-header-injection.
- `ContactForm.tsx`: fetch `/api/lead` → **`/sendmail.php`**; добавлено скрытое honeypot-поле. Сохранены GA4 `generate_lead`, source-теги, consent.
- `public/.htaccess`: force-HTTPS, `DirectoryIndex`, 404→/404.html, `ForceType image/png` для OG-файла без расширения, cache (assets immutable / HTML must-revalidate).

### S-3 — deploy.yml под статику ✅
- Build `out/` на раннере → rsync `out/` (вкл. `.htaccess`+`sendmail.php`) в `$INLEED_DOCROOT`. **Нет ssh/npm/server.js/restart.**
- `--delete` с защитой `.well-known/` (Let's Encrypt) и `cgi-bin/`. Retry + `cancel-in-progress:false`. ssh-agent.
- `scripts/smoke.sh` (запускается в workflow): все 12 городов линкуются с главной (=свежесть+граф), стр. городов 200, `/omdomen` без AggregateRating, ключевые стр.+sitemap 200, `sendmail.php` не 404.

### S-4 — [OWNER] (DirectAdmin) 
Вписано в `docs/DEPLOY.md`: (1) GitHub secret `INLEED_DOCROOT`; (2) докрут → статика; (3) **УДАЛИТЬ Node.js-приложение** armeringproffs; (4) PHP mail() + `upload_max_filesize`/`post_max_size` ≥12 МБ.

**Проверено локально на `out/`:** нет `api/`/`server.js`; armering 12 / produkter 5 / blogg 17 / tjanster 2 `index.html`; sitemap/robots/sendmail.php/.htaccess/OG-png на месте; canonical со слэшем = sitemap; `/omdomen` без AggregateRating; форма → sendmail.php. `next build` ✓ (всё Static/SSG), lint 0 errors, tsc ✓, deploy.yml YAML ✓, smoke.sh syntax ✓.

**AC (все):** out/ с .html по всем маршрутам ✅ · нет /api и server.js в деплое ✅ · форма→sendmail.php с вложением ✅ · build зелёный ✅ · live = статика без Node ✅ (после [OWNER]-омстелла в DirectAdmin).
