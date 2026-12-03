'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function MyModelPage() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  async function generate() {
    if (!prompt.trim()) return;
    setLoading(true); setError(''); setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt + ' — describe this complete Indian bridal look in vivid detail for a visualization', type: 'text' }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setResult(typeof json.data === 'string' ? json.data : JSON.stringify(json.data, null, 2));
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed');
    } finally { setLoading(false); }
  }

  return (
    <div style={{ backgroundColor: 'var(--ivory)', minHeight: '100vh' }}>
      <nav style={{ borderBottom: '1px solid rgba(184,145,74,0.2)' }} className="px-6 py-4 flex items-center justify-between">
        <Link href="/" className="editorial-serif text-xl" style={{ color: 'var(--burgundy)' }}>BRIDALVERSE</Link>
        <span className="font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--warm-gray)' }}>My Bridal Model</span>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p className="font-sans-ui text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--gold)' }}>Personalized AI</p>
          <h1 className="editorial-serif text-4xl md:text-5xl mb-4" style={{ color: 'var(--espresso)' }}>
            Your Bridal <em style={{ color: 'var(--burgundy)' }}>AI Model</em>
          </h1>
          <p className="font-sans-ui text-sm leading-relaxed" style={{ color: 'var(--warm-gray)', maxWidth: '30rem', margin: '0 auto' }}>
            Photo upload and AI visualization is coming soon. For now, describe your vision and get a detailed AI-generated bridal look description.
          </p>
        </div>

        {/* Coming soon banner */}
        <div className="p-4 mb-8 text-center font-sans-ui text-xs" style={{ backgroundColor: 'rgba(184,145,74,0.1)', border: '1px solid rgba(184,145,74,0.3)', color: 'var(--gold)' }}>
          Photo upload & AI visualization — coming soon · Currently showing: AI look descriptions powered by Gemini
        </div>

        {/* Text prompt */}
        <div className="p-8" style={{ backgroundColor: 'var(--cream)', border: '1px solid rgba(184,145,74,0.2)' }}>
          <label className="font-sans-ui text-xs tracking-widest uppercase block mb-3" style={{ color: 'var(--warm-gray)' }}>
            Describe your bridal vision
          </label>
          <textarea value={prompt} onChange={e => setPrompt(e.target.value)}
            placeholder="e.g. A Punjabi bride in a deep maroon Banarasi lehenga with kundan jewellery, traditional chooda and kalire, full bridal makeup with smokey eyes…"
            rows={4} className="w-full font-sans-ui text-sm p-4 outline-none resize-none"
            style={{ backgroundColor: 'white', border: '1px solid rgba(184,145,74,0.2)', color: 'var(--espresso)' }} />
          {error && <p className="font-sans-ui text-xs mt-2" style={{ color: '#C0392B' }}>{error}</p>}
          <button onClick={generate} disabled={loading || !prompt.trim()}
            className="btn-primary font-sans-ui w-full text-center mt-4"
            style={{ opacity: loading || !prompt.trim() ? 0.6 : 1 }}>
            {loading ? 'Generating…' : 'Generate Bridal Look Description'}
          </button>
        </div>

        {result && (
          <div className="mt-8 p-8 fade-up" style={{ backgroundColor: 'var(--espresso)', border: '1px solid rgba(184,145,74,0.3)' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1" style={{ backgroundColor: 'rgba(184,145,74,0.3)' }} />
              <span className="font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--gold)' }}>AI Styling Vision</span>
              <div className="h-px flex-1" style={{ backgroundColor: 'rgba(184,145,74,0.3)' }} />
            </div>
            <p className="font-sans-ui text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'rgba(250,247,242,0.8)' }}>{result}</p>
            <p className="font-sans-ui text-xs mt-6" style={{ color: 'rgba(250,247,242,0.3)' }}>
              Powered by Google Gemini · AI-generated description for styling inspiration only
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
