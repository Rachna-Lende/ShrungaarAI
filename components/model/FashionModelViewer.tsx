'use client';
import React from 'react';
import type { GarmentConfig, JewelleryConfig, ModelConfig } from '@/lib/studio-store';
import { GARMENTS, JEWELLERY } from '@/lib/catalogue';

interface Props {
  model: ModelConfig;
  garment: GarmentConfig | null;
  jewellery: JewelleryConfig;
  scale?: number;
}

export default function FashionModelViewer({ model, garment, jewellery, scale = 1 }: Props) {
  const skin   = model.skinHex;
  const shadow = darken(skin, 0.18);
  const hair   = model.hairHex;

  const activeGarment = garment ? GARMENTS.find(g => g.id === garment.garmentId) : null;
  const gc = garment?.colors ?? {};

  const necklace   = jewellery.necklaceId   ? JEWELLERY.find(j => j.id === jewellery.necklaceId)   : null;
  const earringObj = jewellery.earringId    ? JEWELLERY.find(j => j.id === jewellery.earringId)    : null;
  const tikka      = jewellery.maangtikkaId ? JEWELLERY.find(j => j.id === jewellery.maangtikkaId) : null;
  const bangles    = jewellery.banglesId    ? JEWELLERY.find(j => j.id === jewellery.banglesId)    : null;
  const waistbelt  = jewellery.waistbeltId  ? JEWELLERY.find(j => j.id === jewellery.waistbeltId)  : null;
  const payal      = jewellery.payalId      ? JEWELLERY.find(j => j.id === jewellery.payalId)      : null;

  const nMetal = jewellery.necklaceColors.metal;
  const nStone = jewellery.necklaceColors.stone;
  const eMetal = jewellery.earringColors.metal;
  const eStone = jewellery.earringColors.stone;

  const svgType = activeGarment?.svgType ?? null;

  const base = gc.base   ?? gc.skirt  ?? gc.kurta  ?? gc.bodice ?? '#B22222';
  const acc  = gc.blouse ?? gc.bodice ?? '#C5962D';
  const bord = gc.border ?? gc.hem    ?? darken(base, 0.15);
  const dup  = gc.dupatta ?? lighten(base, 0.1);
  const emb  = gc.embroidery ?? gc.zari ?? gc.kundan ?? gc.sequins ?? gc.print ?? gc.gota ?? '#C5962D';

  // Realistic skin tones
  const skinHL    = lighten(skin, 0.22);   // highlight (forehead, nose bridge)
  const skinMid   = lighten(skin, 0.08);   // mid-tone
  const skinShad  = darken(skin, 0.14);    // shadow areas
  const skinDeep  = darken(skin, 0.26);    // deep shadow (under jaw, neck sides)
  const lipBase   = darken(skin, 0.12);    // natural lip base tinted
  const lipColor  = `#${blendHex(skin, '#8B1A2F', 0.72)}`;
  const lipHi     = `#${blendHex(skin, '#D05070', 0.6)}`;

  return (
    <svg
      viewBox="0 0 320 720"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 320 * scale, height: 720 * scale, maxWidth: '100%', display: 'block' }}
      aria-label="Fashion model"
    >
      <defs>
        {/* Skin radial gradient — 3D sphere effect */}
        <radialGradient id="faceGrad" cx="42%" cy="38%" r="58%" gradientUnits="objectBoundingBox">
          <stop offset="0%"   stopColor={skinHL} />
          <stop offset="30%"  stopColor={skinMid} />
          <stop offset="70%"  stopColor={skin} />
          <stop offset="100%" stopColor={skinShad} />
        </radialGradient>
        {/* Body skin gradient */}
        <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor={skinHL} />
          <stop offset="60%"  stopColor={skin} />
          <stop offset="100%" stopColor={skinDeep} />
        </linearGradient>
        {/* Neck gradient */}
        <linearGradient id="neckGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor={skinDeep} />
          <stop offset="20%"  stopColor={skinMid} />
          <stop offset="50%"  stopColor={skinHL} />
          <stop offset="80%"  stopColor={skinMid} />
          <stop offset="100%" stopColor={skinDeep} />
        </linearGradient>
        {/* Hair gradient */}
        <linearGradient id="hairGrad" x1="0.3" y1="0" x2="0.6" y2="1">
          <stop offset="0%"   stopColor={lighten(hair, 0.25)} />
          <stop offset="30%"  stopColor={lighten(hair, 0.08)} />
          <stop offset="100%" stopColor={darken(hair, 0.3)} />
        </linearGradient>
        <linearGradient id="hairSheen" x1="0.2" y1="0" x2="0.5" y2="0.3">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.18)" />
          <stop offset="50%"  stopColor="rgba(255,255,255,0.0)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.0)" />
        </linearGradient>
        {/* Garment gradients */}
        <linearGradient id="garmShad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="rgba(0,0,0,0.12)" />
          <stop offset="30%"  stopColor="rgba(0,0,0,0)" />
          <stop offset="70%"  stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.10)" />
        </linearGradient>
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="rgba(255,255,255,0)" />
          <stop offset="40%"  stopColor="rgba(255,255,255,0.08)" />
          <stop offset="60%"  stopColor="rgba(255,255,255,0.14)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        {/* Jewellery gradients */}
        <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={lighten(nMetal, 0.2)} />
          <stop offset="50%"  stopColor={nMetal} />
          <stop offset="100%" stopColor={darken(nMetal, 0.2)} />
        </linearGradient>
        <linearGradient id="goldGradE" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={lighten(eMetal, 0.2)} />
          <stop offset="50%"  stopColor={eMetal} />
          <stop offset="100%" stopColor={darken(eMetal, 0.2)} />
        </linearGradient>
        {/* Eye iris gradient */}
        <radialGradient id="irisL" cx="50%" cy="40%" r="50%">
          <stop offset="0%"   stopColor={lighten('#3D1A0A', 0.3)} />
          <stop offset="60%"  stopColor="#2C1008" />
          <stop offset="100%" stopColor="#1A0806" />
        </radialGradient>
        <radialGradient id="irisR" cx="50%" cy="40%" r="50%">
          <stop offset="0%"   stopColor={lighten('#3D1A0A', 0.3)} />
          <stop offset="60%"  stopColor="#2C1008" />
          <stop offset="100%" stopColor="#1A0806" />
        </radialGradient>
        {/* Lip gradient */}
        <linearGradient id="lipGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={lipHi} />
          <stop offset="40%"  stopColor={lipColor} />
          <stop offset="100%" stopColor={darken(lipColor, 0.2)} />
        </linearGradient>
        {/* Background */}
        <radialGradient id="bgGrad" cx="50%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#FAF7F4" />
          <stop offset="100%" stopColor="#EDE8E0" />
        </radialGradient>
        {/* Soft shadow under model */}
        <radialGradient id="floorShad" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="rgba(0,0,0,0.12)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
        {/* Filter: subtle softness on skin */}
        <filter id="skinSoft" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="0.6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* ── BACKGROUND ────────────────────────────────────────────────────── */}
      <rect width="320" height="720" fill="url(#bgGrad)" />
      {/* Floor shadow */}
      <ellipse cx="160" cy="705" rx="80" ry="8" fill="url(#floorShad)" />

      {/* ── LAYER 1: BACK HAIR ─────────────────────────────────────────────── */}
      {/* Back hair volume */}
      <ellipse cx="160" cy="62" rx="52" ry="14" fill={darken(hair, 0.08)} />
      {/* Left back strand */}
      <path d="M108 62 C100 110 96 200 100 270 L110 270 C106 200 110 110 118 62 Z"
            fill="url(#hairGrad)" />
      {/* Right back strand */}
      <path d="M212 62 C220 110 224 200 220 270 L210 270 C214 200 210 110 202 62 Z"
            fill="url(#hairGrad)" />
      {/* Long flowing back hair */}
      <path d="M102 110 C96 160 98 220 102 280 C100 240 98 180 106 130 Z" fill={darken(hair, 0.1)} />
      <path d="M218 110 C224 160 222 220 218 280 C220 240 222 180 214 130 Z" fill={darken(hair, 0.1)} />

      {/* ── LAYER 2: BODY BASE ────────────────────────────────────────────── */}
      {/* Neck — slender, defined */}
      <path d="M148 93 Q152 92 160 92 Q168 92 172 93 L174 130 Q168 134 160 136 Q152 134 146 130 Z"
            fill="url(#neckGrad)" />
      {/* Neck collarbone shadows */}
      <path d="M148 128 Q154 132 160 133 Q166 132 172 128" stroke={skinShad} strokeWidth="0.8" fill="none" opacity="0.5" />

      {/* Collarbones */}
      <path d="M118 120 Q138 128 148 130" stroke={skinShad} strokeWidth="1.2" fill="none" opacity="0.4" />
      <path d="M202 120 Q182 128 172 130" stroke={skinShad} strokeWidth="1.2" fill="none" opacity="0.4" />

      {/* Shoulders */}
      <path d="M100 118 Q118 112 148 116 L148 126 Q118 122 100 128 Z" fill={skin} />
      <path d="M220 118 Q202 112 172 116 L172 126 Q202 122 220 128 Z" fill={skin} />

      {/* Upper arms */}
      <path d="M100 126 Q90 148 88 182 Q92 184 102 182 Q104 148 110 126 Z" fill="url(#skinGrad)" />
      <path d="M220 126 Q230 148 232 182 Q228 184 218 182 Q216 148 210 126 Z" fill="url(#skinGrad)" />
      {/* Inner arm shadow */}
      <path d="M100 126 Q95 148 93 180 L96 180 Q98 150 104 128 Z" fill={skinShad} opacity="0.25" />
      <path d="M220 126 Q225 148 227 180 L224 180 Q222 150 216 128 Z" fill={skinShad} opacity="0.25" />

      {/* Forearms */}
      <path d="M88 182 Q84 214 83 240 Q87 241 94 240 Q95 214 102 182 Z" fill="url(#skinGrad)" />
      <path d="M232 182 Q236 214 237 240 Q233 241 226 240 Q225 214 218 182 Z" fill="url(#skinGrad)" />

      {/* Hands */}
      <ellipse cx="89" cy="246" rx="7" ry="10" fill={skin} />
      <ellipse cx="231" cy="246" rx="7" ry="10" fill={skin} />
      {/* Finger definition */}
      <path d="M85 242 Q83 250 85 256" stroke={skinShad} strokeWidth="0.6" fill="none" opacity="0.4" />
      <path d="M93 242 Q94 251 92 257" stroke={skinShad} strokeWidth="0.6" fill="none" opacity="0.4" />
      <path d="M235 242 Q237 250 235 256" stroke={skinShad} strokeWidth="0.6" fill="none" opacity="0.4" />
      <path d="M227 242 Q226 251 228 257" stroke={skinShad} strokeWidth="0.6" fill="none" opacity="0.4" />

      {/* Torso base */}
      <path d="M118 118 Q160 124 202 118 L208 310 Q160 320 112 310 Z" fill={skin} opacity="0.25" />

      {/* ── LAYER 3: GARMENT ───────────────────────────────────────────────── */}
      {!svgType && <NakedBase skin={skin} />}
      {svgType?.startsWith('saree') && (
        <SareeGarment type={svgType} base={base} acc={acc} border={bord} dup={dup} emb={emb} skin={skin} />
      )}
      {svgType?.startsWith('lehenga') && (
        <LehengaGarment type={svgType} base={base} acc={acc} border={bord} dup={dup} emb={emb} />
      )}
      {svgType?.startsWith('anarkali') && (
        <AnarkaliGarment type={svgType} base={base} acc={acc} border={bord} dup={dup} emb={emb} />
      )}
      {(svgType === 'straight_suit' || svgType === 'palazzo_suit') && (
        <SuitGarment type={svgType} base={base} acc={acc} border={bord} dup={dup} emb={emb} />
      )}
      {svgType === 'sharara' && (
        <ShararaGarment base={base} acc={acc} border={bord} dup={dup} emb={emb} />
      )}
      {(svgType === 'gown_ball' || svgType === 'gown_mermaid') && (
        <GownGarment type={svgType} base={base} acc={acc} border={bord} emb={emb} />
      )}
      {svgType === 'crop_lehenga' && (
        <CropLehengaGarment base={base} acc={acc} border={bord} emb={emb} />
      )}

      {/* Garment side shadows */}
      {svgType && (
        <rect x="118" y="116" width="84" height="430" fill="url(#garmShad)" opacity="0.5" />
      )}

      {/* ── LAYER 4: JEWELLERY ────────────────────────────────────────────── */}
      {necklace && <NecklaceLayer type={necklace.svgType} metal={nMetal} stone={nStone} />}
      {bangles  && <BanglesLayer metal={jewellery.necklaceColors.metal} />}
      {waistbelt && <WaistBeltLayer metal={nMetal} stone={nStone} />}
      {payal    && <PayalLayer metal="silver" />}

      {/* ── LAYER 5: FRONT HAIR ───────────────────────────────────────────── */}
      {/* Hair crown — natural volume */}
      <path d="M108 58 C110 24 132 8 160 8 C188 8 210 24 212 58 C204 50 188 44 160 44 C132 44 116 50 108 58 Z"
            fill="url(#hairGrad)" />
      {/* Parting line */}
      <line x1="160" y1="8" x2="160" y2="54" stroke={darken(hair, 0.35)} strokeWidth="1.2" />
      {/* Hair sheen */}
      <path d="M125 20 Q148 14 170 18" stroke="url(#hairSheen)" strokeWidth="6" fill="none" opacity="0.9" />
      {/* Side sweeps */}
      <path d="M108 58 C113 46 128 40 160 44" stroke={darken(hair, 0.18)} strokeWidth="1.2" fill="none" />
      <path d="M212 58 C207 46 192 40 160 44" stroke={darken(hair, 0.18)} strokeWidth="1.2" fill="none" />
      {/* Ear strands */}
      <path d="M108 65 C106 76 108 92 110 102" stroke={hair} strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M212 65 C214 76 212 92 210 102" stroke={hair} strokeWidth="4.5" fill="none" strokeLinecap="round" />
      {/* Fine hair detail strands */}
      <path d="M112 58 C110 70 108 85 110 98" stroke={darken(hair, 0.08)} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M208 58 C210 70 212 85 210 98" stroke={darken(hair, 0.08)} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />

      {/* ── LAYER 6: FACE — Photorealistic quality ───────────────────────── */}
      {/* Face base shape — slightly wider at cheeks, tapered at chin */}
      <path d="M120 60 C118 36 134 10 160 10 C186 10 202 36 200 60 C202 76 202 88 198 96 C192 108 178 118 160 120 C142 118 128 108 122 96 C118 88 118 76 120 60 Z"
            fill="url(#faceGrad)" filter="url(#skinSoft)" />

      {/* Face contour shadow — jaw / cheek depth */}
      <path d="M120 60 C118 76 118 90 122 100 C128 112 142 120 160 122"
            stroke={skinDeep} strokeWidth="1.5" fill="none" opacity="0.18" />
      <path d="M200 60 C202 76 202 90 198 100 C192 112 178 120 160 122"
            stroke={skinDeep} strokeWidth="1.5" fill="none" opacity="0.18" />

      {/* Cheekbone subtle highlight */}
      <ellipse cx="130" cy="72" rx="12" ry="7" fill={skinHL} opacity="0.22" transform="rotate(-12,130,72)" />
      <ellipse cx="190" cy="72" rx="12" ry="7" fill={skinHL} opacity="0.22" transform="rotate(12,190,72)" />
      {/* Cheek warmth blush */}
      <ellipse cx="128" cy="76" rx="11" ry="8" fill={darken(skin, 0.06)} opacity="0.18" />
      <ellipse cx="192" cy="76" rx="11" ry="8" fill={darken(skin, 0.06)} opacity="0.18" />

      {/* ── EYEBROWS — defined arched brows ────────────────────────────── */}
      {/* Left brow */}
      <path d="M128 46 C132 41 139 38 148 39 C152 39.5 154 40.5 152 42"
            stroke={darken(hair, 0.15)} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <path d="M129 47 C133 43 140 40 149 41"
            stroke={darken(hair, 0.08)} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.5" />
      {/* Right brow */}
      <path d="M172 46 C168 41 161 38 152 39 C148 39.5 146 40.5 148 42"
            stroke={darken(hair, 0.15)} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <path d="M171 47 C167 43 160 40 151 41"
            stroke={darken(hair, 0.08)} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.5" />

      {/* ── EYES — full realistic structure ────────────────────────────── */}
      {/* Eye socket depth shadow */}
      <ellipse cx="140" cy="56" rx="13" ry="9" fill={skinShad} opacity="0.14" />
      <ellipse cx="180" cy="56" rx="13" ry="9" fill={skinShad} opacity="0.14" />

      {/* Upper eyelid crease */}
      <path d="M128 53 Q140 50 152 53" stroke={skinShad} strokeWidth="0.7" fill="none" opacity="0.4" />
      <path d="M168 53 Q180 50 192 53" stroke={skinShad} strokeWidth="0.7" fill="none" opacity="0.4" />

      {/* Eye whites (sclera) */}
      <path d="M128 56 Q134 51 140 51 Q146 51 152 56 Q146 62 140 62 Q134 62 128 56 Z" fill="white" />
      <path d="M168 56 Q174 51 180 51 Q186 51 192 56 Q186 62 180 62 Q174 62 168 56 Z" fill="white" />
      {/* Sclera shadow — slight blue tint at corners */}
      <path d="M128 56 Q131 53 134 52" stroke="#C8D4E8" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M192 56 Q189 53 186 52" stroke="#C8D4E8" strokeWidth="1" fill="none" opacity="0.5" />

      {/* Iris */}
      <circle cx="140" cy="56" r="5.5" fill="url(#irisL)" />
      <circle cx="180" cy="56" r="5.5" fill="url(#irisR)" />
      {/* Iris detail ring */}
      <circle cx="140" cy="56" r="5.5" fill="none" stroke={darken('#2C1008', 0.1)} strokeWidth="0.6" opacity="0.5" />
      <circle cx="180" cy="56" r="5.5" fill="none" stroke={darken('#2C1008', 0.1)} strokeWidth="0.6" opacity="0.5" />

      {/* Pupils */}
      <circle cx="140" cy="56" r="2.8" fill="#0A0505" />
      <circle cx="180" cy="56" r="2.8" fill="#0A0505" />

      {/* Eye light reflection — catchlight */}
      <circle cx="138.5" cy="54.5" r="1.4" fill="rgba(255,255,255,0.88)" />
      <circle cx="178.5" cy="54.5" r="1.4" fill="rgba(255,255,255,0.88)" />
      <circle cx="141.5" cy="58"   r="0.6" fill="rgba(255,255,255,0.4)" />
      <circle cx="181.5" cy="58"   r="0.6" fill="rgba(255,255,255,0.4)" />

      {/* Upper eyelid — dark lid + lashes */}
      <path d="M128 56 Q134 50 140 50 Q146 50 152 56" fill="#1A0D0A" opacity="0.75" />
      <path d="M168 56 Q174 50 180 50 Q186 50 192 56" fill="#1A0D0A" opacity="0.75" />
      {/* Upper lash line */}
      <path d="M128 55 Q134 49.5 140 49.5 Q146 49.5 152 55"
            stroke="#0D0808" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M168 55 Q174 49.5 180 49.5 Q186 49.5 192 55"
            stroke="#0D0808" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Lash extensions */}
      <path d="M129 55 L127 52 M131 53 L129 50 M133 51.5 L131 48.5 M137 50 L136 47 M141 50 L141 47 M145 51 L146 48 M149 52.5 L151 50 M151 54 L153 52"
            stroke="#0D0808" strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.85" />
      <path d="M169 55 L167 52 M171 53 L169 50 M173 51.5 L171 48.5 M177 50 L176 47 M181 50 L181 47 M185 51 L186 48 M189 52.5 L191 50 M191 54 L193 52"
            stroke="#0D0808" strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.85" />
      {/* Lower lash line */}
      <path d="M129 57 Q134 61 140 61.5 Q146 61 151 57"
            stroke="#2A1810" strokeWidth="0.7" fill="none" opacity="0.5" />
      <path d="M169 57 Q174 61 180 61.5 Q186 61 191 57"
            stroke="#2A1810" strokeWidth="0.7" fill="none" opacity="0.5" />
      {/* Kajal / inner corner */}
      <path d="M128 56 L126 56" stroke="#1A0808" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      <path d="M192 56 L194 56" stroke="#1A0808" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />

      {/* ── NOSE — defined realistic structure ──────────────────────────── */}
      {/* Nose bridge */}
      <path d="M156 46 L153 60 Q150 68 150 72" stroke={skinShad} strokeWidth="0.8" fill="none" opacity="0.3" />
      <path d="M164 46 L167 60 Q170 68 170 72" stroke={skinShad} strokeWidth="0.8" fill="none" opacity="0.3" />
      {/* Nose tip shape */}
      <path d="M150 72 Q156 76 160 76 Q164 76 170 72 Q168 68 160 68 Q152 68 150 72 Z"
            fill={skinShad} opacity="0.28" />
      {/* Nostril shadows */}
      <ellipse cx="152" cy="74" rx="3.5" ry="2" fill={skinDeep} opacity="0.4" />
      <ellipse cx="168" cy="74" rx="3.5" ry="2" fill={skinDeep} opacity="0.4" />
      {/* Nose tip highlight */}
      <ellipse cx="160" cy="69" rx="3" ry="2" fill={skinHL} opacity="0.35" />

      {/* ── LIPS — full Cupid's bow ──────────────────────────────────────── */}
      {/* Lip shadow / depth line */}
      <path d="M148 82 Q160 84 172 82" stroke={darken(lipColor, 0.3)} strokeWidth="0.6" fill="none" opacity="0.5" />
      {/* Upper lip — Cupid's bow shape */}
      <path d="M148 82 Q152 79 156 80 Q158 78 160 78 Q162 78 164 80 Q168 79 172 82 Q164 85 160 85.5 Q156 85 148 82 Z"
            fill="url(#lipGrad)" />
      {/* Lower lip — fuller */}
      <path d="M148 82 Q156 90 160 91 Q164 90 172 82 Q164 85 160 85.5 Q156 85 148 82 Z"
            fill={lipColor} />
      {/* Lip Cupid's bow line */}
      <path d="M148 82 Q153 79.5 156 80.5 Q158.5 78.5 160 78.5 Q161.5 78.5 164 80.5 Q167 79.5 172 82"
            stroke={darken(lipColor, 0.25)} strokeWidth="0.7" fill="none" />
      {/* Lower lip line */}
      <path d="M149 83 Q156 91 160 92 Q164 91 171 83"
            stroke={darken(lipColor, 0.15)} strokeWidth="0.5" fill="none" opacity="0.5" />
      {/* Upper lip highlight */}
      <path d="M155 80.5 Q160 79 165 80.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1" fill="none" strokeLinecap="round" />
      {/* Lower lip highlight */}
      <ellipse cx="160" cy="88" rx="6" ry="2" fill="rgba(255,255,255,0.18)" />

      {/* Philtrum */}
      <path d="M157 78 L156 82 M163 78 L164 82"
            stroke={skinShad} strokeWidth="0.5" fill="none" opacity="0.3" />

      {/* ── EARS ─────────────────────────────────────────────────────────── */}
      <ellipse cx="119" cy="66" rx="7" ry="9" fill={skin} />
      <ellipse cx="201" cy="66" rx="7" ry="9" fill={skin} />
      {/* Inner ear */}
      <ellipse cx="119" cy="66" rx="4" ry="6" fill={skinShad} opacity="0.3" />
      <ellipse cx="201" cy="66" rx="4" ry="6" fill={skinShad} opacity="0.3" />
      {/* Ear lobe */}
      <ellipse cx="119" cy="74" rx="4" ry="3" fill={skin} />
      <ellipse cx="201" cy="74" rx="4" ry="3" fill={skin} />

      {/* ── MAANG TIKKA ───────────────────────────────────────────────────── */}
      {tikka && <MaangTikkaLayer type={tikka.svgType} metal={nMetal} stone={nStone} />}

      {/* ── EARRINGS ──────────────────────────────────────────────────────── */}
      {earringObj && <EarringLayer type={earringObj.svgType} metal={eMetal} stone={eStone} />}

      {/* ── BINDI ─────────────────────────────────────────────────────────── */}
      <circle cx="160" cy="45" r="3.5" fill="#CC0000" />
      <circle cx="160" cy="45" r="2"   fill="#FF2244" />
      <circle cx="159" cy="44" r="0.8" fill="rgba(255,200,200,0.5)" />
    </svg>
  );
}

