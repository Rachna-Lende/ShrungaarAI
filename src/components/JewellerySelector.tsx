'use client';

import { CATEGORIES, JEWELLERY, jewelleryById, type JewelleryId } from '../data/jewellery';

interface Props {
  worn: readonly JewelleryId[];
  canUndo: boolean;
  canRedo: boolean;
  onToggle: (id: JewelleryId) => void;
  onRemoveAll: () => void;
  onUndo: () => void;
  onRedo: () => void;
}

export default function JewellerySelector({ worn, canUndo, canRedo, onToggle, onRemoveAll, onUndo, onRedo }: Props) {
  return (
    <section aria-label="Jewellery">
      <div className="toolbar">
        <button type="button" className="link-btn" onClick={onUndo} disabled={!canUndo}>Undo</button>
        <button type="button" className="link-btn" onClick={onRedo} disabled={!canRedo}>Redo</button>
        <button type="button" className="link-btn" onClick={onRemoveAll} disabled={!worn.length}>Remove all jewellery</button>
      </div>

      <h2>Currently wearing</h2>
      {worn.length ? (
        <ul className="wearing">
          {worn.map((id) => {
            const j = jewelleryById(id)!;
            return (
              <li key={id}>
                <button type="button" onClick={() => onToggle(id)} aria-label={`Remove ${j.name}${j.note.includes('wrist') ? `, ${j.note}` : ''}`}>
                  {j.name}{j.note.includes('wrist') ? ` (${j.note.split(' ')[0]})` : ''} <span aria-hidden="true">×</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="empty">No jewellery yet.</p>
      )}

      <h2>Jewellery</h2>
      {CATEGORIES.map((c, index) => {
        const items = JEWELLERY.filter((j) => j.category === c.id);
        const count = items.filter((j) => worn.includes(j.id)).length;
        return (
          <details key={c.id} className="category" open={index < 2}>
            <summary>
              {c.name}
              {count > 0 && <span className="count">{count}</span>}
            </summary>
            <div className="chip-grid">
              {items.map((j) => {
                const on = worn.includes(j.id);
                return (
                  <button key={j.id} type="button" data-jewellery={j.id} aria-pressed={on} className={`chip jewel-chip${on ? ' is-worn' : ''}`} onClick={() => onToggle(j.id)}>
                    <span className="thumb thumb-jewel">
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
