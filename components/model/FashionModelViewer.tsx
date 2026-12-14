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
  const acc  = gc.blouse ?? gc.bodice ?? gc.base    ?? '#8B1A1A';
  const bord = gc.border ?? gc.hem    ?? darken(base, 0.15);
  const dup  = gc.dupatta ?? lighten(base, 0.1);
  const emb  = gc.embroidery ?? gc.zari ?? gc.kundan ?? gc.sequins ?? gc.print ?? gc.gota ?? '#C5962D';

  // Realistic skin tones
  const skinHL    = lighten(skin, 0.22);
  const skinMid   = lighten(skin, 0.08);
  const skinShad  = darken(skin, 0.14);
  const skinDeep  = darken(skin, 0.26);
  const lipColor  = `#${blendHex(skin, '#8B1A2F', 0.72)}`;
  const lipHi     = `#${blendHex(skin, '#D05070', 0.6)}`;

  return (
    <svg
      viewBox="0 0 320 760"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 320 * scale, height: 760 * scale, maxWidth: '100%', display: 'block' }}
      aria-label="Fashion model"
    >
      <defs>
        {/* Skin gradients */}
        <radialGradient id="faceGrad" cx="42%" cy="38%" r="58%" gradientUnits="objectBoundingBox">
          <stop offset="0%"   stopColor={skinHL} />
          <stop offset="30%"  stopColor={skinMid} />
          <stop offset="70%"  stopColor={skin} />
          <stop offset="100%" stopColor={skinShad} />
        </radialGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor={skinHL} />
          <stop offset="60%"  stopColor={skin} />
          <stop offset="100%" stopColor={skinDeep} />
        </linearGradient>
        <linearGradient id="neckGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor={skinDeep} />
          <stop offset="20%"  stopColor={skinMid} />
          <stop offset="50%"  stopColor={skinHL} />
          <stop offset="80%"  stopColor={skinMid} />
          <stop offset="100%" stopColor={skinDeep} />
        </linearGradient>
        <radialGradient id="torsoGrad" cx="50%" cy="30%" r="60%">
          <stop offset="0%"   stopColor={skinMid} />
          <stop offset="60%"  stopColor={skin} />
          <stop offset="100%" stopColor={skinDeep} />
        </radialGradient>

        {/* Hair */}
        <linearGradient id="hairGrad" x1="0.3" y1="0" x2="0.6" y2="1">
          <stop offset="0%"   stopColor={lighten(hair, 0.25)} />
          <stop offset="30%"  stopColor={lighten(hair, 0.08)} />
          <stop offset="100%" stopColor={darken(hair, 0.3)} />
        </linearGradient>
        <linearGradient id="hairSheen" x1="0.2" y1="0" x2="0.5" y2="0.3">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.18)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.0)" />
        </linearGradient>

        {/* Garment effects */}
        <linearGradient id="garmShad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="rgba(0,0,0,0.14)" />
          <stop offset="30%"  stopColor="rgba(0,0,0,0)" />
          <stop offset="70%"  stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.12)" />
        </linearGradient>
        <linearGradient id="skirtVol" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.08)" />
          <stop offset="50%"  stopColor="rgba(255,255,255,0.0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.1)" />
        </linearGradient>

        {/* Jewellery */}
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

        {/* Eyes */}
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

        {/* Lips */}
        <linearGradient id="lipGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={lipHi} />
          <stop offset="40%"  stopColor={lipColor} />
          <stop offset="100%" stopColor={darken(lipColor, 0.2)} />
        </linearGradient>

        {/* Background */}
        <radialGradient id="bgGrad" cx="50%" cy="25%" r="75%">
          <stop offset="0%"   stopColor="#FAF7F4" />
          <stop offset="100%" stopColor="#EDE8E0" />
        </radialGradient>
        <radialGradient id="floorShad" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="rgba(0,0,0,0.14)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>

        {/* Skin filter */}
        <filter id="skinSoft" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="0.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Embroidery pattern */}
        <pattern id="embPat" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M6 1 L7 5 L11 6 L7 7 L6 11 L5 7 L1 6 L5 5 Z" fill={emb} opacity="0.35" />
        </pattern>
        <pattern id="embPatBorder" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.5" fill={emb} opacity="0.5" />
          <path d="M0 4 L4 0 M4 8 L8 4" stroke={emb} strokeWidth="0.5" opacity="0.3" />
        </pattern>

        {/* Blouse gradient */}
        <linearGradient id="blouseGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={lighten(acc, 0.08)} />
          <stop offset="100%" stopColor={darken(acc, 0.12)} />
        </linearGradient>
        <linearGradient id="skirtGrad" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%"   stopColor={lighten(base, 0.05)} />
          <stop offset="50%"  stopColor={base} />
          <stop offset="100%" stopColor={darken(base, 0.18)} />
        </linearGradient>
      </defs>

      {/* ── BACKGROUND ── */}
      <rect width="320" height="760" fill="url(#bgGrad)" />
      <ellipse cx="160" cy="745" rx="88" ry="10" fill="url(#floorShad)" />

      {/* ── HEAD GROUP — scaled to 1:8 fashion proportion ── */}
      {/* scale(0.78, 0.82) around center (160, 55) makes head ~65px wide, 90px tall */}
      <g transform="translate(160,55) scale(0.78,0.82) translate(-160,-55)">

        {/* Back hair */}
        <ellipse cx="160" cy="62" rx="52" ry="14" fill={darken(hair, 0.08)} />
        <path d="M108 62 C100 110 96 200 100 270 L110 270 C106 200 110 110 118 62 Z" fill="url(#hairGrad)" />
        <path d="M212 62 C220 110 224 200 220 270 L210 270 C214 200 210 110 202 62 Z" fill="url(#hairGrad)" />
        <path d="M102 110 C96 160 98 220 102 280 C100 240 98 180 106 130 Z" fill={darken(hair, 0.1)} />
        <path d="M218 110 C224 160 222 220 218 280 C220 240 222 180 214 130 Z" fill={darken(hair, 0.1)} />

        {/* Neck inside head group so it scales with face */}
        <path d="M150 93 Q155 92 160 92 Q165 92 170 93 L172 136 Q167 140 160 142 Q153 140 148 136 Z"
              fill="url(#neckGrad)" />
        <path d="M150 134 Q156 138 160 139 Q164 138 170 134" stroke={skinShad} strokeWidth="0.8" fill="none" opacity="0.5" />

        {/* Front hair */}
        <path d="M108 58 C110 24 132 8 160 8 C188 8 210 24 212 58 C204 50 188 44 160 44 C132 44 116 50 108 58 Z"
              fill="url(#hairGrad)" />
        <line x1="160" y1="8" x2="160" y2="54" stroke={darken(hair, 0.35)} strokeWidth="1.2" />
        <path d="M125 20 Q148 14 170 18" stroke="url(#hairSheen)" strokeWidth="6" fill="none" opacity="0.9" />
        <path d="M108 58 C113 46 128 40 160 44" stroke={darken(hair, 0.18)} strokeWidth="1.2" fill="none" />
        <path d="M212 58 C207 46 192 40 160 44" stroke={darken(hair, 0.18)} strokeWidth="1.2" fill="none" />
        <path d="M108 65 C106 76 108 92 110 102" stroke={hair} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M212 65 C214 76 212 92 210 102" stroke={hair} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M112 58 C110 70 108 85 110 98" stroke={darken(hair, 0.08)} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M208 58 C210 70 212 85 210 98" stroke={darken(hair, 0.08)} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />

        {/* Face base */}
        <path d="M120 60 C118 36 134 10 160 10 C186 10 202 36 200 60 C202 76 202 88 198 96 C192 108 178 118 160 120 C142 118 128 108 122 96 C118 88 118 76 120 60 Z"
              fill="url(#faceGrad)" filter="url(#skinSoft)" />

        {/* Face contour */}
        <path d="M120 60 C118 76 118 90 122 100 C128 112 142 120 160 122"
              stroke={skinDeep} strokeWidth="1.5" fill="none" opacity="0.18" />
        <path d="M200 60 C202 76 202 90 198 100 C192 112 178 120 160 122"
              stroke={skinDeep} strokeWidth="1.5" fill="none" opacity="0.18" />

        {/* Cheekbone highlight + blush */}
        <ellipse cx="130" cy="72" rx="12" ry="7" fill={skinHL} opacity="0.22" transform="rotate(-12,130,72)" />
        <ellipse cx="190" cy="72" rx="12" ry="7" fill={skinHL} opacity="0.22" transform="rotate(12,190,72)" />
        <ellipse cx="128" cy="76" rx="11" ry="8" fill={darken(skin, 0.06)} opacity="0.18" />
        <ellipse cx="192" cy="76" rx="11" ry="8" fill={darken(skin, 0.06)} opacity="0.18" />

        {/* Eyebrows */}
        <path d="M128 46 C132 41 139 38 148 39 C152 39.5 154 40.5 152 42"
              stroke={darken(hair, 0.15)} strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d="M129 47 C133 43 140 40 149 41"
              stroke={darken(hair, 0.08)} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.5" />
        <path d="M172 46 C168 41 161 38 152 39 C148 39.5 146 40.5 148 42"
              stroke={darken(hair, 0.15)} strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d="M171 47 C167 43 160 40 151 41"
              stroke={darken(hair, 0.08)} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.5" />

        {/* Eye socket shadow */}
        <ellipse cx="140" cy="56" rx="13" ry="9" fill={skinShad} opacity="0.14" />
        <ellipse cx="180" cy="56" rx="13" ry="9" fill={skinShad} opacity="0.14" />

        {/* Eyelid crease */}
        <path d="M128 53 Q140 50 152 53" stroke={skinShad} strokeWidth="0.7" fill="none" opacity="0.4" />
        <path d="M168 53 Q180 50 192 53" stroke={skinShad} strokeWidth="0.7" fill="none" opacity="0.4" />

        {/* Eye whites */}
        <path d="M128 56 Q134 51 140 51 Q146 51 152 56 Q146 62 140 62 Q134 62 128 56 Z" fill="white" />
        <path d="M168 56 Q174 51 180 51 Q186 51 192 56 Q186 62 180 62 Q174 62 168 56 Z" fill="white" />
        <path d="M128 56 Q131 53 134 52" stroke="#C8D4E8" strokeWidth="1" fill="none" opacity="0.5" />
        <path d="M192 56 Q189 53 186 52" stroke="#C8D4E8" strokeWidth="1" fill="none" opacity="0.5" />

        {/* Iris + pupil */}
        <circle cx="140" cy="56" r="5.5" fill="url(#irisL)" />
        <circle cx="180" cy="56" r="5.5" fill="url(#irisR)" />
        <circle cx="140" cy="56" r="5.5" fill="none" stroke={darken('#2C1008', 0.1)} strokeWidth="0.6" opacity="0.5" />
        <circle cx="180" cy="56" r="5.5" fill="none" stroke={darken('#2C1008', 0.1)} strokeWidth="0.6" opacity="0.5" />
        <circle cx="140" cy="56" r="2.8" fill="#0A0505" />
        <circle cx="180" cy="56" r="2.8" fill="#0A0505" />
        <circle cx="138.5" cy="54.5" r="1.4" fill="rgba(255,255,255,0.88)" />
        <circle cx="178.5" cy="54.5" r="1.4" fill="rgba(255,255,255,0.88)" />
        <circle cx="141.5" cy="58"   r="0.6" fill="rgba(255,255,255,0.4)" />
        <circle cx="181.5" cy="58"   r="0.6" fill="rgba(255,255,255,0.4)" />

        {/* Upper eyelid + lashes */}
        <path d="M128 56 Q134 50 140 50 Q146 50 152 56" fill="#1A0D0A" opacity="0.75" />
        <path d="M168 56 Q174 50 180 50 Q186 50 192 56" fill="#1A0D0A" opacity="0.75" />
        <path d="M128 55 Q134 49.5 140 49.5 Q146 49.5 152 55"
              stroke="#0D0808" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M168 55 Q174 49.5 180 49.5 Q186 49.5 192 55"
              stroke="#0D0808" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M129 55 L127 52 M131 53 L129 50 M133 51.5 L131 48.5 M137 50 L136 47 M141 50 L141 47 M145 51 L146 48 M149 52.5 L151 50 M151 54 L153 52"
              stroke="#0D0808" strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.85" />
        <path d="M169 55 L167 52 M171 53 L169 50 M173 51.5 L171 48.5 M177 50 L176 47 M181 50 L181 47 M185 51 L186 48 M189 52.5 L191 50 M191 54 L193 52"
              stroke="#0D0808" strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.85" />
        <path d="M129 57 Q134 61 140 61.5 Q146 61 151 57"
              stroke="#2A1810" strokeWidth="0.7" fill="none" opacity="0.5" />
        <path d="M169 57 Q174 61 180 61.5 Q186 61 191 57"
              stroke="#2A1810" strokeWidth="0.7" fill="none" opacity="0.5" />
        <path d="M128 56 L126 56" stroke="#1A0808" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <path d="M192 56 L194 56" stroke="#1A0808" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />

        {/* Nose */}
        <path d="M156 46 L153 60 Q150 68 150 72" stroke={skinShad} strokeWidth="0.8" fill="none" opacity="0.3" />
        <path d="M164 46 L167 60 Q170 68 170 72" stroke={skinShad} strokeWidth="0.8" fill="none" opacity="0.3" />
        <path d="M150 72 Q156 76 160 76 Q164 76 170 72 Q168 68 160 68 Q152 68 150 72 Z"
              fill={skinShad} opacity="0.28" />
        <ellipse cx="152" cy="74" rx="3.5" ry="2" fill={skinDeep} opacity="0.4" />
        <ellipse cx="168" cy="74" rx="3.5" ry="2" fill={skinDeep} opacity="0.4" />
        <ellipse cx="160" cy="69" rx="3" ry="2" fill={skinHL} opacity="0.35" />

        {/* Lips */}
        <path d="M148 82 Q160 84 172 82" stroke={darken(lipColor, 0.3)} strokeWidth="0.6" fill="none" opacity="0.5" />
        <path d="M148 82 Q152 79 156 80 Q158 78 160 78 Q162 78 164 80 Q168 79 172 82 Q164 85 160 85.5 Q156 85 148 82 Z"
              fill="url(#lipGrad)" />
        <path d="M148 82 Q156 90 160 91 Q164 90 172 82 Q164 85 160 85.5 Q156 85 148 82 Z"
              fill={lipColor} />
        <path d="M148 82 Q153 79.5 156 80.5 Q158.5 78.5 160 78.5 Q161.5 78.5 164 80.5 Q167 79.5 172 82"
              stroke={darken(lipColor, 0.25)} strokeWidth="0.7" fill="none" />
        <path d="M155 80.5 Q160 79 165 80.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1" fill="none" strokeLinecap="round" />
        <ellipse cx="160" cy="88" rx="6" ry="2" fill="rgba(255,255,255,0.18)" />
        <path d="M157 78 L156 82 M163 78 L164 82" stroke={skinShad} strokeWidth="0.5" fill="none" opacity="0.3" />

        {/* Ears */}
        <ellipse cx="119" cy="66" rx="7" ry="9" fill={skin} />
        <ellipse cx="201" cy="66" rx="7" ry="9" fill={skin} />
        <ellipse cx="119" cy="66" rx="4" ry="6" fill={skinShad} opacity="0.3" />
        <ellipse cx="201" cy="66" rx="4" ry="6" fill={skinShad} opacity="0.3" />
        <ellipse cx="119" cy="74" rx="4" ry="3" fill={skin} />
        <ellipse cx="201" cy="74" rx="4" ry="3" fill={skin} />

        {/* Maang tikka */}
        {tikka && <MaangTikkaLayer type={tikka.svgType} metal={nMetal} stone={nStone} />}

        {/* Earrings */}
        {earringObj && <EarringLayer type={earringObj.svgType} metal={eMetal} stone={eStone} />}

        {/* Bindi */}
        <circle cx="160" cy="45" r="3.5" fill="#CC0000" />
        <circle cx="160" cy="45" r="2"   fill="#FF2244" />
        <circle cx="159" cy="44" r="0.8" fill="rgba(255,200,200,0.5)" />

      </g>{/* end head group */}

      {/* ── BODY — below the scaled head ── */}
      {/* Collarbones */}
      <path d="M118 122 Q138 129 150 130" stroke={skinShad} strokeWidth="1.2" fill="none" opacity="0.4" />
      <path d="M202 122 Q182 129 170 130" stroke={skinShad} strokeWidth="1.2" fill="none" opacity="0.4" />

      {/* Shoulders — natural slope */}
      <path d="M105 118 Q125 112 150 116 L150 126 Q125 122 105 128 Z" fill={skin} />
      <path d="M215 118 Q195 112 170 116 L170 126 Q195 122 215 128 Z" fill={skin} />

      {/* Upper arms */}
      <path d="M105 126 Q94 150 92 185 Q96 187 104 185 Q106 150 114 128 Z" fill="url(#skinGrad)" />
      <path d="M215 126 Q226 150 228 185 Q224 187 216 185 Q214 150 206 128 Z" fill="url(#skinGrad)" />
      <path d="M105 126 Q99 150 97 183 L100 183 Q102 152 108 130 Z" fill={skinShad} opacity="0.22" />
      <path d="M215 126 Q221 150 223 183 L220 183 Q218 152 212 130 Z" fill={skinShad} opacity="0.22" />

      {/* Forearms — tapered */}
      <path d="M92 185 Q88 218 87 244 Q91 245 97 244 Q98 218 104 185 Z" fill="url(#skinGrad)" />
      <path d="M228 185 Q232 218 233 244 Q229 245 223 244 Q222 218 216 185 Z" fill="url(#skinGrad)" />

      {/* Hands */}
      <ellipse cx="92" cy="250" rx="6" ry="9" fill={skin} />
      <ellipse cx="228" cy="250" rx="6" ry="9" fill={skin} />
      <path d="M88 246 Q86 254 88 260" stroke={skinShad} strokeWidth="0.6" fill="none" opacity="0.4" />
      <path d="M96 246 Q97 255 95 261" stroke={skinShad} strokeWidth="0.6" fill="none" opacity="0.4" />
      <path d="M232 246 Q234 254 232 260" stroke={skinShad} strokeWidth="0.6" fill="none" opacity="0.4" />
      <path d="M224 246 Q223 255 225 261" stroke={skinShad} strokeWidth="0.6" fill="none" opacity="0.4" />

      {/* Torso — hourglass: bust 118→202, waist 132→188, hip 110→210 */}
      {/* This is the body silhouette BEHIND garments */}
      <path d="
        M118 118
        Q135 122 150 124 Q160 126 170 124 Q185 122 202 118
        C206 140 208 158 206 172
        Q200 185 188 192 Q174 196 160 196 Q146 196 132 192 Q120 185 114 172
        C112 158 114 140 118 118 Z
      " fill={skin} opacity="0.3" />

      {/* ── GARMENT LAYER ── */}
      {!svgType && <NakedBase skin={skin} shadow={shadow} />}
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

      {/* Garment side shadows — only when garment active */}
      {svgType && (
        <rect x="118" y="116" width="84" height="460" fill="url(#garmShad)" opacity="0.4" />
      )}

      {/* ── JEWELLERY ── */}
      {necklace  && <NecklaceLayer type={necklace.svgType} metal={nMetal} stone={nStone} />}
      {bangles   && <BanglesLayer metal={jewellery.necklaceColors.metal} />}
      {waistbelt && <WaistBeltLayer metal={nMetal} stone={nStone} />}
      {payal     && <PayalLayer metal="silver" />}

    </svg>
  );
}