// ── GARMENT COMPONENTS ─────────────────────────────────────────────────────

function NakedBase({ skin }: { skin: string }) {
  return (
    <path d="M130 118 Q160 122 190 118 L196 300 Q160 308 124 300 Z" fill={lighten(skin, 0.05)} opacity="0.4" />
  );
}

interface GarmProps { type?: string; base: string; acc: string; border: string; dup: string; emb: string; skin?: string; }

function SareeGarment({ type, base, acc, border, dup, emb, skin = '#D4A87A' }: GarmProps) {
  const isMaharashtrian = type === 'saree_maharashtrian';
  return (
    <g>
      <path d="M124 118 Q160 125 196 118 L192 158 Q160 165 128 158 Z" fill={acc} />
      <path d="M124 118 L128 158 Q144 160 160 160 Q176 160 192 158 L196 118" fill="none" stroke={darken(acc, 0.15)} strokeWidth="0.5" />
      <path d="M128 158 Q160 165 192 158" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M128 158 Q160 162 192 158 L208 590 Q160 595 112 590 Z" fill={lighten(base, 0.3)} opacity="0.6" />
      {isMaharashtrian ? (
        <>
          <path d="M128 158 Q150 165 160 165 L155 590 Q138 590 125 590 L112 410 Q115 310 128 158 Z" fill={base} />
          <path d="M192 158 Q175 165 165 165 L170 590 Q185 590 195 590 L208 410 Q205 310 192 158 Z" fill={base} />
          <path d="M155 590 L170 590 L168 460 L157 460 Z" fill={border} />
        </>
      ) : (
        <path d="M128 158 Q118 170 115 210 L112 590 Q136 592 160 592 Q185 592 208 590 L204 210 Q200 170 192 158 Q160 165 128 158 Z" fill={base} />
      )}
      <path d="M128 158 Q118 210 115 310 L116 310 Q119 210 130 158 Z" fill="rgba(255,255,255,0.08)" />
      <path d="M112 590 Q136 595 160 595 Q185 595 208 590 L208 582 Q185 587 160 587 Q135 587 112 582 Z" fill={border} />
      <path d="M112 585 Q160 590 208 585" stroke={emb} strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
      <path d="M124 118 Q110 110 95 122 Q88 150 90 180 Q95 170 100 158 Q105 140 118 128 Q128 125 128 158 L124 118 Z" fill={dup} opacity="0.9" />
      <path d="M95 122 Q88 150 90 180" stroke={border} strokeWidth="2" fill="none" />
      <path d="M97 125 Q91 150 92 175" stroke={emb} strokeWidth="1" fill="none" strokeDasharray="2 3" />
      <line x1="102" y1="135" x2="96" y2="165" stroke={darken(dup, 0.1)} strokeWidth="0.7" opacity="0.6" />
      <line x1="107" y1="132" x2="102" y2="160" stroke={darken(dup, 0.1)} strokeWidth="0.7" opacity="0.6" />
      <line x1="112" y1="128" x2="108" y2="155" stroke={darken(dup, 0.1)} strokeWidth="0.7" opacity="0.6" />
      <line x1="148" y1="165" x2="145" y2="590" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.5" />
      <line x1="156" y1="166" x2="153" y2="590" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.5" />
      <line x1="164" y1="166" x2="161" y2="590" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.5" />
      <line x1="172" y1="165" x2="169" y2="590" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.5" />
    </g>
  );
}

