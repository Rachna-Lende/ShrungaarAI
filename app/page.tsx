'use client';
import Link from 'next/link';
import { OCCASIONS, GARMENTS } from '@/lib/catalogue';

export default function HomePage() {
  const featuredOccasions = OCCASIONS.slice(0, 6);
  const featuredGarments = GARMENTS.slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-eyebrow">India&apos;s First SVG Fashion Studio</p>
          <h1 className="hero-headline">
            Dress the way<br />
            <em>you&apos;ve always dreamed</em>
          </h1>
          <p className="hero-sub">
            Design your perfect Indian look — sarees, lehengas, anarkalis, and beyond.
            Every garment, every jewel, every colour — yours to choose.
            No account. No AI waiting. Just pure creative freedom.
          </p>
          <div className="hero-actions">
            <Link href="/studio" className="btn-gold hero-cta">
              Open the Studio
            </Link>
            <Link href="/occasions" className="btn-outline hero-cta-2">
              Browse Occasions
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-model-frame">
            <HeroModelSvg />
          </div>
          <div className="hero-badges">
            <span className="hero-badge">30+ Sarees</span>
            <span className="hero-badge">30+ Lehengas</span>
            <span className="hero-badge">60+ Jewellery Pieces</span>
          </div>
        </div>
      </section>

      {/* Feature strips */}
      <section className="features-section">
        <div className="features-grid">
          {FEATURES.map(f => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Occasions */}
      <section className="occasions-preview-section">
        <div className="section-header">
          <h2 className="section-title">Dress for Every Occasion</h2>
          <p className="section-sub">From intimate mehndi mornings to grand reception nights</p>
        </div>
        <div className="occasions-preview-grid">
          {featuredOccasions.map(occ => (
            <Link
              key={occ.id}
              href={`/studio?occasion=${occ.id}`}
              className="occasion-card-home"
              style={{ '--occ-color': occ.color } as React.CSSProperties}
            >
              <span className="occasion-icon-home">{occ.icon}</span>
              <span className="occasion-label-home">{occ.label}</span>
            </Link>
          ))}
        </div>
        <div className="section-cta">
          <Link href="/occasions" className="btn-outline">View All Occasions</Link>
        </div>
      </section>

      {/* Featured garments */}
      <section className="garments-preview-section">
        <div className="section-header">
          <h2 className="section-title">Start with a Garment</h2>
          <p className="section-sub">Every piece is fully colour-editable — make it yours</p>
        </div>
        <div className="garments-preview-grid">
          {featuredGarments.map(g => (
            <Link
              key={g.id}
              href={`/studio?garment=${g.id}`}
              className="garment-card-home"
              style={{ '--garment-color': g.baseColor } as React.CSSProperties}
            >
              <div className="garment-swatch-home" style={{ background: g.baseColor }} />
              <div className="garment-info-home">
                <span className="garment-name-home">{g.name}</span>
                <span className="garment-category-home">{g.subcategory}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="section-cta">
          <Link href="/studio" className="btn-gold">Explore All Looks</Link>
        </div>
      </section>

      {/* Studio CTA */}
      <section className="studio-cta-section">
        <div className="studio-cta-inner">
          <p className="studio-cta-eyebrow">Your Personal Fashion Studio</p>
          <h2 className="studio-cta-headline">Every great look starts here</h2>
          <p className="studio-cta-sub">
            Customise skin tone, drape your favourite saree, layer jewellery from every tradition —
            then save your look to your private Lookbook.
          </p>
          <Link href="/studio" className="btn-gold studio-cta-btn">
            Open Studio
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-script">श्रृंगार</span>
            <span className="footer-tagline">ShrungaarAI — Indian Fashion Studio</span>
          </div>
          <div className="footer-links">
            <Link href="/studio">Studio</Link>
            <Link href="/occasions">Occasions</Link>
            <Link href="/lookbook">Lookbook</Link>
          </div>
          <p className="footer-copy">
            © 2025 ShrungaarAI. Celebrating the beauty of Indian fashion.
          </p>
        </div>
      </footer>
    </div>
  );
}

const FEATURES = [
  {
    icon: '◈',
    title: 'Full Colour Control',
    desc: 'Every garment region — base fabric, border, blouse, embroidery — editable with a colour picker.',
  },
  {
    icon: '◇',
    title: 'All Indian Traditions',
    desc: 'Banarasi, Kanjeevaram, Paithani, Bandhani, Chikankari — the full spectrum of Indian textile heritage.',
  },
  {
    icon: '◉',
    title: 'Jewellery Atelier',
    desc: 'Kundan, temple, polki, chandbali, jhumka — regional jewellery from across India.',
  },
  {
    icon: '◈',
    title: 'Save Your Lookbook',
    desc: 'Name and tag your favourite looks, compare them side by side, revisit whenever you like.',
  },
  {
    icon: '◇',
    title: 'No Account Needed',
    desc: 'Your creations save instantly to your browser. Private, instant, free — forever.',
  },
  {
    icon: '◉',
    title: 'Every Body, Every Skin',
    desc: '12 skin tones, multiple hair styles and colours — your model, your way.',
  },
];

function HeroModelSvg() {
  return (
    <svg viewBox="0 0 200 420" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxHeight: 420 }}>
      {/* Simplified hero illustration — lehenga */}
      <defs>
        <linearGradient id="hSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EDD0A8" />
          <stop offset="100%" stopColor="#C49060" />
        </linearGradient>
        <linearGradient id="hHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2C1810" />
          <stop offset="100%" stopColor="#1A0808" />
        </linearGradient>
        <linearGradient id="hLeh" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9B2335" />
          <stop offset="100%" stopColor="#6B1225" />
        </linearGradient>
        <linearGradient id="hGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D4A43C" />
          <stop offset="100%" stopColor="#A87820" />
        </linearGradient>
      </defs>
      {/* Back hair */}
      <path d="M73 32 C68 60 67 110 70 150 L78 150 C74 110 75 60 80 32Z" fill="url(#hHair)" />
      <path d="M127 32 C132 60 133 110 130 150 L122 150 C126 110 125 60 120 32Z" fill="url(#hHair)" />
      {/* Neck */}
      <rect x="92" y="52" width="16" height="24" rx="4" fill="url(#hSkin)" />
      {/* Blouse */}
      <path d="M78 68 Q100 74 122 68 L120 94 Q100 100 80 94Z" fill="#6B1225" />
      <path d="M80 94 Q100 100 120 94" stroke="#C5962D" strokeWidth="1.5" fill="none" />
      {/* Lehenga skirt */}
      <path d="M82 92 Q62 120 50 200 Q38 290 36 380 Q68 388 100 388 Q132 388 164 380 Q162 290 150 200 Q138 120 118 92 Q100 100 82 92Z" fill="url(#hLeh)" />
      {/* Border */}
      <path d="M36 380 Q100 393 164 380 L164 366 Q100 379 36 366Z" fill="#4A0D1C" />
      <path d="M38 373 Q100 386 162 373" stroke="#C5962D" strokeWidth="1.5" fill="none" />
      {/* Pleats */}
      <line x1="92" y1="96" x2="78" y2="380" stroke="rgba(0,0,0,0.1)" strokeWidth="0.8" />
      <line x1="100" y1="98" x2="88" y2="382" stroke="rgba(0,0,0,0.1)" strokeWidth="0.8" />
      <line x1="108" y1="98" x2="112" y2="382" stroke="rgba(0,0,0,0.1)" strokeWidth="0.8" />
      {/* Arms */}
      <path d="M78 68 Q66 90 62 115 Q66 116 70 115 Q74 90 82 68Z" fill="url(#hSkin)" />
      <path d="M122 68 Q134 90 138 115 Q134 116 130 115 Q126 90 118 68Z" fill="url(#hSkin)" />
      {/* Hair */}
      <path d="M73 32 C76 12 88 6 100 6 C112 6 124 12 127 32 C120 26 110 24 100 24 C90 24 80 26 73 32Z" fill="url(#hHair)" />
      <path d="M100 6 L100 32" stroke="#1A0808" strokeWidth="1" fill="none" />
      {/* Face */}
      <ellipse cx="100" cy="32" rx="26" ry="28" fill="url(#hSkin)" />
      {/* Eyes */}
      <ellipse cx="90" cy="28" rx="5" ry="3.5" fill="#1A0808" />
      <ellipse cx="110" cy="28" rx="5" ry="3.5" fill="#1A0808" />
      <circle cx="89" cy="27" r="0.8" fill="rgba(255,255,255,0.7)" />
      <circle cx="109" cy="27" r="0.8" fill="rgba(255,255,255,0.7)" />
      {/* Brows */}
      <path d="M84 23 Q90 20 96 22" stroke="#1A0808" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M104 22 Q110 20 116 23" stroke="#1A0808" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <ellipse cx="96" cy="36" rx="1.5" ry="1" fill="rgba(0,0,0,0.2)" />
      <ellipse cx="104" cy="36" rx="1.5" ry="1" fill="rgba(0,0,0,0.2)" />
      {/* Lips */}
      <path d="M93 42 Q100 39 107 42 Q104 45 100 46 Q96 45 93 42Z" fill="#8B2A3A" />
      <path d="M93 42 Q100 39 107 42" fill="#C03050" opacity="0.6" />
      {/* Bindi */}
      <circle cx="100" cy="22" r="2" fill="#CC0000" />
      {/* Necklace */}
      <path d="M82 68 Q100 76 118 68 Q117 80 100 86 Q83 80 82 68Z" fill="none" stroke="url(#hGold)" strokeWidth="2" />
      <ellipse cx="100" cy="84" rx="5" ry="3" fill="url(#hGold)" />
      <ellipse cx="100" cy="84" rx="3" ry="2" fill="#CC0000" />
      {/* Earrings */}
      <circle cx="74" cy="34" r="2.5" fill="url(#hGold)" />
      <line x1="74" y1="36.5" x2="74" y2="43" stroke="url(#hGold)" strokeWidth="1" />
      <ellipse cx="74" cy="46" rx="3" ry="4" fill="url(#hGold)" />
      <ellipse cx="74" cy="46" rx="2" ry="2.5" fill="#CC0000" />
      <circle cx="126" cy="34" r="2.5" fill="url(#hGold)" />
      <line x1="126" y1="36.5" x2="126" y2="43" stroke="url(#hGold)" strokeWidth="1" />
      <ellipse cx="126" cy="46" rx="3" ry="4" fill="url(#hGold)" />
      <ellipse cx="126" cy="46" rx="2" ry="2.5" fill="#CC0000" />
      {/* Maang tikka */}
      <line x1="100" y1="22" x2="100" y2="13" stroke="url(#hGold)" strokeWidth="1" />
      <ellipse cx="100" cy="11" rx="3.5" ry="4" fill="url(#hGold)" />
      <ellipse cx="100" cy="11" rx="2" ry="2.5" fill="#CC0000" />
    </svg>
  );
}
