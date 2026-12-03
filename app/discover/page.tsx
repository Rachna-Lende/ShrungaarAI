'use client';
import { useState } from 'react';
import Link from 'next/link';

const FILTERS = ['All', 'Wedding', 'Sangeet', 'Reception', 'Mehendi', 'Engagement'];

const CURATED_LOOKS = [
  {
    id: 1,
    title: 'Royal Banarasi Bride',
    tradition: 'North Indian',
    occasion: 'Wedding',
    mood: 'Royal & Regal',
    outfit: 'Crimson Banarasi silk lehenga with gold zari weave',
    jewellery: 'Polki diamond set with uncut stones',
    budget: '₹8–15 lakh',
    tags: ['Traditional', 'Red & Gold', 'Lehenga'],
    color: '#6B1A2A',
  },
  {
    id: 2,
    title: 'Kanjeevaram Elegance',
    tradition: 'South Indian',
    occasion: 'Wedding',
    mood: 'Heritage Classic',
    outfit: 'Deep purple Kanjeevaram silk saree with gold border',
    jewellery: 'Temple jewellery — long haaram, jadau earrings',
    budget: '₹3–7 lakh',
    tags: ['Saree', 'Temple Jewellery', 'Silk'],
    color: '#4A2C6B',
  },
  {
    id: 3,
    title: 'Bengali Bou Shaj',
    tradition: 'Bengali',
    occasion: 'Wedding',
    mood: 'Traditional',
    outfit: 'Red Banarasi silk saree with white shankha-pola bangles',
    jewellery: 'Mukut, gold necklace, tikli on forehead',
    budget: '₹2–5 lakh',
    tags: ['Saree', 'Bengali', 'Red & White'],
    color: '#8B1A1A',
  },
  {
    id: 4,
    title: 'Paithani Dream',
    tradition: 'Maharashtrian',
    occasion: 'Wedding',
    mood: 'Heritage Classic',
    outfit: 'Nauvari Paithani saree in peacock green & gold',
    jewellery: 'Thushi necklace, Nath, Kolhapuri saaj',
    budget: '₹2–6 lakh',
    tags: ['Nauvari', 'Paithani', 'Green & Gold'],
    color: '#1A5C2C',
  },
  {
    id: 5,
    title: 'Punjabi Phulkari Bride',
    tradition: 'Punjabi',
    occasion: 'Wedding',
    mood: 'Vibrant & Festive',
    outfit: 'Shocking pink anarkali with phulkari dupatta',
    jewellery: 'Choora, gold kalire, kundan set',
    budget: '₹1.5–4 lakh',
    tags: ['Anarkali', 'Phulkari', 'Pink'],
    color: '#B82A6E',
  },
  {
    id: 6,
    title: 'Sangeet Fusion Queen',
    tradition: 'Contemporary',
    occasion: 'Sangeet',
    mood: 'Contemporary Luxury',
    outfit: 'Emerald green draped lehenga with sequin blouse',
    jewellery: 'Statement emerald and gold jhumkas, maang tikka',
    budget: '₹2–5 lakh',
    tags: ['Fusion', 'Sequin', 'Green'],
    color: '#1A6B3E',
  },
  {
    id: 7,
    title: 'Reception Royale',
    tradition: 'Pan-Indian',
    occasion: 'Reception',
    mood: 'Minimalist Elegance',
    outfit: 'Ivory raw silk saree with hand-embroidered pallu',
    jewellery: 'Diamond solitaire set, single pearl drop earrings',
    budget: '₹5–12 lakh',
    tags: ['Ivory', 'Minimal', 'Saree'],
    color: '#8C7B72',
  },
  {
    id: 8,
    title: 'Mehndi Sunshine',
    tradition: 'Pan-Indian',
    occasion: 'Mehendi',
    mood: 'Romantic Pastel',
    outfit: 'Canary yellow bandhani lehenga with mirror work',
    jewellery: 'Floral kundan set, maang tikka with pearls',
    budget: '₹80k–2 lakh',
    tags: ['Yellow', 'Bandhani', 'Mehendi'],
    color: '#B8914A',
  },
  {
    id: 9,
    title: 'Rajasthani Rajkumari',
    tradition: 'Rajasthani',
    occasion: 'Wedding',
    mood: 'Royal & Regal',
    outfit: 'Deep red ghagra with gota patti embroidery and odhni',
    jewellery: 'Aad necklace, borla maang tikka, haath phool',
    budget: '₹3–8 lakh',
    tags: ['Ghagra', 'Gota Patti', 'Rajasthani'],
    color: '#8B2E42',
  },
];

function Nav() {
  return (
    <nav style={{ borderBottom: '1px solid rgba(184,145,74,0.2)', backgroundColor: 'var(--ivory)' }}
      className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
      <Link href="/" className="editorial-serif text-2xl" style={{ color: 'var(--burgundy)', letterSpacing: '0.08em' }}>
        BRIDALVERSE
      </Link>
      <div className="hidden md:flex items-center gap-8 font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--warm-gray)' }}>
        <Link href="/discover" className="transition-colors" style={{ color: 'var(--gold)' }}>Discover</Link>
        <Link href="/look-lab" className="hover:text-gold transition-colors">Look Lab</Link>
        <Link href="/regional" className="hover:text-gold transition-colors">Regional</Link>
        <Link href="/my-model" className="hover:text-gold transition-colors">My Model</Link>
        <Link href="/planner" className="hover:text-gold transition-colors">Planner</Link>
      </div>
      <Link href="/my-model" className="btn-primary font-sans-ui text-xs">
        Create My Look
      </Link>
    </nav>
  );
}