function LehengaGarment({ type, base, acc, border, dup, emb }: GarmProps) {
  const isMermaid = type === 'lehenga_mermaid';
  return (
    <g>
      <path d="M130 118 Q160 128 190 118 L188 160 Q160 168 132 160 Z" fill={acc} />
      <path d="M132 160 Q160 168 188 160" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M130 118 Q145 132 160 134 Q175 132 190 118" stroke={darken(acc, 0.2)} strokeWidth="1" fill="none" />
      {isMermaid ? (
        <>
          <path d="M134 160 Q124 230 122 320 Q118 370 115 410 Q112 450 100 590 Q130 595 160 595 Q190 595 220 590 Q208 450 205 410 Q202 370 198 320 Q196 230 186 160 Q160 168 134 160 Z" fill={base} />
          <path d="M100 510 Q130 505 160 506 Q190 505 220 510 L220 590 Q190 595 160 595 Q130 595 100 590 Z" fill={lighten(base, 0.1)} />
          <path d="M102 510 Q131 505 160 506 Q189 505 218 510" stroke={border} strokeWidth="2" fill="none" />
        </>
      ) : (
        <path d="M134 160 Q110 200 95 290 Q82 390 80 590 Q120 600 160 600 Q200 600 240 590 Q238 390 225 290 Q210 200 186 160 Q160 168 134 160 Z" fill={base} />
      )}
      <path d={isMermaid ? "M100 590 Q160 600 220 590 L220 575 Q160 585 100 575 Z" : "M80 590 Q160 602 240 590 L240 572 Q160 584 80 572 Z"} fill={border} />
      <path d={isMermaid ? "M100 582 Q160 592 220 582" : "M82 582 Q160 594 238 582"} stroke={emb} strokeWidth="2" fill="none" />
      <line x1="140" y1="165" x2="128" y2="590" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.4" />
      <line x1="152" y1="167" x2="143" y2="592" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.4" />
      <line x1="168" y1="167" x2="177" y2="592" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.4" />
      <line x1="180" y1="165" x2="192" y2="590" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.4" />
      <path d="M188 118 Q200 100 215 110 Q218 150 215 190 Q205 175 196 160 Q186 150 188 118 Z" fill={dup} opacity="0.85" />
      <path d="M215 110 Q218 150 215 190" stroke={border} strokeWidth="1.5" fill="none" />
    </g>
  );
}

