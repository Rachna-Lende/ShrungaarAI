// Turns flat product art into worn shapes. Run once after cut-sprites.mjs.
// With no names it shapes the original pieces; pass bangle names to shape only those: node scripts/shape-layers.mjs chooda
// Never run it twice on the same file: the curve would be applied again.
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../public/assets/layers/', import.meta.url);
const load = async (file, transform = (s) => s) => transform(sharp(readFileSync(new URL(file, dir)))).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const save = async (file, data, w, h) => writeFileSync(new URL(file, dir), await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer());

// Wrist pieces: curve downwards, round the ends and shade the sides so they wrap around the arm.
const named = process.argv.slice(2);
const wristArt = named.length
  ? named.map((n) => [`${n}.png`, 200])
  : [['gold-bangles.png', 180], ['glass-bangles.png', 180], ['kundan-bracelet.png', 90]];
for (const [file, height] of wristArt) {
  const { data, info } = await load(file, (s) => s.resize(400, height, { fit: 'fill' }));
  const { width: w, height: h } = info, sag = Math.round(h * 0.28), out = Buffer.alloc(w * (h + sag) * 4);
  for (let x = 0; x < w; x++) {
    const u = (2 * x) / (w - 1) - 1;
    const drop = Math.round(sag * (1 - u * u));
    const shade = 1 - 0.5 * Math.abs(u) ** 3;
    const round = Math.round((h / 2) * (1 - Math.sqrt(Math.max(0, 1 - Math.max(0, (Math.abs(u) - 0.86) / 0.14) ** 2))) * 0.6);
    for (let y = round; y < h - round; y++) {
      const from = (y * w + x) * 4, to = ((y + drop) * w + x) * 4;
      for (let c = 0; c < 3; c++) out[to + c] = Math.round(data[from + c] * shade);
      out[to + 3] = data[from + 3];
    }
  }
  await save(file, out, w, h + sag);
}

if (named.length) process.exit(0);

// Gajra: stand the garland on end and fade its top, as if it comes from behind the head.
const turned = await sharp(readFileSync(new URL('jasmine-gajra.png', dir))).rotate(78, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
const { data, info } = await sharp(turned).trim().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let y = 0; y < info.height; y++) {
  const fade = Math.min(1, y / (info.height * 0.3));
  for (let x = 0; x < info.width; x++) data[(y * info.width + x) * 4 + 3] *= fade;
}
await save('jasmine-gajra.png', data, info.width, info.height);