// ── GARMENT COMPONENTS ──────────────────────────────────────────────────────

function NakedBase({ skin, shadow }: { skin: string; shadow: string }) {
  return (
    <path d="
      M118 118
      Q135 122 150 124 Q160 126 170 124 Q185 122 202 118
      C206 148 206 170 202 188
      Q194 200 180 206 Q170 210 160 210 Q150 210 140 206 Q126 200 118 188
      C114 170 114 148 118 118 Z
    " fill={lighten(skin, 0.05)} opacity="0.4" />
  );
}

interface GarmProps { type?: string; base: string; acc: string; border: string; dup: string; emb: string; skin?: string; }

function SareeGarment({ type, base, acc, border, dup, emb, skin = '#D4A87A' }: GarmProps) {
  const isMaharashtrian = type === 'saree_maharashtrian';
  return (
    <g>
      {/* Blouse — fitted to body */}
      <path d="
        M118 118
        Q135 122 150 124 Q160 126 170 124 Q185 122 202 118
        C206 142 206 162 202 176
        Q196 186 180 190 Q170 193 160 193 Q150 193 140 190 Q124 186 118 176
        C114 162 114 142 118 118 Z
      " fill={acc} />

      {/* Blouse neckline detail */}
      <path d="M138 118 Q150 130 160 132 Q170 130 182 118"
            stroke={darken(acc, 0.2)} strokeWidth="1.2" fill="none" />
      {/* Blouse border */}
      <path d="
        M118 174 Q140 184 160 186 Q180 184 202 174
        L202 182 Q180 192 160 194 Q140 192 118 182 Z
      " fill={darken(acc, 0.15)} />
      {/* Blouse embroidery */}
      <path d="M120 176 Q160 188 200 176" stroke={emb} strokeWidth="1.2" fill="none" strokeDasharray="3 2" />

      {/* Petticoat / underskirt showing */}
      <path d="
        M118 182 Q118 190 115 210 L112 630 Q136 635 160 635 Q184 635 208 630 L204 210 Q202 190 202 182
        Q180 192 160 194 Q140 192 118 182 Z
      " fill={lighten(base, 0.35)} opacity="0.5" />

      {/* Saree main drape */}
      {isMaharashtrian ? (
        <>
          <path d="M118 182 Q112 230 109 350 L106 630 Q133 632 158 630 L155 350 Q155 240 155 182 Z" fill={base} />
          <path d="M202 182 Q208 230 211 350 L214 630 Q187 632 162 630 L165 350 Q165 240 165 182 Z" fill={base} />
        </>
      ) : (
        <path d="
          M118 182 Q112 230 108 330 Q105 430 103 630
          Q131 636 160 636 Q189 636 217 630
          Q215 430 212 330 Q208 230 202 182
          Q180 192 160 194 Q140 192 118 182 Z
        " fill={base} />
      )}

      {/* Saree fabric folds */}
      {!isMaharashtrian && (
        <>
          <line x1="140" y1="190" x2="130" y2="630" stroke={darken(base, 0.1)} strokeWidth="1" opacity="0.4" />
          <line x1="150" y1="192" x2="143" y2="632" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.35" />
          <line x1="162" y1="192" x2="162" y2="632" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.35" />
          <line x1="172" y1="190" x2="180" y2="630" stroke={darken(base, 0.1)} strokeWidth="1" opacity="0.4" />
        </>
      )}

      {/* Border hem */}
      <path d="
        M103 630 Q131 638 160 638 Q189 638 217 630
        L217 618 Q189 626 160 626 Q131 626 103 618 Z
      " fill={border} />
      <path d="M105 625 Q160 633 215 625" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M105 622 Q160 630 215 622" stroke={emb} strokeWidth="0.7" fill="none" strokeDasharray="4 3" opacity="0.6" />

      {/* Dupatta — left shoulder drape */}
      <path d="
        M118 118 Q105 112 92 122
        Q84 155 86 190 Q95 178 102 162 Q108 145 118 128
        Q128 125 128 170 L118 182 Z
      " fill={dup} opacity="0.92" />
      <path d="M92 122 Q84 155 86 190" stroke={border} strokeWidth="2" fill="none" />
      <path d="M94 126 Q87 155 88 184" stroke={emb} strokeWidth="1" fill="none" strokeDasharray="2 3" opacity="0.7" />

      {/* Dupatta fold lines */}
      {[0,6,11,16].map(i => (
        <line key={i} x1={102+i} y1={132+i*2} x2={96+i} y2={165+i} stroke={darken(dup, 0.1)} strokeWidth="0.8" opacity="0.55" />
      ))}
    </g>
  );
}

