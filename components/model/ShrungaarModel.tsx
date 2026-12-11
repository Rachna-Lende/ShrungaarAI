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

export default function ShrungaarModel({ model, garment, jewellery, scale = 1 }: Props) {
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

  // ── Garment color helpers ────────────────────────────────────────────────
  const base   = gc.base   ?? gc.skirt  ?? gc.kurta  ?? gc.bodice ?? '#B22222';
  const acc    = gc.blouse ?? gc.bodice ?? '#C5962D';
  const bord   = gc.border ?? gc.hem    ?? darken(base, 0.15);
  const dup    = gc.dupatta ?? lighten(base, 0.1);
  const emb    = gc.embroidery ?? gc.zari ?? gc.kundan ?? gc.sequins ?? gc.print ?? gc.gota ?? '#C5962D';

  return (
    <svg
      viewBox="0 0 320 680"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 320 * scale, height: 680 * scale, maxWidth: '100%' }}
      aria-label="Fashion model"
    >
      <defs>
        {/* Skin gradient */}
        <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={lighten(skin, 0.08)} />
          <stop offset="100%" stopColor={shadow} />
        </linearGradient>
        {/* Hair gradient */}
        <linearGradient id="hairGrad" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor={lighten(hair, 0.1)} />
          <stop offset="100%" stopColor={darken(hair, 0.2)} />
        </linearGradient>
        {/* Garment shadow overlay */}
        <linearGradient id="garmShad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(0,0,0,0.12)" />
          <stop offset="30%" stopColor="rgba(0,0,0,0)" />
          <stop offset="70%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.10)" />
        </linearGradient>
        {/* Fabric sheen */}
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="40%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="60%" stopColor="rgba(255,255,255,0.14)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        {/* Gold gradient for jewellery */}
        <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(nMetal, 0.2)} />
          <stop offset="50%" stopColor={nMetal} />
          <stop offset="100%" stopColor={darken(nMetal, 0.2)} />
        </linearGradient>
        <linearGradient id="goldGradE" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(eMetal, 0.2)} />
          <stop offset="50%" stopColor={eMetal} />
          <stop offset="100%" stopColor={darken(eMetal, 0.2)} />
        </linearGradient>
        {/* Dupatta pattern */}
        <pattern id="embPat" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="none" />
          <circle cx="10" cy="10" r="2" fill={emb} opacity="0.5" />
          <path d="M5 5 Q10 2 15 5" stroke={emb} strokeWidth="0.5" fill="none" opacity="0.4" />
        </pattern>
      </defs>

      {/* ── LAYER 1: BACK HAIR ─────────────────────────────────────────── */}
      <ellipse cx="160" cy="52" rx="42" ry="10" fill={darken(hair, 0.1)} />
      <path
        d="M118 52 C110 100 108 180 112 240 L120 240 C116 180 118 100 125 52 Z"
        fill={`url(#hairGrad)`}
      />
      <path
        d="M202 52 C210 100 212 180 208 240 L200 240 C204 180 202 100 195 52 Z"
        fill={`url(#hairGrad)`}
      />
      {/* Long hair back strands */}
      <path d="M113 100 C108 150 110 200 114 250 C112 220 110 170 115 120 Z" fill={darken(hair, 0.08)} />
      <path d="M207 100 C212 150 210 200 206 250 C208 220 210 170 205 120 Z" fill={darken(hair, 0.08)} />

      {/* ── LAYER 2: BODY BASE (skin) ──────────────────────────────────── */}
      {/* Neck */}
      <rect x="148" y="82" width="24" height="38" rx="6" fill={`url(#skinGrad)`} />
      {/* Shoulder shaping */}
      <path d="M100 110 Q120 105 148 108 L148 118 Q120 115 100 120 Z" fill={skin} />
      <path d="M220 110 Q200 105 172 108 L172 118 Q200 115 220 120 Z" fill={skin} />
      {/* Upper arms */}
      <path d="M100 118 Q92 140 90 170 Q94 172 102 170 Q104 140 108 118 Z" fill={`url(#skinGrad)`} />
      <path d="M220 118 Q228 140 230 170 Q226 172 218 170 Q216 140 212 118 Z" fill={`url(#skinGrad)`} />
      {/* Lower arms */}
      <path d="M90 170 Q86 200 85 225 Q89 226 95 225 Q96 200 102 170 Z" fill={`url(#skinGrad)`} />
      <path d="M230 170 Q234 200 235 225 Q231 226 225 225 Q224 200 218 170 Z" fill={`url(#skinGrad)`} />
      {/* Hands */}
      <ellipse cx="90" cy="231" rx="7" ry="9" fill={skin} />
      <ellipse cx="230" cy="231" rx="7" ry="9" fill={skin} />
      {/* Torso base (shown through neckline) */}
      <path d="M125 108 Q160 110 195 108 L200 290 Q160 295 120 290 Z" fill={skin} opacity="0.3" />

      {/* ── LAYER 3: GARMENT ───────────────────────────────────────────── */}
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
        <rect x="118" y="108" width="84" height="420" fill="url(#garmShad)" opacity="0.5" />
      )}

      {/* ── LAYER 4: JEWELLERY ─────────────────────────────────────────── */}
      {necklace && <NecklaceLayer type={necklace.svgType} metal={nMetal} stone={nStone} />}
      {bangles && <BanglesLayer metal={jewellery.necklaceColors.metal} />}
      {waistbelt && <WaistBeltLayer metal={nMetal} stone={nStone} />}
      {payal && <PayalLayer metal="silver" />}

      {/* ── LAYER 5: FRONT HAIR ────────────────────────────────────────── */}
      {/* Hair crown */}
      <path
        d="M118 48 C120 20 140 10 160 10 C180 10 200 20 202 48 C195 42 185 38 160 38 C135 38 125 42 118 48 Z"
        fill={`url(#hairGrad)`}
      />
      {/* Middle parting + front strands */}
      <path d="M160 10 L160 48" stroke={darken(hair, 0.3)} strokeWidth="1.5" fill="none" />
      {/* Hair swept to sides */}
      <path d="M118 48 C122 40 135 36 160 38" stroke={darken(hair, 0.15)} strokeWidth="1" fill="none" />
      <path d="M202 48 C198 40 185 36 160 38" stroke={darken(hair, 0.15)} strokeWidth="1" fill="none" />
      {/* Ear strands */}
      <path d="M118 55 C116 65 118 80 120 90" stroke={hair} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M202 55 C204 65 202 80 200 90" stroke={hair} strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* ── LAYER 6: FACE ─────────────────────────────────────────────── */}
      {/* Face shape */}
      <ellipse cx="160" cy="52" rx="40" ry="44" fill={skin} />
      {/* Face shading */}
      <ellipse cx="160" cy="52" rx="38" ry="42" fill="none" stroke={shadow} strokeWidth="1.5" opacity="0.3" />
      {/* Cheek warmth */}
      <ellipse cx="136" cy="58" rx="10" ry="7" fill={darken(skin, 0.08)} opacity="0.3" />
      <ellipse cx="184" cy="58" rx="10" ry="7" fill={darken(skin, 0.08)} opacity="0.3" />

      {/* Eyes */}
      <ellipse cx="144" cy="46" rx="8" ry="5.5" fill={darken(skin, 0.05)} />
      <ellipse cx="176" cy="46" rx="8" ry="5.5" fill={darken(skin, 0.05)} />
      <ellipse cx="144" cy="46" rx="6.5" ry="4.5" fill="#1A0D0A" />
      <ellipse cx="176" cy="46" rx="6.5" ry="4.5" fill="#1A0D0A" />
      {/* Iris */}
      <circle cx="144" cy="46" r="3" fill="#2C1810" />
      <circle cx="176" cy="46" r="3" fill="#2C1810" />
      {/* Eye shine */}
      <circle cx="142" cy="44.5" r="1.2" fill="rgba(255,255,255,0.8)" />
      <circle cx="174" cy="44.5" r="1.2" fill="rgba(255,255,255,0.8)" />
      {/* Eyelids / lashes */}
      <path d="M136 43 Q144 40 152 43" stroke="#1A0D0A" strokeWidth="1.5" fill="none" />
      <path d="M168 43 Q176 40 184 43" stroke="#1A0D0A" strokeWidth="1.5" fill="none" />
      {/* Eyebrows */}
      <path d="M136 38 Q144 34 152 36" stroke={darken(hair, 0.1)} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M168 38 Q176 34 184 36" stroke={darken(hair, 0.1)} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <path d="M158 50 Q156 60 152 65 Q156 66 160 65 Q164 66 168 65 Q164 60 162 50 Z" fill={shadow} opacity="0.3" />
      <circle cx="152" cy="65" r="2.5" fill={shadow} opacity="0.4" />
      <circle cx="168" cy="65" r="2.5" fill={shadow} opacity="0.4" />
      {/* Nostrils */}
      <ellipse cx="153" cy="66" rx="2" ry="1.2" fill={darken(skin, 0.2)} opacity="0.5" />
      <ellipse cx="167" cy="66" rx="2" ry="1.2" fill={darken(skin, 0.2)} opacity="0.5" />
      {/* Lips */}
      <path d="M148 73 Q155 70 160 71 Q165 70 172 73 Q168 76 160 77 Q152 76 148 73 Z" fill="#8B2A3A" />
      <path d="M148 73 Q155 70 160 71 Q165 70 172 73" fill="#C03050" opacity="0.7" />
      {/* Lip highlight */}
      <path d="M155 71.5 Q160 70.5 165 71.5" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
      {/* Philtrum */}
      <path d="M157 70 L157 73 M163 70 L163 73" stroke={darken(skin, 0.1)} strokeWidth="0.5" opacity="0.4" />

      {/* Ears */}
      <ellipse cx="120" cy="56" rx="6" ry="8" fill={skin} />
      <ellipse cx="200" cy="56" rx="6" ry="8" fill={skin} />
      <ellipse cx="120" cy="56" rx="3.5" ry="5" fill={shadow} opacity="0.25" />
      <ellipse cx="200" cy="56" rx="3.5" ry="5" fill={shadow} opacity="0.25" />

      {/* ── MAANG TIKKA ──────────────────────────────────────────────── */}
      {tikka && <MaangTikkaLayer type={tikka.svgType} metal={nMetal} stone={nStone} />}

      {/* ── EARRINGS ─────────────────────────────────────────────────── */}
      {earringObj && <EarringLayer type={earringObj.svgType} metal={eMetal} stone={eStone} />}

      {/* ── BINDI ─────────────────────────────────────────────────────── */}
      <circle cx="160" cy="38" r="3" fill="#CC0000" />
      <circle cx="160" cy="38" r="1.5" fill="#FF2244" />
    </svg>
  );
}

