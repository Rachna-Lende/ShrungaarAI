const sharp = require('sharp');
const path = require('path');

const inputPath = process.argv[2];
const outputPath = process.argv[3];

console.log(`Processing: ${inputPath} -> ${outputPath}`);

async function run() {
  const img = sharp(inputPath);
  const { data, info } = await img
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  console.log(`Image: ${width}x${height}, channels: ${channels}`);

  const threshold = 230;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const minCh = Math.min(r, g, b);
    const maxCh = Math.max(r, g, b);
    const saturation = maxCh > 0 ? (maxCh - minCh) / maxCh : 0;

    if (r > threshold && g > threshold && b > threshold && saturation < 0.12) {
      // near-white low-saturation pixel = background
      const brightness = (r + g + b) / 3;
      const alpha = Math.round(Math.max(0, 255 - ((brightness - threshold) / (255 - threshold)) * 255));
      data[i + 3] = alpha;
    }
  }

  await sharp(Buffer.from(data), {
    raw: { width, height, channels: 4 }
  })
    .png({ compressionLevel: 8 })
    .toFile(outputPath);

  console.log(`Done: ${outputPath}`);
}

run().catch(e => { console.error(e); process.exit(1); });
