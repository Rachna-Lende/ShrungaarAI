'use client';

import { useEffect, useReducer } from 'react';
import { LOOK_ASSETS } from '../data/assetManifest';
import { MODELS } from '../data/models';
import { initialStudioState, studioReducer } from '../lib/studioState';
import GarmentSelector from './GarmentSelector';
import JewellerySelector from './JewellerySelector';
import ModelPicker from './ModelPicker';
import ModelPreview from './ModelPreview';

export default function StylingStudio() {
  const [state, dispatch] = useReducer(studioReducer, undefined, initialStudioState);
  const activeId = state.activeModelId;

  useEffect(() => {
    if (!activeId) return;
    for (const asset of LOOK_ASSETS.filter((a) => a.verified && a.modelId === activeId)) new Image().src = asset.path;
  }, [activeId]);

  if (!activeId) return <ModelPicker onSelect={(modelId) => dispatch({ type: 'selectModel', modelId })} />;

  const model = MODELS.find((m) => m.id === activeId)!;
  const active = state.styles[activeId];

  return (
    <main className="studio">
      <ModelPreview model={model} style={active} />
      <aside className="panel">
        <div className="panel-head">
          <div>
            <h1>{model.name}</h1>
            <small>{model.descriptor}</small>
          </div>
          <button type="button" className="link-btn" onClick={() => dispatch({ type: 'changeModel' })}>Change model</button>
        </div>
        <GarmentSelector
          modelId={activeId}
          selectedId={active.garmentId}
          onSelect={(garmentId) => dispatch({ type: 'selectGarment', garmentId })}
        />
        <JewellerySelector
          modelId={activeId}
          garmentId={active.garmentId}
          selectedId={active.jewelleryId}
          onSelect={(jewelleryId) => dispatch({ type: 'selectJewellery', jewelleryId })}
        />
        <button type="button" className="link-btn reset" onClick={() => dispatch({ type: 'resetActive' })}>Reset look</button>
      </aside>
    </main>
  );
}
