/**
 * Generates placeholder GLBs for all garments and jewellery.
 * Each is a simple coloured mesh shaped roughly like the item.
 * Run: node scripts/generate-placeholders.mjs
 */

import { writeFileSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE = resolve(__dirname, '../public/models');

function pad4(buf) {
  const rem = buf.length % 4;
  if (rem === 0) return buf;
  const p = Buffer.alloc(buf.length + (4 - rem));
  buf.copy(p); return p;
}

function writeMinimalGLB(outPath, colorFactor, label) {
  // A single-quad plane (two triangles) with the given base colour
  const positions = new Float32Array([
    -0.15, 0, 0,  0.15, 0, 0,  0.15, 0.4, 0,  -0.15, 0.4, 0,
  ]);
  const normals = new Float32Array([
    0,0,1, 0,0,1, 0,0,1, 0,0,1,
  ]);
  const indices = new Uint32Array([0,1,2, 0,2,3]);

  const posBytes = Buffer.from(positions.buffer);
  const nrmBytes = Buffer.from(normals.buffer);
  const idxBytes = Buffer.from(indices.buffer);
  const binBuf   = pad4(Buffer.concat([posBytes, nrmBytes, idxBytes]));

  const gltf = {
    asset: { version: '2.0', generator: 'ShrungaarPlaceholderGen' },
    scene: 0,
    scenes: [{ name: label, nodes: [0] }],
    nodes: [{ name: label, mesh: 0 }],
    meshes: [{
      name: label,
      primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2, material: 0, mode: 4 }],
    }],
    materials: [{
      name: `${label}Material`,
      pbrMetallicRoughness: {
        baseColorFactor: [...colorFactor, 1.0],
        metallicFactor: colorFactor[3] ?? 0,
        roughnessFactor: 0.4,
      },
      extras: { colorSlot: 'base' },
    }],
    accessors: [
      { bufferView: 0, componentType: 5126, count: 4, type: 'VEC3', min: [-0.15,0,0], max: [0.15,0.4,0] },
      { bufferView: 1, componentType: 5126, count: 4, type: 'VEC3' },
      { bufferView: 2, componentType: 5125, count: 6, type: 'SCALAR' },
    ],
    bufferViews: [
      { buffer: 0, byteOffset: 0,                byteLength: posBytes.length, target: 34962 },
      { buffer: 0, byteOffset: posBytes.length,   byteLength: nrmBytes.length, target: 34962 },
      { buffer: 0, byteOffset: posBytes.length + nrmBytes.length, byteLength: idxBytes.length, target: 34963 },
    ],
    buffers: [{ byteLength: binBuf.length }],
  };

  const jsonBuf = pad4(Buffer.from(JSON.stringify(gltf)));
  const totalLen = 12 + 8 + jsonBuf.length + 8 + binBuf.length;
  const out = Buffer.alloc(totalLen);
  let o = 0;
  out.writeUInt32LE(0x46546C67, o); o+=4;
  out.writeUInt32LE(2, o);           o+=4;
  out.writeUInt32LE(totalLen, o);    o+=4;
  out.writeUInt32LE(jsonBuf.length, o); o+=4;
  out.writeUInt32LE(0x4E4F534A, o);    o+=4;
  jsonBuf.copy(out, o); o += jsonBuf.length;
  out.writeUInt32LE(binBuf.length, o); o+=4;
  out.writeUInt32LE(0x004E4942, o);    o+=4;
  binBuf.copy(out, o);

  mkdirSync(resolve(BASE, outPath, '..'), { recursive: true });
  writeFileSync(resolve(BASE, outPath), out);
  console.log(`  ✓ ${outPath}  (${(out.length/1024).toFixed(1)} KB)`);
}

console.log('\nGenerating garment placeholders...');
// [file, [r,g,b] linear, label]
const garments = [
  ['garments/banarasi-bridal.glb',          [0.52, 0.03, 0.04], 'BanarsiSaree'],
  ['garments/kanjeevaram-silk.glb',          [0.22, 0.03, 0.40], 'KanjeevaramSaree'],
  ['garments/paithani-nauvari.glb',          [0.03, 0.30, 0.22], 'PaithaniSaree'],
  ['garments/bridal-lehenga-red.glb',        [0.52, 0.03, 0.04], 'BridalLehenga'],
  ['garments/sangeet-lehenga-pink.glb',      [0.80, 0.18, 0.40], 'SangeetLehenga'],
  ['garments/reception-lehenga-emerald.glb', [0.03, 0.30, 0.15], 'ReceptionLehenga'],
  ['garments/anarkali-floor.glb',            [0.42, 0.03, 0.30], 'Anarkali'],
  ['garments/straight-suit.glb',             [0.60, 0.80, 0.80], 'StraightSuit'],
  ['garments/ball-gown.glb',                 [0.14, 0.03, 0.42], 'BallGown'],
];

console.log('\nGenerating jewellery placeholders...');
const jewellery = [
  ['jewellery/kundan-choker.glb',    [0.773, 0.588, 0.176], 'KundanChoker'],
  ['jewellery/temple-necklace.glb',  [0.773, 0.588, 0.176], 'TempleNecklace'],
  ['jewellery/rani-haar.glb',        [0.773, 0.588, 0.176], 'RaniHaar'],
  ['jewellery/jhumka-classic.glb',   [0.773, 0.588, 0.176], 'JhumkaClassic'],
  ['jewellery/chandbali.glb',        [0.773, 0.588, 0.176], 'Chandbali'],
  ['jewellery/maangtikka-simple.glb',[0.773, 0.588, 0.176], 'MaangTikka'],
  ['jewellery/matha-patti.glb',      [0.773, 0.588, 0.176], 'MathaPatti'],
  ['jewellery/gold-bangles.glb',     [0.773, 0.588, 0.176], 'GoldBangles'],
  ['jewellery/kamarbandh.glb',       [0.773, 0.588, 0.176], 'Kamarbandh'],
  ['jewellery/payal.glb',            [0.75,  0.75,  0.75],  'Payal'],
];

for (const [path, color, label] of [...garments, ...jewellery]) {
  writeMinimalGLB(path, color, label);
}

console.log('\nAll placeholder GLBs generated in public/models/');
