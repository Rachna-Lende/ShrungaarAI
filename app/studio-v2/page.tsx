'use client';
import React, { useState, useCallback } from 'react';
import { useStudioStore } from '@/src/lib/styling-engine/store';
import { resolveAssets } from '@/src/lib/styling-engine/types';
import type { ModelId, GarmentId, JewelleryId } from '@/src/lib/styling-engine/types';

// ── Catalogue data ───────────────────────────────────────────────────────────

const GARMENTS: Array<{ id: GarmentId; label: string; desc: string; thumb: string; color: string }> = [
  {
    id: 'white_salwar',
    label: 'White Salwar Kameez',
    desc: 'Classic plain white cotton',
    thumb: '/assets/catalogue/white-salwar-thumb.webp',
    color: '#f5f0eb',
  },
  {
    id: 'emerald_lehenga',
    label: 'Emerald Green Lehenga',
    desc: 'Deep emerald silk with gold zari',
    thumb: '/assets/catalogue/emerald-lehenga-thumb.webp',
    color: '#1a6b4a',
  },
  {
    id: 'red_banarasi_saree',
    label: 'Red Banarasi Saree',
    desc: 'Crimson Banarasi with gold zari',
    thumb: '/assets/catalogue/red-saree-thumb.webp',
    color: '#8b1a1a',
  },
];

const JEWELLERY: Array<{ id: JewelleryId; label: string; desc: string }> = [
  { id: 'none',             label: 'No Jewellery',       desc: 'Clean look' },
  { id: 'kundan_choker',    label: 'Gold Kundan Choker', desc: 'Ivory polki & pearl drops' },
  { id: 'emerald_rani_haar', label: 'Emerald Rani Haar', desc: 'Long gold haar with emeralds' },
];

// ── Model display component ───────────────────────────────────────────────────

