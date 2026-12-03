'use client';
import { useState } from 'react';
import Link from 'next/link';

const FUNCTIONS = [
  { id: 'haldi', name: 'Haldi', days: -2, emoji: '☀', color: '#D4A85A', desc: 'Turmeric ceremony — bright yellows, oranges' },
  { id: 'mehendi', name: 'Mehendi', days: -1, emoji: '✦', color: '#8B5E1A', desc: 'Henna night — greens, pinks, festive' },
  { id: 'sangeet', name: 'Sangeet', days: -1, emoji: '◈', color: '#6B1A2A', desc: 'Music & dance — glamorous, festive' },
  { id: 'engagement', name: 'Engagement', days: -30, emoji: '◇', color: '#B82A6E', desc: 'Ring ceremony — pastels, pinks' },
  { id: 'wedding', name: 'Wedding', days: 0, emoji: '◉', color: '#6B1A2A', desc: 'The main ceremony — your tradition' },
  { id: 'reception', name: 'Reception', days: 1, emoji: '✦', color: '#4A2C6B', desc: 'Evening reception — glamorous, modern' },
];

const BUDGETS = [
  { label: 'Under ₹5 lakh', value: 500000 },
  { label: '₹5–10 lakh', value: 1000000 },
  { label: '₹10–20 lakh', value: 2000000 },
  { label: '₹20–40 lakh', value: 4000000 },
  { label: '₹40 lakh+', value: 8000000 },
];

const ALLOCATION = {
  lehenga: 35,
  jewellery: 30,
  makeup: 10,
  photography: 15,
  misc: 10,
};

interface FunctionPlan {
  id: string;
  outfit: string;
  color: string;
  budget: string;
  notes: string;
  done: boolean;
}

function Nav() {
  return (
    <nav style={{ borderBottom: '1px solid rgba(184,145,74,0.2)', backgroundColor: 'var(--ivory)' }}
      className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
      <Link href="/" className="editorial-serif text-2xl" style={{ color: 'var(--burgundy)', letterSpacing: '0.08em' }}>
        BRIDALVERSE
      </Link>
      <div className="hidden md:flex items-center gap-8 font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--warm-gray)' }}>
        <Link href="/discover" className="hover:text-gold transition-colors">Discover</Link>
        <Link href="/look-lab" className="hover:text-gold transition-colors">Look Lab</Link>
        <Link href="/regional" className="hover:text-gold transition-colors">Regional</Link>
        <Link href="/my-model" className="hover:text-gold transition-colors">My Model</Link>
        <Link href="/planner" className="transition-colors" style={{ color: 'var(--gold)' }}>Planner</Link>
      </div>
      <Link href="/my-model" className="btn-primary font-sans-ui text-xs">
        Create My Look
      </Link>
    </nav>
  );
}

