'use client';
import React from 'react';
import type { GarmentConfig, JewelleryConfig, ModelConfig } from '@/lib/studio-store';
import { GARMENT_PHOTO, JEWELLERY_PHOTO } from './PhotoModelViewer';
import FashionModelViewer from './FashionModelViewer';
import { GARMENTS } from '@/lib/catalogue';

// Convert hex color to HSL hue (0-360)
function hexToHue(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  if (max === min) return 0;
  const d = max - min;
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return Math.round(h * 360);
}

// Build CSS filter to shift garment image to user-selected color
function buildColorFilter(originalHex: string, selectedHex: string): string {
  if (!selectedHex || selectedHex === originalHex) return '';
  const origHue = hexToHue(originalHex);
  const newHue = hexToHue(selectedHex);
  const delta = ((newHue - origHue) + 360) % 360;
  // Also adjust saturation based on target color brightness
  const r = parseInt(selectedHex.slice(1, 3), 16);
  const g = parseInt(selectedHex.slice(3, 5), 16);
  const bv = parseInt(selectedHex.slice(5, 7), 16);
  const brightness = (r * 299 + g * 587 + bv * 114) / 1000;
  const satPct = brightness < 30 ? 50 : brightness > 220 ? 60 : 100;
  return `hue-rotate(${delta}deg) saturate(${satPct}%)`;
}

interface Props {
  model: ModelConfig;
  garment: GarmentConfig | null;
  jewellery: JewelleryConfig;
}

// Skin tone ID -> base model photo path
// model-fair-bun.png, model-wheatish-bun.png, model-dark-bun.png are real generated photos
const MODEL_BASE: Record<string, string> = {
  // Fair skin tones
  fair:          '/fashion-assets/models/model-fair-bun.png',
  fair_pink:     '/fashion-assets/models/model-fair-bun.png',
  light:         '/fashion-assets/models/model-fair-bun.png',
  porcelain:     '/fashion-assets/models/model-fair-bun.png',
  ivory:         '/fashion-assets/models/model-fair-bun.png',
  fair_golden:   '/fashion-assets/models/model-fair-bun.png',
  // Wheatish/medium skin tones
  light_warm:    '/fashion-assets/models/model-wheatish-bun.png',
  wheatish:      '/fashion-assets/models/model-wheatish-bun.png',
  warm_wheat:    '/fashion-assets/models/model-wheatish-bun.png',
  olive:         '/fashion-assets/models/model-wheatish-bun.png',
  honey:         '/fashion-assets/models/model-wheatish-bun.png',
  caramel:       '/fashion-assets/models/model-wheatish-bun.png',
  medium:        '/fashion-assets/models/model-medium-bun.png',
  medium_warm:   '/fashion-assets/models/model-wheatish-bun.png',
  medium_deep:   '/fashion-assets/models/model-wheatish-bun.png',
  // Dark/dusky skin tones
  golden_brown:  '/fashion-assets/models/model-dark-bun.png',
  medium_brown:  '/fashion-assets/models/model-dark-bun.png',
  deep_brown:    '/fashion-assets/models/model-dark-bun.png',
  espresso:      '/fashion-assets/models/model-dark-bun.png',
  dusky:         '/fashion-assets/models/model-dark-bun.png',
  deep:          '/fashion-assets/models/model-dark-bun.png',
  deep_warm:     '/fashion-assets/models/model-dark-bun.png',
  dark:          '/fashion-assets/models/model-dark-bun.png',
};