export default function DiscoverPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? CURATED_LOOKS
    : CURATED_LOOKS.filter(l => l.occasion === activeFilter);

  return (
    <div style={{ backgroundColor: 'var(--ivory)', minHeight: '100vh' }}>
      <Nav />

      {/* Header */}
      <section style={{ backgroundColor: 'var(--espresso)', padding: '4rem 1.5rem 3rem' }} className="text-center">
        <p className="font-sans-ui text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--gold)' }}>
          Curated for You
        </p>
        <h1 className="editorial-serif" style={{ color: 'var(--ivory)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginBottom: '1rem' }}>
          Discover Bridal Looks
        </h1>
        <p style={{ color: 'rgba(250,247,242,0.65)', maxWidth: '36rem', margin: '0 auto', lineHeight: 1.7, fontSize: '1.0625rem' }}>
          Explore India&apos;s most breathtaking bridal traditions — from the grandeur of Banarasi silk to the grace of Kanjeevaram.
        </p>
      </section>

      {/* Filters */}
      <div style={{ backgroundColor: 'var(--champagne)', borderBottom: '1px solid rgba(184,145,74,0.2)', padding: '1rem 1.5rem' }}>
        <div className="flex gap-2 overflow-x-auto" style={{ maxWidth: '72rem', margin: '0 auto' }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="font-sans-ui whitespace-nowrap"
              style={{
                padding: '0.5rem 1.25rem',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                border: '1px solid',
                borderColor: activeFilter === f ? 'var(--burgundy)' : 'rgba(184,145,74,0.3)',
                backgroundColor: activeFilter === f ? 'var(--burgundy)' : 'transparent',
                color: activeFilter === f ? 'white' : 'var(--warm-gray)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                flexShrink: 0,
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <main style={{ maxWidth: '72rem', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {filtered.map(look => (
            <article key={look.id} style={{
              backgroundColor: 'white',
              border: '1px solid rgba(184,145,74,0.15)',
              overflow: 'hidden',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              className="hover:shadow-lg group"
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              {/* Color swatch header */}
              <div style={{
                height: '10rem',
                backgroundColor: look.color,
                position: 'relative',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '1.25rem',
              }}>
                <div style={{
                  position: 'absolute', inset: 0, opacity: 0.3,
                  backgroundImage: 'radial-gradient(ellipse at top right, rgba(255,255,255,0.3) 0%, transparent 60%)',
                }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  {look.tags.map(tag => (
                    <span key={tag} className="font-sans-ui" style={{
                      display: 'inline-block',
                      padding: '0.2rem 0.6rem',
                      marginRight: '0.4rem',
                      marginBottom: '0.3rem',
                      fontSize: '0.65rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      border: '1px solid rgba(255,255,255,0.5)',
                      color: 'rgba(255,255,255,0.9)',
                      backgroundColor: 'rgba(0,0,0,0.2)',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem' }}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.35rem' }}>
                      {look.tradition} · {look.occasion}
                    </p>
                    <h3 className="editorial-serif" style={{ color: 'var(--espresso)', fontSize: '1.25rem', lineHeight: 1.2 }}>
                      {look.title}
                    </h3>
                  </div>
                </div>

                <p style={{ color: 'var(--warm-gray)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0.75rem 0' }}>
                  {look.outfit}
                </p>
                <p style={{ color: 'var(--warm-gray)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                  <span style={{ color: 'var(--gold)' }}>Jewellery:</span> {look.jewellery}
                </p>

                <div style={{ borderTop: '1px solid rgba(184,145,74,0.15)', paddingTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="font-sans-ui" style={{ fontSize: '0.8rem', color: 'var(--espresso)', fontWeight: 500 }}>
                    {look.budget}
                  </span>
                  <Link href={`/look-lab?tradition=${encodeURIComponent(look.tradition)}&mood=${encodeURIComponent(look.mood)}`}
                    className="font-sans-ui"
                    style={{
                      fontSize: '0.7rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--burgundy)',
                      borderBottom: '1px solid var(--burgundy)',
                      paddingBottom: '1px',
                    }}>
                    Style This →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p style={{ color: 'var(--warm-gray)' }}>No looks found for this filter.</p>
          </div>
        )}

        {/* CTA */}
        <div style={{
          marginTop: '4rem',
          backgroundColor: 'var(--espresso)',
          padding: '3rem 2rem',
          textAlign: 'center',
        }}>
          <p className="font-sans-ui text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--gold)' }}>
            Create Something Yours
          </p>
          <h2 className="editorial-serif mb-4" style={{ color: 'var(--ivory)', fontSize: '2rem' }}>
            Design Your Own Look
          </h2>
          <p style={{ color: 'rgba(250,247,242,0.65)', marginBottom: '2rem', fontSize: '1rem' }}>
            Use AI to generate a completely personalized bridal look for your tradition, occasion and mood.
          </p>
          <Link href="/look-lab" className="btn-primary font-sans-ui text-xs">
            Open Look Lab
          </Link>
        </div>
      </main>
    </div>
  );
}
