'use client';

import Link from 'next/link';
import { useEffect, useReducer, useRef, useState } from 'react';
import { MODELS } from '../data/models';
import { applyAdjusts, type Adjusts } from '../lib/adjust';
import { composeLook } from '../lib/composeLook';
import { cleanWorn, decodeLook, encodeLook, isGarment, isModel, parseSaved, type SavedLook } from '../lib/looks';
import { initialStudioState, studioReducer } from '../lib/studioState';
import AdjustPiece from './AdjustPiece';
import BridalStudio from './BridalStudio';
import JewellerySelector from './JewellerySelector';
import ModelPicker from './ModelPicker';
import ModelPreview from './ModelPreview';
import SavedLooks from './SavedLooks';
import ThemeToggle from './ThemeToggle';
import Wardrobe from './Wardrobe';

const STORE = 'shrungaar:v1';
type Tab = 'outfits' | 'bridal' | 'jewellery' | 'saved';
const TABS: readonly [Tab, string][] = [['outfits', 'Outfits'], ['bridal', 'Bridal'], ['jewellery', 'Jewellery'], ['saved', 'Saved']];

export default function StylingStudio() {
  const [state, dispatch] = useReducer(studioReducer, undefined, initialStudioState);
  const [saved, setSaved] = useState<SavedLook[]>([]);
  const [tab, setTab] = useState<Tab>('outfits');
  const [ready, setReady] = useState(false);
  const [adjusts, setAdjusts] = useState<Adjusts>({});
  const activeId = state.activeModelId;
  const loaded = useRef(false);

  // Bring back the last visit, then apply a shared link on top of it.
  useEffect(() => {
    // Development mode runs effects twice; a second load would undo the shared link.
    if (loaded.current) return;
    loaded.current = true;
    let stored: { activeModelId?: unknown; garments?: Record<string, unknown>; worn?: unknown; saved?: unknown } = {};
    try {
      stored = JSON.parse(localStorage.getItem(STORE) ?? '{}') ?? {};
    } catch {
      // Unreadable storage just means a fresh start.
    }
    const garments = Object.fromEntries(Object.entries(stored.garments ?? {}).filter(([m, g]) => isModel(m) && isGarment(g)));
    dispatch({ type: 'hydrate', activeModelId: isModel(stored.activeModelId) ? stored.activeModelId : null, garments, worn: cleanWorn(stored.worn) });
    setSaved(parseSaved(stored.saved));
    try {
      setAdjusts(JSON.parse(localStorage.getItem('shrungaar:adjust') ?? '{}') ?? {});
    } catch {
      // Start with no corrections.
    }
    const shared = decodeLook(new URLSearchParams(location.search).get('look'));
    if (shared) {
      dispatch({ type: 'applyLook', ...shared });
      history.replaceState(null, '', location.pathname);
    }
    setReady(true);
  }, []);

  useEffect(() => {
  if (!ready) return;
    try {
      localStorage.setItem(STORE, JSON.stringify({ activeModelId: activeId, garments: state.garments, worn: state.worn, saved }));
    } catch {
      // Private browsing can refuse storage; the studio still works.
    }
  }, [ready, activeId, state.garments, state.worn, saved]);

  const changeAdjusts = (next: Adjusts) => {
    setAdjusts(next);
    try {
      localStorage.setItem('shrungaar:adjust', JSON.stringify(next));
    } catch {
      // Still applies for this visit.
    }
  };

  if (!ready) return <main className="picker" aria-busy="true" />;
  if (!activeId) return <ModelPicker onSelect={(modelId) => dispatch({ type: 'selectModel', modelId })} />;

  const model = MODELS.find((m) => m.id === activeId)!;
  const garmentId = state.garments[activeId];
  const current = { modelId: activeId, garmentId, worn: state.worn };

  return (
    <div className="app">
      <header className="app-head">
        <Link href="/" className="brand">Shrungaar AI</Link>
        <span className="tagline">Every shade. Every tradition. Every kind of beautiful.</span>
        <ThemeToggle />
      </header>
      <main className="studio" data-tab={tab}>
        <nav className="tabs" aria-label="Sections">
          {TABS.map(([t, label]) => (
            <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}>{label}</button>
          ))}
        </nav>
        <aside className="panel pane-outfits">
          <div className="panel-head">
            <div>
              <h1>{model.name}</h1>
              <small>{model.descriptor}</small>
            </div>
            <button type="button" className="link-btn" onClick={() => dispatch({ type: 'changeModel' })}>Change model</button>
          </div>
          <div className="switch">
            <button type="button" aria-pressed={tab !== 'bridal'} onClick={() => setTab('outfits')}>Wardrobe</button>
            <button type="button" aria-pressed={tab === 'bridal'} onClick={() => setTab('bridal')}>Bridal studio</button>
          </div>
          {tab === 'bridal' ? (
            <BridalStudio modelId={activeId} onWear={(l) => dispatch({ type: 'applyLook', modelId: activeId, garmentId: l.garmentId, worn: l.worn })} />
          ) : (
          <Wardrobe key={activeId} modelId={activeId} selectedId={garmentId} onSelect={(id) => dispatch({ type: 'selectGarment', garmentId: id })} />
          )}
        </aside>
        <ModelPreview
          key={activeId}
          model={model}
          look={applyAdjusts(composeLook(activeId, garmentId, state.worn), activeId, adjusts)}
          shareCode={encodeLook(current)}
          canUndo={state.past.length > 0}
          canRedo={state.future.length > 0}
          onUndo={() => dispatch({ type: 'undo' })}
          onRedo={() => dispatch({ type: 'redo' })}
          onReset={() => dispatch({ type: 'resetActive' })}
          onSave={() => setSaved((all) => [...all, { ...current, id: crypto.randomUUID(), name: `${model.name} look ${all.length + 1}` }])}
        />
        <aside className="panel pane-side">
          <div className="pane-jewellery">
            <AdjustPiece modelId={activeId} worn={state.worn} adjusts={adjusts} onChange={changeAdjusts} />
            <JewellerySelector worn={state.worn} onToggle={(jewelleryId) => dispatch({ type: 'toggleJewellery', jewelleryId })} onRemoveAll={() => dispatch({ type: 'removeAllJewellery' })} />
          </div>
          <div className="pane-saved">
            <SavedLooks looks={saved} onChange={setSaved} onApply={(l) => dispatch({ type: 'applyLook', modelId: l.modelId, garmentId: l.garmentId, worn: l.worn })} />
          </div>
        </aside>
      </main>
    </div>
  );
}