function AnarkaliGarment({ type, base, acc, border, dup, emb }: GarmProps) {
  const isFloor = type === 'anarkali_floor';
  const hemY = isFloor ? 590 : 470;
  return (
    <g>
      <path d="M128 118 Q160 128 192 118 L190 175 Q160 185 130 175 Z" fill={acc} />
      <path d="M128 118 Q145 132 160 136 Q175 132 192 118" stroke={darken(acc, 0.2)} strokeWidth="1" fill="none" />
      <path d="M130 175 Q160 185 190 175" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d={`M130 175 Q95 230 80 330 Q68 ${Math.round(hemY * 0.8)} 70 ${hemY} Q115 ${hemY + 10} 160 ${hemY + 10} Q205 ${hemY + 10} 250 ${hemY} Q252 ${Math.round(hemY * 0.8)} 240 330 Q225 230 190 175 Q160 185 130 175 Z`} fill={base} />
      <path d={`M70 ${hemY} Q160 ${hemY + 15} 250 ${hemY} L250 ${hemY - 18} Q160 ${hemY - 3} 70 ${hemY - 18} Z`} fill={border} />
      <path d={`M72 ${hemY - 8} Q160 ${hemY + 4} 248 ${hemY - 8}`} stroke={emb} strokeWidth="1.5" fill="none" />
      <path d={`M138 ${hemY + 8} L132 ${hemY + 60} L148 ${hemY + 60} L152 ${hemY + 8} Z`} fill={darken(acc, 0.15)} />
      <path d={`M182 ${hemY + 8} L188 ${hemY + 60} L172 ${hemY + 60} L168 ${hemY + 8} Z`} fill={darken(acc, 0.15)} />
      {[0,6,12,18,24,30,36,42,48].map(y => (
        <line key={y} x1="134" y1={hemY + 14 + y} x2="148" y2={hemY + 13 + y} stroke={darken(acc, 0.2)} strokeWidth="0.6" opacity="0.5" />
      ))}
      <path d="M192 118 Q205 105 218 115 Q220 155 218 195 Q206 178 196 165 Q188 150 192 118 Z" fill={dup} opacity="0.85" />
      <path d="M218 115 Q220 155 218 195" stroke={border} strokeWidth="1.5" fill="none" />
      <line x1="148" y1="178" x2="120" y2={hemY} stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="156" y1="180" x2="140" y2={hemY + 2} stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="164" y1="180" x2="180" y2={hemY + 2} stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="172" y1="178" x2="200" y2={hemY} stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
    </g>
  );
}

