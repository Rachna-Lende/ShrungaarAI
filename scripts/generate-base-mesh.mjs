/**
 * Generates shrungaar-base.glb — an Indian female figure
 * Written as raw GLB binary (glTF 2.0) with no browser dependencies.
 *
 * Run: node scripts/generate-base-mesh.mjs
 */

import { writeFileSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR   = resolve(__dirname, '../public/models');
const OUT_FILE  = resolve(OUT_DIR, 'shrungaar-base.glb');
mkdirSync(OUT_DIR, { recursive: true });

// ─────────────────────────────────────────────────────────────────────────────
// Geometry builders — return { positions: Float32Array, indices: Uint16Array }
// ─────────────────────────────────────────────────────────────────────────────

function mergeMeshes(meshes) {
  let totalVerts = 0, totalIdx = 0;
  for (const m of meshes) { totalVerts += m.positions.length / 3; totalIdx += m.indices.length; }

  const positions = new Float32Array(totalVerts * 3);
  const normals   = new Float32Array(totalVerts * 3);
  const indices   = new Uint32Array(totalIdx);

  let vOff = 0, iOff = 0, baseV = 0;
  for (const m of meshes) {
    const vCount = m.positions.length / 3;
    for (let i = 0; i < m.positions.length; i++) positions[vOff + i] = m.positions[i];
    for (let i = 0; i < (m.normals?.length ?? 0); i++) normals[vOff + i] = m.normals[i];
    for (let i = 0; i < m.indices.length; i++) indices[iOff + i] = m.indices[i] + baseV;
    vOff  += m.positions.length;
    iOff  += m.indices.length;
    baseV += vCount;
  }

  // Compute flat normals if not supplied
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i], b = indices[i+1], c = indices[i+2];
    const ax = positions[a*3], ay = positions[a*3+1], az = positions[a*3+2];
    const bx = positions[b*3], by = positions[b*3+1], bz = positions[b*3+2];
    const cx = positions[c*3], cy = positions[c*3+1], cz = positions[c*3+2];
    const ux = bx-ax, uy = by-ay, uz = bz-az;
    const vx = cx-ax, vy = cy-ay, vz = cz-az;
    const nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nz = ux*vy - uy*vx;
    const len = Math.sqrt(nx*nx+ny*ny+nz*nz) || 1;
    for (const idx of [a, b, c]) {
      normals[idx*3]   += nx/len;
      normals[idx*3+1] += ny/len;
      normals[idx*3+2] += nz/len;
    }
  }
  // Normalise accumulated normals
  for (let i = 0; i < normals.length; i += 3) {
    const l = Math.sqrt(normals[i]**2 + normals[i+1]**2 + normals[i+2]**2) || 1;
    normals[i] /= l; normals[i+1] /= l; normals[i+2] /= l;
  }

  return { positions, normals, indices };
}

// Cylinder (open or closed) → { positions, indices }
function cylinder(radiusTop, radiusBot, height, segs, yOffset=0, closed=true) {
  const verts = [], idx = [];
  const halfH = height / 2;

  // Side verts
  for (let y = 0; y <= 1; y++) {
    const r = y === 0 ? radiusBot : radiusTop;
    const yv = y === 0 ? yOffset - halfH : yOffset + halfH;
    for (let i = 0; i <= segs; i++) {
      const θ = (i / segs) * Math.PI * 2;
      verts.push(Math.cos(θ)*r, yv, Math.sin(θ)*r);
    }
  }
  const ring = segs + 1;
  for (let i = 0; i < segs; i++) {
    const a = i, b = i+1, c = ring+i, d = ring+i+1;
    idx.push(a,c,b, b,c,d);
  }

  // Caps
  if (closed) {
    for (const [capY, r, sign] of [[yOffset-halfH, radiusBot, -1],[yOffset+halfH, radiusTop, 1]]) {
      const ci = verts.length / 3;
      verts.push(0, capY, 0);
      for (let i = 0; i <= segs; i++) {
        const θ = (i/segs)*Math.PI*2;
        verts.push(Math.cos(θ)*r, capY, Math.sin(θ)*r);
      }
      for (let i = 0; i < segs; i++) {
        if (sign > 0) idx.push(ci, ci+i+1, ci+i+2);
        else          idx.push(ci, ci+i+2, ci+i+1);
      }
    }
  }

  return { positions: new Float32Array(verts), indices: new Uint32Array(idx) };
}

// Sphere
function sphere(radius, widthSegs, heightSegs, cx=0, cy=0, cz=0) {
  const verts = [], idx = [];
  for (let y = 0; y <= heightSegs; y++) {
    const θ = (y / heightSegs) * Math.PI;
    for (let x = 0; x <= widthSegs; x++) {
      const φ = (x / widthSegs) * Math.PI * 2;
      verts.push(
        cx + radius * Math.sin(θ) * Math.cos(φ),
        cy + radius * Math.cos(θ),
        cz + radius * Math.sin(θ) * Math.sin(φ),
      );
    }
  }
  const ring = widthSegs + 1;
  for (let y = 0; y < heightSegs; y++) {
    for (let x = 0; x < widthSegs; x++) {
      const a = y*ring+x, b = a+1, c = (y+1)*ring+x, d = c+1;
      idx.push(a,c,b, b,c,d);
    }
  }
  return { positions: new Float32Array(verts), indices: new Uint32Array(idx) };
}

