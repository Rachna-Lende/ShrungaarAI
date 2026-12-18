'use client';

import type { ModelInfo } from '../data/models';
import { resolveLook } from '../lib/resolveLook';
import type { ModelStyle } from '../lib/studioState';

interface ModelPreviewProps {
  model: ModelInfo;
  style: ModelStyle;
  isActive: boolean;
  onSelect: () => void;
}

export default function ModelPreview({ model, style, isActive, onSelect }: ModelPreviewProps) {
  const look = resolveLook(model.id, style.garmentId, style.jewelleryId);
  return (
    <button
      type="button"
      className={`model-card${isActive ? ' is-active' : ''}`}
      data-model={model.id}
      aria-pressed={isActive}
      onClick={onSelect}
    >
      <span className="model-frame">
        {look.verified ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={look.path} alt={`${model.name} — ${model.descriptor}`} data-look={look.path} />
        ) : (
          <span className="asset-missing" role="alert">
            This look has not been added to the studio yet.
            <small>{look.path}</small>
          </span>
        )}
      </span>
      <span className="model-caption">
        <strong>{model.name}</strong>
        <small>{model.descriptor}</small>
        {isActive && <em>Styling now</em>}
      </span>
    </button>
  );
}