function SuitGarment({ base, acc, border, dup, emb }: GarmProps) {
  return (
    <g>
      <path d="M128 118 Q160 125 192 118 L195 370 Q160 378 125 370 Z" fill={base} />
      <path d="M145 118 L145 150 Q160 158 175 150 L175 118" stroke={darken(base, 0.15)} strokeWidth="1" fill="none" />
      <line x1="160" y1="150" x2="160" y2="370" stroke={darken(base, 0.1)} strokeWidth="1" />
      <path d="M125 370 Q160 378 195 370 L195 358 Q160 366 125 358 Z" fill={border} />
      <path d="M127 364 Q160 372 193 364" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M125 310 Q128 340 128 370" stroke={darken(base, 0.1)} strokeWidth="1" fill="none" />
      <path d="M195 310 Q192 340 192 370" stroke={darken(base, 0.1)} strokeWidth="1" fill="none" />
      <path d="M128 368 Q105 410 90 590 Q120 592 148 590 L152 410 L156 370 Z" fill={acc} />
      <path d="M192 368 Q215 410 230 590 Q200 592 172 590 L168 410 L164 370 Z" fill={acc} />
      <path d="M156 370 L157 590 L163 590 L164 370 Z" fill={darken(acc, 0.08)} />
      <path d="M125 118 Q110 105 96 118 Q90 150 92 180 L105 165 Q112 145 120 128 Z" fill={dup} opacity="0.88" />
      <path d="M96 118 Q90 150 92 180" stroke={border} strokeWidth="1.5" fill="none" />
    </g>
  );
}

