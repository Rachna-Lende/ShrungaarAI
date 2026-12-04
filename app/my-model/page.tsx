'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const OUTFIT_PRESETS = [
  { id: 'lehenga-red', label: 'Red Lehenga', prompt: 'Dress the character in a rich red silk bridal lehenga with heavy gold zari embroidery, ornate dupatta draped over the head, full bridal look.' },
  { id: 'saree-kanjeevaram', label: 'Kanjeevaram Saree', prompt: 'Dress the character in a classic Kanjeevaram silk saree in deep maroon with gold border, neatly draped South Indian style.' },
  { id: 'lehenga-pink', label: 'Pink Lehenga', prompt: 'Dress the character in a soft blush pink lehenga choli with delicate silver threadwork, light dupatta, modern bridal style.' },
  { id: 'sharara-green', label: 'Mint Sharara', prompt: 'Dress the character in a mint green sharara set with intricate chikankari embroidery, elegant and contemporary.' },
  { id: 'anarkali-blue', label: 'Royal Anarkali', prompt: 'Dress the character in a floor-length royal blue Anarkali gown with gold embroidery and flared skirt, regal festive look.' },
  { id: 'lehenga-ivory', label: 'Ivory Lehenga', prompt: 'Dress the character in an ivory white bridal lehenga with ivory-on-ivory threadwork, pearls and subtle gold accents, modern minimalist bridal.' },
];

export default function MyModelPage() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

  async function generate(customPrompt?: string) {
    const finalPrompt = customPrompt || prompt;
    if (!finalPrompt.trim()) return;
    setLoading(true); setError(''); setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: finalPrompt + ' — describe this Indian bridal look in vivid, evocative detail: the outfit, fabric, embroidery, colours, styling and overall mood.',
          type: 'text',
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setResult(typeof json.data === 'string' ? json.data : JSON.stringify(json.data, null, 2));
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed');
    } finally { setLoading(false); }
  }

  function pickPreset(preset: typeof OUTFIT_PRESETS[0]) {
    setSelectedPreset(preset.id);
    setPrompt(preset.prompt);
    generate(preset.prompt);
  }

  return (
    <div style={{ backgroundColor: 'var(--ivory)', minHeight: '100vh' }}>
      <nav style={{ borderBottom: '1px solid rgba(184,145,74,0.2)' }} className="px-6 py-4 flex items-center justify-between">
        <Link href="/" className="editorial-serif text-xl" style={{ color: 'var(--burgundy)' }}>SHRUNGAAR</Link>
        <span className="font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--warm-gray)' }}>My Bridal Model</span>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <p className="font-sans-ui text-xs tracking-widest uppercase mb-3" style={{ color: 'var(--gold)' }}>AI Styling Studio</p>
          <h1 className="editorial-serif text-4xl md:text-5xl mb-3" style={{ color: 'var(--espresso)' }}>
            Your Bridal <em style={{ color: 'var(--burgundy)' }}>AI Model</em>
          </h1>
          <p className="font-sans-ui text-sm" style={{ color: 'var(--warm-gray)' }}>
            Try on bridal looks on your Indian fashion model
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Character display */}
          <div className="flex-shrink-0 mx-auto md:mx-0" style={{ width: '260px' }}>
            <div className="relative" style={{
              backgroundColor: 'var(--champagne)',
              border: '1px solid rgba(184,145,74,0.25)',
              padding: '0',
              overflow: 'hidden',
              minHeight: '480px',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}>
              <Image
                src="/character-base.png"
                alt="Indian bridal fashion model"
                width={260}
                height={480}
                style={{ objectFit: 'contain', objectPosition: 'bottom', display: 'block', maxHeight: '480px' }}
                priority
              />
              {loading && (
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundColor: 'rgba(250,247,242,0.75)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexDirection: 'column', gap: '12px',
                }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    border: '2px solid rgba(184,145,74,0.3)',
                    borderTopColor: 'var(--gold)',
                    animation: 'spin 0.8s linear infinite',
                  }} />
                  <span className="font-sans-ui text-xs" style={{ color: 'var(--gold)' }}>Styling…</span>
                </div>
              )}
            </div>
            <p className="font-sans-ui text-xs text-center mt-2" style={{ color: 'var(--warm-gray)' }}>
              AI-generated illustration · for styling inspiration
            </p>
          </div>

          {/* Controls panel */}
          <div className="flex-1 min-w-0">
            {/* Quick presets */}
            <div className="mb-6">
              <p className="font-sans-ui text-xs tracking-widest uppercase mb-3" style={{ color: 'var(--warm-gray)' }}>Quick try-on</p>
              <div className="grid grid-cols-2 gap-2">
                {OUTFIT_PRESETS.map(preset => (
                  <button
                    key={preset.id}
                    onClick={() => pickPreset(preset)}
                    disabled={loading}
                    className="font-sans-ui text-xs text-left px-3 py-2.5"
                    style={{
                      border: `1px solid ${selectedPreset === preset.id ? 'var(--burgundy)' : 'rgba(184,145,74,0.3)'}`,
                      backgroundColor: selectedPreset === preset.id ? 'rgba(107,26,42,0.06)' : 'white',
                      color: selectedPreset === preset.id ? 'var(--burgundy)' : 'var(--espresso)',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      opacity: loading ? 0.6 : 1,
                      transition: 'all 0.15s',
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1" style={{ backgroundColor: 'rgba(184,145,74,0.2)' }} />
              <span className="font-sans-ui text-xs" style={{ color: 'var(--warm-gray)' }}>or describe your own</span>
              <div className="h-px flex-1" style={{ backgroundColor: 'rgba(184,145,74,0.2)' }} />
            </div>

            {/* Custom prompt */}
            <div>
              <textarea
                value={prompt}
                onChange={e => { setPrompt(e.target.value); setSelectedPreset(null); }}
                placeholder="e.g. A Rajasthani bride in a deep maroon Banarasi lehenga with kundan jewellery and intricate mirror work…"
                rows={4}
                className="w-full font-sans-ui text-sm p-4 outline-none resize-none"
                style={{
                  backgroundColor: 'white',
                  border: '1px solid rgba(184,145,74,0.25)',
                  color: 'var(--espresso)',
                }}
              />
              {error && <p className="font-sans-ui text-xs mt-1" style={{ color: '#C0392B' }}>{error}</p>}
              <button
                onClick={() => generate()}
                disabled={loading || !prompt.trim()}
                className="btn-primary font-sans-ui w-full text-center mt-3"
                style={{ opacity: loading || !prompt.trim() ? 0.5 : 1 }}
              >
                {loading ? 'Generating styling description…' : 'Generate Look'}
              </button>
            </div>

            {/* Result */}
            {result && (
              <div className="mt-6 p-6 fade-up" style={{ backgroundColor: 'var(--espresso)', border: '1px solid rgba(184,145,74,0.3)' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-px flex-1" style={{ backgroundColor: 'rgba(184,145,74,0.3)' }} />
                  <span className="font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--gold)' }}>Styling Vision</span>
                  <div className="h-px flex-1" style={{ backgroundColor: 'rgba(184,145,74,0.3)' }} />
                </div>
                <p className="font-sans-ui text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'rgba(250,247,242,0.85)' }}>{result}</p>
                <p className="font-sans-ui text-xs mt-5" style={{ color: 'rgba(250,247,242,0.3)' }}>
                  Powered by Google Gemini · AI-generated styling description for inspiration only
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
