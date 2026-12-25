// Checks the catalogue against the files on disk. Exits with an error if anything published is broken.
import sharp from 'sharp';
import { existsSync, readFileSync } from 'node:fs';
import { LOOK_ASSETS } from '../src/data/assetManifest.ts';
import { ANCHORS } from '../src/data/anchors.ts';
import { GARMENTS } from '../src/data/garments.ts';
import { JEWELLERY } from '../src/data/jewellery.ts';
import { MODELS } from '../src/data/models.ts';

const pub = new URL('../public', import.meta.url).href;
const file = (p) => new URL(pub + p);
const problems = [];
const size = async (p) => sharp(readFileSync(file(p))).metadata();

for (const [label, ids] of [['model', MODELS], ['garment', GARMENTS], ['jewellery', JEWELLERY]]) {
  if (new Set(ids.map((i) => i.id)).size !== ids.length) problems.push(`duplicate ${label} id`);
}
for (const a of LOOK_ASSETS) {
  if (!existsSync(file(a.path))) { problems.push(`missing ${a.path}`); continue; }
  const { width, height } = await size(a.path);
  if (Math.abs(width / height - 2 / 3) > 0.005) problems.push(`not 2:3 ${a.path} (${width}x${height})`);
  if (a.jewelleryId === 'none') {
    const thumb = `/assets/thumbs/${a.modelId}-${a.garmentId}.webp`;
    if (!existsSync(file(thumb))) problems.push(`missing thumbnail ${thumb}`);
  }
}
for (const j of JEWELLERY) {
  if (!existsSync(file(j.art))) problems.push(`missing ${j.art}`);
  else if (!(await size(j.art)).hasAlpha) problems.push(`not transparent ${j.art}`);
}
for (const m of MODELS) {
  for (const [name, [x, y]] of Object.entries(ANCHORS[m.id].points)) {
    if (!(x > 0 && x < 1 && y > 0 && y < 1)) problems.push(`anchor outside photo: ${m.id} ${name}`);
  }
}
console.log(problems.length ? problems.join('\n') : `OK: ${LOOK_ASSETS.length} looks, ${JEWELLERY.length} jewellery pieces, ${MODELS.length} models`);
process.exit(problems.length ? 1 : 0);
