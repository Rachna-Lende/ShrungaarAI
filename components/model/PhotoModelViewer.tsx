'use client';
import React, { useState, useEffect } from 'react';
import type { GarmentConfig, JewelleryConfig, ModelConfig } from '@/lib/studio-store';
import FashionModelViewer from './FashionModelViewer';

interface Props {
  model: ModelConfig;
  garment: GarmentConfig | null;
  jewellery: JewelleryConfig;
  scale?: number;
}

// Garment ID → photorealistic asset (used by both this viewer and garment cards)
export const GARMENT_PHOTO: Record<string, string> = {
  'bridal_red_lehenga':  '/fashion-assets/garments/lehenga-bridal.png',
  'banarasi_bridal':     '/fashion-assets/garments/saree-banarasi.png',
  'floorlength_anarkali':'/fashion-assets/garments/anarkali-floor.png',
};

// Model skin tone → closest photo asset
const MODEL_PHOTO: Record<string, string> = {
  'fair':         '/fashion-assets/models/model-medium-bun.png',
  'fair_pink':    '/fashion-assets/models/model-medium-bun.png',
  'light':        '/fashion-assets/models/model-medium-bun.png',
  'light_warm':   '/fashion-assets/models/model-medium-bun.png',
  'medium':       '/fashion-assets/models/model-medium-bun.png',
  'medium_warm':  '/fashion-assets/models/model-medium-bun.png',
  'medium_deep':  '/fashion-assets/models/model-medium-bun.png',
  'wheatish':     '/fashion-assets/models/model-medium-bun.png',
  'dusky':        '/fashion-assets/models/model-medium-bun.png',
  'deep':         '/fashion-assets/models/model-medium-bun.png',
  'deep_warm':    '/fashion-assets/models/model-medium-bun.png',
  'dark':         '/fashion-assets/models/model-medium-bun.png',
};

export default function PhotoModelViewer({ model, garment, jewellery, scale = 1 }: Props) {
  const modelPhotoSrc = MODEL_PHOTO[model.skinToneId] ?? null;
  const garmentPhotoSrc = garment ? (GARMENT_PHOTO[garment.garmentId] ?? null) : null;

  const [modelExists, setModelExists] = useState<boolean | null>(null);
  const [garmentExists, setGarmentExists] = useState<boolean | null>(null);

  useEffect(() => {
    if (!modelPhotoSrc) { setModelExists(false); return; }
    fetch(modelPhotoSrc, { method: 'HEAD' })
      .then(r => setModelExists(r.ok))
      .catch(() => setModelExists(false));
  }, [modelPhotoSrc]);

  useEffect(() => {
    if (!garmentPhotoSrc) { setGarmentExists(null); return; }
    fetch(garmentPhotoSrc, { method: 'HEAD' })
      .then(r => setGarmentExists(r.ok))
      .catch(() => setGarmentExists(false));
  }, [garmentPhotoSrc]);

  // While checking, show SVG immediately (no blank flash)
  if (modelExists === null || !modelExists) {
    return (
      <FashionModelViewer model={model} garment={garment} jewellery={jewellery} scale={scale} />
    );
  }

  const W = 320;
  const H = 760;

  return (
    <div style={{
      position: 'relative',
      width: W * scale,
      height: H * scale,
      borderRadius: 12,
      overflow: 'hidden',
      background: 'radial-gradient(ellipse at 50% 20%, #FAF7F4 0%, #EDE8E0 100%)',
    }}>
      <div style={{
        position: 'absolute',
        bottom: 6 * scale,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 160 * scale,
        height: 18 * scale,
        background: 'radial-gradient(ellipse, rgba(0,0,0,0.12) 0%, transparent 70%)',
        borderRadius: '50%',
        zIndex: 0,
      }} />

      <img
        src={modelPhotoSrc!}
        alt="Fashion model"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'top center',
          zIndex: 1,
        }}
      />

      {garmentExists && garmentPhotoSrc && (
        <img
          src={garmentPhotoSrc}
          alt="Garment"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top center',
            zIndex: 2,
            mixBlendMode: 'multiply',
          }}
        />
      )}
    </div>
  );
}
