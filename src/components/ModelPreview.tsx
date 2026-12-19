'use client';

import { useState } from 'react';
import type { ModelInfo } from '../data/models';
import { resolveLook } from '../lib/resolveLook';
import type { ModelStyle } from '../lib/studioState';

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

export default function ModelPreview({ model, style }: { model: ModelInfo; style: ModelStyle }) {
  const look = resolveLook(model.id, style.garmentId, style.jewelleryId);
  return (
    <section className="preview" data-model={model.id} aria-label={`${model.name} preview`}>
      {look.verified ? (
        <LookImage path={look.path} alt={`${model.name} — ${model.descriptor}`} />
      ) : (
        <MissingLook path={look.path} />
      )}
    </section>
  );
}
