// Henter pilene til de nye fold-ud-kort (accordions) på Solsikkerhed fra Figma ind i public/figma/.
// Kør fra projektmappen:  node scripts/download-sunsafety-assets.mjs
// Figma-linkene udløber ca. 7 dage efter de blev genereret (7. dec. 2026).

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const api = "https://www.figma.com/api/mcp/asset";

const assets = {
  // Rund knap med pil ned i rækken "Læs om alle hudtyper"
  "accordion-expand-button": `${api}/5339207f-205c-4b59-b8c6-e3e6360b72b0/e182c.svg`,
  // Pil ned i et lukket kort
  "accordion-chevron-down": `${api}/5339207f-205c-4b59-b8c6-e3e6360b72b0/38ccc.svg`,
  // Pil op i et åbent kort (Personlige tips og UV radiation)
  "accordion-chevron-up": `${api}/d8985e10-0c5b-46f9-a403-554fd191a6df/52bef.svg`,
  // Pil op i det åbne "Din hudtype"-kort
  "accordion-chevron-up-hudtype": `${api}/54593f11-dea3-46a2-8773-6f71bf1ae246/88536.svg`,
};

const outDir = path.join(process.cwd(), "public", "figma");
await mkdir(outDir, { recursive: true });

let failed = 0;
for (const [name, url] of Object.entries(assets)) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = Buffer.from(await res.arrayBuffer());
    if (body.length === 0) throw new Error("tom fil");
    await writeFile(path.join(outDir, `${name}.svg`), body);
    console.log(`✓ ${name}.svg`);
  } catch (err) {
    failed++;
    console.error(`✗ ${name}.svg – ${err.message}`);
  }
}

console.log(failed === 0 ? "\nFærdig." : `\n${failed} filer fejlede. Linkene er måske udløbet.`);
