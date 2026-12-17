'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useStudioStore, type StudioState } from '@/lib/studio-store';
import {
  SKIN_TONES, HAIR_COLORS, GARMENTS, JEWELLERY, PATTERNS,
  GARMENT_CATEGORIES, JEWELLERY_CATEGORIES,
  type Garment, type GarmentSize,
} from '@/lib/catalogue';
import PhotoStudioViewer from '@/components/model/PhotoStudioViewer';
import { MODEL_WEARING } from '@/components/model/PhotoStudioViewer';
import { GARMENT_PHOTO, JEWELLERY_PHOTO } from '@/components/model/PhotoModelViewer';

export default function StudioPage() {
  return (
    <Suspense fallback={<div className="studio-loading">Loading Studio…</div>}>
      <StudioInner />
    </Suspense>
  );
}

function StudioInner() {
  const params = useSearchParams();
  const store = useStudioStore();
  const [saveName, setSaveName] = useState('');
  const [saveOccasion, setSaveOccasion] = useState('');
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);
  useEffect(() => {
    const garmentId = params.get('garment');
    if (garmentId) {
      const g = GARMENTS.find(x => x.id === garmentId);
      if (g) store.selectGarment(g);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeGarment: Garment | undefined = store.garment
    ? GARMENTS.find(g => g.id === store.garment!.garmentId)
    : undefined;

  function handleSave() {
    if (!saveName.trim()) return;
    store.saveLook(saveName.trim(), saveOccasion || undefined);
    setSaveName('');
    setSaveOccasion('');
    setShowSaveDialog(false);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  }

  return (
    <div className="studio-layout">
      {/* ── LEFT: Controls ───────────────────────────────────────────────── */}
      <aside className="studio-left">
        <div className="studio-panel-tabs">
          {(['model', 'garment', 'jewellery', 'beauty'] as const).map(tab => (
            <button
              key={tab}
              className={`studio-tab${store.activeTab === tab ? ' active' : ''}`}
              onClick={() => store.setActiveTab(tab)}
            >
              {TAB_LABELS[tab]}
            </button>
          ))}
        </div>

        <div className="studio-panel-body">
          {store.activeTab === 'model' && <ModelPanel store={store} />}
          {store.activeTab === 'garment' && <GarmentPanel store={store} activeGarment={activeGarment} />}
          {store.activeTab === 'jewellery' && <JewelleryPanel store={store} />}
          {store.activeTab === 'beauty' && <BeautyPanel store={store} />}
        </div>
      </aside>

      {/* ── CENTER: Viewer ───────────────────────────────────────────────── */}
      <section className="studio-center">
        <div className="studio-model-wrapper">
          <PhotoStudioViewer
            model={store.model}
            garment={store.garment}
            jewellery={store.jewellery}
          />
        </div>

        {activeGarment && (
          <div className="studio-center-garment-label">
            <span className="studio-center-garment-name">{activeGarment.name}</span>
            {store.garment?.sizeId && store.garment.sizeId !== 'M' && (
              <span className="studio-center-size-tag">Size {store.garment.sizeId}</span>
            )}
          </div>
        )}

        <div className="studio-center-actions">
          <button className="btn-gold" onClick={() => setShowSaveDialog(true)}>
            Save Look
          </button>
          <a href="/lookbook" className="btn-outline">
            My Lookbook ({store.savedLooks.length})
          </a>
        </div>

        {savedMsg && (
          <div className="studio-saved-toast">Look saved to Lookbook!</div>
        )}

        {showSaveDialog && (
          <div className="studio-dialog-overlay" onClick={() => setShowSaveDialog(false)}>
            <div className="studio-dialog" onClick={e => e.stopPropagation()}>
              <h3 className="dialog-title">Save This Look</h3>
              <input
                className="dialog-input"
                placeholder="Name this look (e.g. Wedding Day)"
                value={saveName}
                onChange={e => setSaveName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSave()}
                autoFocus
              />
              <input
                className="dialog-input"
                placeholder="Occasion (optional)"
                value={saveOccasion}
                onChange={e => setSaveOccasion(e.target.value)}
              />
              <div className="dialog-actions">
                <button className="btn-gold" onClick={handleSave} disabled={!saveName.trim()}>Save</button>
                <button className="btn-ghost" onClick={() => setShowSaveDialog(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ── RIGHT: Active selections ─────────────────────────────────────── */}
      <aside className="studio-right">
        <div className="studio-right-section">
          <h4 className="studio-right-heading">Current Look</h4>
          {activeGarment ? (
            <div className="current-garment-card">
              {GARMENT_PHOTO[activeGarment.id] ? (
                <div className="current-garment-swatch current-garment-swatch--photo">
                  <img src={GARMENT_PHOTO[activeGarment.id]} alt={activeGarment.name} />
                </div>
              ) : (
                <div
                  className="current-garment-swatch"
                  style={{ background: store.garment?.colors.base ?? store.garment?.colors.skirt ?? activeGarment.baseColor }}
                />
              )}
              <div>
                <p className="current-garment-name">{activeGarment.name}</p>
                <p className="current-garment-sub">{activeGarment.subcategory}</p>
              </div>
            </div>
          ) : (
            <p className="studio-right-empty">No garment selected</p>
          )}
        </div>

        {/* Color editor for active garment */}
        {activeGarment && store.garment && (
          <div className="studio-right-section">
            <h4 className="studio-right-heading">Edit Colours</h4>
            <div className="color-editor">
              {activeGarment.editableRegions.map(region => (
                <div key={region.id} className="color-row">
                  <label className="color-row-label">{region.label}</label>
                  <input
                    type="color"
                    className="color-picker"
                    value={store.garment!.colors[region.id] ?? region.currentColor}
                    onChange={e => store.updateGarmentColor(region.id, e.target.value)}
                  />
                  <span className="color-row-hex">
                    {(store.garment!.colors[region.id] ?? region.currentColor).toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Jewellery colour editor */}
        {(store.jewellery.necklaceId || store.jewellery.earringId) && (
          <div className="studio-right-section">
            <h4 className="studio-right-heading">Jewellery Colours</h4>
            <div className="color-editor">
              <div className="color-row">
                <label className="color-row-label">Metal</label>
                <input
                  type="color"
                  className="color-picker"
                  value={store.jewellery.necklaceColors.metal}
                  onChange={e => {
                    store.updateJewelleryColor('necklace', 'metal', e.target.value);
                    store.updateJewelleryColor('earring', 'metal', e.target.value);
                  }}
                />
                <span className="color-row-hex">{store.jewellery.necklaceColors.metal.toUpperCase()}</span>
              </div>
              <div className="color-row">
                <label className="color-row-label">Stone</label>
                <input
                  type="color"
                  className="color-picker"
                  value={store.jewellery.necklaceColors.stone}
                  onChange={e => {
                    store.updateJewelleryColor('necklace', 'stone', e.target.value);
                    store.updateJewelleryColor('earring', 'stone', e.target.value);
                  }}
                />
                <span className="color-row-hex">{store.jewellery.necklaceColors.stone.toUpperCase()}</span>
              </div>
            </div>
          </div>
        )}

        {/* Active jewellery summary */}
        <div className="studio-right-section">
          <h4 className="studio-right-heading">Jewellery</h4>
          <div className="jewellery-summary">
            {(['necklace', 'earring', 'maangtikka', 'bangles', 'waistbelt', 'payal', 'ring', 'nose'] as const).filter(cat => {
              const id = store.jewellery[`${cat}Id` as keyof typeof store.jewellery] as string | null;
              return !!id || ['necklace','earring','maangtikka','bangles'].includes(cat);
            }).map(cat => {
              const id = store.jewellery[`${cat}Id` as keyof typeof store.jewellery] as string | null;
              const piece = id ? JEWELLERY.find(j => j.id === id) : null;
              return (
                <div key={cat} className={`jewellery-summary-row${piece ? ' active' : ''}`}>
                  {piece && JEWELLERY_PHOTO[piece.id] ? (
                    <div className="jewellery-summary-swatch jewellery-summary-swatch--photo">
                      <img src={JEWELLERY_PHOTO[piece.id]} alt={piece.name} />
                    </div>
                  ) : (
                    <span className="jewellery-summary-cat">{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                  )}
                  <span className="jewellery-summary-name">{piece ? piece.name : '—'}</span>
                  {piece && (
                    <button className="jewellery-remove-btn" onClick={() => store.removeJewellery(cat)}>×</button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Pattern picker */}
        {store.garment && (
          <div className="studio-right-section">
            <h4 className="studio-right-heading">Fabric Pattern</h4>
            <div className="pattern-chips">
              {PATTERNS.map(p => (
                <button
                  key={p.id}
                  className={`chip${store.garment?.patternId === p.id ? ' active' : ''}`}
                  onClick={() => store.setPattern(p.id)}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

const BODY_TYPES = [
  { id: 'petite',  label: 'Petite',  desc: 'Slim, shorter frame' },
  { id: 'regular', label: 'Regular', desc: 'Average build' },
  { id: 'curvy',   label: 'Curvy',   desc: 'Hourglass figure' },
  { id: 'fuller',  label: 'Fuller',  desc: 'Plus size' },
];

const HEIGHT_OPTIONS = [
  { id: 's',  label: '5\'2"–5\'4"' },
  { id: 'm',  label: '5\'4"–5\'6"' },
  { id: 'l',  label: '5\'6"–5\'8"' },
  { id: 'xl', label: '5\'8"–5\'10"' },
];

// ── MODEL PANEL ────────────────────────────────────────────────────────────
function ModelPanel({ store }: { store: StudioState }) {
  const bodyType = store.model.bodyTypeId ?? 'regular';
  const height = store.model.heightId ?? 'm';

  return (
    <div className="panel-section">
      <h3 className="panel-section-title">Body Type</h3>
      <div className="body-type-grid">
        {BODY_TYPES.map(bt => (
          <button
            key={bt.id}
            className={`body-type-chip${bodyType === bt.id ? ' active' : ''}`}
            title={bt.desc}
            onClick={() => store.setBodyType(bt.id)}
          >
            {bt.label}
          </button>
        ))}
      </div>

      <h3 className="panel-section-title">Height</h3>
      <div className="height-chips">
        {HEIGHT_OPTIONS.map(h => (
          <button
            key={h.id}
            className={`chip${height === h.id ? ' active' : ''}`}
            onClick={() => store.setHeight(h.id)}
          >
            {h.label}
          </button>
        ))}
      </div>

      <h3 className="panel-section-title">Skin Tone</h3>
      <div className="swatch-grid">
        {SKIN_TONES.map(st => (
          <button
            key={st.id}
            className={`swatch${store.model.skinToneId === st.id ? ' active' : ''}`}
            style={{ '--swatch-color': st.hex } as React.CSSProperties}
            title={st.name}
            onClick={() => store.setSkinTone(st.id, st.hex)}
          />
        ))}
      </div>
      <p className="panel-label-active">
        {SKIN_TONES.find(s => s.id === store.model.skinToneId)?.name ?? ''}
      </p>

      <h3 className="panel-section-title">Hair Colour</h3>
      <div className="swatch-grid">
        {HAIR_COLORS.map(hc => (
          <button
            key={hc.id}
            className={`swatch${store.model.hairColorId === hc.id ? ' active' : ''}`}
            style={{ '--swatch-color': hc.hex } as React.CSSProperties}
            title={hc.name}
            onClick={() => store.setHairColor(hc.id, hc.hex)}
          />
        ))}
      </div>
      <p className="panel-label-active">
        {HAIR_COLORS.find(h => h.id === store.model.hairColorId)?.name ?? ''}
      </p>
    </div>
  );
}

// ── GARMENT PANEL ──────────────────────────────────────────────────────────
function GarmentPanel({ store, activeGarment }: { store: StudioState; activeGarment: Garment | undefined }) {
  const filtered = GARMENTS.filter(g => g.category === store.activeGarmentCategory);
  const [hoveredPhoto, setHoveredPhoto] = useState<{ src: string; name: string } | null>(null);

  return (
    <div className="panel-section">
      <div className="panel-category-tabs">
        {GARMENT_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`chip${store.activeGarmentCategory === cat.id ? ' active' : ''}`}
            onClick={() => store.setActiveGarmentCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Hover photo popup */}
      {hoveredPhoto && (
        <div className="garment-hover-popup">
          <img src={hoveredPhoto.src} alt={hoveredPhoto.name} />
          <span>{hoveredPhoto.name}</span>
        </div>
      )}

      <div className="garment-list">
        {filtered.map(g => (
          <button
            key={g.id}
            className={`garment-item${activeGarment?.id === g.id ? ' selected' : ''}`}
            onClick={() => store.selectGarment(g)}
            onMouseEnter={() => {
              const hoverSrc = MODEL_WEARING[g.id] || GARMENT_PHOTO[g.id];
              if (hoverSrc) setHoveredPhoto({ src: hoverSrc, name: g.name });
            }}
            onMouseLeave={() => setHoveredPhoto(null)}
          >
            {GARMENT_PHOTO[g.id] ? (
              <div className="garment-item-swatch garment-item-swatch--photo">
                <img src={GARMENT_PHOTO[g.id]} alt={g.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
              </div>
            ) : (
              <div
                className="garment-item-swatch"
                style={{ background: `linear-gradient(135deg, ${g.baseColor} 50%, ${g.accentColor} 50%)` }}
              />
            )}
            <div className="garment-item-info">
              <span className="garment-item-name">{g.name}</span>
              <span className="garment-item-sub">{g.description.slice(0, 50)}…</span>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="panel-empty">No garments in this category yet — coming soon!</p>
        )}
      </div>

      {activeGarment?.sizes && activeGarment.sizes.length > 0 && (
        <div className="size-selector panel-subsection">
          <h4 className="panel-label">Size</h4>
          <div className="size-grid">
            {activeGarment.sizes.map((sz: GarmentSize) => (
              <button
                key={sz.id}
                className={`size-btn${store.garment?.sizeId === sz.id ? ' active' : ''}`}
                title={sz.description}
                onClick={() => store.setGarmentSize(sz.id)}
              >
                {sz.label}
              </button>
            ))}
          </div>
          {store.garment?.sizeId && (
            <p className="size-desc">
              {activeGarment.sizes.find((s: GarmentSize) => s.id === store.garment?.sizeId)?.description}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ── JEWELLERY PANEL ────────────────────────────────────────────────────────
function JewelleryPanel({ store }: { store: StudioState }) {
  const filtered = JEWELLERY.filter(j => j.category === store.activeJewelleryCategory);

  return (
    <div className="panel-section">
      <div className="panel-category-tabs">
        {JEWELLERY_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`chip${store.activeJewelleryCategory === cat.id ? ' active' : ''}`}
            onClick={() => store.setActiveJewelleryCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="jewellery-list">
        {filtered.map(j => {
          const keyMap: Record<string, keyof typeof store.jewellery> = {
            necklace: 'necklaceId', earring: 'earringId',
            maangtikka: 'maangtikkaId', bangles: 'banglesId',
            waistbelt: 'waistbeltId', payal: 'payalId',
          };
          const activeId = store.jewellery[keyMap[j.category]] as string | null;
          const isActive = activeId === j.id;
          return (
            <button
              key={j.id}
              className={`garment-item${isActive ? ' selected' : ''}`}
              onClick={() => store.selectJewellery(j)}
            >
              {JEWELLERY_PHOTO[j.id] ? (
                <div className="garment-item-swatch garment-item-swatch--photo">
                  <img src={JEWELLERY_PHOTO[j.id]} alt={j.name} />
                </div>
              ) : (
                <div
                  className="garment-item-swatch"
                  style={{ background: `radial-gradient(circle, ${j.stoneColor} 40%, ${j.metalColor} 100%)` }}
                />
              )}
              <div className="garment-item-info">
                <span className="garment-item-name">{j.name}</span>
                <span className="garment-item-sub">{j.description}</span>
              </div>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <p className="panel-empty">More pieces coming soon!</p>
        )}
      </div>
    </div>
  );
}

// ── BEAUTY PANEL — morph sliders + hairstyle ───────────────────────────────
const MORPH_GROUPS = [
  {
    label: 'Face Shape',
    morphs: [
      { key: 'face_round',   label: 'Round Face' },
      { key: 'face_oval',    label: 'Oval Face' },
      { key: 'face_heart',   label: 'Heart Face' },
      { key: 'eyes_larger',  label: 'Eye Size' },
      { key: 'eyes_almond',  label: 'Almond Eyes' },
      { key: 'nose_broad',   label: 'Nose Width' },
      { key: 'lips_fuller',  label: 'Lip Fullness' },
      { key: 'cheeks_high',  label: 'Cheekbones' },
    ],
  },
  {
    label: 'Body',
    morphs: [
      { key: 'shoulders_broad', label: 'Shoulders' },
      { key: 'waist_narrow',    label: 'Waist (narrower)' },
      { key: 'hips_wider',      label: 'Hip Width' },
      { key: 'bust_larger',     label: 'Bust' },
      { key: 'legs_longer',     label: 'Leg Length' },
    ],
  },
];

const HAIR_STYLES = [
  { id: 'long_straight', label: 'Long Straight' },
  { id: 'long_wavy',     label: 'Long Wavy' },
  { id: 'bun_low',       label: 'Low Bun' },
  { id: 'bun_high',      label: 'High Bun' },
  { id: 'braid_single',  label: 'Single Braid' },
  { id: 'half_up',       label: 'Half-Up' },
];

function BeautyPanel({ store }: { store: StudioState }) {
  return (
    <div className="panel-section">
      <h3 className="panel-section-title">Hairstyle</h3>
      <div className="hair-style-grid">
        {HAIR_STYLES.map(hs => (
          <button
            key={hs.id}
            className={`chip${store.model.hairStyleId === hs.id ? ' active' : ''}`}
            onClick={() => store.setHairStyle(hs.id)}
          >
            {hs.label}
          </button>
        ))}
      </div>

      <h3 className="panel-section-title">Hair Colour</h3>
      <div className="swatch-grid">
        {HAIR_COLORS.map(hc => (
          <button
            key={hc.id}
            className={`swatch${store.model.hairColorId === hc.id ? ' active' : ''}`}
            style={{ '--swatch-color': hc.hex } as React.CSSProperties}
            title={hc.name}
            onClick={() => store.setHairColor(hc.id, hc.hex)}
          />
        ))}
      </div>

      {/* Morph target sliders — active once 3D base mesh is loaded */}
      {MORPH_GROUPS.map(group => (
        <div key={group.label}>
          <h3 className="panel-section-title">{group.label}</h3>
          <div className="morph-sliders">
            {group.morphs.map(m => {
              const val = store.model.morphTargets[m.key] ?? 0;
              return (
                <div key={m.key} className="morph-row">
                  <label className="morph-label">{m.label}</label>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={val}
                    className="morph-slider"
                    onChange={e => store.setMorphTarget(m.key, parseFloat(e.target.value))}
                  />
                  <span className="morph-val">{Math.round(val * 100)}%</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

const TAB_LABELS: Record<string, string> = {
  model:     'My Model',
  garment:   'Garments',
  jewellery: 'Jewellery',
  beauty:    'Beauty',
};
