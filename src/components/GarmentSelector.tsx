'use client';

import { garmentsFor } from '../data/assetManifest';
import type { GarmentId } from '../data/garments';
import type { ModelId } from '../data/models';
import { resolveLook } from '../lib/resolveLook';

interface GarmentSelectorProps {
  modelId: ModelId;
  selectedId: GarmentId;
  onSelect: (garmentId: GarmentId) => void;
}

export default function GarmentSelector({ modelId, selectedId, onSelect }: GarmentSelectorProps) {
  return (
    <section aria-label="Garments">
      <h2>Outfit</h2>
      <div className="chip-grid">
        {garmentsFor(modelId).map((g) => {
          const thumb = resolveLook(modelId, g.id, 'none');
          return (
            <button
              key={g.id}
              type="button"
              data-garment={g.id}
              aria-pressed={g.id === selectedId}
              className={`chip${g.id === selectedId ? ' is-selected' : ''}`}
              onClick={() => onSelect(g.id)}
            >
              <span className="thumb thumb-garment">
                {thumb.verified ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb.path} alt="" />
                ) : (
                  <span className="thumb-pending" />
                )}
              </span>
              <strong>{g.name}</strong>
              <small>{g.note}</small>
            </button>
          );
        })}
      </div>
    </section>
  );
}
