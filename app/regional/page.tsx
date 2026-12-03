'use client';
import { useState } from 'react';
import Link from 'next/link';

const REGIONS = [
  {
    id: 'maharashtrian',
    name: 'Maharashtrian',
    region: 'Maharashtra',
    color: '#1A5C2C',
    headline: 'The Nauvari Bride',
    description: 'Maharashtra\'s bridal tradition is rooted in grace and heritage. The nine-yard nauvari saree, draped in the distinctive Kashtha style, is paired with the exquisite Paithani — a silk saree woven with peacock and lotus motifs in Paithan.',
    signature: 'Nauvari Paithani saree',
    jewellery: 'Thushi (green bead necklace), Nath (nose ring), Kolhapuri Saaj, Mundavalya (pearl strings on forehead)',
    occasions: 'Wedding ceremony, Kelvan (reception)',
    colors: 'Green, purple, red, gold',
    fabric: 'Paithani silk, Nauvari cotton',
    embroidery: 'Peacock motifs, lotus borders, traditional zari weave',
    budget: '₹2–8 lakh',
    funFact: 'The Kolhapuri Saaj necklace has 21 wadi (units) and is considered sacred — worn only by married women.',
  },
  {
    id: 'south-indian',
    name: 'South Indian',
    region: 'Tamil Nadu / Karnataka / Kerala / Andhra',
    color: '#4A2C6B',
    headline: 'The Kanjeevaram Bride',
    description: 'South Indian bridal tradition celebrates silk in its most opulent form. Each state has its own weave — Kanjeevaram from Tamil Nadu, Mysore silk from Karnataka, Kasavu from Kerala — all united by rich gold zari and architectural draping.',
    signature: 'Kanjeevaram silk saree',
    jewellery: 'Temple jewellery — Haaram, Kasu malai (coin necklace), Jhumkas, Vanki (armlet), Maang tikka',
    occasions: 'Muhurtham (wedding), Seer ceremony, Seemantham',
    colors: 'Red, green, purple, gold',
    fabric: 'Kanjeevaram silk, Mysore silk, Kasavu cotton',
    embroidery: 'Zari weave, gold temple motifs, rudraksh borders',
    budget: '₹2–10 lakh',
    funFact: 'Authentic Kanjeevaram sarees use real gold and silver zari threads — a single saree can take 10–15 days to weave.',
  },
  {
    id: 'bengali',
    name: 'Bengali',
    region: 'West Bengal',
    color: '#8B1A1A',
    headline: 'The Bou Shaj',
    description: 'Bengali bridal tradition is one of India\'s most visually distinctive — the iconic red and white contrast of the Banarasi silk saree against shankha and pola bangles. The bride\'s transformation (Bou Shaj) is a ceremonial art form in itself.',
    signature: 'Banarasi silk saree with red & white palette',
    jewellery: 'Shankha-pola bangles, Mukut (crown), Tikli, gold necklace, Nupoor (anklet)',
    occasions: 'Ashirwad, Bou bhat, Sindur daan',
    colors: 'Red, white, gold',
    fabric: 'Banarasi silk, Tangail, Dhakai muslin',
    embroidery: 'Jamdani weave, gold zari, traditional motifs',
    budget: '₹1.5–6 lakh',
    funFact: 'Shankha and pola bangles are made of conch shell and red coral respectively — worn together they symbolize the union of two families.',
  },
  {
    id: 'punjabi',
    name: 'Punjabi',
    region: 'Punjab',
    color: '#B82A6E',
    headline: 'The Phulkari Bride',
    description: 'Punjabi weddings are synonymous with exuberance and color. The bride dazzles in vivid pinks, oranges and reds, adorned with intricate Phulkari embroidery — the traditional floral needlework that takes months of painstaking work to create.',
    signature: 'Lehenga-choli with Phulkari dupatta',
    jewellery: 'Choora (red & ivory bangles), Kalire (hanging ornaments), Passa, Kundan set',
    occasions: 'Anand Karaj (wedding ceremony), Chunni ceremony, Sangeet',
    colors: 'Red, pink, orange, fuchsia, gold',
    fabric: 'Silk, velvet, net, georgette',
    embroidery: 'Phulkari, zardozi, gota patti, mirror work',
    budget: '₹2–8 lakh',
    funFact: 'Kalire — the umbrella-like gold ornaments hanging from the bride\'s wrists — are believed to predict when the groom\'s sisters will marry.',
  },
  {
    id: 'rajasthani',
    name: 'Rajasthani',
    region: 'Rajasthan',
    color: '#A05A1E',
    headline: 'The Rajputana Bride',
    description: 'Rajasthani bridal fashion reflects the grandeur of its royal heritage. Intricate gota patti (gold ribbon) embroidery, brilliant tie-dye fabrics like Leheriya and Bandhani, and an elaborate jewellery set that spans every inch of the body.',
    signature: 'Ghagra-choli with gota patti embroidery and odhni',
    jewellery: 'Aad (necklace), Borla (maang tikka), Nath, Haath phool, Bajuband, Payal',
    occasions: 'Saptapadi, Pheras, Pithi ceremony',
    colors: 'Red, orange, pink, yellow, gold',
    fabric: 'Silk, cotton, Leheriya tie-dye, Bandhani',
    embroidery: 'Gota patti, mirror work, Zardozi, Aari embroidery',
    budget: '₹2–10 lakh',
    funFact: 'Leheriya fabric — the traditional wave-print tie-dye — is Rajasthan\'s signature; a skilled artisan creates the pattern by tying, dyeing and re-tying the fabric multiple times.',
  },
  {
    id: 'gujarati',
    name: 'Gujarati',
    region: 'Gujarat',
    color: '#8B5E1A',
    headline: 'The Bandhani Bride',
    description: 'Gujarat\'s bridal tradition is a celebration of color, craft and community. The vibrant Bandhani tie-dye and intricate Patan Patola double-ikat silk are among the world\'s most treasured textile traditions. The bride wears green and red as symbols of prosperity.',
    signature: 'Ghagra-choli in Bandhani or Patola silk',
    jewellery: 'Kanbijora (ear to hair chain), Nath, Kandora (waist chain), Bajubandh, Green bangles',
    occasions: 'Jaanmalo, Pheras, Mameru ceremony',
    colors: 'Red, green, turquoise, yellow, gold',
    fabric: 'Bandhani silk, Patan Patola, Gharchola',
    embroidery: 'Mirror work, Rabari embroidery, Mashru weave',
    budget: '₹2–9 lakh',
    funFact: 'An authentic Patan Patola saree uses an ancient double ikat technique — both the warp and weft threads are individually tie-dyed before weaving, ensuring every row matches exactly.',
  },
  {
    id: 'kashmiri',
    name: 'Kashmiri',
    region: 'Jammu & Kashmir',
    color: '#1A4A6B',
    headline: 'The Phiran Bride',
    description: 'Kashmiri bridal tradition is defined by the warmth and artistry of its legendary textiles. The bride wears a richly embroidered Phiran (long robe) in silk or pashmina, adorned with the world-famous Kashida embroidery in intricate floral patterns.',
    signature: 'Embroidered silk Phiran with Kashmiri shawl',
    jewellery: 'Dejharu (ear ornament), Athorwoul (neck ornament), Tarang (hair ornament), Nath',
    occasions: 'Nikah ceremony, Walima',
    colors: 'Deep red, maroon, gold, cream, midnight blue',
    fabric: 'Pashmina shawl, Silk Phiran, Jamawar weave',
    embroidery: 'Kashida embroidery, Sozni needlework, Papier-mâché motifs',
    budget: '₹3–12 lakh',
    funFact: 'Pashmina wool comes only from the Changthangi goat of Ladakh\'s Changthang plateau — the finest grade is known as Shahtoosh and is lighter than a human hair.',
  },
  {
    id: 'assamese',
    name: 'Assamese',
    region: 'Assam',
    color: '#1A6B3E',
    headline: 'The Mekhela Chador Bride',
    description: 'Assamese bridal tradition showcases the rare and exquisite Muga silk — a golden-hued natural silk unique to Assam. The two-piece Mekhela Chador drape is paired with Assam\'s distinctive tribal motifs woven in pure gold thread on the borders.',
    signature: 'Muga silk Mekhela Chador with jaapi headpiece',
    jewellery: 'Junbiri (necklace), Thuria (earrings), Gam kharu (bangles), Dug-dugi',
    occasions: 'Biha ceremony, Juran ceremony',
    colors: 'Golden muga, red, white, traditional motifs',
    fabric: 'Muga silk (golden), Pat silk, Eri silk',
    embroidery: 'Woven tribal motifs, traditional Assamese patterns, gold jamdani',
    budget: '₹1.5–5 lakh',
    funFact: 'Muga silk is the only naturally golden-colored silk in the world and is unique to Assam — it becomes richer and more lustrous with every wash.',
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
        <Link href="/discover" className="hover:text-gold transition-colors">Discover</Link>
        <Link href="/look-lab" className="hover:text-gold transition-colors">Look Lab</Link>
        <Link href="/regional" className="transition-colors" style={{ color: 'var(--gold)' }}>Regional</Link>
        <Link href="/my-model" className="hover:text-gold transition-colors">My Model</Link>
        <Link href="/planner" className="hover:text-gold transition-colors">Planner</Link>
      </div>
      <Link href="/my-model" className="btn-primary font-sans-ui text-xs">
        Create My Look
      </Link>
    </nav>
  );
}

