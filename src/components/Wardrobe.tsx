'use client';

import { useState } from 'react';
import { garmentsFor } from '../data/assetManifest';
import { coloursFor, type GarmentId } from '../data/garments';
import type { ModelId } from '../data/models';
import { matches } from '../lib/search';

interface Props {
  modelId: ModelId;
  selectedId: GarmentId;
  onSelect: (garmentId: GarmentId) => void;
}

const unique = (values: string[]) => [...new Set(values)].sort();

export default function Wardrobe({ modelId, selectedId, onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ type: '', colour: '', region: '', fabric: '' });
  const all = garmentsFor(modelId).map((g) => ({ ...g, colours: coloursFor(modelId, g) }));
  const options = {
    type: unique(all.map((g) => g.type)),
    colour: unique(all.flatMap((g) => g.colours)),
    region: unique(all.map((g) => g.region)),
    fabric: unique(all.map((g) => g.fabric)),
  };
  const shown = all.filter(
    (g) =>
      matches(query, g.name, g.note, g.type, g.region, g.fabric, g.colours, g.keywords) &&
      (!filters.type || g.type === filters.type) &&
      (!filters.colour || g.colours.includes(filters.colour)) &&
      (!filters.region || g.region === filters.region) &&
      (!filters.fabric || g.fabric === filters.fabric),
  );
  const filtered = query !== '' || Object.values(filters).some(Boolean);
  const clear = () => {
    setQuery('');
    setFilters({ type: '', colour: '', region: '', fabric: '' });
  };

  return (
    <section aria-label="Wardrobe">
      <h2>Wardrobe</h2>
      <input type="search" className="search" placeholder="Search: green silk, nauvari, lal…" aria-label="Search outfits" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="filters">
        {(Object.keys(options) as (keyof typeof options)[]).map((key) => (
          <select key={key} aria-label={`Filter by ${key}`} value={filters[key]} onChange={(e) => setFilters({ ...filters, [key]: e.target.value })}>
            <option value="">All {key === 'colour' ? 'colours' : `${key}s`}</option>
            {options[key].map((v) => <option key={v}>{v}</option>)}
          </select>
        ))}
      </div>
      <p className="result-count" aria-live="polite">
        {shown.length} of {all.length} outfits
        {filtered && <button type="button" className="text-btn" onClick={clear}>Clear</button>}
      </p>
      <div className="garment-grid">
        {shown.map((g) => (
          <button key={g.id} type="button" data-garment={g.id} aria-pressed={g.id === selectedId} className={`card${g.id === selectedId ? ' is-on' : ''}`} onClick={() => onSelect(g.id)}>
            <span className="card-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/assets/thumbs/${modelId}-${g.id}.webp`} alt="" width={240} height={360} loading="lazy" />
            </span>
            <strong>{g.name}</strong>
            <small>{g.colours.join(' & ')} · {g.fabric}</small>
            {g.id === selectedId && <span className="tick" aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
      {!shown.length && <p className="empty">No outfit matches. Try fewer words or clear the filters.</p>}
    </section>
  );
}
