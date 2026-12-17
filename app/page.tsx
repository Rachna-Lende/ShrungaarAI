'use client';
import Link from 'next/link';
import { OCCASIONS, GARMENTS } from '@/lib/catalogue';
import { GARMENT_PHOTO } from '@/components/model/PhotoModelViewer';
import { MODEL_WEARING } from '@/components/model/PhotoStudioViewer';

const DEFAULT_MODEL = {
  skinToneId: 'medium_warm',
  skinHex: '#C8956C',
  hairColorId: 'dark_brown',
  hairHex: '#2C1810',
  hairStyleId: 'classic_bun',
  poseId: 'standing',
  morphTargets: { faceWidth: 0, bodyWidth: 0 },
};

const DEFAULT_GARMENT = {
  garmentId: 'lehenga_bridal',
  colors: { base: '#8B1A1A', blouse: '#6B1225', border: '#C5962D', dupatta: '#A82030', embroidery: '#D4AF37' },
  patternId: 'zari',
  sizeId: 'M',
};

const DEFAULT_JEWELLERY = {
  necklaceId: 'rani_haar',
  earringId: 'jhumka',
  maangtikkaId: 'maangtikka_simple',
  banglesId: null,
  waistbeltId: null,
  payalId: null,
  necklaceColors: { metal: '#D4AF37', stone: '#CC0000' },
  earringColors: { metal: '#D4AF37', stone: '#CC0000' },
};

export default function HomePage() {
  const featuredOccasions = OCCASIONS.slice(0, 6);
  const featuredGarments = GARMENTS.slice(0, 8);
  // Gallery: show wearing shots first (model photos), then garment close-ups
  const wearingEntries = GARMENTS
    .filter(g => MODEL_WEARING[g.id])
    .map(g => ({ id: g.id, name: g.name, subcategory: g.subcategory, src: MODEL_WEARING[g.id] }));
  const garmentEntries = GARMENTS
    .filter(g => GARMENT_PHOTO[g.id] && !MODEL_WEARING[g.id])
    .slice(0, Math.max(0, 12 - wearingEntries.length))
    .map(g => ({ id: g.id, name: g.name, subcategory: g.subcategory, src: GARMENT_PHOTO[g.id] }));
  const galleryItems = [...wearingEntries, ...garmentEntries].slice(0, 12);

  return (
    <div className="home-page">

      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-eyebrow">India&apos;s Virtual Fashion Studio</p>
          <h1 className="hero-headline">
            Your perfect look,<br />
            <em>designed by you</em>
          </h1>
          <p className="hero-sub">
            Drape a saree, style a lehenga, layer jewellery from every tradition —
            and see it on your model in real time.
            Every colour, every garment, every jewel. Yours to choose.
          </p>
          <div className="hero-actions">
            <Link href="/studio" className="btn-gold hero-cta">
              Open the Studio
            </Link>
            <Link href="/occasions" className="btn-outline hero-cta-2">
              Browse Occasions
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><strong>35+</strong><span>Garment styles</span></div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><strong>12</strong><span>Skin tones</span></div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><strong>30+</strong><span>Jewellery pieces</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-model-frame">
            <img
              src="/fashion-assets/wearing/wearing-pink-sangeet.png"
              alt="Indian woman wearing blush pink sangeet lehenga"
              className="hero-garment-photo"
            />
          </div>
          <div className="hero-model-label">
            <span>Blush Sangeet Lehenga · Gold Zari · Rani Haar</span>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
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

      {/* ── OCCASIONS ── */}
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

      {/* ── GARMENTS ── */}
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
              {GARMENT_PHOTO[g.id] ? (
                <div className="garment-photo-home">
                  <img src={GARMENT_PHOTO[g.id]} alt={g.name} />
                </div>
              ) : (
                <div className="garment-swatch-home" style={{ background: g.baseColor }} />
              )}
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

      {/* ── PHOTO GALLERY ── */}
      <section className="gallery-section">
        <div className="section-header">
          <h2 className="section-title">The Collection</h2>
          <p className="section-sub">Photorealistic Indian fashion — every garment studio-ready</p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map(item => (
            <Link
              key={item.id}
              href={`/studio?garment=${item.id}`}
              className="gallery-item"
              title={item.name}
            >
              <img src={item.src} alt={item.name} />
              <div className="gallery-item-overlay">
                <span className="gallery-item-name">{item.name}</span>
                <span className="gallery-item-cat">{item.subcategory}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="section-cta">
          <Link href="/studio" className="btn-gold">Try Any Look in Studio</Link>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section">
        <div className="section-header">
          <h2 className="section-title">Your Style, Your Rules</h2>
          <p className="section-sub">No account. No subscription. No waiting.</p>
        </div>
        <div className="how-steps">
          {HOW_STEPS.map((s, i) => (
            <div key={i} className="how-step">
              <div className="how-step-num">{i + 1}</div>
              <h3 className="how-step-title">{s.title}</h3>
              <p className="how-step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── STUDIO CTA ── */}
      <section className="studio-cta-section">
        <div className="studio-cta-inner">
          <p className="studio-cta-eyebrow">Your Personal Fashion Studio</p>
          <h2 className="studio-cta-headline">Every great look starts here</h2>
          <p className="studio-cta-sub">
            Choose your skin tone, drape your favourite saree, layer jewellery from every tradition —
            then save your look to your private Lookbook.
          </p>
          <Link href="/studio" className="btn-gold studio-cta-btn">
            Start Styling
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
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
            © 2026 ShrungaarAI · Celebrating the beauty of Indian fashion.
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

const HOW_STEPS = [
  {
    title: 'Choose your model',
    desc: 'Pick a skin tone and hair style that reflects you.',
  },
  {
    title: 'Select a garment',
    desc: 'Browse sarees, lehengas, anarkalis, suits and more.',
  },
  {
    title: 'Customise every colour',
    desc: 'Edit blouse, skirt, border, embroidery — any region you like.',
  },
  {
    title: 'Add jewellery',
    desc: 'Layer necklace, earrings, maangtikka, bangles and payal.',
  },
];
