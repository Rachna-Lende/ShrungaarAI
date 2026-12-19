'use client';

import { modelsWithBase } from '../data/assetManifest';
import type { ModelId } from '../data/models';
import { resolveLook } from '../lib/resolveLook';

export default function ModelPicker({ onSelect }: { onSelect: (modelId: ModelId) => void }) {
  return (
    <main className="picker">
      <header className="studio-head">
        <h1>Shrungaar AI</h1>
        <p>Choose your model to begin styling</p>
      </header>
      <div className="picker-grid">
        {modelsWithBase().map((m) => {
          const look = resolveLook(m.id, 'white', 'none');
          return (
            <button key={m.id} type="button" className="picker-card" data-model={m.id} onClick={() => onSelect(m.id)}>
              <span className="picker-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={look.path} alt={`${m.name} — ${m.descriptor}`} />
              </span>
              <strong>{m.name}</strong>
              <small>{m.descriptor}</small>
            </button>
          );
        })}
      </div>
    </main>
  );
}
