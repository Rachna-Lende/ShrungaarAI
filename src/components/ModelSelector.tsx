'use client';

import { MODELS, type ModelId } from '../data/models';

interface ModelSelectorProps {
  activeModelId: ModelId;
  onSelect: (modelId: ModelId) => void;
}

export default function ModelSelector({ activeModelId, onSelect }: ModelSelectorProps) {
  return (
    <div className="model-switch" role="tablist" aria-label="Choose model">
      {MODELS.map((m) => (
        <button
          key={m.id}
          type="button"
          role="tab"
          aria-selected={m.id === activeModelId}
          className={m.id === activeModelId ? 'is-active' : ''}
          onClick={() => onSelect(m.id)}
        >
          {m.name}
        </button>
      ))}
    </div>
  );
}