// Lathe (profile → revolved mesh)
function lathe(profile, segs, cx=0, cy=0) {
  // profile: [[r, y], ...]
  const verts = [], idx = [];
  for (let s = 0; s <= segs; s++) {
    const θ = (s / segs) * Math.PI * 2;
    for (const [r, y] of profile) {
      verts.push(cx + Math.cos(θ)*r, cy + y, Math.sin(θ)*r);
    }
  }
  const rows = profile.length;
  for (let s = 0; s < segs; s++) {
    for (let r = 0; r < rows - 1; r++) {
      const a = s*rows+r, b = s*rows+r+1, c = (s+1)*rows+r, d = (s+1)*rows+r+1;
      idx.push(a,c,b, b,c,d);
    }
  }
  return { positions: new Float32Array(verts), indices: new Uint32Array(idx) };
}

// Translate a mesh
function translate(mesh, tx, ty, tz) {
  for (let i = 0; i < mesh.positions.length; i += 3) {
    mesh.positions[i]   += tx;
    mesh.positions[i+1] += ty;
    mesh.positions[i+2] += tz;
  }
  return mesh;
}

// Scale a mesh
function scale(mesh, sx, sy, sz) {
  for (let i = 0; i < mesh.positions.length; i += 3) {
    mesh.positions[i]   *= sx;
    mesh.positions[i+1] *= sy;
    mesh.positions[i+2] *= sz;
  }
  return mesh;
}

// ─────────────────────────────────────────────────────────────────────────────
// Female figure assembly — Indian female, 1.63m
// ─────────────────────────────────────────────────────────────────────────────
const H = 1.63;

const parts = [];

// Torso: lathe profile
const torsoProfile = [
  [0.00,  0.00], // bottom close
  [0.17,  0.01], // hip hem
  [0.175, 0.07], // hip fullness
  [0.145, 0.22], // waist
  [0.138, 0.28], // waist tightest
  [0.165, 0.42], // bust
  [0.168, 0.48], // bust fullness
  [0.145, 0.56], // upper chest
  [0.120, 0.63], // shoulder base
  [0.062, 0.65], // neck base
  [0.000, 0.65], // top close
];
parts.push(translate(lathe(torsoProfile, 24), 0, H * 0.37, 0));

// Head
parts.push(scale(sphere(0.117, 20, 16), 1.0, 1.1, 0.95));
parts[parts.length-1] = translate(parts[parts.length-1], 0, H - 0.117, 0);

// Neck
parts.push(translate(cylinder(0.052, 0.062, 0.095, 14), 0, H * 0.86, 0));

// Arms
for (const sign of [-1, 1]) {
  // Upper arm
  const ua = scale(cylinder(0.038, 0.042, 0.24, 12), 1,1,1);
  parts.push(translate(ua, sign * 0.17, H * 0.78, 0));
  // Forearm
  const fa = cylinder(0.030, 0.038, 0.22, 10);
  parts.push(translate(fa, sign * 0.22, H * 0.60, 0));
  // Hand
  const hd = scale(sphere(0.038, 10, 8), 0.75, 1.1, 0.5);
  parts.push(translate(hd, sign * 0.265, H * 0.44, 0.03));
}

// Legs
for (const sign of [-1, 1]) {
  const thigh = cylinder(0.065, 0.075, 0.30, 14);
  parts.push(translate(thigh, sign * 0.085, H * 0.345, 0));
  const shin = cylinder(0.045, 0.062, 0.28, 12);
  parts.push(translate(shin, sign * 0.085, H * 0.155, 0));
  // Foot (flattened box → use cylinder as approximation)
  const foot = scale(sphere(0.045, 12, 8), 0.8, 0.5, 1.8);
  parts.push(translate(foot, sign * 0.085, 0.025, 0.04));
}

// Hair cap (top hemisphere)
const hairCap = sphere(0.121, 18, 12);
// Keep only top half: filter vertices above equator
// (approximate by scaling y and translating)
parts.push(translate(scale(sphere(0.124, 18, 10), 1.0, 0.65, 0.97), 0, H - 0.04, 0));

// Long hair (lathe profile flowing behind)
const hairProfile = [
  [0.09,  0.00],
  [0.11, -0.08],
  [0.12, -0.20],
  [0.11, -0.38],
  [0.09, -0.60],
  [0.07, -0.80],
  [0.03, -0.98],
  [0.00, -1.00],
];
parts.push(translate(lathe(hairProfile, 16), 0, H - 0.04, 0));

// Merge everything
const { positions, normals, indices } = mergeMeshes(parts);

