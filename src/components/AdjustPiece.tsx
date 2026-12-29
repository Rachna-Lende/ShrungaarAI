'use client';

import { useState } from 'react';
import { jewelleryById, type JewelleryId } from '../data/jewellery';
import { NO_ADJUST, nudge, type Adjust, type Adjusts } from '../lib/adjust';

interface Props {
  modelId: string;
  worn: readonly JewelleryId[];
  adjusts: Adjusts;
  onChange: (adjusts: Adjusts) => void;
}

const MOVES: readonly [string, string, Partial<Adjust>][] = [
  ['↑', 'Move up', { dy: -0.4 }], ['↓', 'Move down', { dy: 0.4 }], ['←', 'Move left', { dx: -0.4 }], ['→', 'Move right', { dx: 0.4 }],
  ['Bigger', 'Make bigger', { scale: 1.06 }], ['Smaller', 'Make smaller', { scale: 1 / 1.06 }],
];

/** Buttons rather than dragging, so it works by keyboard, touch and screen reader. */
export default function AdjustPiece({ modelId, worn, adjusts, onChange }: Props) {
  const [picked, setPicked] = useState<JewelleryId | ''>('');
  const id = picked && worn.includes(picked) ? picked : worn[0];
  if (!id) return null;
  const key = `${modelId}:${id}`;

  return (
    <details className="category adjust">
      <summary>Adjust position and size</summary>
      <select aria-label="Piece to adjust" value={id} onChange={(e) => setPicked(e.target.value as JewelleryId)}>
        {worn.map((w) => <option key={w} value={w}>{jewelleryById(w)!.name}</option>)}
      </select>
      <div className="adjust-buttons">
        {MOVES.map(([text, label, by]) => (
          <button key={label} type="button" aria-label={label} onClick={() => onChange({ ...adjusts, [key]: nudge(adjusts[key] ?? NO_ADJUST, by) })}>{text}</button>
        ))}
        <button type="button" disabled={!adjusts[key]} onClick={() => onChange(Object.fromEntries(Object.entries(adjusts).filter(([k]) => k !== key)))}>Reset piece</button>
      </div>
    </details>
  );
}
