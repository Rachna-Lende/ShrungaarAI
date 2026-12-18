'use client';

import { JEWELLERY_PRODUCTS } from '../data/assetManifest';
import { JEWELLERY, type JewelleryId } from '../data/jewellery';

interface JewellerySelectorProps {
  selectedId: JewelleryId;
  onSelect: (jewelleryId: JewelleryId) => void;
}

export default function JewellerySelector({ selectedId, onSelect }: JewellerySelectorProps) {
  return (
    <section aria-label="Jewellery">
      <h2>Necklace</h2>
      <div className="card-row">
        {JEWELLERY.map((j) => {
          const product = JEWELLERY_PRODUCTS.find((p) => p.jewelleryId === j.id);
          return (
            <button
              key={j.id}
              type="button"
              data-jewellery={j.id}
              aria-pressed={j.id === selectedId}
              className={`option-card${j.id === selectedId ? ' is-selected' : ''}`}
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
