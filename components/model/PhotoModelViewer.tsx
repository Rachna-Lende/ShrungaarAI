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
  // Lehengas
  'bridal_red_lehenga':       '/fashion-assets/garments/lehenga-bridal.png',
  'pink_sangeet_lehenga':     '/fashion-assets/garments/lehenga-pink-sangeet.png',
  'emerald_reception_lehenga':'/fashion-assets/garments/lehenga-emerald-reception.png',
  'navratri_chaniya_choli':   '/fashion-assets/garments/lehenga-navratri.png',
  'mermaid_bridal':           '/fashion-assets/garments/lehenga-mermaid-plum.png',
  'crop_lehenga_indowestern': '/fashion-assets/garments/lehenga-crop-indowestern.png',
  // Sarees
  'banarasi_bridal':          '/fashion-assets/garments/saree-banarasi.png',
  'kanjeevaram_silk':         '/fashion-assets/garments/saree-kanjeevaram.png',
  'paithani_maharashtrian':   '/fashion-assets/garments/saree-paithani-green.png',
  'bengali_banarasi':         '/fashion-assets/garments/saree-bengali-banarasi.png',
  'bandhani_gujarati':        '/fashion-assets/garments/saree-bandhani-orange.png',
  'chikankari_lucknowi':      '/fashion-assets/garments/saree-chikankari-ivory.png',
  // Anarkalis
  'floorlength_anarkali':     '/fashion-assets/garments/anarkali-floor.png',
  'angrakha_anarkali':        '/fashion-assets/garments/anarkali-angrakha-green.png',
  // Suits
  'straight_cut_suit':        '/fashion-assets/garments/suit-straight-purple.png',
  'palazzo_suit':             '/fashion-assets/garments/suit-palazzo-mustard.png',
  // Sharara
  'sharara_set':              '/fashion-assets/garments/sharara-saffron.png',
  // Gowns
  'ball_gown':                '/fashion-assets/garments/gown-ball-plum.png',
  'mermaid_gown':             '/fashion-assets/garments/gown-mermaid-emerald.png',
  // New garments
  'saree_mysore_silk':        '/fashion-assets/garments/saree-mysore-silk.png',
  'half_saree_traditional':   '/fashion-assets/garments/saree-half-traditional.png',
  'phulkari_punjabi_suit':    '/fashion-assets/garments/suit-phulkari-orange.png',
  'velvet_bridal_lehenga':    '/fashion-assets/garments/lehenga-velvet-plum.png',
  'georgette_printed_anarkali': '/fashion-assets/garments/anarkali-georgette-magenta.png',
  'chanderi_silk_suit':       '/fashion-assets/garments/suit-chanderi-ivory.png',
  // Additional regional garments
  'rajasthani_ghagra_choli':  '/fashion-assets/garments/lehenga-rajasthani-ghagra.png',
  'kashmiri_woolen_suit':     '/fashion-assets/garments/suit-kashmiri-red.png',
  'mekhela_chador':           '/fashion-assets/garments/saree-mekhela-chador.png',
  // Kerala
  'kerala_kasavu_saree':      '/fashion-assets/garments/saree-kerala-kasavu.png',
  // Gujarat
  'gujarati_bandhani_lehenga': '/fashion-assets/garments/lehenga-gujarati-bandhani.png',
  // Odisha
  'sambalpuri_silk_saree':    '/fashion-assets/garments/saree-sambalpuri-ikat.png',
  // Manipur
  'manipuri_phanek':          '/fashion-assets/garments/saree-manipuri-phanek.png',
  // Sindh
  'sindhi_embroidered_suit':  '/fashion-assets/garments/suit-sindhi-embroidered.png',
  // Coorg
  'kodava_coorg_saree':       '/fashion-assets/garments/saree-kodava-coorg.png',
  // Himachal
  'himachali_pattu':          '/fashion-assets/garments/suit-himachali-pattu.png',
  // Northeast
  'naga_tribal_shawl':        '/fashion-assets/garments/dress-naga-tribal.png',
  // Folk art
  'gond_art_kurta_set':       '/fashion-assets/garments/suit-gond-art-print.png',
};

// Jewellery piece ID → photorealistic asset
export const JEWELLERY_PHOTO: Record<string, string> = {
  // Necklaces
  'rani_haar':          '/fashion-assets/jewellery/jewellery-rani-haar.png',
  'kundan_choker':      '/fashion-assets/jewellery/jewellery-rani-haar.png',
  'temple_necklace':    '/fashion-assets/jewellery/jewellery-rani-haar.png',
  'layered_pearl':      '/fashion-assets/jewellery/jewellery-rani-haar.png',
  'princess_necklace':  '/fashion-assets/jewellery/jewellery-rani-haar.png',
  'minimal_gold':       '/fashion-assets/jewellery/jewellery-rani-haar.png',
  // Earrings
  'jhumka_classic':     '/fashion-assets/jewellery/jewellery-jhumka.png',
  'chandbali':          '/fashion-assets/jewellery/jewellery-jhumka.png',
  'temple_earring':     '/fashion-assets/jewellery/jewellery-jhumka.png',
  'kundan_drop':        '/fashion-assets/jewellery/jewellery-jhumka.png',
  'pearl_stud':         '/fashion-assets/jewellery/jewellery-jhumka.png',
  'modern_hoop':        '/fashion-assets/jewellery/jewellery-jhumka.png',
  // Maangtikka
  'maangtikka_simple':  '/fashion-assets/jewellery/jewellery-maangtikka.png',
  'matha_patti':        '/fashion-assets/jewellery/jewellery-maangtikka.png',
  // Bangles
  'gold_bangles':       '/fashion-assets/jewellery/jewellery-bangles-gold.png',
  'kundan_bangles':     '/fashion-assets/jewellery/jewellery-bangles-gold.png',
  'chooda_bridal':      '/fashion-assets/jewellery/jewellery-bangles-gold.png',
  // Waist belt
  'kamarbandh':         '/fashion-assets/jewellery/jewellery-kamarbandh.png',
  // Payal
  'payal_simple':       '/fashion-assets/jewellery/jewellery-payal.png',
  // Rings
  'kundan_ring':        '/fashion-assets/jewellery/jewellery-ring.png',
  'emerald_ring':       '/fashion-assets/jewellery/jewellery-ring.png',
  // Nose
  'nath_bridal':        '/fashion-assets/jewellery/jewellery-nath.png',
  'nose_pin':           '/fashion-assets/jewellery/jewellery-nath.png',
  // Haath phool
  'haath_phool_gold':   '/fashion-assets/jewellery/jewellery-haath-phool.png',
};

// Model skin tone → closest photo asset
const MODEL_PHOTO: Record<string, string> = {
  'fair':         '/fashion-assets/models/model-fair-bun.png',
  'fair_pink':    '/fashion-assets/models/model-fair-bun.png',
  'light':        '/fashion-assets/models/model-fair-bun.png',
  'light_warm':   '/fashion-assets/models/model-wheatish-bun.png',
  'medium':       '/fashion-assets/models/model-medium-bun.png',
  'medium_warm':  '/fashion-assets/models/model-wheatish-bun.png',
  'medium_deep':  '/fashion-assets/models/model-wheatish-bun.png',
  'wheatish':     '/fashion-assets/models/model-wheatish-bun.png',
  'dusky':        '/fashion-assets/models/model-dark-bun.png',
  'deep':         '/fashion-assets/models/model-dark-bun.png',
  'deep_warm':    '/fashion-assets/models/model-dark-bun.png',
  'dark':         '/fashion-assets/models/model-dark-bun.png',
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
