// Small outfit thumbnails so the wardrobe does not download full photographs. Run after adding looks.
import sharp from 'sharp';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const looks = new URL('../public/assets/looks/', import.meta.url);
const out = new URL('../public/assets/thumbs/', import.meta.url);
mkdirSync(out, { recursive: true });
let n = 0;
for (const model of readdirSync(looks)) {
  for (const file of readdirSync(new URL(`${model}/`, looks)).filter((f) => f.endsWith('-none.webp'))) {
    const image = await sharp(readFileSync(new URL(`${model}/${file}`, looks))).resize(240, 360, { fit: 'cover' }).webp({ quality: 80 }).toBuffer();
    writeFileSync(new URL(file.replace('-none.webp', '.webp'), out), image);
    n++;
  }
}
console.log(`${n} thumbnails`);