// ── GARMENT COMPONENTS ─────────────────────────────────────────────────────

function NakedBase({ skin }: { skin: string }) {
  return (
    <>
      <path d="M130 108 Q160 112 190 108 L196 290 Q160 295 124 290 Z" fill={lighten(skin, 0.05)} opacity="0.4" />
    </>
  );
}

interface GarmProps { type?: string; base: string; acc: string; border: string; dup: string; emb: string; skin?: string; }

function SareeGarment({ type, base, acc, border, dup, emb, skin = '#D4A87A' }: GarmProps) {
  const isMaharashtrian = type === 'saree_maharashtrian';
  return (
    <g>
      {/* Blouse */}
      <path d="M124 108 Q160 115 196 108 L192 148 Q160 155 128 148 Z" fill={acc} />
      <path d="M124 108 L128 148 Q144 150 160 150 Q176 150 192 148 L196 108" fill="none" stroke={darken(acc, 0.15)} strokeWidth="0.5" />
      {/* Blouse embroidery line */}
      <path d="M128 148 Q160 155 192 148" stroke={emb} strokeWidth="1.5" fill="none" />

      {/* Underskirt / petticoat peek */}
      <path d="M128 148 Q160 152 192 148 L208 580 Q160 585 112 580 Z" fill={lighten(base, 0.3)} opacity="0.6" />

      {/* Saree drape — main body */}
      {isMaharashtrian ? (
        // Nauvari — draped through legs
        <>
          <path d="M128 148 Q150 155 160 155 L155 580 Q138 580 125 580 L112 400 Q115 300 128 148 Z" fill={base} />
          <path d="M192 148 Q175 155 165 155 L170 580 Q185 580 195 580 L208 400 Q205 300 192 148 Z" fill={base} />
          <path d="M155 580 L170 580 L168 450 L157 450 Z" fill={border} />
        </>
      ) : (
        // Nivi drape
        <path d="M128 148 Q118 160 115 200 L112 580 Q136 582 160 582 Q185 582 208 580 L204 200 Q200 160 192 148 Q160 155 128 148 Z" fill={base} />
      )}

      {/* Saree fabric sheen */}
      <path d="M128 148 Q118 200 115 300 L116 300 Q119 200 130 148 Z" fill="rgba(255,255,255,0.08)" />

      {/* Border along hem */}
      <path d="M112 580 Q136 585 160 585 Q185 585 208 580 L208 572 Q185 577 160 577 Q135 577 112 572 Z" fill={border} />
      {/* Zari/gold on border */}
      <path d="M112 575 Q160 580 208 575" stroke={emb} strokeWidth="1.5" fill="none" strokeDasharray="3 3" />

      {/* Pallu — draped over left shoulder */}
      <path d="M124 108 Q110 100 95 112 Q88 140 90 170 Q95 160 100 148 Q105 130 118 118 Q128 115 128 148 L124 108 Z" fill={dup} opacity="0.9" />
      {/* Pallu border */}
      <path d="M95 112 Q88 140 90 170" stroke={border} strokeWidth="2" fill="none" />
      {/* Pallu embroidery */}
      <path d="M97 115 Q91 140 92 165" stroke={emb} strokeWidth="1" fill="none" strokeDasharray="2 3" />
      {/* Pallu pleats */}
      <line x1="102" y1="125" x2="96" y2="155" stroke={darken(dup, 0.1)} strokeWidth="0.7" opacity="0.6" />
      <line x1="107" y1="122" x2="102" y2="150" stroke={darken(dup, 0.1)} strokeWidth="0.7" opacity="0.6" />
      <line x1="112" y1="118" x2="108" y2="145" stroke={darken(dup, 0.1)} strokeWidth="0.7" opacity="0.6" />

      {/* Pleats at center front */}
      <line x1="148" y1="155" x2="145" y2="580" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.5" />
      <line x1="156" y1="156" x2="153" y2="580" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.5" />
      <line x1="164" y1="156" x2="161" y2="580" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.5" />
      <line x1="172" y1="155" x2="169" y2="580" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.5" />
    </g>
  );
}