// Garment ID -> model wearing garment (pre-generated combined shots)
// Add new entries here as wearing shots are generated and downloaded
export const MODEL_WEARING: Record<string, string> = {
  // ✅ Real wearing shots (actual ChatGPT-generated images)
  'pink_sangeet_lehenga':        '/fashion-assets/wearing/wearing-pink-sangeet.png',
  // ⏳ Placeholders — to be replaced with real ChatGPT images
  'bridal_red_lehenga':          '/fashion-assets/wearing/wearing-bridal-red.png',
  'banarasi_bridal':             '/fashion-assets/wearing/wearing-banarasi-saree.png',
  'kanjeevaram_silk':            '/fashion-assets/wearing/wearing-kanjeevaram-silk.png',
  'emerald_reception_lehenga':   '/fashion-assets/wearing/wearing-emerald-reception.png',
  'floorlength_anarkali':        '/fashion-assets/wearing/wearing-floorlength-anarkali.png',
  'sharara_set':                 '/fashion-assets/wearing/wearing-sharara-set.png',
  'velvet_bridal_lehenga':       '/fashion-assets/wearing/wearing-velvet-bridal.png',
  'georgette_printed_anarkali':  '/fashion-assets/wearing/wearing-georgette-anarkali.png',
  'navratri_chaniya_choli':      '/fashion-assets/wearing/wearing-navratri-chaniya.png',
  'paithani_maharashtrian':      '/fashion-assets/wearing/wearing-paithani.png',
  'mermaid_bridal':              '/fashion-assets/wearing/wearing-mermaid-bridal.png',
  'ball_gown':                   '/fashion-assets/wearing/wearing-ball-gown.png',
  'rajasthani_ghagra_choli':     '/fashion-assets/wearing/wearing-rajasthani-ghagra.png',
};

const SIZE_SCALE: Record<string, number> = {
  XS: 0.88, S: 0.93, M: 1.0, L: 1.06, XL: 1.12, XXL: 1.19, XXXL: 1.26,
};