function ShararaGarment({ base, acc, border, dup, emb }: GarmProps) {
  return (
    <g>
      <path d="M132 118 Q160 128 188 118 L185 230 Q160 238 135 230 Z" fill={acc} />
      <path d="M135 230 Q160 238 185 230" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M135 230 Q160 238 185 230 L185 225 Q160 233 135 225 Z" fill={border} />
      <path d="M135 228 Q118 250 95 310 Q70 390 60 590 Q105 595 148 592 L150 360 L152 230 Z" fill={base} />
      <path d="M185 228 Q202 250 225 310 Q250 390 260 590 Q215 595 172 592 L170 360 L168 230 Z" fill={base} />
      <path d="M152 230 L150 590 Q155 592 160 592 Q165 592 170 590 L168 230 Z" fill={darken(base, 0.08)} />
      <path d="M60 590 Q105 600 148 595 L148 578 Q105 583 62 573 Z" fill={border} />
      <path d="M260 590 Q215 600 172 595 L172 578 Q215 583 258 573 Z" fill={border} />
      <path d="M63 582 Q105 592 147 587" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M257 582 Q215 592 173 587" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M188 118 Q202 102 216 110 Q218 150 215 188 Q205 172 195 160 Q186 146 188 118 Z" fill={dup} opacity="0.88" />
    </g>
  );
}

