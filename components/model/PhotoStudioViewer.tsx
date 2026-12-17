'use client';
import React from 'react';
import type { GarmentConfig, JewelleryConfig, ModelConfig } from '@/lib/studio-store';
import { GARMENT_PHOTO, JEWELLERY_PHOTO } from './PhotoModelViewer';
import FashionModelViewer from './FashionModelViewer';

interface Props {
  model: ModelConfig;
  garment: GarmentConfig | null;
  jewellery: JewelleryConfig;
}

// Skin tone ID -> base model photo path
const MODEL_BASE: Record<string, string> = {
  fair:        '/fashion-assets/models/model-base-fair.png',
  fair_pink:   '/fashion-assets/models/model-base-fair.png',
  light:       '/fashion-assets/models/model-base-fair.png',
  light_warm:  '/fashion-assets/models/model-base-wheatish.png',
  medium:      '/fashion-assets/models/model-base-medium.png',
  medium_warm: '/fashion-assets/models/model-base-wheatish.png',
  medium_deep: '/fashion-assets/models/model-base-wheatish.png',
  wheatish:    '/fashion-assets/models/model-base-wheatish.png',
  dusky:       '/fashion-assets/models/model-base-dark.png',
  deep:        '/fashion-assets/models/model-base-dark.png',
  deep_warm:   '/fashion-assets/models/model-base-dark.png',
  dark:        '/fashion-assets/models/model-base-dark.png',
};

// Garment ID -> model wearing garment (pre-generated combined shots)
export const MODEL_WEARING: Record<string, string> = {
  'pink_sangeet_lehenga': '/fashion-assets/wearing/wearing-pink-sangeet.png',
  'bridal_red_lehenga':   '/fashion-assets/wearing/wearing-bridal-red.png',
  'banarasi_bridal':      '/fashion-assets/wearing/wearing-banarasi-saree.png',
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
