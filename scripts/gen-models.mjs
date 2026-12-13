/**
 * Generate photorealistic Indian model images using Gemini Imagen 3.
 * Run: node scripts/gen-models.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import https from 'node:https';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const OUT = join(ROOT, 'public', 'images', 'models');
if (!existsSync(OUT)) mkdirSync(OUT, { recursive: true });

let agent;
try { agent = new https.Agent({ ca: readFileSync('C:\\SanskritClaude\\avg-root.pem') }); }
catch { agent = new https.Agent(); }

const KEY = process.env.GEMINI_API_KEY;
if (!KEY) { console.error('GEMINI_API_KEY missing'); process.exit(1); }

const MODELS = [
  { id: 'north_indian_fair', desc: 'beautiful North Indian woman, fair golden wheatish skin, sharp features, almond eyes, high cheekbones, long black hair parted in middle' },
  { id: 'south_indian_dusky', desc: 'beautiful South Indian woman, warm medium brown skin, large expressive dark eyes, strong brows, full lips, long dark hair in low bun' },
  { id: 'maharashtrian_medium', desc: 'beautiful Maharashtrian woman, medium golden brown skin, rounded face, warm dark eyes, dark hair in traditional bun' },
  { id: 'bengali_fair', desc: 'beautiful Bengali woman, light to medium fair skin, delicate features, large eyes with kajal, graceful neck, long black wavy hair parted at center' },
  { id: 'gujarati_golden', desc: 'beautiful Gujarati woman, golden wheatish skin, bright eyes, prominent cheekbones, long dark brown hair with braid' },
  { id: 'punjabi_fair', desc: 'beautiful Punjabi woman, fair rosy skin, sharp eyes, defined nose, strong jaw, long dark hair in loose waves' },
  { id: 'rajasthani_warm', desc: 'beautiful Rajasthani woman, warm medium brown skin, bold brows, expressive dark eyes, strong regal features, dark hair in high bun' },
  { id: 'northeast_indian', desc: 'beautiful Northeast Indian woman, light golden skin, delicate features, slightly almond-shaped eyes, petite proportions, straight black hair' },
];

function post(hostname, path, body) {
  return new Promise((res, rej) => {
    const data = JSON.stringify(body);
    const req = https.request({ hostname, path, method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) },
      agent }, (r) => {
      const chunks = [];
      r.on('data', c => chunks.push(c));
      r.on('end', () => res(JSON.parse(Buffer.concat(chunks).toString())));
    });
    req.on('error', rej);
    req.write(data);
    req.end();
  });
}

async function generateImagen3(model) {
  const prompt = `Professional fashion photography, ${model.desc}. Full body portrait from head to toe. Standing in elegant neutral pose, arms relaxed at sides. Pure white studio background, professional soft diffused lighting. Wearing neutral beige form-fitting bodysuit. High-end editorial photography, real human woman, accurate Indian female proportions.`;

  // Try Imagen 3 via generateImages endpoint
  const resp = await post('generativelanguage.googleapis.com',
    `/v1beta/models/imagen-3.0-generate-002:generateImages?key=${KEY}`,
    { prompt: { text: prompt }, generationConfig: { numberOfImages: 1, aspectRatio: '1:2', outputMimeType: 'image/jpeg' } }
  );

  if (resp.error) throw new Error(`${resp.error.code}: ${resp.error.message}`);
  const b64 = resp.generatedImages?.[0]?.image?.imageBytes;
  if (!b64) throw new Error('No image in response: ' + JSON.stringify(resp).slice(0, 200));
  return b64;
}

async function generateFlashImage(model) {
  const prompt = `Professional fashion photography, ${model.desc}. Full body portrait from head to toe. Neutral pose, arms relaxed at sides. Pure white studio background, professional lighting. Wearing neutral beige bodysuit. Editorial quality, real human woman, accurate Indian female proportions.`;

  // Try gemini-3.1-flash-image (generateContent with IMAGE modality)
  const resp = await post('generativelanguage.googleapis.com',
    `/v1beta/models/gemini-3.1-flash-image:generateContent?key=${KEY}`,
    {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseModalities: ['IMAGE'], responseMimeType: 'image/jpeg' },
    }
  );
  if (resp.error) throw new Error(`${resp.error.code}: ${resp.error.message}`);
  const parts = resp.candidates?.[0]?.content?.parts ?? [];
  const imgPart = parts.find(p => p.inlineData?.mimeType?.startsWith('image/'));
  if (!imgPart) throw new Error('No image part: ' + JSON.stringify(resp).slice(0, 300));
  return imgPart.inlineData.data;
}

async function main() {
  for (const model of MODELS) {
    const out = join(OUT, `${model.id}.jpg`);
    if (existsSync(out)) { console.log(`⏭  Skip: ${model.id}`); continue; }
    console.log(`🎨 Generating: ${model.id}…`);
    let b64 = null;
    for (const fn of [generateImagen3, generateFlashImage]) {
      try { b64 = await fn(model); break; }
      catch (e) { console.log(`  ⚠  ${fn.name}: ${e.message}`); }
    }
    if (b64) {
      writeFileSync(out, Buffer.from(b64, 'base64'));
      console.log(`✅ ${out}`);
    } else {
      console.error(`❌ All methods failed for ${model.id}`);
    }
    await new Promise(r => setTimeout(r, 1500));
  }
  console.log('\nDone.');
}

main().catch(console.error);