export default function PlannerPage() {
  const [selectedBudget, setSelectedBudget] = useState(2000000);
  const [plans, setPlans] = useState<Record<string, FunctionPlan>>({});
  const [editing, setEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ outfit: '', color: '', budget: '', notes: '' });
  const [weddingDate, setWeddingDate] = useState('');

  const totalBudgeted = Object.values(plans).reduce((sum, p) => {
    const n = parseFloat(p.budget.replace(/[^0-9.]/g, ''));
    return sum + (isNaN(n) ? 0 : n * 100000);
  }, 0);

  const remaining = selectedBudget - totalBudgeted;
  const budgetPct = Math.min(100, (totalBudgeted / selectedBudget) * 100);

  function startEdit(funcId: string) {
    const existing = plans[funcId];
    setEditForm(existing ? { outfit: existing.outfit, color: existing.color, budget: existing.budget, notes: existing.notes } : { outfit: '', color: '', budget: '', notes: '' });
    setEditing(funcId);
  }

  function saveEdit(funcId: string) {
    setPlans(prev => ({
      ...prev,
      [funcId]: {
        id: funcId,
        ...editForm,
        done: prev[funcId]?.done || false,
      },
    }));
    setEditing(null);
  }

  function toggleDone(funcId: string) {
    setPlans(prev => ({
      ...prev,
      [funcId]: { ...prev[funcId], id: funcId, outfit: prev[funcId]?.outfit || '', color: prev[funcId]?.color || '', budget: prev[funcId]?.budget || '', notes: prev[funcId]?.notes || '', done: !prev[funcId]?.done },
    }));
  }

  const doneFunctions = Object.values(plans).filter(p => p.done).length;

  return (
    <div style={{ backgroundColor: 'var(--ivory)', minHeight: '100vh' }}>
      <Nav />

      {/* Header */}
      <section style={{ backgroundColor: 'var(--espresso)', padding: '4rem 1.5rem 3rem' }} className="text-center">
        <p className="font-sans-ui text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--gold)' }}>
          Your Wedding Journey
        </p>
        <h1 className="editorial-serif" style={{ color: 'var(--ivory)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginBottom: '1rem' }}>
          Wedding Wardrobe Planner
        </h1>
        <p style={{ color: 'rgba(250,247,242,0.65)', maxWidth: '36rem', margin: '0 auto', lineHeight: 1.7, fontSize: '1.0625rem' }}>
          Plan every look for every function — from Haldi to Reception — with budget tracking and styling notes.
        </p>
      </section>

      <main style={{ maxWidth: '72rem', margin: '0 auto', padding: '3rem 1.5rem' }}>

        {/* Setup Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {/* Wedding Date */}
          <div style={{ backgroundColor: 'white', border: '1px solid rgba(184,145,74,0.2)', padding: '1.5rem' }}>
            <p className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem' }}>
              Wedding Date
            </p>
            <input
              type="date"
              value={weddingDate}
              onChange={e => setWeddingDate(e.target.value)}
              className="font-sans-ui"
              style={{
                width: '100%', padding: '0.625rem 0.875rem',
                border: '1px solid rgba(184,145,74,0.3)',
                backgroundColor: 'var(--ivory)',
                color: 'var(--espresso)',
                fontSize: '0.9rem',
                outline: 'none',
              }}
            />
          </div>

          {/* Budget */}
          <div style={{ backgroundColor: 'white', border: '1px solid rgba(184,145,74,0.2)', padding: '1.5rem' }}>
            <p className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem' }}>
              Total Wardrobe Budget
            </p>
            <select
              value={selectedBudget}
              onChange={e => setSelectedBudget(Number(e.target.value))}
              className="font-sans-ui"
              style={{
                width: '100%', padding: '0.625rem 0.875rem',
                border: '1px solid rgba(184,145,74,0.3)',
                backgroundColor: 'var(--ivory)',
                color: 'var(--espresso)',
                fontSize: '0.9rem',
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              {BUDGETS.map(b => (
                <option key={b.value} value={b.value}>{b.label}</option>
              ))}
            </select>
          </div>

          {/* Progress */}
          <div style={{ backgroundColor: 'white', border: '1px solid rgba(184,145,74,0.2)', padding: '1.5rem' }}>
            <p className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem' }}>
              Planning Progress
            </p>
            <div style={{ marginBottom: '0.75rem' }}>
              <div style={{ height: '6px', backgroundColor: 'var(--champagne)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${budgetPct}%`, backgroundColor: budgetPct > 90 ? '#B8291A' : 'var(--burgundy)', transition: 'width 0.5s ease', borderRadius: '3px' }} />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--warm-gray)' }}>
                {doneFunctions}/{FUNCTIONS.length} functions planned
              </span>
              <span className="font-sans-ui" style={{ fontSize: '0.8rem', color: remaining < 0 ? '#B8291A' : 'var(--espresso)', fontWeight: 500 }}>
                {remaining >= 0 ? '₹' + (remaining / 100000).toFixed(1) + 'L left' : '₹' + Math.abs(remaining / 100000).toFixed(1) + 'L over'}
              </span>
            </div>
          </div>
        </div>

        {/* Function Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {FUNCTIONS.map(func => {
            const plan = plans[func.id];
            const isEditing = editing === func.id;

            return (
              <div key={func.id} style={{
                backgroundColor: 'white',
                border: `1px solid ${plan ? func.color + '50' : 'rgba(184,145,74,0.2)'}`,
                overflow: 'hidden',
              }}>
                {/* Function header */}
                <div style={{ backgroundColor: plan?.done ? func.color : func.color + '15', padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '1.25rem', color: plan?.done ? 'white' : func.color }}>{func.emoji}</span>
                    <div>
                      <h3 className="editorial-serif" style={{ color: plan?.done ? 'white' : 'var(--espresso)', fontSize: '1.1rem' }}>
                        {func.name}
                      </h3>
                      <p className="font-sans-ui" style={{ fontSize: '0.7rem', color: plan?.done ? 'rgba(255,255,255,0.75)' : 'var(--warm-gray)' }}>
                        {func.desc}
                      </p>
                    </div>
                  </div>
                  {plan && (
                    <button
                      onClick={() => toggleDone(func.id)}
                      style={{
                        width: '1.75rem', height: '1.75rem',
                        border: `2px solid ${plan.done ? 'white' : func.color}`,
                        backgroundColor: plan.done ? 'white' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      {plan.done && <span style={{ color: func.color, fontSize: '0.8rem', fontWeight: 700 }}>✓</span>}
                    </button>
                  )}
                </div>

                {/* Plan content */}
                <div style={{ padding: '1.25rem 1.5rem' }}>
                  {isEditing ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div>
                        <label className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--warm-gray)', display: 'block', marginBottom: '0.3rem' }}>
                          Outfit
                        </label>
                        <input
                          value={editForm.outfit}
                          onChange={e => setEditForm(f => ({ ...f, outfit: e.target.value }))}
                          placeholder="e.g. Crimson Banarasi lehenga"
                          style={{
                            width: '100%', padding: '0.5rem 0.75rem',
                            border: '1px solid rgba(184,145,74,0.3)',
                            backgroundColor: 'var(--ivory)',
                            fontSize: '0.875rem',
                            outline: 'none',
                          }}
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <div>
                          <label className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--warm-gray)', display: 'block', marginBottom: '0.3rem' }}>
                            Color palette
                          </label>
                          <input
                            value={editForm.color}
                            onChange={e => setEditForm(f => ({ ...f, color: e.target.value }))}
                            placeholder="e.g. Red & Gold"
                            style={{
                              width: '100%', padding: '0.5rem 0.75rem',
                              border: '1px solid rgba(184,145,74,0.3)',
                              backgroundColor: 'var(--ivory)',
                              fontSize: '0.875rem',
                              outline: 'none',
                            }}
                          />
                        </div>
                        <div>
                          <label className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--warm-gray)', display: 'block', marginBottom: '0.3rem' }}>
                            Budget (lakhs)
                          </label>
                          <input
                            value={editForm.budget}
                            onChange={e => setEditForm(f => ({ ...f, budget: e.target.value }))}
                            placeholder="e.g. 3.5"
                            style={{
                              width: '100%', padding: '0.5rem 0.75rem',
                              border: '1px solid rgba(184,145,74,0.3)',
                              backgroundColor: 'var(--ivory)',
                              fontSize: '0.875rem',
                              outline: 'none',
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--warm-gray)', display: 'block', marginBottom: '0.3rem' }}>
                          Notes
                        </label>
                        <textarea
                          value={editForm.notes}
                          onChange={e => setEditForm(f => ({ ...f, notes: e.target.value }))}
                          placeholder="Jewellery, makeup notes, vendor..."
                          rows={2}
                          style={{
                            width: '100%', padding: '0.5rem 0.75rem',
                            border: '1px solid rgba(184,145,74,0.3)',
                            backgroundColor: 'var(--ivory)',
                            fontSize: '0.875rem',
                            outline: 'none',
                            resize: 'vertical',
                          }}
                        />
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          onClick={() => saveEdit(func.id)}
                          className="font-sans-ui"
                          style={{
                            flex: 1, padding: '0.625rem', backgroundColor: func.color,
                            color: 'white', border: 'none', fontSize: '0.75rem',
                            letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer',
                          }}
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditing(null)}
                          className="font-sans-ui"
                          style={{
                            padding: '0.625rem 1rem',
                            border: '1px solid rgba(184,145,74,0.3)',
                            backgroundColor: 'transparent',
                            color: 'var(--warm-gray)',
                            fontSize: '0.75rem', cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : plan ? (
                    <div>
                      {plan.outfit && (
                        <p style={{ color: 'var(--espresso)', fontSize: '0.9rem', marginBottom: '0.5rem', lineHeight: 1.5 }}>
                          {plan.outfit}
                        </p>
                      )}
                      {plan.color && (
                        <p style={{ color: 'var(--warm-gray)', fontSize: '0.8rem', marginBottom: '0.4rem' }}>
                          <span style={{ color: 'var(--gold)' }}>Colors: </span>{plan.color}
                        </p>
                      )}
                      {plan.budget && (
                        <p style={{ color: 'var(--warm-gray)', fontSize: '0.8rem', marginBottom: '0.4rem' }}>
                          <span style={{ color: 'var(--gold)' }}>Budget: </span>₹{plan.budget}L
                        </p>
                      )}
                      {plan.notes && (
                        <p style={{ color: 'var(--warm-gray)', fontSize: '0.8rem', fontStyle: 'italic', marginTop: '0.5rem', lineHeight: 1.5 }}>
                          {plan.notes}
                        </p>
                      )}
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                        <button
                          onClick={() => startEdit(func.id)}
                          className="font-sans-ui"
                          style={{
                            padding: '0.4rem 0.875rem', fontSize: '0.7rem',
                            letterSpacing: '0.08em', textTransform: 'uppercase',
                            border: `1px solid ${func.color}`, color: func.color,
                            backgroundColor: 'transparent', cursor: 'pointer',
                          }}
                        >
                          Edit
                        </button>
                        <Link
                          href={`/look-lab?occasion=${encodeURIComponent(func.name)}`}
                          className="font-sans-ui"
                          style={{
                            padding: '0.4rem 0.875rem', fontSize: '0.7rem',
                            letterSpacing: '0.08em', textTransform: 'uppercase',
                            border: '1px solid rgba(184,145,74,0.3)', color: 'var(--warm-gray)',
                            backgroundColor: 'transparent',
                          }}
                        >
                          Generate Look
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <p style={{ color: 'var(--warm-gray)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                        No look planned yet
                      </p>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => startEdit(func.id)}
                          className="font-sans-ui"
                          style={{
                            padding: '0.5rem 1rem', fontSize: '0.7rem',
                            letterSpacing: '0.08em', textTransform: 'uppercase',
                            backgroundColor: func.color, color: 'white',
                            border: 'none', cursor: 'pointer',
                          }}
                        >
                          Add Look
                        </button>
                        <Link
                          href={`/look-lab?occasion=${encodeURIComponent(func.name)}`}
                          className="font-sans-ui"
                          style={{
                            padding: '0.5rem 1rem', fontSize: '0.7rem',
                            letterSpacing: '0.08em', textTransform: 'uppercase',
                            border: `1px solid ${func.color}`, color: func.color,
                            backgroundColor: 'transparent',
                          }}
                        >
                          Generate with AI
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Budget Breakdown */}
        <div style={{ backgroundColor: 'white', border: '1px solid rgba(184,145,74,0.2)', padding: '2rem', marginBottom: '3rem' }}>
          <h2 className="editorial-serif mb-6" style={{ color: 'var(--espresso)', fontSize: '1.75rem' }}>
            Suggested Budget Allocation
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
            {Object.entries(ALLOCATION).map(([category, pct]) => {
              const amount = (selectedBudget * pct / 100);
              const labels: Record<string, string> = {
                lehenga: 'Outfits & Textiles',
                jewellery: 'Jewellery',
                makeup: 'Makeup & Hair',
                photography: 'Photography',
                misc: 'Accessories & Misc',
              };
              return (
                <div key={category} style={{ borderTop: '2px solid var(--gold)', paddingTop: '1rem' }}>
                  <p className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: '0.35rem' }}>
                    {labels[category]}
                  </p>
                  <p className="editorial-serif" style={{ color: 'var(--espresso)', fontSize: '1.5rem', marginBottom: '0.1rem' }}>
                    ₹{(amount / 100000).toFixed(1)}L
                  </p>
                  <p className="font-sans-ui" style={{ fontSize: '0.75rem', color: 'var(--warm-gray)' }}>
                    {pct}% of total
                  </p>
                </div>
              );
            })}
          </div>
          <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--warm-gray)', fontStyle: 'italic' }}>
            * These are suggested allocations. Actual splits depend on your tradition, region and preferences.
          </p>
        </div>

        {/* CTA */}
        <div style={{
          backgroundColor: 'var(--espresso)',
          padding: '3rem 2rem',
          textAlign: 'center',
        }}>
          <p className="font-sans-ui text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--gold)' }}>
            Visualize Each Look
          </p>
          <h2 className="editorial-serif mb-4" style={{ color: 'var(--ivory)', fontSize: '2rem' }}>
            Generate Looks for Every Function
          </h2>
          <p style={{ color: 'rgba(250,247,242,0.65)', marginBottom: '2rem', fontSize: '1rem' }}>
            Use the Look Lab to get detailed AI-generated styling guides for each wedding function.
          </p>
          <Link href="/look-lab" className="btn-primary font-sans-ui text-xs">
            Open Look Lab
          </Link>
        </div>
      </main>
    </div>
  );
}
