/**
 * Extra artiklar (vågor 2–6 i docs/PLAN-sidor-2026-10.md), en fil per grupp.
 * Läggs efter basartiklarna i config/blog.ts.
 */
import type { Post } from "@/config/blog";
import { dimensioner } from "./dimensioner";
import { armeringTill1 } from "./armering-till-1";
import { armeringTill2 } from "./armering-till-2";
import { guider1 } from "./guider-1";
import { guider2 } from "./guider-2";
import { batch202612 } from "./batch-2026-12";
import { batch20261220 } from "./batch-2026-12-20";
import { batch20261231 } from "./batch-2026-12-31";
import { batch20261231d } from "./batch-2026-12-31d";

export const extraPosts: Post[] = [...dimensioner, ...armeringTill1, ...armeringTill2, ...guider1, ...guider2, ...batch202612, ...batch20261220, ...batch20261231, ...batch20261231d];