function LehengaGarment({ type, base, acc, border, dup, emb }: GarmProps) {
  const isMermaid = type === 'lehenga_mermaid';
  return (
    <g>
      {/* Blouse */}
      <path d="M130 108 Q160 118 190 108 L188 150 Q160 158 132 150 Z" fill={acc} />
      <path d="M132 150 Q160 158 188 150" stroke={emb} strokeWidth="1.5" fill="none" />
      {/* Blouse neckline detail */}
      <path d="M130 108 Q145 122 160 124 Q175 122 190 108" stroke={darken(acc, 0.2)} strokeWidth="1" fill="none" />

      {/* Lehenga skirt */}
      {isMermaid ? (
        <>
          {/* Mermaid fit to knee then flare */}
          <path d="M134 150 Q124 220 122 310 Q118 360 115 400 Q112 440 100 580 Q130 585 160 585 Q190 585 220 580 Q208 440 205 400 Q202 360 198 310 Q196 220 186 150 Q160 158 134 150 Z" fill={base} />
          {/* Mermaid flare */}
          <path d="M100 500 Q130 495 160 496 Q190 495 220 500 L220 580 Q190 585 160 585 Q130 585 100 580 Z" fill={lighten(base, 0.1)} />
          <path d="M102 500 Q131 495 160 496 Q189 495 218 500" stroke={border} strokeWidth="2" fill="none" />
        </>
      ) : (
        /* A-line / Circular */
        <path d="M134 150 Q110 190 95 280 Q82 380 80 580 Q120 590 160 590 Q200 590 240 580 Q238 380 225 280 Q210 190 186 150 Q160 158 134 150 Z" fill={base} />
      )}

      {/* Embroidery band at bottom */}
      <path
        d={isMermaid
          ? "M100 580 Q160 590 220 580 L220 565 Q160 575 100 565 Z"
          : "M80 580 Q160 592 240 580 L240 562 Q160 574 80 562 Z"}
        fill={border}
      />
      {/* Zari hem */}
      <path
        d={isMermaid
          ? "M100 572 Q160 582 220 572"
          : "M82 572 Q160 584 238 572"}
        stroke={emb} strokeWidth="2" fill="none"
      />
      {/* Skirt panels / pleats */}
      <line x1="140" y1="155" x2="128" y2="580" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.4" />
      <line x1="152" y1="157" x2="143" y2="582" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.4" />
      <line x1="168" y1="157" x2="177" y2="582" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.4" />
      <line x1="180" y1="155" x2="192" y2="580" stroke={darken(base, 0.08)} strokeWidth="0.8" opacity="0.4" />

      {/* Dupatta — draped */}
      <path d="M188 108 Q200 90 215 100 Q218 140 215 180 Q205 165 196 150 Q186 140 188 108 Z" fill={dup} opacity="0.85" />
      <path d="M215 100 Q218 140 215 180" stroke={border} strokeWidth="1.5" fill="none" />
    </g>
  );
}

