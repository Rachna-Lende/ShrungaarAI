'use client';

import { useRef, useState } from 'react';
import { ANCHORS } from '../data/anchors';
import { lookPath } from '../data/assetManifest';
import type { ModelInfo } from '../data/models';
import type { ComposedLook } from '../lib/composeLook';
import { renderLook } from '../lib/exportLook';
import Stage from './Stage';

interface Props {
  model: ModelInfo;
  look: ComposedLook;
  shareCode: string;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onSave: () => void;
}

type View = 'full' | 'face' | 'hands';
const VIEWS: readonly [View, string][] = [['full', 'Full'], ['face', 'Face'], ['hands', 'Hands']];
const SCALE: Record<View, number> = { full: 1, face: 3.2, hands: 2.4 };

export default function ModelPreview({ model, look, shareCode, canUndo, canRedo, onUndo, onRedo, onReset, onSave }: Props) {
  const [view, setView] = useState<View>('full');
  const [before, setBefore] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [message, setMessage] = useState('');
  const section = useRef<HTMLElement>(null);

  const points = ANCHORS[model.id].points;
  const focus: readonly [number, number] = view === 'face' ? [points.nose[0], points.nose[1] + 0.02] : [0.5, view === 'hands' ? points.wristLeft[1] : 0.4];
  const scale = SCALE[view] * zoom;
  // Move the point of interest to the middle of the frame without showing past the photo's edges.
  const shift = (p: number) => Math.min(0, Math.max(1 - scale, 0.5 - p * scale)) * 100;
  const style = scale === 1 ? undefined : { transform: `translate(${shift(focus[0])}%, ${shift(focus[1])}%) scale(${scale})`, transformOrigin: '0 0' };

  const shown: ComposedLook = before ? { id: 'before', source: 'photo', image: lookPath(model.id, 'white', 'none'), layers: [] } : look;

  const say = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 2500);
  };

  async function download() {
    try {
      const url = URL.createObjectURL(await renderLook(look));
      const a = document.createElement('a');
      a.href = url;
      a.download = `shrungaar-${model.name.toLowerCase()}.png`;
      a.click();
      URL.revokeObjectURL(url);
      say('Image downloaded');
    } catch {
      say('Could not create the image');
    }
  }

  async function share() {
    const url = `${location.origin}${location.pathname}?look=${shareCode}`;
    try {
      if (navigator.share) await navigator.share({ title: 'My Shrungaar AI look', url });
      else {
        await navigator.clipboard.writeText(url);
        say('Link copied');
      }
    } catch (error) {
      if ((error as Error).name !== 'AbortError') say(url);
    }
  }

  const fullScreen = () => (document.fullscreenElement ? document.exitFullscreen() : section.current?.requestFullscreen?.().catch(() => say('Full screen is not available')));

  return (
    <section ref={section} className="preview" data-model={model.id} data-source={look.source} aria-label={`${model.name} preview`}>
      <div className="viewport">
        <div className="frame">
          <Stage look={shown} alt={`${model.name} — ${model.descriptor}`} style={style} />
        </div>
        {shown.source === 'preview' && <p className="notice">Preview: jewellery layered on the photo</p>}
        {before && <p className="notice notice-right">Before: base look</p>}
        <p className="toast" role="status">{message}</p>
      </div>
      <div className="bar" role="toolbar" aria-label="Preview controls">
        <span className="segment">
          {VIEWS.map(([v, label]) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => { setView(v); setZoom(1); }}>{label}</button>
          ))}
        </span>
        <button type="button" onClick={() => setZoom((z) => Math.min(2, z + 0.35))} aria-label="Zoom in">＋</button>
        <button type="button" onClick={() => setZoom((z) => Math.max(1, z - 0.35))} disabled={zoom === 1} aria-label="Zoom out">－</button>
        <button type="button" onClick={fullScreen}>Full screen</button>
        <button type="button" aria-pressed={before} onClick={() => setBefore(!before)}>Before</button>
        <button type="button" onClick={onUndo} disabled={!canUndo}>Undo</button>
        <button type="button" onClick={onRedo} disabled={!canRedo}>Redo</button>
        <button type="button" onClick={onReset}>Reset</button>
        <button type="button" className="primary" onClick={() => { onSave(); say('Look saved'); }}>Save look</button>
        <button type="button" onClick={download}>Download</button>
        <button type="button" onClick={share}>Share</button>
      </div>
    </section>
  );
}