function LehengaGarment({ type, base, acc, border, dup, emb }: GarmProps) {
  const isMermaid = type === 'lehenga_mermaid';
  return (
    <g>
      {/* Blouse — fitted choli with deep back */}
      <path d="
        M118 118
        Q135 122 150 124 Q160 126 170 124 Q185 122 202 118
        C206 140 205 158 200 170
        Q193 180 178 184 Q170 186 160 186 Q150 186 142 184 Q127 180 120 170
        C115 158 114 140 118 118 Z
      " fill={acc} />

      {/* Choli neckline — sweetheart / deep V */}
      <path d="M138 118 Q146 128 150 132 Q155 136 160 137 Q165 136 170 132 Q174 128 182 118"
            fill={acc} stroke={darken(acc, 0.18)} strokeWidth="1" />

      {/* Blouse embroidery border */}
      <path d="
        M120 168 Q142 178 160 180 Q178 178 200 168
        L200 176 Q178 186 160 188 Q142 186 120 176 Z
      " fill={darken(acc, 0.12)} />
      <path d="M122 172 Q160 182 198 172" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M124 169 Q160 179 196 169" stroke={emb} strokeWidth="0.7" fill="none" strokeDasharray="3 2" opacity="0.6" />

      {/* Lehenga waistband */}
      <path d="
        M120 176 Q142 185 160 187 Q178 185 200 176
        L200 192 Q178 201 160 203 Q142 201 120 192 Z
      " fill={darken(base, 0.12)} />
      <path d="M122 184 Q160 194 198 184" stroke={emb} strokeWidth="1.2" fill="none" />

      {/* Lehenga skirt — voluminous A-line or mermaid */}
      {isMermaid ? (
        <>
          {/* Mermaid: fitted till knee then flares */}
          <path d="
            M120 192 Q113 240 112 310 Q110 370 108 420
            Q106 460 95 630
            Q127 638 160 638 Q193 638 225 630
            Q214 460 213 420 Q210 370 208 310 Q207 240 200 192
            Q178 201 160 203 Q142 201 120 192 Z
          " fill={base} />
          {/* Mermaid flare */}
          <path d="
            M95 500 Q127 495 160 497 Q193 495 225 500
            L225 630 Q193 638 160 638 Q127 638 95 630 Z
          " fill={lighten(base, 0.12)} />
          <path d="M97 500 Q128 494 160 496 Q192 494 223 500" stroke={border} strokeWidth="2.5" fill="none" />
        </>
      ) : (
        <path d="
          M120 192 Q105 240 90 320 Q76 410 70 630
          Q115 644 160 644 Q205 644 250 630
          Q244 410 230 320 Q215 240 200 192
          Q178 201 160 203 Q142 201 120 192 Z
        " fill={base} />
      )}

      {/* Skirt volume shading */}
      <path d={isMermaid
        ? "M120 192 Q113 260 112 360 Q113 420 118 500"
        : "M120 192 Q105 270 90 380 Q78 480 73 600"
      } stroke={darken(base, 0.1)} strokeWidth="1.5" fill="none" opacity="0.3" />
      <path d={isMermaid
        ? "M200 192 Q207 260 208 360 Q207 420 202 500"
        : "M200 192 Q215 270 230 380 Q242 480 247 600"
      } stroke={darken(base, 0.1)} strokeWidth="1.5" fill="none" opacity="0.3" />

      {/* Fabric pleat lines */}
      {!isMermaid && [1,2,3,4,5,6].map(i => (
        <line key={i}
          x1={Math.round(130 + (i-1)*12)} y1={200}
          x2={Math.round(118 + (i-1)*14)} y2={630}
          stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.3" />
      ))}

      {/* Hem border */}
      <path d={isMermaid
        ? "M95 630 Q127 640 160 640 Q193 640 225 630 L225 614 Q193 624 160 624 Q127 624 95 614 Z"
        : "M70 630 Q115 646 160 646 Q205 646 250 630 L250 612 Q205 628 160 628 Q115 628 70 612 Z"
      } fill={border} />
      <path d={isMermaid
        ? "M97 622 Q128 634 160 634 Q192 634 223 622"
        : "M72 622 Q115 638 160 638 Q205 638 248 622"
      } stroke={emb} strokeWidth="2" fill="none" />
      <path d={isMermaid
        ? "M99 619 Q128 630 160 630 Q192 630 221 619"
        : "M74 619 Q115 634 160 634 Q205 634 246 619"
      } stroke={emb} strokeWidth="0.8" fill="none" strokeDasharray="4 3" opacity="0.5" />

      {/* Dupatta — right shoulder */}
      <path d="
        M202 118 Q214 105 228 115
        Q232 155 230 196
        Q218 180 208 165 Q198 148 202 118 Z
      " fill={dup} opacity="0.88" />
      <path d="M228 115 Q232 155 230 196" stroke={border} strokeWidth="2" fill="none" />
      <path d="M226 118 Q230 155 228 192" stroke={emb} strokeWidth="0.8" fill="none" strokeDasharray="3 3" opacity="0.6" />
    </g>
  );
}