function AnarkaliGarment({ type, base, acc, border, dup, emb }: GarmProps) {
  const isFloor = type === 'anarkali_floor';
  const hemY = isFloor ? 580 : 460;
  return (
    <g>
      {/* Yoke / bodice */}
      <path d="M128 108 Q160 118 192 108 L190 165 Q160 175 130 165 Z" fill={acc} />
      {/* Neckline */}
      <path d="M128 108 Q145 122 160 126 Q175 122 192 108" stroke={darken(acc, 0.2)} strokeWidth="1" fill="none" />
      {/* Bodice embroidery */}
      <path d="M130 165 Q160 175 190 165" stroke={emb} strokeWidth="1.5" fill="none" />

      {/* Anarkali flare */}
      <path d={`M130 165 Q95 220 80 320 Q68 ${Math.round(hemY * 0.8)} 70 ${hemY} Q115 ${hemY + 10} 160 ${hemY + 10} Q205 ${hemY + 10} 250 ${hemY} Q252 ${Math.round(hemY * 0.8)} 240 320 Q225 220 190 165 Q160 175 130 165 Z`}
          fill={base} />
      {/* Hem border */}
      <path d={`M70 ${hemY} Q160 ${hemY + 15} 250 ${hemY} L250 ${hemY - 18} Q160 ${hemY - 3} 70 ${hemY - 18} Z`}
            fill={border} />
      <path d={`M72 ${hemY - 8} Q160 ${hemY + 4} 248 ${hemY - 8}`}
            stroke={emb} strokeWidth="1.5" fill="none" />

      {/* Churidar / leggings */}
      <path d={`M138 ${hemY + 8} L132 ${hemY + 60} L148 ${hemY + 60} L152 ${hemY + 8} Z`} fill={darken(acc, 0.15)} />
      <path d={`M182 ${hemY + 8} L188 ${hemY + 60} L172 ${hemY + 60} L168 ${hemY + 8} Z`} fill={darken(acc, 0.15)} />
      {/* Churidar wrinkles */}
      {[0,6,12,18,24,30,36,42,48].map(y => (
        <line key={y} x1="134" y1={hemY + 14 + y} x2="148" y2={hemY + 13 + y} stroke={darken(acc, 0.2)} strokeWidth="0.6" opacity="0.5" />
      ))}

      {/* Dupatta */}
      <path d="M192 108 Q205 95 218 105 Q220 145 218 185 Q206 168 196 155 Q188 140 192 108 Z" fill={dup} opacity="0.85" />
      <path d="M218 105 Q220 145 218 185" stroke={border} strokeWidth="1.5" fill="none" />

      {/* Flare pleats */}
      <line x1="148" y1="168" x2="120" y2={hemY} stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="156" y1="170" x2="140" y2={hemY + 2} stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="164" y1="170" x2="180" y2={hemY + 2} stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="172" y1="168" x2="200" y2={hemY} stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
    </g>
  );
}

