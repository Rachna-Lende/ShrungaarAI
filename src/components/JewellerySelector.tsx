'use client';

import { useState } from 'react';
import { CATEGORIES, JEWELLERY, jewelleryById, type JewelleryId } from '../data/jewellery';
import { matches } from '../lib/search';

interface Props {
  worn: readonly JewelleryId[];
  onToggle: (id: JewelleryId) => void;
  onRemoveAll: () => void;
}

export default function JewellerySelector({ worn, onToggle, onRemoveAll }: Props) {
  const [query, setQuery] = useState('');

  return (
    <section aria-label="Jewellery">
      <h2>Currently wearing</h2>
      {worn.length ? (
        <>
          <ul className="wearing">
            {worn.map((id) => {
              const j = jewelleryById(id)!;
              const side = j.category.startsWith('bangles') ? ` (${j.note.split(' ')[0].toLowerCase()})` : '';
              return (
                <li key={id}>
                  <button type="button" onClick={() => onToggle(id)} aria-label={`Remove ${j.name}${side}`}>
                    {j.name}{side} <span aria-hidden="true">×</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <button type="button" className="text-btn" onClick={onRemoveAll}>Remove all jewellery</button>
        </>
      ) : (
        <p className="empty">No jewellery yet.</p>
      )}

      <h2>Jewellery</h2>
      <input type="search" className="search" placeholder="Search: nath, temple, pearl…" aria-label="Search jewellery" value={query} onChange={(e) => setQuery(e.target.value)} />
      {CATEGORIES.map((c, index) => {
        const items = JEWELLERY.filter((j) => j.category === c.id && matches(query, j.name, j.note, c.name));
        if (!items.length) return null;
        const count = items.filter((j) => worn.includes(j.id)).length;
        return (
          <details key={`${c.id}-${query !== ''}`} className="category" open={query !== '' || index < 3}>
            <summary>
              {c.name}
              {count > 0 && <span className="count">{count}</span>}
            </summary>
            <div className="chip-grid">
              {items.map((j) => {
                const on = worn.includes(j.id);
                return (
                  <button key={j.id} type="button" data-jewellery={j.id} aria-pressed={on} className={`card${on ? ' is-on' : ''}`} onClick={() => onToggle(j.id)}>
                    <span className="card-art">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={j.art} alt="" loading="lazy" />
                    </span>
                    <strong>{j.name}</strong>
                    {on && <span className="tick" aria-hidden="true">✓</span>}
                  </button>
                );
              })}
            </div>
          </details>
        );
      })}
    </section>
  );
}