function AnarkaliGarment({ type, base, acc, border, dup, emb }: GarmProps) {
  const isFloor = type === 'anarkali_floor';
  const hemY = isFloor ? 650 : 500;
  return (
    <g>
      {/* Fitted bodice */}
      <path d="
        M118 118
        Q135 122 150 124 Q160 126 170 124 Q185 122 202 118
        C206 142 205 162 200 174
        Q193 184 178 188 Q170 190 160 190 Q150 190 142 188 Q127 184 120 174
        C115 162 114 142 118 118 Z
      " fill={acc} />
      <path d="M138 118 Q150 130 160 133 Q170 130 182 118"
            stroke={darken(acc, 0.18)} strokeWidth="1.2" fill="none" />
      <path d="M120 172 Q160 184 200 172 L200 180 Q160 192 120 180 Z" fill={darken(acc, 0.12)} />
      <path d="M122 176 Q160 188 198 176" stroke={emb} strokeWidth="1.2" fill="none" />

      {/* Flared skirt — anarkali silhouette */}
      <path d={`
        M120 178 Q100 230 80 330 Q62 ${Math.round(hemY * 0.8)} 58 ${hemY}
        Q110 ${hemY + 14} 160 ${hemY + 14} Q210 ${hemY + 14} 262 ${hemY}
        Q258 ${Math.round(hemY * 0.8)} 240 330 Q220 230 200 178
        Q178 188 160 190 Q142 188 120 178 Z
      `} fill={base} />

      {/* Volume folds */}
      {[0,1,2,3,4,5,6,7,8].map(i => (
        <line key={i}
          x1={Math.round(132 + i * 12)} y1={184}
          x2={Math.round(70 + i * 24)} y2={hemY}
          stroke={darken(base, 0.07)} strokeWidth="0.9" opacity={0.25 + i * 0.01} />
      ))}

      {/* Hem border */}
      <path d={`
        M58 ${hemY} Q110 ${hemY+18} 160 ${hemY+18} Q210 ${hemY+18} 262 ${hemY}
        L262 ${hemY-16} Q210 ${hemY+2} 160 ${hemY+2} Q110 ${hemY+2} 58 ${hemY-16} Z
      `} fill={border} />
      <path d={`M60 ${hemY-6} Q160 ${hemY+10} 260 ${hemY-6}`} stroke={emb} strokeWidth="2" fill="none" />

      {/* Churidar legs peeking below */}
      <path d={`M138 ${hemY+16} L132 ${hemY+74} L148 ${hemY+74} L152 ${hemY+16} Z`} fill={darken(acc, 0.12)} />
      <path d={`M182 ${hemY+16} L188 ${hemY+74} L172 ${hemY+74} L168 ${hemY+16} Z`} fill={darken(acc, 0.12)} />
      {[0,8,16,24,32,40,48].map(y => (
        <line key={y} x1={134} y1={hemY+18+y} x2={148} y2={hemY+17+y} stroke={darken(acc, 0.2)} strokeWidth="0.7" opacity="0.4" />
      ))}

      {/* Dupatta */}
      <path d="
        M202 118 Q216 104 230 114
        Q232 158 228 198
        Q216 180 206 164 Q196 148 202 118 Z
      " fill={dup} opacity="0.88" />
      <path d="M230 114 Q232 158 228 198" stroke={border} strokeWidth="1.8" fill="none" />
    </g>
  );
}

