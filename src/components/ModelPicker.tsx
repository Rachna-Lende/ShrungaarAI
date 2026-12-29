'use client';

import Link from 'next/link';
import { useState } from 'react';
import { modelsWithBase } from '../data/assetManifest';
import type { ModelId } from '../data/models';
import ThemeToggle from './ThemeToggle';

// Read from each model's description, so the filters cannot drift from the cards.
const FILTERS: readonly [string, readonly [string, RegExp][]][] = [
  ['Skin tone', [['Fair or golden', /^(Fair|Golden)/], ['Wheatish or medium', /^(Wheatish|Medium|Dusky)/], ['Deep', /^Deep/]]],
  ['Height', [['Up to 5′2″', /5′[012]″/], ['5′3″ to 5′5″', /5′[345]″/], ['5′6″ and above', /5′([6-9]|1[01])″/]]],
  ['Build', [['Petite or slender', /Petite|Slender/], ['Curvy or plus-size', /Curvy|Plus-size/], ['Tall', /Tall/]]],
];

export default function ModelPicker({ onSelect }: { onSelect: (modelId: ModelId) => void }) {
  const [picked, setPicked] = useState<readonly number[]>([-1, -1, -1]);
  const shown = modelsWithBase().filter((m) => picked.every((p, i) => p < 0 || FILTERS[i][1][p][1].test(m.descriptor)));

  return (
    <main className="picker">
      <header className="studio-head">
        <h1><Link href="/">Shrungaar AI</Link></h1>
        <p className="tagline">Every shade. Every tradition. Every kind of beautiful.</p>
        <p>Choose your model to begin styling</p>
        <ThemeToggle />
      </header>
      <div className="picker-filters">
        {FILTERS.map(([label, options], i) => (
          <label key={label}>
            {label}
            <select value={picked[i]} onChange={(e) => setPicked(picked.map((p, j) => (j === i ? Number(e.target.value) : p)))}>
              <option value={-1}>Any</option>
              {options.map(([name], n) => <option key={name} value={n}>{name}</option>)}
            </select>
          </label>
        ))}
      </div>
      {!shown.length && <p className="empty" role="status">No model matches all three. Try “Any” for one of them.</p>}
      <div className="picker-grid">
        {shown.map((m) => {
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
