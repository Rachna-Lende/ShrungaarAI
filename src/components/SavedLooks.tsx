'use client';

import { useEffect, useRef, useState } from 'react';
import { GARMENTS } from '../data/garments';
import { MODELS } from '../data/models';
import { composeLook } from '../lib/composeLook';
import type { SavedLook } from '../lib/looks';
import Stage from './Stage';

interface Props {
  looks: readonly SavedLook[];
  onApply: (look: SavedLook) => void;
  onChange: (looks: SavedLook[]) => void;
}

export default function SavedLooks({ looks, onApply, onChange }: Props) {
  const [picked, setPicked] = useState<readonly string[]>([]);
  const [comparing, setComparing] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const chosen = looks.filter((l) => picked.includes(l.id));

  useEffect(() => {
    if (comparing) dialog.current?.showModal();
  }, [comparing]);

  return (
    <section aria-label="Saved looks">
      <h2>Saved looks</h2>
      {!looks.length && <p className="empty">Use “Save look” to keep an outfit here. It stays on this device.</p>}
      <ul className="saved">
        {looks.map((l) => (
          <li key={l.id}>
            <input type="checkbox" aria-label={`Compare ${l.name}`} checked={picked.includes(l.id)} disabled={!picked.includes(l.id) && chosen.length >= 3}
              onChange={(e) => setPicked(e.target.checked ? [...picked, l.id] : picked.filter((p) => p !== l.id))} />
            <input className="saved-name" aria-label="Look name" value={l.name} maxLength={60}
              onChange={(e) => onChange(looks.map((o) => (o.id === l.id ? { ...o, name: e.target.value } : o)))} />
            <span className="saved-actions">
              <button type="button" className="text-btn" onClick={() => onApply(l)}>Wear</button>
              <button type="button" className="text-btn" onClick={() => onChange([...looks, { ...l, id: crypto.randomUUID(), name: `${l.name} copy`.slice(0, 60) }])}>Duplicate</button>
              <button type="button" className="text-btn" onClick={() => onChange(looks.filter((o) => o.id !== l.id))}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
      {looks.length > 1 && (
        <button type="button" className="link-btn" disabled={chosen.length < 2} onClick={() => setComparing(true)}>Compare side by side ({chosen.length})</button>
      )}
      {comparing && (
        <dialog ref={dialog} className="compare" onClose={() => setComparing(false)}>
          <button type="button" className="link-btn" onClick={() => dialog.current?.close()}>Close</button>
          <div className="compare-grid">
            {chosen.map((l) => (
              <figure key={l.id}>
                <Stage look={composeLook(l.modelId, l.garmentId, l.worn)} alt={l.name} />
                <figcaption>
                  <strong>{l.name}</strong>
                  <small>{MODELS.find((m) => m.id === l.modelId)!.name} · {GARMENTS.find((g) => g.id === l.garmentId)!.name}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        </dialog>
      )}
    </section>
  );
}