function SuitGarment({ base, acc, border, dup, emb }: GarmProps) {
  return (
    <g>
      {/* Long kurta — fitted shoulders, slight flare */}
      <path d="
        M118 118
        Q135 122 150 124 Q160 126 170 124 Q185 122 202 118
        L205 220 Q205 280 205 380
        Q180 390 160 392 Q140 390 115 380
        L115 220 Q115 160 118 118 Z
      " fill={base} />

      {/* Neckline detail */}
      <path d="M142 118 L142 148 Q152 158 160 160 Q168 158 178 148 L178 118"
            stroke={darken(base, 0.15)} strokeWidth="1.2" fill="none" />
      <line x1="160" y1="150" x2="160" y2="385" stroke={darken(base, 0.08)} strokeWidth="1" />

      {/* Kurta border at hem */}
      <path d="
        M115 378 Q140 390 160 392 Q180 390 205 378
        L205 366 Q180 378 160 380 Q140 378 115 366 Z
      " fill={border} />
      <path d="M117 374 Q160 386 203 374" stroke={emb} strokeWidth="1.5" fill="none" />

      {/* Embroidery at neckline */}
      <path d="M144 118 Q152 142 160 148 Q168 142 176 118"
            stroke={emb} strokeWidth="1" fill="none" strokeDasharray="2 2" opacity="0.7" />

      {/* Palazzo / churidar */}
      <path d="M115 378 Q100 420 88 630 Q124 638 148 632 L152 418 L156 380 Z" fill={acc} />
      <path d="M205 378 Q220 420 232 630 Q196 638 172 632 L168 418 L164 380 Z" fill={acc} />
      <path d="M156 380 L157 630 L163 630 L164 380 Z" fill={darken(acc, 0.08)} />

      {/* Palazzo flare lines */}
      {[0,1,2].map(i => (
        <line key={i} x1={148-i*4} y1={390} x2={136-i*6} y2={625} stroke={darken(acc, 0.08)} strokeWidth="0.8" opacity="0.35" />
      ))}
      {[0,1,2].map(i => (
        <line key={i} x1={172+i*4} y1={390} x2={184+i*6} y2={625} stroke={darken(acc, 0.08)} strokeWidth="0.8" opacity="0.35" />
      ))}

      {/* Dupatta — left shoulder */}
      <path d="
        M118 118 Q104 106 92 118
        Q86 152 88 184
        L102 170 Q110 148 118 132 Z
      " fill={dup} opacity="0.88" />
      <path d="M92 118 Q86 152 88 184" stroke={border} strokeWidth="1.8" fill="none" />
    </g>
  );
}