function SuitGarment({ base, acc, border, dup, emb }: GarmProps) {
  return (
    <g>
      {/* Kurta */}
      <path d="M128 108 Q160 115 192 108 L195 360 Q160 368 125 360 Z" fill={base} />
      {/* Neckline */}
      <path d="M145 108 L145 140 Q160 148 175 140 L175 108" stroke={darken(base, 0.15)} strokeWidth="1" fill="none" />
      {/* Front placket */}
      <line x1="160" y1="140" x2="160" y2="360" stroke={darken(base, 0.1)} strokeWidth="1" />
      {/* Border along hem */}
      <path d="M125 360 Q160 368 195 360 L195 348 Q160 356 125 348 Z" fill={border} />
      <path d="M127 354 Q160 362 193 354" stroke={emb} strokeWidth="1.5" fill="none" />
      {/* Side slits */}
      <path d="M125 300 Q128 330 128 360" stroke={darken(base, 0.1)} strokeWidth="1" fill="none" />
      <path d="M195 300 Q192 330 192 360" stroke={darken(base, 0.1)} strokeWidth="1" fill="none" />

      {/* Palazzo pants */}
      <path d="M128 358 Q105 400 90 580 Q120 582 148 580 L152 400 L156 360 Z" fill={acc} />
      <path d="M192 358 Q215 400 230 580 Q200 582 172 580 L168 400 L164 360 Z" fill={acc} />
      {/* Centre split */}
      <path d="M156 360 L157 580 L163 580 L164 360 Z" fill={darken(acc, 0.08)} />

      {/* Dupatta */}
      <path d="M125 108 Q110 95 96 108 Q90 140 92 170 L105 155 Q112 135 120 118 Z" fill={dup} opacity="0.88" />
      <path d="M96 108 Q90 140 92 170" stroke={border} strokeWidth="1.5" fill="none" />
    </g>
  );
}

function ShararaGarment({ base, acc, border, dup, emb }: GarmProps) {
  return (
    <g>
      {/* Short kurti */}
      <path d="M132 108 Q160 118 188 108 L185 220 Q160 228 135 220 Z" fill={acc} />
      <path d="M135 220 Q160 228 185 220" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M135 220 Q160 228 185 220 L185 215 Q160 223 135 215 Z" fill={border} />

      {/* Sharara — wide leg pants */}
      <path d="M135 218 Q118 240 95 300 Q70 380 60 580 Q105 585 148 582 L150 350 L152 220 Z" fill={base} />
      <path d="M185 218 Q202 240 225 300 Q250 380 260 580 Q215 585 172 582 L170 350 L168 220 Z" fill={base} />
      {/* Centre panel */}
      <path d="M152 220 L150 580 Q155 582 160 582 Q165 582 170 580 L168 220 Z" fill={darken(base, 0.08)} />

      {/* Flare borders */}
      <path d="M60 580 Q105 590 148 585 L148 568 Q105 573 62 563 Z" fill={border} />
      <path d="M260 580 Q215 590 172 585 L172 568 Q215 573 258 563 Z" fill={border} />
      <path d="M63 572 Q105 582 147 577" stroke={emb} strokeWidth="1.5" fill="none" />
      <path d="M257 572 Q215 582 173 577" stroke={emb} strokeWidth="1.5" fill="none" />

      {/* Dupatta */}
      <path d="M188 108 Q202 92 216 100 Q218 140 215 178 Q205 162 195 150 Q186 136 188 108 Z" fill={dup} opacity="0.88" />
    </g>
  );
}