console.log(`Vertices: ${positions.length/3}, Triangles: ${indices.length/3}`);

// ─────────────────────────────────────────────────────────────────────────────
// GLB binary writer
// ─────────────────────────────────────────────────────────────────────────────

// Pad buffer to 4-byte alignment
function pad4(buf) {
  const rem = buf.length % 4;
  if (rem === 0) return buf;
  const padded = Buffer.alloc(buf.length + (4 - rem));
  buf.copy(padded);
  return padded;
}

function writeGLB(positions, normals, indices) {
  // Compute bounding box for accessor min/max
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (let i = 0; i < positions.length; i += 3) {
    minX = Math.min(minX, positions[i]);   maxX = Math.max(maxX, positions[i]);
    minY = Math.min(minY, positions[i+1]); maxY = Math.max(maxY, positions[i+1]);
    minZ = Math.min(minZ, positions[i+2]); maxZ = Math.max(maxZ, positions[i+2]);
  }

  // Binary buffers
  const posBytes = Buffer.from(positions.buffer);
  const nrmBytes = Buffer.from(normals.buffer);
  const idxBytes = Buffer.from(indices.buffer);

  const posOffset = 0;
  const nrmOffset = posBytes.length;
  const idxOffset = nrmOffset + nrmBytes.length;
  const binLength = idxOffset + idxBytes.length;

  const binBuffer = Buffer.concat([posBytes, nrmBytes, idxBytes]);

  // Skin PBR material (wheatish skin tone)
  const skinColor = [0.831, 0.659, 0.478]; // #D4A87A in linear

  // glTF JSON
  const gltf = {
    asset: { version: '2.0', generator: 'ShrungaarMeshGen' },
    scene: 0,
    scenes: [{ name: 'ShrungaarBase', nodes: [0] }],
    nodes: [{ name: 'ShrungaarModel', mesh: 0 }],
    meshes: [{
      name: 'ShrungaarBody',
      primitives: [{
        attributes: { POSITION: 0, NORMAL: 1 },
        indices: 2,
        material: 0,
        mode: 4,
      }],
    }],
    materials: [{
      name: 'ShrungaarSkin',
      pbrMetallicRoughness: {
        baseColorFactor: [...skinColor, 1.0],
        metallicFactor: 0.0,
        roughnessFactor: 0.65,
      },
      extensions: {},
      extras: { isSkin: true, colorSlot: 'skin' },
    }],
    accessors: [
      {
        bufferView: 0,
        componentType: 5126,  // FLOAT
        count: positions.length / 3,
        type: 'VEC3',
        min: [minX, minY, minZ],
        max: [maxX, maxY, maxZ],
      },
      {
        bufferView: 1,
        componentType: 5126,  // FLOAT
        count: normals.length / 3,
        type: 'VEC3',
      },
      {
        bufferView: 2,
        componentType: 5125,  // UNSIGNED_INT
        count: indices.length,
        type: 'SCALAR',
      },
    ],
    bufferViews: [
      { buffer: 0, byteOffset: posOffset, byteLength: posBytes.length, target: 34962 },
      { buffer: 0, byteOffset: nrmOffset, byteLength: nrmBytes.length, target: 34962 },
      { buffer: 0, byteOffset: idxOffset, byteLength: idxBytes.length, target: 34963 },
    ],
    buffers: [{ byteLength: binLength }],
  };

  const jsonBuf = pad4(Buffer.from(JSON.stringify(gltf), 'utf8'));
  const binBuf  = pad4(binBuffer);

  // GLB header
  const headerSize   = 12;
  const jsonChunkHdr = 8;
  const binChunkHdr  = 8;
  const totalLength  = headerSize + jsonChunkHdr + jsonBuf.length + binChunkHdr + binBuf.length;

  const out = Buffer.alloc(totalLength);
  let off = 0;

  // File header
  out.writeUInt32LE(0x46546C67, off); off += 4; // magic 'glTF'
  out.writeUInt32LE(2, off);          off += 4; // version
  out.writeUInt32LE(totalLength, off); off += 4;

  // JSON chunk
  out.writeUInt32LE(jsonBuf.length, off); off += 4;
  out.writeUInt32LE(0x4E4F534A, off);     off += 4; // 'JSON'
  jsonBuf.copy(out, off); off += jsonBuf.length;

  // BIN chunk
  out.writeUInt32LE(binBuf.length, off); off += 4;
  out.writeUInt32LE(0x004E4942, off);    off += 4; // 'BIN\0'
  binBuf.copy(out, off);

  return out;
}

const glb = writeGLB(positions, normals, indices);
writeFileSync(OUT_FILE, glb);
console.log(`\n✓ shrungaar-base.glb written`);
console.log(`  Path: ${OUT_FILE}`);
console.log(`  Size: ${(glb.length / 1024).toFixed(1)} KB`);
console.log(`\nNext step: set  baseModelReady={true}  in components/viewer/ModelViewer.tsx`);
