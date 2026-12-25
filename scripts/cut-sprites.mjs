// Cuts a 3x2 magenta-background sprite sheet into transparent jewellery layers.
// Usage: node scripts/cut-sprites.mjs <sheet.png> id1,id2,id3,id4,id5,id6
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const [sheet, ids] = process.argv.slice(2);
const out = new URL('../public/assets/layers/', import.meta.url);
mkdirSync(out, { recursive: true });
const { width, height } = await sharp(sheet).metadata();
const cw = Math.floor(width / 3), ch = Math.floor(height / 2);

for (const [i, id] of ids.split(',').entries()) {
  const { data, info } = await sharp(sheet)
    .extract({ left: (i % 3) * cw, top: Math.floor(i / 3) * ch, width: cw, height: ch })
    .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let p = 0; p < data.length; p += 4) {
    const [r, g, b] = [data[p], data[p + 1], data[p + 2]];
    const magenta = Math.min(r, b) - g; // high only for the key colour and its fringe
    if (magenta > 60 && b > 110) data[p + 3] = magenta > 150 ? 0 : Math.round((255 * (150 - magenta)) / 90);
    if (magenta > 25 && b > 90) data[p + 2] = Math.min(b, g + 25); // remove pink spill
  }
  dropSpecks(data, info.width, info.height);
  const png = await sharp(data, { raw: info }).png().toBuffer();
  const trimmed = await sharp(png).trim({ threshold: 1 }).png().toBuffer();
  await sharp(trimmed).resize({ width: 400, height: 500, fit: 'inside', withoutEnlargement: true }).png().toFile(new URL(`${id}.png`, out).pathname.slice(process.platform === 'win32' ? 1 : 0));
  console.log(id);
}

// Removes slivers of a neighbouring cell: any blob under 1% of the piece.
function dropSpecks(data, w, h) {
  const seen = new Uint8Array(w * h), blobs = [];
  for (let start = 0; start < w * h; start++) {
    if (seen[start] || data[start * 4 + 3] < 8) continue;
    const blob = [start];
    seen[start] = 1;
    for (let k = 0; k < blob.length; k++) {
      const x = blob[k] % w;
      for (const n of [blob[k] - w, blob[k] + w, x ? blob[k] - 1 : -1, x < w - 1 ? blob[k] + 1 : -1]) {
        if (n >= 0 && n < w * h && !seen[n] && data[n * 4 + 3] >= 8) { seen[n] = 1; blob.push(n); }
      }
    }
    blobs.push(blob);
  }
  const total = blobs.reduce((t, b) => t + b.length, 0);
  for (const b of blobs) if (b.length < total * 0.01) for (const i of b) data[i * 4 + 3] = 0;
}
