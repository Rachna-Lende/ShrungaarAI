/**
 * Inspect GLB file — prints mesh names, material names, morph targets, bone names
 */
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const glbPath = resolve(__dirname, '../public/models/shrungaar-base.glb');

const buf = readFileSync(glbPath);

// Parse GLB header
const magic   = buf.readUInt32LE(0);
const version = buf.readUInt32LE(4);
const length  = buf.readUInt32LE(8);

if (magic !== 0x46546C67) { console.error('Not a valid GLB'); process.exit(1); }

// Find JSON chunk
const jsonLen  = buf.readUInt32LE(12);
const jsonType = buf.readUInt32LE(16);
const jsonBuf  = buf.slice(20, 20 + jsonLen);
const gltf     = JSON.parse(jsonBuf.toString('utf8'));

console.log('=== MESHES ===');
(gltf.meshes || []).forEach((m, i) => {
  console.log(`  [${i}] "${m.name}" — ${m.primitives.length} primitive(s)`);
  m.primitives.forEach((p, pi) => {
    const mat = p.material != null ? gltf.materials?.[p.material]?.name : '(none)';
    const morphs = p.targets ? p.targets.length : 0;
    console.log(`      prim[${pi}]: material="${mat}", morphTargets=${morphs}, attrs=${Object.keys(p.attributes).join(',')}`);
  });
});

console.log('\n=== MATERIALS ===');
(gltf.materials || []).forEach((m, i) => {
  const baseColor = m.pbrMetallicRoughness?.baseColorFactor ?? 'texture';
  const extras = m.extras ? JSON.stringify(m.extras) : '';
  console.log(`  [${i}] "${m.name}"  color=${JSON.stringify(baseColor)}  extras=${extras}`);
});

console.log('\n=== MORPH TARGET NAMES ===');
const meshExt = gltf.extensions?.['KHR_mesh_quantization'];
// Check extras for morph target names
(gltf.meshes || []).forEach(m => {
  if (m.extras?.targetNames) console.log('  targetNames:', m.extras.targetNames);
  m.primitives.forEach(p => {
    if (p.extras?.targetNames) console.log('  primitive targetNames:', p.extras.targetNames);
  });
});

console.log('\n=== NODES (top 20) ===');
(gltf.nodes || []).slice(0, 20).forEach((n, i) => {
  console.log(`  [${i}] "${n.name}" mesh=${n.mesh ?? '-'} skin=${n.skin ?? '-'}`);
});

console.log('\n=== SKINS ===');
(gltf.skins || []).forEach((s, i) => {
  console.log(`  [${i}] "${s.name}" joints=${s.joints?.length}`);
});

console.log(`\nTotal file: ${(length/1024/1024).toFixed(2)} MB`);
