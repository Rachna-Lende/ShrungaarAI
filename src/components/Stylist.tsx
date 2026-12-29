'use client';

import Link from 'next/link';
import { useState } from 'react';
import Stage from './Stage';
import { BRIDAL_LOOKS } from '../data/bridal';
import { coloursFor, GARMENTS } from '../data/garments';
import { MODELS, type ModelId } from '../data/models';
import { composeLook } from '../lib/composeLook';
import { encodeLook } from '../lib/looks';
import { addSaved } from '../lib/savedStore';
import { renderCard, shareImage } from '../lib/shareCard';
import { OCCASIONS, suggest, type Answers, type Jewels, type Suggestion } from '../lib/stylist';

const START: Answers = { modelId: 'model-a', tradition: '', occasion: '', colour: '', jewels: '', lightFabric: false };

export default function Stylist() {
  const [answers, setAnswers] = useState<Answers>(START);
  const [looks, setLooks] = useState<Suggestion[]>([]);
  const [message, setMessage] = useState('');
  const set = (part: Partial<Answers>) => {
    setAnswers({ ...answers, ...part });
    setLooks([]);
    setMessage('');
  };
  const colours = [...new Set(GARMENTS.filter((g) => g.id !== 'white').flatMap((g) => coloursFor(answers.modelId, g)))].sort();

  async function share() {
    try {
      await shareImage(await renderCard('Help me choose', looks.map((l) => ({ label: l.title, look: composeLook(l.modelId, l.garmentId, l.worn) }))), 'shrungaar-help-me-choose.png');
      setMessage('Picture ready');
    } catch (error) {
      if ((error as Error).name !== 'AbortError') setMessage('Could not create the picture');
    }
  }

  return (
    <>
      <form className="quiz" onSubmit={(e) => { e.preventDefault(); setLooks(suggest(answers)); }}>
        <label>Style on
          <select value={answers.modelId} onChange={(e) => set({ modelId: e.target.value as ModelId, colour: '' })}>
            {MODELS.map((m) => <option key={m.id} value={m.id}>{m.name} — {m.descriptor}</option>)}
          </select>
        </label>
        <label>Wedding tradition
          <select value={answers.tradition} onChange={(e) => set({ tradition: e.target.value })}>
            <option value="">No preference</option>
            {BRIDAL_LOOKS.filter((l) => l.id !== 'fusion').map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
        </label>
        <label>Occasion
          <select value={answers.occasion} onChange={(e) => set({ occasion: e.target.value })}>
            <option value="">Not decided</option>
            {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label>Favourite colour
          <select value={answers.colour} onChange={(e) => set({ colour: e.target.value })}>
            <option value="">Surprise me</option>
            {colours.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Jewellery
          <select value={answers.jewels} onChange={(e) => set({ jewels: e.target.value as Jewels | '' })}>
            <option value="">Suit the occasion</option>
            <option value="minimal">Minimal</option>
            <option value="balanced">Balanced</option>
            <option value="full">Full bridal</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={answers.lightFabric} onChange={(e) => set({ lightFabric: e.target.checked })} />
          I prefer light cotton where possible
        </label>
        <button type="submit" className="btn">Show my three looks</button>
      </form>
      {looks.length > 0 && (
        <section aria-label="Your three looks">
          <ul className="looks">
            {looks.map((l) => (
              <li key={l.title}>
                <Stage look={composeLook(l.modelId, l.garmentId, l.worn)} alt={l.title} />
                <h2>{l.title}</h2>
                <p>{l.why}</p>
                <p className="cta">
                  <Link className="btn" href={`/studio?look=${encodeLook(l)}`}>Wear and customise</Link>
                  <button type="button" className="btn btn-quiet" onClick={() => setMessage(addSaved({ modelId: l.modelId, garmentId: l.garmentId, worn: l.worn, name: l.title }) ? `${l.title} saved` : 'This browser would not save it')}>Save</button>
                </p>
              </li>
            ))}
          </ul>
          <p><button type="button" className="btn" onClick={share}>Make a “Help me choose” picture</button></p>
        </section>
      )}
      <p role="status">{message}</p>
    </>
  );
}
