'use client';

import { useState } from 'react';
import { GARMENTS, type GarmentId } from '../../data/garments';
import { CATEGORIES, JEWELLERY, type JewelleryId } from '../../data/jewellery';
import { MODELS, type ModelId } from '../../data/models';
import { planJobs } from '../../lib/generation';
import { toggle } from '../../lib/studioState';

interface Status {
  hasKey: boolean;
  writable: boolean;
  usdPerImage: number;
  pending: string[];
}

const flip = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export default function AdminPage() {
  const [token, setToken] = useState('');
  const [status, setStatus] = useState<Status | null>(null);
  const [models, setModels] = useState<ModelId[]>([]);
  const [garments, setGarments] = useState<GarmentId[]>([]);
  const [worn, setWorn] = useState<JewelleryId[]>([]);
  const [images, setImages] = useState<Record<string, string>>({});
  const [log, setLog] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const jobs = planJobs(models, garments, worn);

  async function call(payload: object) {
    const res = await fetch('/api/admin/generate', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-admin-token': token },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? `Request failed (${res.status})`);
    return res;
  }
  const note = (line: string) => setLog((l) => [line, ...l]);

  async function refresh() {
    const next: Status = await (await call({ action: 'status' })).json();
    setStatus(next);
    const entries = await Promise.all(
      next.pending.map(async (id) => [id, URL.createObjectURL(await (await call({ action: 'preview', id })).blob())] as const),
    );
    setImages(Object.fromEntries(entries));
  }

  async function guard(task: () => Promise<void>) {
    setBusy(true);
    try {
      await task();
    } catch (e) {
      note(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  }

  async function run() {
    const missing = [];
    for (const job of jobs) {
      const { exists } = await (await call({ action: 'check', job })).json();
      if (!exists) missing.push(job);
    }
    if (!missing.length) return note('Every selected combination already exists.');
    const cost = (missing.length * status!.usdPerImage).toFixed(2);
    if (!window.confirm(`Generate ${missing.length} image(s)? Estimated cost about $${cost} on your OpenAI account.`)) return;
    let done = 0;
    for (const job of missing) {
      note(`Generating ${done + 1} of ${missing.length}: ${job.id}`);
      try {
        await call({ action: 'generate', job });
        done++;
      } catch (e) {
        note(`${job.id}: ${e instanceof Error ? e.message : 'failed'}`);
        break;
      }
    }
    note(`Finished: ${done} of ${missing.length} generated.`);
    await refresh();
  }

  return (
    <main className="admin">
      <h1>Image generation</h1>
      <form onSubmit={(e) => { e.preventDefault(); guard(refresh); }}>
        <label>Admin password <input type="password" value={token} onChange={(e) => setToken(e.target.value)} /></label>
        <button type="submit" className="link-btn" disabled={busy || !token}>Open</button>
      </form>

      {status && (
        <>
          {!status.hasKey && <p role="alert">No OPENAI_API_KEY is set, so nothing can be generated or charged yet.</p>}
          {!status.writable && <p role="alert">This server cannot save images. Run the app on your computer to generate.</p>}

          <fieldset>
            <legend>Models</legend>
            {MODELS.map((m) => (
              <label key={m.id}><input type="checkbox" checked={models.includes(m.id)} onChange={() => setModels(flip(models, m.id))} /> {m.name}</label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Outfits</legend>
            {GARMENTS.map((g) => (
              <label key={g.id}><input type="checkbox" checked={garments.includes(g.id)} onChange={() => setGarments(flip(garments, g.id))} /> {g.name}</label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Jewellery worn together</legend>
            {CATEGORIES.flatMap((c) => JEWELLERY.filter((j) => j.category === c.id)).map((j) => (
              <label key={j.id}><input type="checkbox" checked={worn.includes(j.id)} onChange={() => setWorn([...toggle(worn, j.id)])} /> {j.name}{j.note.includes('wrist') ? ` (${j.note})` : ''}</label>
            ))}
          </fieldset>

          <p>{jobs.length} combination(s) selected. Upper estimate ${(jobs.length * status.usdPerImage).toFixed(2)}; existing images are skipped.</p>
          <button type="button" className="link-btn" disabled={busy || !jobs.length || !status.hasKey || !status.writable} onClick={() => guard(run)}>
            {busy ? 'Working…' : 'Generate missing images'}
          </button>

          <h2>Waiting for review ({status.pending.length})</h2>
          <div className="review">
            {status.pending.map((id) => (
              <figure key={id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {images[id] && <img src={images[id]} alt={id} />}
                <figcaption>{id}</figcaption>
                <button type="button" className="link-btn" disabled={busy} onClick={() => guard(async () => { await call({ action: 'approve', id }); note(`Approved ${id}. Run "node scripts/build-manifest.mjs" and commit.`); await refresh(); })}>Approve</button>
                <button type="button" className="link-btn" disabled={busy} onClick={() => guard(async () => { await call({ action: 'discard', id }); note(`Discarded ${id}. Generate again to replace it.`); await refresh(); })}>Discard</button>
              </figure>
            ))}
          </div>
        </>
      )}

      <ul aria-live="polite">{log.map((l, i) => <li key={log.length - i}>{l}</li>)}</ul>
    </main>
  );
}
