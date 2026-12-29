'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Stage from './Stage';
import { coloursFor, GARMENTS } from '../data/garments';
import { composeLook } from '../lib/composeLook';
import { encodeLook, type SavedLook } from '../lib/looks';
import { daysUntil } from '../lib/planner';
import { readSaved } from '../lib/savedStore';
import { renderCard, shareImage } from '../lib/shareCard';
import { OCCASIONS } from '../lib/stylist';

const STORE = 'shrungaar:planner';

interface Plan {
  date: string;
  occasions: Record<string, string>;
}

export default function Planner() {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [saved, setSaved] = useState<SavedLook[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let stored: Partial<Plan> = {};
    try {
      stored = JSON.parse(localStorage.getItem(STORE) ?? '{}') ?? {};
    } catch {
      // Unreadable storage just means a fresh plan.
    }
    setPlan({ date: typeof stored.date === 'string' ? stored.date : '', occasions: stored.occasions ?? {} });
    setSaved(readSaved());
  }, []);

  if (!plan) return <p aria-busy="true">Loading your plan…</p>;

  const change = (next: Plan) => {
    setPlan(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {
      setMessage('This browser would not save your plan');
    }
  };
  const chosen = OCCASIONS.flatMap((o) => {
    const look = saved.find((s) => s.id === plan.occasions[o]);
    return look ? [{ occasion: o, look }] : [];
  });
  const palette = [...new Set(chosen.flatMap(({ look }) => coloursFor(look.modelId, GARMENTS.find((g) => g.id === look.garmentId)!)))];
  const days = daysUntil(plan.date, new Date());

  async function share() {
    try {
      // Four looks keep the picture readable on a phone.
      await shareImage(await renderCard('My wedding looks', chosen.slice(0, 4).map(({ occasion, look }) => ({ label: occasion, look: composeLook(look.modelId, look.garmentId, look.worn) }))), 'shrungaar-wedding-looks.png');
    } catch (error) {
      if ((error as Error).name !== 'AbortError') setMessage('Could not create the picture');
    }
  }

  return (
    <>
      <div className="quiz">
        <label>Wedding date (optional)
          <input type="date" value={plan.date} onChange={(e) => change({ ...plan, date: e.target.value })} />
        </label>
      </div>
      {days !== null && <p className="eyebrow">{days > 0 ? `${days} days to go` : days === 0 ? 'It is today. Congratulations!' : 'Congratulations on your wedding!'}</p>}
      {!saved.length && <p>You have no saved looks yet. Save some in the <Link href="/studio">studio</Link> or with the <Link href="/stylist">stylist</Link>, then give each occasion a look.</p>}
      <ul className="looks">
        {OCCASIONS.map((o) => {
          const look = saved.find((s) => s.id === plan.occasions[o]);
          return (
            <li key={o}>
              <h2>{o}</h2>
              <select aria-label={`Look for ${o}`} value={look?.id ?? ''} disabled={!saved.length} onChange={(e) => change({ ...plan, occasions: { ...plan.occasions, [o]: e.target.value } })}>
                <option value="">No look chosen</option>
                {saved.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              {look && (
                <>
                  <Stage look={composeLook(look.modelId, look.garmentId, look.worn)} alt={`${o}: ${look.name}`} />
                  <Link href={`/studio?look=${encodeLook(look)}`}>Change this look</Link>
                </>
              )}
            </li>
          );
        })}
      </ul>
      {palette.length > 0 && <><h2>Your colour palette</h2><ul className="pieces">{palette.map((c) => <li key={c}>{c}</li>)}</ul></>}
      {chosen.length > 0 && <p><button type="button" className="btn" onClick={share}>Make a picture of my looks{chosen.length > 4 ? ' (first four)' : ''}</button></p>}
      <p role="status">{message}</p>
      <p className="fine">Your plan stays on this device.</p>
    </>
  );
}
