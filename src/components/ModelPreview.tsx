'use client';

import { useState } from 'react';
import type { ModelInfo } from '../data/models';
import { resolveLook } from '../lib/resolveLook';
import type { ModelStyle } from '../lib/studioState';

interface ModelPreviewProps {
  model: ModelInfo;
  style: ModelStyle;
  isActive: boolean;
  onSelect: () => void;
}

function MissingLook({ path }: { path: string }) {
  return (
    <span className="asset-missing" role="alert">
      This look could not be loaded.
      <small>{path}</small>
    </span>
  );
}

function LookImage({ path, alt }: { path: string; alt: string }) {
  const [failedPath, setFailedPath] = useState<string | null>(null);
  if (failedPath === path) return <MissingLook path={path} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={path} alt={alt} data-look={path} onError={() => setFailedPath(path)} />;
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
          <LookImage path={look.path} alt={`${model.name} — ${model.descriptor}`} />
        ) : (
          <MissingLook path={look.path} />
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
