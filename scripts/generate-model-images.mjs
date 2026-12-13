/**
 * Pre-generate photorealistic Indian model images using Gemini Imagen.
 * Run once: node scripts/generate-model-images.mjs
 * Requires GEMINI_API_KEY in environment.
 *
 * Generated images stored in public/images/models/
 * Named: {skinToneId}-{hairStyleId}.webp
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import https from 'node:https';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const OUT_DIR = join(ROOT, 'public', 'images', 'models');

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

// Load custom CA if present
let agent;
try {
  const ca = readFileSync('C:\\SanskritClaude\\avg-root.pem');
  agent = new https.Agent({ ca: [ca] });
} catch {
  agent = new https.Agent();
}

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('GEMINI_API_KEY not set');
  process.exit(1);
}

// 8 regional model definitions
const MODELS = [
  {
    id: 'north_indian_fair',
    skinDesc: 'fair golden wheatish skin',
    region: 'North Indian',
    features: 'sharp defined features, almond eyes, high cheekbones',
    hair: 'long black hair parted in the middle',
    stoneColor: '#D4A87A',
  },
  {
    id: 'south_indian_dusky',
    skinDesc: 'warm olive to medium brown skin',
    region: 'South Indian',
    features: 'large expressive dark eyes, strong brows, full lips',
    hair: 'long dark hair in a low bun with jasmine flowers',
    stoneColor: '#B8864E',
  },
  {
    id: 'maharashtrian_medium',
    skinDesc: 'medium golden brown skin',
    region: 'Maharashtrian',
    features: 'rounded face, warm dark eyes, natural brows',
    hair: 'dark hair in a traditional bun',
    stoneColor: '#C49060',
  },
  {
    id: 'bengali_fair',
    skinDesc: 'light to medium fair skin with warm undertones',
    region: 'Bengali',
    features: 'delicate features, large eyes with kajal, graceful neck',
    hair: 'long black hair parted at center, slightly wavy',
    stoneColor: '#EDD0A8',
  },
  {
    id: 'gujarati_golden',
    skinDesc: 'golden wheatish skin',
    region: 'Gujarati',
    features: 'bright eyes, prominent cheekbones, vibrant smile',
    hair: 'long dark brown hair with a braid',
    stoneColor: '#D4A87A',
  },
  {
    id: 'punjabi_fair',
    skinDesc: 'fair rosy skin',
    region: 'Punjabi',
    features: 'sharp eyes, defined nose, strong jaw, tall stature',
    hair: 'long dark hair in loose waves',
    stoneColor: '#F5DFC8',
  },
  {
    id: 'rajasthani_warm',
    skinDesc: 'warm medium brown skin',
    region: 'Rajasthani',
    features: 'bold brows, expressive dark eyes, strong regal features',
    hair: 'dark hair in a high bun adorned with mogra flowers',
    stoneColor: '#C49060',
  },
  {
    id: 'northeast_indian',
    skinDesc: 'light golden to medium skin with warm undertones',
    region: 'Northeast Indian',
    features: 'delicate features, slightly almond-shaped eyes, petite proportions',
    hair: 'straight black hair, shoulder length',
    stoneColor: '#EDD0A8',
  },
];

async function generateImage(model) {
  const prompt = `Professional fashion photography of a beautiful ${model.region} Indian woman, full body portrait from head to toe.
Realistic photographic style, not illustration.
Skin: ${model.skinDesc}.
Features: ${model.features}.
Hair: ${model.hair}.
She is standing in a neutral elegant pose, hands relaxed at sides, feet visible.
White or very light neutral studio background with professional soft diffused fashion lighting.
Shot on high-end camera, sharp focus, editorial quality. No clothing — nude or in a neutral leotard/base layer for clothing try-on.
Real human woman, not AI-obvious, not cartoon, not anime, anatomically accurate Indian female proportions.
Full body visible from head to toe.`;

  const body = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseModalities: ['IMAGE', 'TEXT'],
      responseMimeType: 'text/plain',
    },
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/gemini-nano-banana-3:generateContent?key=${API_KEY}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
        },
        agent,
      },
      (res) => {
        const chunks = [];
        res.on('data', c => chunks.push(c));
        res.on('end', () => {
          try {
            const data = JSON.parse(Buffer.concat(chunks).toString());
            if (data.error) return reject(new Error(`${data.error.code}: ${data.error.message}`));
            // Find the image part
            const parts = data.candidates?.[0]?.content?.parts ?? [];
            const imgPart = parts.find(p => p.inlineData?.mimeType?.startsWith('image/'));
            if (!imgPart) return reject(new Error('No image in response: ' + JSON.stringify(data).slice(0, 300)));
            resolve(imgPart.inlineData.data); // base64
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function main() {
  for (const model of MODELS) {
    const outPath = join(OUT_DIR, `${model.id}.jpg`);
    if (existsSync(outPath)) {
      console.log(`⏭  Skip (exists): ${model.id}`);
      continue;
    }
    console.log(`🎨 Generating: ${model.id} (${model.region})…`);
    try {
      const b64 = await generateImage(model);
      writeFileSync(outPath, Buffer.from(b64, 'base64'));
      console.log(`✅ Saved: ${outPath}`);
    } catch (err) {
      console.error(`❌ Failed ${model.id}:`, err.message);
    }
    // Rate limit: 1 req/sec
    await new Promise(r => setTimeout(r, 1200));
  }
  console.log('\nDone.');
}

main();
