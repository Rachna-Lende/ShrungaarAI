'use client';
import { useState } from 'react';
import Link from 'next/link';

const OCCASIONS = ['Wedding Ceremony', 'Engagement', 'Sangeet', 'Mehendi', 'Haldi', 'Cocktail', 'Reception'];
const TRADITIONS = ['Maharashtrian', 'South Indian', 'Bengali', 'Punjabi', 'Rajasthani', 'Gujarati', 'North Indian', 'Contemporary Fusion'];
const MOODS = ['Royal & Regal', 'Romantic Pastel', 'Traditional Red & Gold', 'Minimalist Elegance', 'Destination Wedding', 'Contemporary Luxury', 'Heritage Classic'];
const BUDGETS = ['Under ₹1 lakh', '₹1–3 lakh', '₹3–7 lakh', '₹7–15 lakh', '₹15 lakh+'];

interface BridalLook {
  outfit?: string;
  fabric?: string;
  colors?: string;
  embroidery?: string;
  jewellery?: string;
  makeup?: string;
  hairstyle?: string;
  accessories?: string;
  estimatedBudgetINR?: string;
  stylingNotes?: string;
  whyItWorks?: string;
}

export default function LookLabPage() {
  const [occasion, setOccasion] = useState('Wedding Ceremony');
  const [tradition, setTradition] = useState('');
  const [mood, setMood] = useState('');
  const [budget, setBudget] = useState('');
  const [loading, setLoading] = useState(false);
  const [look, setLook] = useState<BridalLook | null>(null);
  const [error, setError] = useState('');

  async function generateLook() {
    if (!mood) { setError('Please select a mood first.'); return; }
    setLoading(true); setError(''); setLook(null);
    const prompt = `${mood} bride, ${occasion}${tradition ? ', ' + tradition + ' tradition' : ''}${budget ? ', budget ' + budget : ''}`;
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, type: 'look' }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setLook(json.data as BridalLook);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ backgroundColor: 'var(--ivory)', minHeight: '100vh' }}>
      {/* Nav */}
      <nav style={{ borderBottom: '1px solid rgba(184,145,74,0.2)' }} className="px-6 py-4 flex items-center justify-between">
        <Link href="/" className="editorial-serif text-xl" style={{ color: 'var(--burgundy)' }}>BRIDALVERSE</Link>
        <span className="font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--warm-gray)' }}>Look Lab</span>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p className="font-sans-ui text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--gold)' }}>AI Bridal Stylist</p>
          <h1 className="editorial-serif text-4xl md:text-5xl mb-4" style={{ color: 'var(--espresso)' }}>
            Design Your <em style={{ color: 'var(--burgundy)' }}>Perfect Look</em>
          </h1>
          <p className="font-sans-ui text-sm" style={{ color: 'var(--warm-gray)' }}>
            Tell us your vision. Our AI stylist will create a complete coordinated bridal look for you.
          </p>
        </div>

        <div className="p-8 mb-8" style={{ backgroundColor: 'var(--cream)', border: '1px solid rgba(184,145,74,0.2)' }}>
          {/* Occasion */}
          <div className="mb-6">
            <label className="font-sans-ui text-xs tracking-widest uppercase block mb-3" style={{ color: 'var(--warm-gray)' }}>Occasion</label>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS.map(o => (
                <button key={o} onClick={() => setOccasion(o)}
                  className="font-sans-ui text-xs px-4 py-2 transition-all"
                  style={{ backgroundColor: occasion === o ? 'var(--burgundy)' : 'transparent', color: occasion === o ? 'white' : 'var(--warm-gray)', border: '1px solid', borderColor: occasion === o ? 'var(--burgundy)' : 'rgba(184,145,74,0.3)' }}>
                  {o}
                </button>
              ))}
            </div>
          </div>

          {/* Tradition */}
          <div className="mb-6">
            <label className="font-sans-ui text-xs tracking-widest uppercase block mb-3" style={{ color: 'var(--warm-gray)' }}>Regional Tradition <span style={{ color: 'var(--gold)' }}>(optional)</span></label>
            <div className="flex flex-wrap gap-2">
              {TRADITIONS.map(t => (
                <button key={t} onClick={() => setTradition(tradition === t ? '' : t)}
                  className="font-sans-ui text-xs px-4 py-2 transition-all"
                  style={{ backgroundColor: tradition === t ? 'var(--gold)' : 'transparent', color: tradition === t ? 'white' : 'var(--warm-gray)', border: '1px solid', borderColor: tradition === t ? 'var(--gold)' : 'rgba(184,145,74,0.3)' }}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Mood */}
          <div className="mb-6">
            <label className="font-sans-ui text-xs tracking-widest uppercase block mb-3" style={{ color: 'var(--warm-gray)' }}>Bridal Mood *</label>
            <div className="flex flex-wrap gap-2">
              {MOODS.map(m => (
                <button key={m} onClick={() => setMood(mood === m ? '' : m)}
                  className="font-sans-ui text-xs px-4 py-2 transition-all"
                  style={{ backgroundColor: mood === m ? 'var(--espresso)' : 'transparent', color: mood === m ? 'var(--gold)' : 'var(--warm-gray)', border: '1px solid', borderColor: mood === m ? 'var(--espresso)' : 'rgba(184,145,74,0.3)' }}>
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Budget */}
          <div className="mb-8">
            <label className="font-sans-ui text-xs tracking-widest uppercase block mb-3" style={{ color: 'var(--warm-gray)' }}>Budget Range <span style={{ color: 'var(--gold)' }}>(optional)</span></label>
            <div className="flex flex-wrap gap-2">
              {BUDGETS.map(b => (
                <button key={b} onClick={() => setBudget(budget === b ? '' : b)}
                  className="font-sans-ui text-xs px-4 py-2 transition-all"
                  style={{ backgroundColor: budget === b ? 'rgba(184,145,74,0.15)' : 'transparent', color: 'var(--warm-gray)', border: '1px solid', borderColor: budget === b ? 'var(--gold)' : 'rgba(184,145,74,0.3)' }}>
                  {b}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="font-sans-ui text-xs mb-4" style={{ color: '#C0392B' }}>{error}</p>}

          <button onClick={generateLook} disabled={loading}
            className="btn-primary font-sans-ui w-full text-center"
            style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>
            {loading ? 'Creating Your Look…' : 'Generate My Bridal Look'}
          </button>
        </div>

        {/* Result */}
        {look && (
          <div className="p-8 fade-up" style={{ backgroundColor: 'var(--espresso)', border: '1px solid rgba(184,145,74,0.3)' }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px flex-1" style={{ backgroundColor: 'rgba(184,145,74,0.3)' }} />
              <span className="font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--gold)' }}>Your Bridal Look</span>
              <div className="h-px flex-1" style={{ backgroundColor: 'rgba(184,145,74,0.3)' }} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: 'Outfit', value: look.outfit },
                { label: 'Fabric', value: look.fabric },
                { label: 'Colour Palette', value: look.colors },
                { label: 'Embroidery', value: look.embroidery },
                { label: 'Jewellery', value: look.jewellery },
                { label: 'Makeup', value: look.makeup },
                { label: 'Hairstyle', value: look.hairstyle },
                { label: 'Accessories', value: look.accessories },
              ].filter(i => i.value).map(item => (
                <div key={item.label}>
                  <p className="font-sans-ui text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--gold)', opacity: 0.7 }}>{item.label}</p>
                  <p className="font-sans-ui text-sm leading-relaxed" style={{ color: 'rgba(250,247,242,0.85)' }}>{item.value}</p>
                </div>
              ))}
            </div>

            {look.estimatedBudgetINR && (
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(184,145,74,0.2)' }}>
                <p className="font-sans-ui text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--gold)', opacity: 0.7 }}>Estimated Budget</p>
                <p className="editorial-serif text-xl" style={{ color: 'var(--gold)' }}>₹{look.estimatedBudgetINR}</p>
              </div>
            )}

            {look.whyItWorks && (
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(184,145,74,0.2)' }}>
                <p className="font-sans-ui text-xs tracking-widest uppercase mb-2" style={{ color: 'var(--gold)', opacity: 0.7 }}>Styling Notes</p>
                <p className="font-sans-ui text-sm leading-relaxed italic" style={{ color: 'rgba(250,247,242,0.65)' }}>{look.whyItWorks}</p>
              </div>
            )}

            <div className="flex gap-3 mt-8">
              <button onClick={generateLook} className="btn-outline font-sans-ui text-xs flex-1"
                style={{ color: 'var(--gold)', borderColor: 'rgba(184,145,74,0.5)' }}>
                Generate Another Look
              </button>
              <Link href="/my-model" className="btn-primary font-sans-ui text-xs flex-1 text-center">
                Try On This Look
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
