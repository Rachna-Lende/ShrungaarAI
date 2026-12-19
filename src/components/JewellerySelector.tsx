'use client';

import { JEWELLERY_PRODUCTS, jewelleryFor } from '../data/assetManifest';
import type { JewelleryId } from '../data/jewellery';
import type { GarmentId } from '../data/garments';
import type { ModelId } from '../data/models';

interface JewellerySelectorProps {
  modelId: ModelId;
  garmentId: GarmentId;
  selectedId: JewelleryId;
  onSelect: (jewelleryId: JewelleryId) => void;
}

export default function JewellerySelector({ modelId, garmentId, selectedId, onSelect }: JewellerySelectorProps) {
  return (
    <section aria-label="Jewellery">
      <h2>Necklace</h2>
      <div className="chip-grid">
        {jewelleryFor(modelId, garmentId).map((j) => {
          const product = JEWELLERY_PRODUCTS.find((p) => p.jewelleryId === j.id);
          return (
            <button
              key={j.id}
              type="button"
              data-jewellery={j.id}
              aria-pressed={j.id === selectedId}
              className={`chip${j.id === selectedId ? ' is-selected' : ''}`}
              onClick={() => onSelect(j.id)}
            >
              <span className="thumb thumb-jewel">
                {product?.verified ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={product.path} alt="" />
                ) : (
                  <span className="thumb-pending">{j.id === 'none' ? '—' : ''}</span>
                )}
              </span>
              <strong>{j.name}</strong>
              <small>{j.note}</small>
            </button>
          );
        })}
      </div>
    </section>
  );
}