function GownGarment({ type, base, acc, border, emb }: { type?: string; base: string; acc: string; border: string; emb: string; }) {
  const isBall = type === 'gown_ball';
  return (
    <g>
      {/* Bodice */}
      <path d="M132 108 Q160 115 188 108 L186 185 Q160 195 134 185 Z" fill={base} />
      {/* Neckline */}
      <path d="M132 108 Q146 125 160 128 Q174 125 188 108" stroke={darken(base, 0.15)} strokeWidth="1.5" fill="none" />
      {/* Bodice embellishments */}
      {[0,1,2,3,4,5,6].map(i => (
        <circle key={i} cx={138 + i * 7} cy={145} r="1.5" fill={emb} opacity="0.8" />
      ))}
      <path d="M134 185 Q160 195 186 185" stroke={emb} strokeWidth="1.5" fill="none" />

      {/* Skirt */}
      {isBall ? (
        // Ball gown — very full
        <path d="M134 183 Q90 220 60 310 Q35 410 30 580 Q95 598 160 598 Q225 598 290 580 Q285 410 260 310 Q230 220 186 183 Q160 193 134 183 Z" fill={base} />
      ) : (
        // Mermaid gown
        <>
          <path d="M136 183 Q128 230 125 300 Q122 360 120 420 Q118 460 108 580 Q134 588 160 588 Q186 588 212 580 Q202 460 200 420 Q198 360 195 300 Q192 230 184 183 Q160 193 136 183 Z" fill={base} />
          <path d="M108 500 Q134 494 160 495 Q186 494 212 500 L212 580 Q186 588 160 588 Q134 588 108 580 Z" fill={lighten(base, 0.12)} />
          <path d="M110 500 Q135 494 160 495 Q185 494 210 500" stroke={border} strokeWidth="2" fill="none" />
        </>
      )}

      {/* Hem decoration */}
      {isBall && (
        <>
          <path d="M30 580 Q160 600 290 580 L290 562 Q160 582 30 562 Z" fill={border} />
          <path d="M33 571 Q160 591 287 571" stroke={emb} strokeWidth="2" fill="none" />
        </>
      )}

      {/* Skirt layers / tulle effect for ball gown */}
      {isBall && (
        <>
          <path d="M134 183 Q90 220 68 320 Q48 420 45 560" stroke={lighten(base, 0.1)} strokeWidth="0.8" fill="none" opacity="0.5" />
          <path d="M186 183 Q230 220 252 320 Q272 420 275 560" stroke={lighten(base, 0.1)} strokeWidth="0.8" fill="none" opacity="0.5" />
        </>
      )}
    </g>
  );
}

function CropLehengaGarment({ base, acc, border, emb }: { base: string; acc: string; border: string; emb: string; }) {
  return (
    <g>
      {/* Crop blouse */}
      <path d="M133 108 Q160 118 187 108 L184 162 Q160 170 136 162 Z" fill={acc} />
      <path d="M133 108 Q147 125 160 128 Q173 125 187 108" stroke={darken(acc, 0.15)} strokeWidth="1" fill="none" />
      {/* Midriff bare */}
      {/* Lehenga skirt high waist */}
      <path d="M136 162 Q118 180 95 250 Q72 350 68 580 Q114 592 160 592 Q206 592 252 580 Q248 350 225 250 Q202 180 184 162 Q160 170 136 162 Z" fill={base} />
      {/* Waistband */}
      <path d="M136 162 Q160 170 184 162 L184 180 Q160 188 136 180 Z" fill={border} />
      <path d="M138 171 Q160 179 182 171" stroke={emb} strokeWidth="1.5" fill="none" />
      {/* Hem */}
      <path d="M68 580 Q160 594 252 580 L252 562 Q160 576 68 562 Z" fill={border} />
      <path d="M70 571 Q160 585 250 571" stroke={emb} strokeWidth="2" fill="none" />
      {/* Pleats */}
      <line x1="148" y1="172" x2="128" y2="580" stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="156" y1="174" x2="142" y2="582" stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="164" y1="174" x2="178" y2="582" stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
      <line x1="172" y1="172" x2="192" y2="580" stroke={darken(base, 0.07)} strokeWidth="0.8" opacity="0.4" />
    </g>
  );
}

