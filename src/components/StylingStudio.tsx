'use client';

import { useEffect, useReducer } from 'react';
import { LOOK_ASSETS } from '../data/assetManifest';
import { MODELS } from '../data/models';
import { composeLook } from '../lib/composeLook';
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
    for (const asset of LOOK_ASSETS.filter((a) => a.modelId === activeId && a.jewelleryId === 'none')) new Image().src = asset.path;
  }, [activeId]);

  if (!activeId) return <ModelPicker onSelect={(modelId) => dispatch({ type: 'selectModel', modelId })} />;

  const model = MODELS.find((m) => m.id === activeId)!;
  const garmentId = state.garments[activeId];

  return (
    <main className="studio">
      <ModelPreview model={model} look={composeLook(activeId, garmentId, state.worn)} />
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
          selectedId={garmentId}
          onSelect={(id) => dispatch({ type: 'selectGarment', garmentId: id })}
        />
        <JewellerySelector
          worn={state.worn}
          canUndo={state.past.length > 0}
          canRedo={state.future.length > 0}
          onToggle={(jewelleryId) => dispatch({ type: 'toggleJewellery', jewelleryId })}
          onRemoveAll={() => dispatch({ type: 'removeAllJewellery' })}
          onUndo={() => dispatch({ type: 'undo' })}
          onRedo={() => dispatch({ type: 'redo' })}
        />
        <button type="button" className="link-btn reset" onClick={() => dispatch({ type: 'resetActive' })}>Reset look</button>
      </aside>
    </main>
  );
}