function ModelDisplay({
  modelId,
  isActive,
  onClick,
}: {
  modelId: ModelId;
  isActive: boolean;
  onClick: () => void;
}) {
  const store = useStudioStore();
  const style = store.getModelStyle(modelId);
  const assets = resolveAssets(modelId, style);
  const label = modelId === 'model_a' ? 'Model A' : 'Model B';
  const sub = modelId === 'model_a' ? 'Fair · Curvy' : 'Deep Brown · Slender';

  return (
    <div
      className={`v2-model-frame${isActive ? ' v2-model-frame--active' : ''}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      aria-label={`Select ${label}`}
    >
      <div className="v2-model-img-wrap">
        <img
          src={assets.modelImage}
          alt={`${label} wearing selected outfit`}
          className="v2-model-img"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
            const parent = (e.target as HTMLImageElement).parentElement!;
            if (!parent.querySelector('.v2-model-placeholder')) {
              const ph = document.createElement('div');
              ph.className = 'v2-model-placeholder';
              ph.textContent = label;
              parent.appendChild(ph);
            }
          }}
        />
        {assets.jewelleryImage && (
          <img
            src={assets.jewelleryImage}
            alt="Jewellery overlay"
            className="v2-jewellery-overlay"
          />
        )}
      </div>
      <div className="v2-model-label">
        <span className="v2-model-name">{label}</span>
        <span className="v2-model-sub">{sub}</span>
      </div>
      {isActive && <div className="v2-active-badge">Styling</div>}
    </div>
  );
}

// ── Main studio page ──────────────────────────────────────────────────────────

export default function StudioV2Page() {
  const store = useStudioStore();
  const [saved, setSaved] = useState<string | null>(null);

  const activeStyle = store.getModelStyle(store.activeModel);

  const handleSave = useCallback(() => {
    const key = `shrungaar-look-${Date.now()}`;
    const look = {
      modelId: store.activeModel,
      style: activeStyle,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(key, JSON.stringify(look));
    setSaved('Look saved!');
    setTimeout(() => setSaved(null), 2000);
  }, [store.activeModel, activeStyle]);

  return (
    <div className="v2-studio">
      {/* ── Left panel ── */}
      <aside className="v2-panel v2-panel--left">
        <div className="v2-panel-section">
          <h3 className="v2-section-title">Select Model</h3>
          <div className="v2-model-tabs">
            {(['model_a', 'model_b'] as ModelId[]).map((id) => (
              <button
                key={id}
                className={`v2-model-tab${store.activeModel === id ? ' active' : ''}`}
                onClick={() => store.setActiveModel(id)}
              >
                {id === 'model_a' ? 'Model A — Fair & Curvy' : 'Model B — Deep Brown & Slender'}
              </button>
            ))}
          </div>
        </div>

        <div className="v2-panel-section">
          <h3 className="v2-section-title">Outfits</h3>
          <div className="v2-catalogue">
            {GARMENTS.map((g) => (
              <button
                key={g.id}
                className={`v2-card${activeStyle.garmentId === g.id ? ' v2-card--active' : ''}`}
                onClick={() => store.setGarment(store.activeModel, g.id)}
              >
                <div className="v2-card-swatch" style={{ background: g.color }} />
                <div className="v2-card-info">
                  <span className="v2-card-name">{g.label}</span>
                  <span className="v2-card-desc">{g.desc}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="v2-panel-section">
          <h3 className="v2-section-title">Jewellery</h3>
          <div className="v2-catalogue">
            {JEWELLERY.map((j) => (
              <button
                key={j.id}
                className={`v2-card${activeStyle.jewelleryId === j.id ? ' v2-card--active' : ''}`}
                onClick={() => store.setJewellery(store.activeModel, j.id)}
              >
                <div className="v2-card-info">
                  <span className="v2-card-name">{j.label}</span>
                  <span className="v2-card-desc">{j.desc}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="v2-panel-section v2-resets">
          <button className="v2-reset-btn" onClick={() => store.resetModel(store.activeModel)}>
            Reset {store.activeModel === 'model_a' ? 'Model A' : 'Model B'}
          </button>
          <button className="v2-reset-btn" onClick={store.resetBoth}>
            Reset Both
          </button>
          <button className="v2-reset-btn v2-undo-btn" onClick={store.undo}>
            Undo
          </button>
        </div>
      </aside>

      {/* ── Centre: both models ── */}
      <main className="v2-centre">
        <div className="v2-models-row">
          <ModelDisplay
            modelId="model_a"
            isActive={store.activeModel === 'model_a'}
            onClick={() => store.setActiveModel('model_a')}
          />
          <ModelDisplay
            modelId="model_b"
            isActive={store.activeModel === 'model_b'}
            onClick={() => store.setActiveModel('model_b')}
          />
        </div>
      </main>

      {/* ── Right panel ── */}
      <aside className="v2-panel v2-panel--right">
        <div className="v2-panel-section">
          <h3 className="v2-section-title">Current Look</h3>
          <div className="v2-look-summary">
            <div className="v2-look-row">
              <span className="v2-look-label">Model</span>
              <span className="v2-look-value">
                {store.activeModel === 'model_a' ? 'Model A — Fair & Curvy' : 'Model B — Deep Brown & Slender'}
              </span>
            </div>
            <div className="v2-look-row">
              <span className="v2-look-label">Outfit</span>
              <span className="v2-look-value">
                {GARMENTS.find((g) => g.id === activeStyle.garmentId)?.label}
              </span>
            </div>
            <div className="v2-look-row">
              <span className="v2-look-label">Jewellery</span>
              <span className="v2-look-value">
                {JEWELLERY.find((j) => j.id === activeStyle.jewelleryId)?.label}
              </span>
            </div>
          </div>
        </div>

        <div className="v2-panel-section">
          <button className="v2-save-btn" onClick={handleSave}>
            {saved ?? 'Save This Look'}
          </button>
        </div>

        <div className="v2-panel-section v2-combinations-note">
          <p className="v2-note-text">
            18 styling combinations available across both models.
          </p>
        </div>
      </aside>
    </div>
  );
}