// ── JEWELLERY COMPONENTS ───────────────────────────────────────────────────

function NecklaceLayer({ type, metal, stone }: { type: string; metal: string; stone: string }) {
  if (type === 'choker') return (
    <g>
      <path d="M132 92 Q160 100 188 92 Q188 102 160 110 Q132 102 132 92 Z" fill={metal} />
      {[0,1,2,3,4,5,6].map(i => (
        <ellipse key={i} cx={136 + i * 8} cy={96} rx="3" ry="4" fill={stone} />
      ))}
      <path d="M133 92 Q160 100 187 92" stroke={darken(metal, 0.2)} strokeWidth="0.5" fill="none" />
    </g>
  );
  if (type === 'rani_haar') return (
    <g>
      {/* Three strand long necklace */}
      <path d="M138 95 Q160 100 182 95 Q185 130 160 145 Q135 130 138 95 Z" fill="none" stroke={metal} strokeWidth="2" />
      <path d="M140 97 Q160 103 180 97 Q183 125 160 138 Q137 125 140 97 Z" fill="none" stroke={metal} strokeWidth="1.5" />
      {/* Pendant drop */}
      <ellipse cx="160" cy="148" rx="8" ry="12" fill={metal} />
      <ellipse cx="160" cy="148" rx="5" ry="8" fill={stone} />
      {/* Pearl drops */}
      {[-20,-10,0,10,20].map((dx, i) => (
        <circle key={i} cx={160 + dx} cy={138 + Math.abs(dx) * 0.3} r="3" fill="#F5F0E8" />
      ))}
    </g>
  );
  if (type === 'temple') return (
    <g>
      {/* Temple necklace */}
      <path d="M133 92 Q160 100 187 92" stroke={metal} strokeWidth="4" fill="none" />
      {/* Temple pendants */}
      {[-20,-10,0,10,20].map((dx, i) => (
        <g key={i} transform={`translate(${160 + dx}, 100)`}>
          <path d={`M-4 0 L0 -6 L4 0 L4 ${8 + Math.abs(dx) * 0.4} L-4 ${8 + Math.abs(dx) * 0.4} Z`} fill={metal} />
          <ellipse cx="0" cy={4 + Math.abs(dx) * 0.2} rx="2.5" ry="3" fill={stone} />
        </g>
      ))}
    </g>
  );
  // Default princess
  return (
    <g>
      <path d="M135 93 Q160 100 185 93 Q185 115 160 122 Q135 115 135 93 Z" fill="none" stroke={metal} strokeWidth="2.5" />
      <ellipse cx="160" cy="118" rx="7" ry="5" fill={stone} />
      <ellipse cx="160" cy="118" rx="4" ry="3" fill={lighten(stone, 0.2)} />
    </g>
  );
}

function EarringLayer({ type, metal, stone }: { type: string; metal: string; stone: string }) {
  const EarR = ({ cx, cy }: { cx: number; cy: number }) => {
    if (type === 'jhumka') return (
      <g>
        {/* Stud top */}
        <circle cx={cx} cy={cy} r="4" fill={metal} />
        <circle cx={cx} cy={cy} r="2.5" fill={stone} />
        {/* Bell */}
        <path d={`M${cx - 5} ${cy + 4} Q${cx - 6} ${cy + 14} ${cx - 4} ${cy + 18} L${cx + 4} ${cy + 18} Q${cx + 6} ${cy + 14} ${cx + 5} ${cy + 4} Z`} fill={metal} />
        <path d={`M${cx - 4} ${cy + 18} Q${cx} ${cy + 22} ${cx + 4} ${cy + 18}`} fill="none" stroke={darken(metal, 0.2)} strokeWidth="1" />
        {/* Pearl drops */}
        {[-3,0,3].map((dx, i) => (
          <line key={i} x1={cx + dx} y1={cy + 18} x2={cx + dx} y2={cy + 24} stroke={metal} strokeWidth="0.5" />
        ))}
        {[-3,0,3].map((dx, i) => (
          <circle key={i} cx={cx + dx} cy={cy + 25} r="1.5" fill="#F5F0E8" />
        ))}
      </g>
    );
    if (type === 'chandbali') return (
      <g>
        <path d={`M${cx - 6} ${cy + 2} Q${cx - 8} ${cy + 12} ${cx} ${cy + 20} Q${cx + 8} ${cy + 12} ${cx + 6} ${cy + 2} Z`} fill={metal} />
        <path d={`M${cx - 4} ${cy + 4} Q${cx - 6} ${cy + 12} ${cx} ${cy + 18} Q${cx + 6} ${cy + 12} ${cx + 4} ${cy + 4} Z`} fill={stone} opacity="0.8" />
        {[-2,0,2].map((dx, i) => (
          <circle key={i} cx={cx + dx} cy={cy + 22 + Math.abs(dx)} r="1.5" fill="#F5F0E8" />
        ))}
      </g>
    );
    if (type === 'stud') return (
      <g>
        <circle cx={cx} cy={cy + 2} r="5" fill={metal} />
        <circle cx={cx} cy={cy + 2} r="3.5" fill={stone} />
        <circle cx={cx - 1} cy={cy + 1} r="1" fill="rgba(255,255,255,0.4)" />
      </g>
    );
    // Drop / chandelier default
    return (
      <g>
        <circle cx={cx} cy={cy} r="3.5" fill={metal} />
        <line x1={cx} y1={cy + 3.5} x2={cx} y2={cy + 10} stroke={metal} strokeWidth="1" />
        <ellipse cx={cx} cy={cy + 14} rx="4" ry="6" fill={stone} />
        <ellipse cx={cx} cy={cy + 14} rx="2.5" ry="4" fill={lighten(stone, 0.2)} />
      </g>
    );
  };
  return (
    <g>
      <EarR cx={120} cy={56} />
      <EarR cx={200} cy={56} />
    </g>
  );
}

