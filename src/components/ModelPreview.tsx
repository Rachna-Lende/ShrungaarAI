'use client';

import { useState } from 'react';
import { jewelleryById } from '../data/jewellery';
import type { ModelInfo } from '../data/models';
import type { ComposedLook } from '../lib/composeLook';

function LookImage({ path, alt }: { path: string; alt: string }) {
  const [failedPath, setFailedPath] = useState<string | null>(null);
  if (failedPath === path) {
    return (
      <span className="asset-missing" role="alert">
        This look could not be loaded.
        <small>{path}</small>
      </span>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="look" src={path} alt={alt} data-look={path} onError={() => setFailedPath(path)} />;
}

export default function ModelPreview({ model, look }: { model: ModelInfo; look: ComposedLook }) {
  return (
    <section className="preview" data-model={model.id} data-source={look.source} aria-label={`${model.name} preview`}>
      <div className="stage">
        <LookImage path={look.image} alt={`${model.name} — ${model.descriptor}`} />
        {look.layers.map((l) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={l.key}
            className="layer"
            data-layer={l.jewelleryId}
            src={l.art}
            alt=""
            style={{
              left: `${l.left}%`,
              top: `${l.top}%`,
              width: `${l.width}%`,
              transform: `translate(-50%, ${-l.originY * 100}%)${l.mirror ? ' scaleX(-1)' : ''}`,
            }}
          />
        ))}
      </div>
      {look.source === 'preview' && (
        <p className="notice">Preview: jewellery layered on the photo</p>
      )}
      {look.hidden.length > 0 && (
        <p className="notice notice-hidden">Covered by this outfit: {look.hidden.map((id) => jewelleryById(id)!.name).join(', ')}</p>
      )}
    </section>
  );
}