export default function RegionalPage() {
  const [selected, setSelected] = useState<typeof REGIONS[0] | null>(null);

  return (
    <div style={{ backgroundColor: 'var(--ivory)', minHeight: '100vh' }}>
      <Nav />

      {/* Header */}
      <section style={{ backgroundColor: 'var(--espresso)', padding: '4rem 1.5rem 3rem' }} className="text-center">
        <p className="font-sans-ui text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--gold)' }}>
          India&apos;s Bridal Heritage
        </p>
        <h1 className="editorial-serif" style={{ color: 'var(--ivory)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginBottom: '1rem' }}>
          Regional Traditions
        </h1>
        <p style={{ color: 'rgba(250,247,242,0.65)', maxWidth: '36rem', margin: '0 auto', lineHeight: 1.7, fontSize: '1.0625rem' }}>
          Every corner of India has a distinct bridal story — woven in silk, embroidered in gold, draped in centuries of tradition.
        </p>
      </section>

      {/* Region Grid */}
      <main style={{ maxWidth: '72rem', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {REGIONS.map(r => (
            <button
              key={r.id}
              onClick={() => setSelected(selected?.id === r.id ? null : r)}
              style={{
                textAlign: 'left',
                border: `2px solid ${selected?.id === r.id ? r.color : 'rgba(184,145,74,0.2)'}`,
                padding: '1.5rem',
                backgroundColor: selected?.id === r.id ? r.color + '12' : 'white',
                cursor: 'pointer',
                transition: 'all 0.2s',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{
                width: '3rem', height: '0.25rem',
                backgroundColor: r.color,
                marginBottom: '1rem',
              }} />
              <p className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: '0.35rem' }}>
                {r.region}
              </p>
              <h3 className="editorial-serif" style={{ color: 'var(--espresso)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>
                {r.name}
              </h3>
              <p style={{ color: 'var(--warm-gray)', fontSize: '0.85rem', lineHeight: 1.5 }}>
                {r.headline}
              </p>
              {selected?.id === r.id && (
                <div style={{ position: 'absolute', bottom: '1rem', right: '1rem' }}>
                  <span style={{ color: r.color, fontSize: '1.2rem' }}>▴</span>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Detail Panel */}
        {selected && (
          <div style={{
            border: '1px solid rgba(184,145,74,0.2)',
            backgroundColor: 'white',
            padding: '2.5rem',
            marginBottom: '3rem',
            animation: 'fadeIn 0.3s ease',
          }}>
            <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
            <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
              <div>
                <div style={{ width: '4rem', height: '0.3rem', backgroundColor: selected.color, marginBottom: '1rem' }} />
                <p className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.5rem' }}>
                  {selected.region}
                </p>
                <h2 className="editorial-serif" style={{ color: 'var(--espresso)', fontSize: '2.5rem', marginBottom: '0.25rem' }}>
                  {selected.name}
                </h2>
                <p style={{ color: selected.color, fontStyle: 'italic', fontSize: '1.1rem' }}>
                  {selected.headline}
                </p>
              </div>
              <Link
                href={`/look-lab?tradition=${encodeURIComponent(selected.name)}`}
                className="btn-primary font-sans-ui text-xs"
                style={{ backgroundColor: selected.color }}
              >
                Style This Tradition
              </Link>
            </div>

            <p style={{ color: 'var(--espresso)', lineHeight: 1.8, fontSize: '1rem', marginBottom: '2rem', maxWidth: '48rem' }}>
              {selected.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              {[
                { label: 'Signature Look', value: selected.signature },
                { label: 'Jewellery', value: selected.jewellery },
                { label: 'Colors', value: selected.colors },
                { label: 'Fabrics', value: selected.fabric },
                { label: 'Embroidery', value: selected.embroidery },
                { label: 'Occasions', value: selected.occasions },
              ].map(item => (
                <div key={item.label} style={{ borderTop: `2px solid ${selected.color}22`, paddingTop: '1rem' }}>
                  <p className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.5rem' }}>
                    {item.label}
                  </p>
                  <p style={{ color: 'var(--espresso)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div style={{
              backgroundColor: selected.color + '10',
              border: `1px solid ${selected.color}30`,
              padding: '1.25rem 1.5rem',
              borderLeft: `4px solid ${selected.color}`,
            }}>
              <p className="font-sans-ui" style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: selected.color, marginBottom: '0.5rem' }}>
                Did You Know
              </p>
              <p style={{ color: 'var(--espresso)', fontSize: '0.9rem', lineHeight: 1.7, fontStyle: 'italic' }}>
                {selected.funFact}
              </p>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ color: 'var(--warm-gray)', fontSize: '0.85rem' }}>Estimated budget:</span>
              <span className="font-sans-ui" style={{ color: 'var(--espresso)', fontWeight: 500 }}>{selected.budget}</span>
            </div>
          </div>
        )}

        {/* CTA */}
        <div style={{
          backgroundColor: 'var(--espresso)',
          padding: '3rem 2rem',
          textAlign: 'center',
        }}>
          <p className="font-sans-ui text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--gold)' }}>
            Bring It to Life
          </p>
          <h2 className="editorial-serif mb-4" style={{ color: 'var(--ivory)', fontSize: '2rem' }}>
            Generate Your Tradition&apos;s Look
          </h2>
          <p style={{ color: 'rgba(250,247,242,0.65)', marginBottom: '2rem', fontSize: '1rem' }}>
            Choose your tradition in the Look Lab and get a complete, AI-generated styling guide in seconds.
          </p>
          <Link href="/look-lab" className="btn-primary font-sans-ui text-xs">
            Open Look Lab
          </Link>
        </div>
      </main>
    </div>
  );
}