function ShararaGarment({ base, acc, border, dup, emb }: GarmProps) {
  return (
    <g>
      {/* Long kurta top */}
      <path d="
        M118 118
        Q135 122 150 124 Q160 126 170 124 Q185 122 202 118
        L202 268 Q180 276 160 278 Q140 276 118 268 Z
      " fill={acc} />
      <path d="M142 118 L142 148 Q152 158 160 160 Q168 158 178 148 L178 118"
            stroke={darken(acc, 0.18)} strokeWidth="1" fill="none" />
      <path d="M118 266 Q160 278 202 266 L202 274 Q160 286 118 274 Z" fill={border} />
      <path d="M120 270 Q160 282 200 270" stroke={emb} strokeWidth="1.2" fill="none" />

      {/* Sharara — wide flared legs */}
      <path d="
        M118 266 Q104 290 88 356 Q68 440 52 630
        Q96 644 148 638 L150 388 L152 274 Z
      " fill={base} />
      <path d="
        M202 266 Q216 290 232 356 Q252 440 268 630
        Q224 644 172 638 L170 388 L168 274 Z
      " fill={base} />
      <path d="M152 274 L150 630 Q155 634 160 634 Q165 634 170 630 L168 274 Z" fill={darken(base, 0.08)} />

      {/* Leg borders */}
      <path d="M52 630 Q96 648 148 640 L148 622 Q96 630 55 614 Z" fill={border} />
      <path d="M268 630 Q224 648 172 640 L172 622 Q224 630 265 614 Z" fill={border} />
      <path d="M56 622 Q96 638 147 630" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M264 622 Q224 638 173 630" stroke={emb} strokeWidth="1.5" fill="none" />

      {/* Dupatta right shoulder */}
      <path d="M202 118 Q216 104 228 114 Q230 154 226 192 Q214 174 204 160 Z" fill={dup} opacity="0.88" />
      <path d="M228 114 Q230 154 226 192" stroke={border} strokeWidth="1.8" fill="none" />
    </g>
  );
}

