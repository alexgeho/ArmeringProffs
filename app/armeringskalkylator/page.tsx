import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Section, PageHeader, DataTable, inlineLink } from "@/components/ui";
import { Breadcrumbs, CtaBanner } from "@/components/sections";
import { ArmeringsKalkylator } from "@/components/ArmeringsKalkylator";
import { FaqAccordion } from "@/components/FaqAccordion";
import type { Faq } from "@/config/faq";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/jsonld";
import { DIAMETERS, fmt, kgPerM } from "@/lib/rebar-calc";
import { OG_IMAGES } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Armeringskalkylator – nät, kamjärn & vikt",
  description:
    "Räkna armering till betongplatta: antal nät, kamjärn c/c, löpmeter och vikt i kg – plus vikt per meter Ø6–Ø32. Begär offert direkt på beräkningen.",
  alternates: { canonical: "/armeringskalkylator" },
  openGraph: { images: OG_IMAGES,
    title: `Armeringskalkylator – nät, kamjärn och vikt | ${site.company}`,
    description:
      "Fyll i måtten och få antal armeringsnät, kamjärn c/c, löpmeter och vikt. Begär offert direkt på din beräkning.",
    url: `${site.url}/armeringskalkylator`,
  },
};

const faqs: Faq[] = [
  {
    q: "Hur mycket väger armeringsjärn per meter?",
    a: "Vikten per meter räknas som 0,00617 × d² kg, där d är diametern i mm. Ø8 väger ca 0,395 kg/m, Ø10 ca 0,617 kg/m, Ø12 ca 0,888 kg/m och Ø16 ca 1,58 kg/m. Se hela tabellen för Ø6–Ø32 på den här sidan.",
  },
  {
    q: "Hur mycket armering går åt till min betongplatta?",
    a: "Armeringsnät köps i hela ark, i Sverige oftast 2,35 × 5 m. Antalet ark beror på plattans mått och överlappet mellan arken – vanligen minst två rutor, ca 300 mm för 150-nät. Kalkylatorn räknar antal ark, vikt och kantjärn när du fyller i längd och bredd. Med lösa kamjärn räknas antal stänger utifrån diameter och centrumavstånd (c/c). Exakt mängd ska följa konstruktionsritningen.",
  },
  {
    q: "Är värdena från kalkylatorn exakta?",
    a: "Nej, kalkylatorn ger riktvärden för att du snabbt ska få en känsla för åtgången och kunna begära offert. Exakt mängd, dimension och placering ska alltid följa en konstruktionsritning. Vi räknar gärna fram den exakta mängden åt dig.",
  },
  {
    q: "Kan jag beställa armeringen direkt?",
    a: "Ja. När du har fyllt i måtten följer beräkningen med offertförfrågan automatiskt. Lägg till din e-post, bifoga eventuell ritning eller bockningslista, så återkommer vi med pris och leveranstid för hela Sverige.",
  },
  {
    q: "Vilket armeringsnät ska jag välja?",
    a: "Till uterum och mindre plattor används ofta 5×150 (Ø5 mm), till garage- och villaplattor vanligtvis 6×150 (Ø6 mm) och till tyngre laster grövre nät. Läs mer i vår guide om armeringsnät – och låt en konstruktör bekräfta valet.",
  },
];

export default function KalkylatorPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Hem", href: "/" }, { name: "Armeringskalkylator" }]} />

      <PageHeader title="Armeringskalkylator" intro="Räkna nät, kamjärn och vikt" />

      <Section>
        <ArmeringsKalkylator />
      </Section>

      <Section muted narrow>
        <div className="prose-body">
          <h2>Så räknar kalkylatorn</h2>
          <p>
            <strong className="text-ink">Armeringsnät:</strong> nätet köps i hela ark, 2,35 × 5 m. Kalkylatorn lägger arken
            med det överlapp du anger (standard 300 mm – vanligen minst två rutor för 150-nät, se{" "}
            <Link href="/blogg/skarvlangd-armering" className={inlineLink}>skarvlängd och överlapp</Link>) och väljer den riktning som
            ger minst antal ark. Vikten räknas på trådarna i båda riktningarna. Kantjärn räknas på plattans omkrets gånger
            antal järn, med skarvar på ca 50 × diametern.
          </p>
          <p>
            <strong className="text-ink">Kamjärn c/c:</strong> antal stänger = (bredd − 2 × täckskikt) / centrumavstånd + 1, i båda
            riktningarna och per lager. Stänger längre än lagerlängden (6 eller 12 m) skarvas med omlottskarv – som tumregel
            ca 50 × Ø om du inte anger något annat. Vikten räknas med 0,00617 × d² kg/m.
          </p>
          <p>
            Värdena är riktvärden. Dimension, placering, täckskikt och skarvlängder ska alltid följa en
            konstruktionsritning. Vill du ha det exakt räknar vi fram det åt dig utifrån din ritning eller
            bockningslista.
          </p>

          <h2 id="vikt-per-meter">Armeringsjärn – vikt per meter</h2>
          <p>
            Teoretisk vikt för kamstål (B500B) enligt 0,00617 × d² kg/m.
          </p>
          <DataTable
            className="tabular-nums"
            caption="Vikt per meter för kamstål B500B"
            head={["Diameter", "kg/m", "kg per 6 m-stång", "kg per 12 m-stång", "m per ton"]}
            rows={DIAMETERS.map((d) => [
              `Ø${d} mm`,
              fmt(kgPerM(d), 3),
              fmt(kgPerM(d) * 6, 2),
              fmt(kgPerM(d) * 12, 2),
              fmt(1000 / kgPerM(d)),
            ])}
          />

          <h3>Läs mer</h3>
          <ul className="grid gap-2">
            <li>
              <Link href="/blogg/armering-atgang-per-m2" className={inlineLink}>
                Hur mycket armering går åt per m²?
              </Link>
            </li>
            <li>
              <Link href="/blogg/armering-till-betongplatta" className={inlineLink}>
                Armering till betongplatta – vilken typ och hur mycket?
              </Link>
            </li>
            <li>
              <Link href="/blogg/armeringsnat-storlekar-och-matt" className={inlineLink}>
                Armeringsnät – storlekar, mått och rätt val
              </Link>
            </li>
          </ul>
        </div>
      </Section>

      <Section narrow>
        <h2 className="type-h2 text-ink">Vanliga frågor</h2>
        <div className="mt-10">
          <FaqAccordion items={faqs} />
        </div>
      </Section>

      <CtaBanner />

      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Hem", url: site.url },
          { name: "Armeringskalkylator", url: `${site.url}/armeringskalkylator` },
        ])}
      />
    </>
  );
}