function GownGarment({ type, base, acc, border, emb }: { type?: string; base: string; acc: string; border: string; emb: string }) {
  const isBall = type === 'gown_ball';
  return (
    <g>
      <path d="M132 118 Q160 125 188 118 L186 195 Q160 205 134 195 Z" fill={base} />
      <path d="M132 118 Q146 135 160 138 Q174 135 188 118" stroke={darken(base, 0.15)} strokeWidth="1.5" fill="none" />
      {[0,1,2,3,4,5,6].map(i => (
        <circle key={i} cx={138 + i * 7} cy={155} r="1.5" fill={emb} opacity="0.8" />
      ))}
      <path d="M134 195 Q160 205 186 195" stroke={emb} strokeWidth="1.5" fill="none" />
      {isBall ? (
        <path d="M134 193 Q90 230 60 320 Q35 420 30 590 Q95 608 160 608 Q225 608 290 590 Q285 420 260 320 Q230 230 186 193 Q160 203 134 193 Z" fill={base} />
      ) : (
        <>
          <path d="M136 193 Q128 240 125 310 Q122 370 120 430 Q118 470 108 590 Q134 598 160 598 Q186 598 212 590 Q202 470 200 430 Q198 370 195 310 Q192 240 184 193 Q160 203 136 193 Z" fill={base} />
          <path d="M108 510 Q134 504 160 505 Q186 504 212 510 L212 590 Q186 598 160 598 Q134 598 108 590 Z" fill={lighten(base, 0.12)} />
          <path d="M110 510 Q135 504 160 505 Q185 504 210 510" stroke={border} strokeWidth="2" fill="none" />
        </>
      )}
      {isBall && (
        <>
          <path d="M30 590 Q160 610 290 590 L290 572 Q160 592 30 572 Z" fill={border} />
          <path d="M33 581 Q160 601 287 581" stroke={emb} strokeWidth="2" fill="none" />
          <path d="M134 193 Q90 230 68 330 Q48 430 45 570" stroke={lighten(base, 0.1)} strokeWidth="0.8" fill="none" opacity="0.5" />
          <path d="M186 193 Q230 230 252 330 Q272 430 275 570" stroke={lighten(base, 0.1)} strokeWidth="0.8" fill="none" opacity="0.5" />
        </>
      )}
    </g>
  );
}

function CropLehengaGarment({ base, acc, border, emb }: { base: string; acc: string; border: string; emb: string }) {
  return (
    <g>
      <path d="M133 118 Q160 128 187 118 L184 172 Q160 180 136 172 Z" fill={acc} />
      <path d="M133 118 Q147 135 160 138 Q173 135 187 118" stroke={darken(acc, 0.15)} strokeWidth="1" fill="none" />
      <path d="M136 172 Q118 190 95 260 Q72 360 68 590 Q114 602 160 602 Q206 602 252 590 Q248 360 225 260 Q202 190 184 172 Q160 180 136 172 Z" fill={base} />
      <path d="M136 172 Q160 180 184 172 L184 190 Q160 198 136 190 Z" fill={border} />
      <path d="M138 181 Q160 189 182 181" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M68 590 Q160 604 252 590 L252 572 Q160 586 68 572 Z" fill={border} />
      <path d="M70 581 Q160 595 250 581" stroke={emb} strokeWidth="2" fill="none" />
      <line x1="148" y1="182" x2="128" y2="590" stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="156" y1="184" x2="142" y2="592" stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="164" y1="184" x2="178" y2="592" stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="172" y1="182" x2="192" y2="590" stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
    </g>
  );
}

// ── JEWELLERY COMPONENTS ───────────────────────────────────────────────────

function NecklaceLayer({ type, metal, stone }: { type: string; metal: string; stone: string }) {
  if (type === 'choker') return (
    <g>
      <path d="M132 102 Q160 110 188 102 Q188 112 160 120 Q132 112 132 102 Z" fill={metal} />
      {[0,1,2,3,4,5,6].map(i => (
        <ellipse key={i} cx={136 + i * 8} cy={106} rx="3" ry="4" fill={stone} />
      ))}
      <path d="M133 102 Q160 110 187 102" stroke={darken(metal, 0.2)} strokeWidth="0.5" fill="none" />
    </g>
  );
  if (type === 'rani_haar') return (
    <g>
      <path d="M138 105 Q160 110 182 105 Q185 140 160 155 Q135 140 138 105 Z" fill="none" stroke={metal} strokeWidth="2" />
      <path d="M140 107 Q160 113 180 107 Q183 135 160 148 Q137 135 140 107 Z" fill="none" stroke={metal} strokeWidth="1.5" />
      <ellipse cx="160" cy="158" rx="8" ry="12" fill={metal} />
      <ellipse cx="160" cy="158" rx="5" ry="8" fill={stone} />
      {[-20,-10,0,10,20].map((dx, i) => (
        <circle key={i} cx={160 + dx} cy={148 + Math.abs(dx) * 0.3} r="3" fill="#F5F0E8" />
      ))}
    </g>
  );
  if (type === 'temple') return (
    <g>
      <path d="M133 102 Q160 110 187 102" stroke={metal} strokeWidth="4" fill="none" />
      {[-20,-10,0,10,20].map((dx, i) => (
        <g key={i} transform={`translate(${160 + dx}, 110)`}>
          <path d={`M-4 0 L0 -6 L4 0 L4 ${8 + Math.abs(dx) * 0.4} L-4 ${8 + Math.abs(dx) * 0.4} Z`} fill={metal} />
          <ellipse cx="0" cy={4 + Math.abs(dx) * 0.2} rx="2.5" ry="3" fill={stone} />
        </g>
      ))}
    </g>
  );
  return (
    <g>
      <path d="M135 103 Q160 110 185 103 Q185 125 160 132 Q135 125 135 103 Z" fill="none" stroke={metal} strokeWidth="2.5" />
      <ellipse cx="160" cy="128" rx="7" ry="5" fill={stone} />
      <ellipse cx="160" cy="128" rx="4" ry="3" fill={lighten(stone, 0.2)} />
    </g>
  );
}

