import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { fitTitle } from "@/lib/title";
import { Section, PageHeader, inlineLink } from "@/components/ui";
import { Breadcrumbs, CtaBanner } from "@/components/sections";
import { ViktKalkylator } from "@/components/SmaKalkylatorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import type { Faq } from "@/config/faq";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/jsonld";
import { OG_IMAGES } from "@/lib/seo";
import { SourceNote } from "@/components/SourceNote";

const path = "/viktkalkylator";
const name = "Viktkalkylator armeringsjärn";

export const metadata: Metadata = {
  // Titel för kluster «vikt armering/armeringsjärn» (GSC 90 d t.o.m. 29.12.2026: 956 visn., 0 klick). Tabellen kg/m har /blogg/armeringsstal («Armeringsjärn – vikt per meter») – här leder «Viktkalkylator» för att inte krocka med den.
  title: fitTitle("Viktkalkylator armering – räkna vikt på armeringsjärn i kg"),
  description:
    "Räkna vikt på armering: välj Ø6–Ø32, längd och antal och få total vikt i kg. Vikt per meter: Ø10 0,617 kg, Ø12 0,888 kg, Ø16 1,58 kg.",
  alternates: { canonical: path },
  openGraph: { images: OG_IMAGES,
    title: "Viktkalkylator armering – räkna vikt på armeringsjärn i kg",
    description: "Dimension, längd och antal – få total vikt i kg för kamstål B500B.",
    url: `${site.url}${path}`,
  },
};

const faqs: Faq[] = [
  {
    q: "Hur räknar man ut vikten på armeringsjärn?",
    a: "Vikt per meter = 0,00617 × d² kg, där d är diametern i mm. Multiplicera med stånglängden och antalet stänger. Exempel: 50 st Ø12 à 6 m = 300 m × 0,888 kg/m ≈ 266 kg.",
  },
  {
    q: "Hur mycket väger en 6 m-stång armeringsjärn?",
    a: "Ø8 väger ca 2,4 kg, Ø10 ca 3,7 kg, Ø12 ca 5,3 kg och Ø16 ca 9,5 kg per 6 m-stång. En 12 m-stång väger dubbelt så mycket.",
  },
  {
    q: "Varför skiljer sig verklig vikt från kalkylatorn?",
    a: "Kalkylatorn ger teoretisk vikt. Standarden för armeringsstål tillåter en viss avvikelse i vikt per meter, och ribborna gör att verklig vikt kan skilja sig något. För frakt och offert räcker den teoretiska vikten.",
  },
];

const link = inlineLink;

export default function ViktkalkylatorPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Hem", href: "/" }, { name: "Armeringskalkylator", href: "/armeringskalkylator" }, { name: "Viktkalkylator" }]} />

      <PageHeader title={name} />

      <Section>
        <ViktKalkylator />
      </Section>

      <Section muted narrow>
        <div className="prose-body">
          <h2>Så räknas vikten</h2>
          <p>
            Kamstål har teoretisk vikt 0,00617 × d² kg per meter, vilket motsvarar stålets densitet 7 850 kg/m³.
            Ø10 väger 0,617 kg/m, Ø12 0,888 kg/m och Ø16 1,58 kg/m. Kalkylatorn multiplicerar med längd och antal för
            varje rad och summerar. Hela tabellen Ø6–Ø32 finns i{" "}
            <Link href="/armeringskalkylator#vikt-per-meter" className={link}>armeringskalkylatorn</Link>.
          </p>

          <h2>När behöver du vikten?</h2>
          <p>
            Armering prissätts och fraktas efter vikt. Vikten styr också lyft, lossning och hur mycket som kan bäras för
            hand på bygget. Har du en bockningslista räknar vi vikten per position åt dig – se{" "}
            <Link href="/tjanster/bockningslista" className={link}>bockningslista</Link>.
          </p>

          <h2>Raka järn eller bockade</h2>
          <p>
            Vi levererar <Link href="/produkter/armeringsjarn" className={link}>armeringsjärn i kamstål B500B</Link> i 6
            och 12 m eller kapade till mått, och{" "}
            <Link href="/produkter/klippt-och-bockad" className={link}>klippt och bockad armering</Link> efter din
            ritning, märkt per position. Pris och frakt anges i offerten.
          </p>
        </div>
      </Section>

      <Section narrow>
        <h2 className="type-h2 text-ink">Vanliga frågor</h2>
        <div className="mt-10">
          <FaqAccordion items={faqs} />
        </div>
        <SourceNote id="kamstal" className="mt-8" />
      </Section>

      <CtaBanner />

      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Hem", url: site.url },
          { name: "Armeringskalkylator", url: `${site.url}/armeringskalkylator` },
          { name: "Viktkalkylator", url: `${site.url}${path}` },
        ])}
      />
    </>
  );
}