export default function PhotoStudioViewer({ model, garment, jewellery }: Props) {
  const garmentId = garment?.garmentId ?? null;
  const skinTone = model.skinToneId ?? 'medium';
  const sizeId = garment?.sizeId ?? 'M';
  const sizeScale = SIZE_SCALE[sizeId] ?? 1.0;
  const sizeLabel = sizeId !== 'M' ? sizeId : null;

  // Build color filter for fabric color change
  const catalogueGarment = garmentId ? GARMENTS.find(g => g.id === garmentId) : null;
  const originalBaseColor = catalogueGarment?.baseColor ?? '#888888';
  const selectedBaseColor = garment?.colors?.base ?? garment?.colors?.skirt ?? null;
  const colorFilter = selectedBaseColor ? buildColorFilter(originalBaseColor, selectedBaseColor) : '';

  // Priority 1: pre-generated model wearing this garment
  const wearingPhoto = garmentId ? MODEL_WEARING[garmentId] : null;

  // Priority 2: base model photo available
  const modelBase = MODEL_BASE[skinTone] || MODEL_BASE.medium;

  // Priority 3: garment photo (mannequin with garment, transparent bg)
  const garmentPhoto = garmentId ? GARMENT_PHOTO[garmentId] : null;

  // Priority 4: jewellery photos
  const necklacePhoto = jewellery.necklaceId ? JEWELLERY_PHOTO[jewellery.necklaceId] : null;
  const earringPhoto = jewellery.earringId ? JEWELLERY_PHOTO[jewellery.earringId] : null;
  const tikkaPhoto = jewellery.maangtikkaId ? JEWELLERY_PHOTO[jewellery.maangtikkaId] : null;
  const banglesPhoto = jewellery.banglesId ? JEWELLERY_PHOTO[jewellery.banglesId] : null;
  const payalPhoto = jewellery.payalId ? JEWELLERY_PHOTO[jewellery.payalId] : null;
  const nathPhoto = jewellery.noseId ? JEWELLERY_PHOTO[jewellery.noseId] : null;

  // Check if base model photo actually exists (file may not be generated yet)
  const hasModelBase = modelBaseExists(skinTone);

  // If we have a pre-generated "wearing" shot, show it as the primary display
  if (wearingPhoto) {
    return (
      <div className="photo-studio-viewer">
        <div className="photo-studio-layers">
          <img
            src={wearingPhoto}
            alt="Model wearing selected outfit"
            className="photo-layer photo-layer--wearing"
            style={{
              transform: sizeScale !== 1.0 ? `translateX(-50%) scale(${sizeScale})` : 'translateX(-50%)',
              transformOrigin: 'top center',
              ...(colorFilter ? { filter: colorFilter } : {}),
            }}
          />
          {/* Jewellery overlays on top of wearing photo */}
          {necklacePhoto && (
            <img src={necklacePhoto} alt="Necklace" className="photo-layer photo-layer--necklace" />
          )}
          {tikkaPhoto && (
            <img src={tikkaPhoto} alt="Maangtikka" className="photo-layer photo-layer--tikka" />
          )}
          {nathPhoto && (
            <img src={nathPhoto} alt="Nath" className="photo-layer photo-layer--nath" />
          )}
        </div>
        <div className="photo-studio-info">
          <span className="photo-studio-badge">Photorealistic Preview</span>
          {sizeLabel && <span className="photo-studio-size-badge">Size {sizeLabel}</span>}
        </div>
      </div>
    );
  }

  // Layered composition: model base + garment overlay
  if (hasModelBase && garmentPhoto) {
    return (
      <div className="photo-studio-viewer">
        <div className="photo-studio-layers">
          {/* Layer 1: Base model */}
          <img
            src={modelBase}
            alt="Model"
            className="photo-layer photo-layer--model"
          />
          {/* Layer 2: Garment draped over model */}
          <img
            src={garmentPhoto}
            alt="Garment"
            className="photo-layer photo-layer--garment"
            style={colorFilter ? { filter: colorFilter } : undefined}
          />
          {/* Layer 3: Jewellery */}
          {necklacePhoto && (
            <img src={necklacePhoto} alt="Necklace" className="photo-layer photo-layer--necklace" />
          )}
          {tikkaPhoto && (
            <img src={tikkaPhoto} alt="Maangtikka" className="photo-layer photo-layer--tikka" />
          )}
          {earringPhoto && (
            <img src={earringPhoto} alt="Earrings" className="photo-layer photo-layer--earrings" />
          )}
          {banglesPhoto && (
            <img src={banglesPhoto} alt="Bangles" className="photo-layer photo-layer--bangles" />
          )}
          {payalPhoto && (
            <img src={payalPhoto} alt="Payal" className="photo-layer photo-layer--payal" />
          )}
          {nathPhoto && (
            <img src={nathPhoto} alt="Nath" className="photo-layer photo-layer--nath" />
          )}
        </div>
        <div className="photo-studio-info">
          <span className="photo-studio-badge">AI Styled Preview</span>
        </div>
      </div>
    );
  }

  // Garment-only display (mannequin shot) when no model base yet
  if (garmentPhoto) {
    return (
      <div className="photo-studio-viewer">
        <div className="photo-studio-layers photo-studio-layers--garment-only">
          <img
            src={garmentPhoto}
            alt="Selected garment"
            className="photo-layer photo-layer--garment-only"
          />
          {necklacePhoto && (
            <img src={necklacePhoto} alt="Necklace" className="photo-layer photo-layer--necklace" />
          )}
        </div>
        <div className="photo-studio-info">
          <span className="photo-studio-badge photo-studio-badge--garment">Garment Preview</span>
          <span className="photo-studio-hint">Realistic model coming soon</span>
        </div>
      </div>
    );
  }

  // Final fallback: SVG interactive viewer
  return (
    <FashionModelViewer model={model} garment={garment} jewellery={jewellery} />
  );
}

// Check if base model photo exists for this skin tone
// (returns true once we've generated and committed those files)
function modelBaseExists(skinTone: string): boolean {
  const existing = new Set([
    'medium', 'medium_warm', 'medium_deep', 'wheatish',
    'fair', 'fair_pink', 'light',
    'dusky', 'deep', 'deep_warm', 'dark',
    'light_warm',
  ]);
  // Only return true when we actually have the base model files
  // All 4 base model variants are now generated
  return existing.has(skinTone);
}