function GownGarment({ type, base, acc, border, emb }: { type?: string; base: string; acc: string; border: string; emb: string }) {
  const isBall = type === 'gown_ball';
  return (
    <g>
      {/* Bodice */}
      <path d="
        M118 118
        Q135 122 150 124 Q160 126 170 124 Q185 122 202 118
        C206 142 205 162 200 174
        Q193 184 178 188 Q170 190 160 190 Q150 190 142 188 Q127 184 120 174
        C115 162 114 142 118 118 Z
      " fill={base} />
      <path d="M138 118 Q150 130 160 134 Q170 130 182 118"
            stroke={darken(base, 0.14)} strokeWidth="1.4" fill="none" />

      {/* Crystal/sequin detail on bodice */}
      {[0,1,2,3,4,5,6].map(i => (
        <circle key={i} cx={138 + i * 7} cy={155} r="1.8" fill={emb} opacity="0.85" />
      ))}
      <path d="M120 172 Q160 184 200 172 L200 180 Q160 192 120 180 Z" fill={darken(base, 0.12)} />
      <path d="M122 176 Q160 188 198 176" stroke={emb} strokeWidth="1.5" fill="none" />

      {/* Skirt */}
      {isBall ? (
        <>
          <path d="
            M120 184 Q84 240 60 340 Q36 440 28 650
            Q94 666 160 666 Q226 666 292 650
            Q284 440 260 340 Q236 240 200 184
            Q178 192 160 194 Q142 192 120 184 Z
          " fill={base} />
          {/* Ball gown volume lines */}
          {[1,2,3,4,5].map(i => (
            <line key={i}
              x1={130+i*8} y1={190}
              x2={36 + i * 50} y2={650}
              stroke={lighten(base, 0.08)} strokeWidth="1.2" opacity="0.35" />
          ))}
        </>
      ) : (
        <>
          <path d="
            M120 184 Q112 240 110 320 Q108 390 106 450 Q100 520 94 650
            Q127 660 160 660 Q193 660 226 650
            Q220 520 214 450 Q212 390 210 320 Q208 240 200 184
            Q178 192 160 194 Q142 192 120 184 Z
          " fill={base} />
          {/* Mermaid flare */}
          <path d="
            M94 530 Q127 522 160 524 Q193 522 226 530
            L226 650 Q193 660 160 660 Q127 660 94 650 Z
          " fill={lighten(base, 0.14)} />
          <path d="M96 530 Q128 522 160 524 Q192 522 224 530" stroke={border} strokeWidth="2.5" fill="none" />
        </>
      )}

      {/* Hem */}
      {isBall ? (
        <>
          <path d="M28 650 Q94 668 160 668 Q226 668 292 650 L292 630 Q226 648 160 648 Q94 648 28 630 Z" fill={border} />
          <path d="M30 640 Q94 658 160 658 Q226 658 290 640" stroke={emb} strokeWidth="2" fill="none" />
        </>
      ) : (
        <>
          <path d="M94 650 Q127 662 160 662 Q193 662 226 650 L226 634 Q193 646 160 646 Q127 646 94 634 Z" fill={border} />
          <path d="M96 643 Q127 655 160 655 Q193 655 224 643" stroke={emb} strokeWidth="2" fill="none" />
        </>
      )}
    </g>
  );
}

