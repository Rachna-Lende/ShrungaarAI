'use client';

import { useEffect, useReducer } from 'react';
import { LOOK_ASSETS } from '../data/assetManifest';
import { MODELS } from '../data/models';
import { initialStudioState, studioReducer } from '../lib/studioState';
import GarmentSelector from './GarmentSelector';
import JewellerySelector from './JewellerySelector';
import ModelPreview from './ModelPreview';
import ModelSelector from './ModelSelector';

export default function StylingStudio() {
  const [state, dispatch] = useReducer(studioReducer, undefined, initialStudioState);
  const active = state.styles[state.activeModelId];

  useEffect(() => {
    for (const asset of LOOK_ASSETS.filter((a) => a.verified)) new Image().src = asset.path;
  }, []);

  return (
    <main className="studio">
      <header className="studio-head">
        <h1>Shrungaar AI</h1>
      </header>

      <ModelSelector activeModelId={state.activeModelId} onSelect={(modelId) => dispatch({ type: 'selectModel', modelId })} />

      <div className="models" data-active={state.activeModelId}>
        {MODELS.map((model) => (
          <ModelPreview
            key={model.id}
            model={model}
            style={state.styles[model.id]}
            isActive={model.id === state.activeModelId}
            onSelect={() => dispatch({ type: 'selectModel', modelId: model.id })}
          />
        ))}
      </div>

      <div className="controls">
        <GarmentSelector
          modelId={state.activeModelId}
          selectedId={active.garmentId}
          onSelect={(garmentId) => dispatch({ type: 'selectGarment', garmentId })}
        />
        <JewellerySelector
          selectedId={active.jewelleryId}
          onSelect={(jewelleryId) => dispatch({ type: 'selectJewellery', jewelleryId })}
        />
        <div className="reset-row">
          <button type="button" onClick={() => dispatch({ type: 'resetActive' })}>Reset selected model</button>
          <button type="button" onClick={() => dispatch({ type: 'resetAll' })}>Reset both models</button>
        </div>
      </div>
    </main>
  );
}