function MaangTikkaLayer({ type, metal, stone }: { type: string; metal: string; stone: string }) {
  if (type === 'maangtikka_matha_patti') return (
    <g>
      {/* Chain across forehead */}
      <path d="M118 48 Q138 36 160 32 Q182 36 202 48" stroke={metal} strokeWidth="1.5" fill="none" />
      {/* Centre pendant */}
      <line x1="160" y1="32" x2="160" y2="22" stroke={metal} strokeWidth="1.5" />
      <ellipse cx="160" cy="20" rx="5" ry="6" fill={metal} />
      <ellipse cx="160" cy="20" rx="3" ry="4" fill={stone} />
      {/* Side drops */}
      {[[-15,8],[-8,4],[8,4],[15,8]].map(([dx, dy], i) => (
        <circle key={i} cx={160 + dx} cy={32 + dy} r="2" fill={metal} />
      ))}
    </g>
  );
  return (
    <g>
      {/* Simple tikka */}
      <line x1="160" y1="38" x2="160" y2="22" stroke={metal} strokeWidth="1.5" />
      <ellipse cx="160" cy="19" rx="6" ry="7" fill={metal} />
      <ellipse cx="160" cy="19" rx="4" ry="5" fill={stone} />
      <circle cx="160" cy="17" r="1.5" fill="rgba(255,255,255,0.4)" />
    </g>
  );
}

function BanglesLayer({ metal }: { metal: string }) {
  return (
    <g>
      {[0,5,10,14,18].map(offset => (
        <ellipse key={offset} cx={90} cy={228 + offset * 0.3} rx={8} ry={4} fill="none" stroke={metal} strokeWidth="2.5" />
      ))}
      {[0,5,10,14,18].map(offset => (
        <ellipse key={offset} cx={230} cy={228 + offset * 0.3} rx={8} ry={4} fill="none" stroke={metal} strokeWidth="2.5" />
      ))}
    </g>
  );
}

function WaistBeltLayer({ metal, stone }: { metal: string; stone: string }) {
  return (
    <g>
      <path d="M124 285 Q160 295 196 285 Q196 298 160 308 Q124 298 124 285 Z" fill={metal} />
      {[0,1,2,3,4,5,6,7,8].map(i => (
        <circle key={i} cx={128 + i * 9} cy={292} r="2.5" fill={stone} />
      ))}
      {[0,1,2,3,4].map(i => (
        <line key={i} x1={132 + i * 14} y1={297} x2={134 + i * 14} y2={308} stroke={metal} strokeWidth="1" />
      ))}
    </g>
  );
}

function PayalLayer({ metal }: { metal: string }) {
  return (
    <g>
      <ellipse cx={128} cy={618} rx={16} ry={5} fill="none" stroke={metal} strokeWidth="2" />
      <ellipse cx={192} cy={618} rx={16} ry={5} fill="none" stroke={metal} strokeWidth="2" />
    </g>
  );
}

// ── COLOR UTILITIES ────────────────────────────────────────────────────────
function hexToRgb(hex: string) {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return { r, g, b };
}

function rgbToHex(r: number, g: number, b: number) {
  return '#' + [r, g, b].map(v => Math.min(255, Math.max(0, Math.round(v))).toString(16).padStart(2, '0')).join('');
}

function lighten(hex: string, amount: number): string {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r + (255 - r) * amount, g + (255 - g) * amount, b + (255 - b) * amount);
}

function darken(hex: string, amount: number): string {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r * (1 - amount), g * (1 - amount), b * (1 - amount));
}