function CropLehengaGarment({ base, acc, border, emb }: { base: string; acc: string; border: string; emb: string }) {
  return (
    <g>
      {/* Crop blouse — above navel */}
      <path d="
        M124 118
        Q138 122 150 124 Q160 126 170 124 Q182 122 196 118
        L196 162 Q182 170 170 172 Q160 173 150 172 Q138 170 124 162 Z
      " fill={acc} />
      <path d="M140 118 Q150 130 160 132 Q170 130 180 118"
            stroke={darken(acc, 0.18)} strokeWidth="1.2" fill="none" />

      {/* Crop blouse border */}
      <path d="M124 160 Q160 172 196 160 L196 170 Q160 182 124 170 Z" fill={darken(acc, 0.12)} />
      <path d="M126 165 Q160 177 194 165" stroke={emb} strokeWidth="1.2" fill="none" />

      {/* Midriff skin visible */}
      {/* waistband */}
      <path d="M124 174 Q142 182 160 184 Q178 182 196 174 L196 196 Q178 204 160 206 Q142 204 124 196 Z" fill={darken(base, 0.14)} />
      <path d="M126 185 Q160 197 194 185" stroke={emb} strokeWidth="1" fill="none" />

      {/* Full lehenga skirt */}
      <path d="
        M124 194 Q105 248 88 330 Q72 418 62 650
        Q111 664 160 664 Q209 664 258 650
        Q248 418 232 330 Q215 248 196 194
        Q178 204 160 206 Q142 204 124 194 Z
      " fill={base} />

      {/* Pleat lines */}
      {[1,2,3,4,5,6].map(i => (
        <line key={i}
          x1={Math.round(132 + i * 11)} y1={200}
          x2={Math.round(72 + i * 28)} y2={648}
          stroke={darken(base, 0.08)} strokeWidth="0.9" opacity="0.3" />
      ))}

      {/* Hem */}
      <path d="M62 650 Q111 666 160 666 Q209 666 258 650 L258 630 Q209 646 160 646 Q111 646 62 630 Z" fill={border} />
      <path d="M64 641 Q111 657 160 657 Q209 657 256 641" stroke={emb} strokeWidth="2" fill="none" />
      <path d="M66 638 Q111 653 160 653 Q209 653 254 638" stroke={emb} strokeWidth="0.8" fill="none" strokeDasharray="4 3" opacity="0.5" />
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
        <ellipse key={offset} cx={92} cy={248 + offset * 0.3} rx={8} ry={4} fill="none" stroke={metal} strokeWidth="2.5" />
      ))}
      {[0,5,10,14,18].map(offset => (
        <ellipse key={offset} cx={228} cy={248 + offset * 0.3} rx={8} ry={4} fill="none" stroke={metal} strokeWidth="2.5" />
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
      <ellipse cx={128} cy={686} rx={16} ry={5} fill="none" stroke={metal} strokeWidth="2" />
      <ellipse cx={192} cy={686} rx={16} ry={5} fill="none" stroke={metal} strokeWidth="2" />
    </g>
  );
}

// ── COLOR UTILITIES ────────────────────────────────────────────────────────
function hexToRgb(hex: string) {
  const h = hex.replace('#', '');
  return { r: parseInt(h.substring(0,2),16), g: parseInt(h.substring(2,4),16), b: parseInt(h.substring(4,6),16) };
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