function EarringLayer({ type, metal, stone }: { type: string; metal: string; stone: string }) {
  const EarR = ({ cx, cy }: { cx: number; cy: number }) => {
    if (type === 'jhumka') return (
      <g>
        <circle cx={cx} cy={cy} r="4" fill={metal} />
        <circle cx={cx} cy={cy} r="2.5" fill={stone} />
        <path d={`M${cx-5} ${cy+4} Q${cx-6} ${cy+14} ${cx-4} ${cy+18} L${cx+4} ${cy+18} Q${cx+6} ${cy+14} ${cx+5} ${cy+4} Z`} fill={metal} />
        <path d={`M${cx-4} ${cy+18} Q${cx} ${cy+22} ${cx+4} ${cy+18}`} fill="none" stroke={darken(metal,0.2)} strokeWidth="1" />
        {[-3,0,3].map((dx,i) => <line key={i} x1={cx+dx} y1={cy+18} x2={cx+dx} y2={cy+24} stroke={metal} strokeWidth="0.5" />)}
        {[-3,0,3].map((dx,i) => <circle key={i} cx={cx+dx} cy={cy+25} r="1.5" fill="#F5F0E8" />)}
      </g>
    );
    if (type === 'chandbali') return (
      <g>
        <path d={`M${cx-6} ${cy+2} Q${cx-8} ${cy+12} ${cx} ${cy+20} Q${cx+8} ${cy+12} ${cx+6} ${cy+2} Z`} fill={metal} />
        <path d={`M${cx-4} ${cy+4} Q${cx-6} ${cy+12} ${cx} ${cy+18} Q${cx+6} ${cy+12} ${cx+4} ${cy+4} Z`} fill={stone} opacity="0.8" />
        {[-2,0,2].map((dx,i) => <circle key={i} cx={cx+dx} cy={cy+22+Math.abs(dx)} r="1.5" fill="#F5F0E8" />)}
      </g>
    );
    if (type === 'stud') return (
      <g>
        <circle cx={cx} cy={cy+2} r="5" fill={metal} />
        <circle cx={cx} cy={cy+2} r="3.5" fill={stone} />
        <circle cx={cx-1} cy={cy+1} r="1" fill="rgba(255,255,255,0.4)" />
      </g>
    );
    return (
      <g>
        <circle cx={cx} cy={cy} r="3.5" fill={metal} />
        <line x1={cx} y1={cy+3.5} x2={cx} y2={cy+10} stroke={metal} strokeWidth="1" />
        <ellipse cx={cx} cy={cy+14} rx="4" ry="6" fill={stone} />
        <ellipse cx={cx} cy={cy+14} rx="2.5" ry="4" fill={lighten(stone, 0.2)} />
      </g>
    );
  };
  return <g><EarR cx={119} cy={66} /><EarR cx={201} cy={66} /></g>;
}

function MaangTikkaLayer({ type, metal, stone }: { type: string; metal: string; stone: string }) {
  if (type === 'maangtikka_matha_patti') return (
    <g>
      <path d="M118 56 Q138 44 160 40 Q182 44 202 56" stroke={metal} strokeWidth="1.5" fill="none" />
      <line x1="160" y1="40" x2="160" y2="30" stroke={metal} strokeWidth="1.5" />
      <ellipse cx="160" cy="28" rx="5" ry="6" fill={metal} />
      <ellipse cx="160" cy="28" rx="3" ry="4" fill={stone} />
      {[[-15,8],[-8,4],[8,4],[15,8]].map(([dx,dy],i) => (
        <circle key={i} cx={160+dx} cy={40+dy} r="2" fill={metal} />
      ))}
    </g>
  );
  return (
    <g>
      <line x1="160" y1="45" x2="160" y2="30" stroke={metal} strokeWidth="1.5" />
      <ellipse cx="160" cy="28" rx="6" ry="7" fill={metal} />
      <ellipse cx="160" cy="28" rx="4" ry="5" fill={stone} />
      <circle cx="160" cy="26" r="1.5" fill="rgba(255,255,255,0.4)" />
    </g>
  );
}

function BanglesLayer({ metal }: { metal: string }) {
  return (
    <g>
      {[0,5,10,14,18].map(offset => (
        <ellipse key={offset} cx={90} cy={244 + offset * 0.3} rx={8} ry={4} fill="none" stroke={metal} strokeWidth="2.5" />
      ))}
      {[0,5,10,14,18].map(offset => (
        <ellipse key={offset} cx={230} cy={244 + offset * 0.3} rx={8} ry={4} fill="none" stroke={metal} strokeWidth="2.5" />
      ))}
    </g>
  );
}

function WaistBeltLayer({ metal, stone }: { metal: string; stone: string }) {
  return (
    <g>
      <path d="M124 295 Q160 305 196 295 Q196 308 160 318 Q124 308 124 295 Z" fill={metal} />
      {[0,1,2,3,4,5,6,7,8].map(i => (
        <circle key={i} cx={128 + i * 9} cy={302} r="2.5" fill={stone} />
      ))}
      {[0,1,2,3,4].map(i => (
        <line key={i} x1={132 + i * 14} y1={307} x2={134 + i * 14} y2={318} stroke={metal} strokeWidth="1" />
      ))}
    </g>
  );
}

function PayalLayer({ metal }: { metal: string }) {
  return (
    <g>
      <ellipse cx={128} cy={640} rx={16} ry={5} fill="none" stroke={metal} strokeWidth="2" />
      <ellipse cx={192} cy={640} rx={16} ry={5} fill="none" stroke={metal} strokeWidth="2" />
    </g>
  );
}

// ── COLOR UTILITIES ────────────────────────────────────────────────────────
function hexToRgb(hex: string) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.substring(0,2), 16),
    g: parseInt(h.substring(2,4), 16),
    b: parseInt(h.substring(4,6), 16),
  };
}
function rgbToHex(r: number, g: number, b: number) {
  return [r,g,b].map(v => Math.min(255, Math.max(0, Math.round(v))).toString(16).padStart(2,'0')).join('');
}
function lighten(hex: string, amount: number): string {
  const { r, g, b } = hexToRgb(hex);
  return '#' + rgbToHex(r + (255-r)*amount, g + (255-g)*amount, b + (255-b)*amount);
}
function darken(hex: string, amount: number): string {
  const { r, g, b } = hexToRgb(hex);
  return '#' + rgbToHex(r*(1-amount), g*(1-amount), b*(1-amount));
}
function blendHex(hex1: string, hex2: string, t: number): string {
  const a = hexToRgb(hex1), b2 = hexToRgb(hex2);
  return rgbToHex(a.r + (b2.r - a.r)*t, a.g + (b2.g - a.g)*t, a.b + (b2.b - a.b)*t);
}
