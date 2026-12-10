import fs from "node:fs";
import path from "node:path";

/** Foto (Replicate) för en sida: public/images/foto/<slug>.webp om den finns. Körs vid build. */
export function foto(slug: string): string | null {
  // Bilder cachas som immutable i ett år (.htaccess) – en utbytt bild får nytt namn <slug>-v2.webp.
  for (const name of [`${slug}-v2`, slug]) {
    if (fs.existsSync(path.join(process.cwd(), "public/images/foto", `${name}.webp`))) return `/images/foto/${name}.webp`;
  }
  return null;
}
