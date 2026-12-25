'use client';

import { modelsWithBase } from '../data/assetManifest';
import type { ModelId } from '../data/models';
import ThemeToggle from './ThemeToggle';

export default function ModelPicker({ onSelect }: { onSelect: (modelId: ModelId) => void }) {
  return (
    <main className="picker">
      <header className="studio-head">
        <h1>Shrungaar AI</h1>
        <p className="tagline">Every shade. Every tradition. Every kind of beautiful.</p>
        <p>Choose your model to begin styling</p>
        <ThemeToggle />
      </header>
      <div className="picker-grid">
        {modelsWithBase().map((m) => {
          const src = `/assets/thumbs/${m.id}-white.webp`;
          return (
            <button key={m.id} type="button" className="picker-card" data-model={m.id} onClick={() => onSelect(m.id)}>
              <span className="picker-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${m.name} — ${m.descriptor}`} />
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
