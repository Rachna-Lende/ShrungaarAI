import Link from 'next/link';

const traditions = [
  'Maharashtrian', 'South Indian', 'Bengali', 'Punjabi',
  'Rajasthani', 'Gujarati', 'Kashmiri', 'Assamese',
  'Malayali', 'Christian', 'Muslim', 'Parsi',
];

const features = [
  {
    icon: '◈',
    title: 'AI Bridal Model',
    desc: 'Upload your photo. See yourself in hundreds of authentic Indian bridal looks — with your face, your skin tone, your identity.',
  },
  {
    icon: '◇',
    title: 'Complete Look Lab',
    desc: 'Mix lehenga, jewellery, makeup and hairstyle independently. Change one element without losing the rest.',
  },
  {
    icon: '◉',
    title: 'Regional Intelligence',
    desc: 'Paithani. Kanjeevaram. Banarasi. Panetar. Every Indian tradition, researched and styled accurately.',
  },
  {
    icon: '◈',
    title: 'Wedding Wardrobe',
    desc: 'Plan every function — Haldi to Reception — with coordinated looks, budget tracking and a shareable lookbook.',
  },
];

export default function HomePage() {
  return (
    <div style={{ backgroundColor: 'var(--ivory)', minHeight: '100vh' }}>

      {/* Nav */}
      <nav style={{ borderBottom: '1px solid rgba(184,145,74,0.2)', backgroundColor: 'var(--ivory)' }}
        className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="editorial-serif text-2xl" style={{ color: 'var(--burgundy)', letterSpacing: '0.08em' }}>
          BRIDALVERSE
        </div>
        <div className="hidden md:flex items-center gap-8 font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--warm-gray)' }}>
          <Link href="/discover" className="hover:text-gold transition-colors">Discover</Link>
          <Link href="/look-lab" className="hover:text-gold transition-colors">Look Lab</Link>
          <Link href="/regional" className="hover:text-gold transition-colors">Regional</Link>
          <Link href="/my-model" className="hover:text-gold transition-colors">My Model</Link>
          <Link href="/planner" className="hover:text-gold transition-colors">Planner</Link>
        </div>
        <Link href="/my-model" className="btn-primary font-sans-ui text-xs">
          Create My Look
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ backgroundColor: 'var(--espresso)', minHeight: '92vh' }}>
        {/* Warm overlay pattern */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(ellipse at 20% 50%, #B8914A 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, #6B1A2A 0%, transparent 50%)',
        }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-36 flex flex-col items-center text-center">
          <p className="font-sans-ui text-xs tracking-widest uppercase mb-6" style={{ color: 'var(--gold)', opacity: 0.8 }}>
            The AI Indian Bridal Fashion House
          </p>
          <h1 className="editorial-serif text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight" style={{ color: '#FAF7F2' }}>
            Every bride deserves<br />
            <em style={{ color: 'var(--gold)' }}>to see herself</em><br />
            beautifully.
          </h1>
          <p className="font-sans-ui text-base md:text-lg max-w-xl mb-12 leading-relaxed" style={{ color: 'rgba(250,247,242,0.65)' }}>
            Upload your photograph. Discover how you could look on your wedding day.
            Experiment with hundreds of authentic Indian bridal styles.
            Build your complete bridal identity — before buying anything.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Link href="/my-model" className="btn-primary font-sans-ui">
              Create My Bridal Look
            </Link>
            <Link href="/discover" className="btn-outline font-sans-ui" style={{ color: 'var(--gold)', borderColor: 'var(--gold)' }}>
              Explore Bridal Styles
            </Link>
          </div>
          <p className="font-sans-ui text-xs mt-8" style={{ color: 'rgba(250,247,242,0.35)' }}>
            Free to explore · AI-powered · 16 regional traditions
          </p>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to bottom, transparent, var(--ivory))' }} />
      </section>

      {/* Traditions strip */}
      <section style={{ backgroundColor: 'var(--champagne)', borderTop: '1px solid rgba(184,145,74,0.15)', borderBottom: '1px solid rgba(184,145,74,0.15)' }}
        className="py-5 overflow-hidden">
        <div className="flex gap-10 items-center px-6 overflow-x-auto no-scrollbar">
          <span className="font-sans-ui text-xs tracking-widest uppercase whitespace-nowrap" style={{ color: 'var(--gold)' }}>
            16 Traditions
          </span>
          {traditions.map(t => (
            <span key={t} className="font-sans-ui text-xs tracking-wider uppercase whitespace-nowrap" style={{ color: 'var(--warm-gray)' }}>
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <div className="divider-ornament mb-8">
            <span className="font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--gold)' }}>What BridalVerse does</span>
          </div>
          <h2 className="editorial-serif text-4xl md:text-5xl" style={{ color: 'var(--espresso)' }}>
            Your bridal dream,<br /><em style={{ color: 'var(--burgundy)' }}>fully realized</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map(f => (
            <div key={f.title} className="p-8" style={{ backgroundColor: 'var(--cream)', border: '1px solid rgba(184,145,74,0.15)' }}>
              <div className="text-3xl mb-4" style={{ color: 'var(--gold)' }}>{f.icon}</div>
              <h3 className="editorial-serif text-xl mb-3" style={{ color: 'var(--espresso)' }}>{f.title}</h3>
              <p className="font-sans-ui text-sm leading-relaxed" style={{ color: 'var(--warm-gray)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Model section */}
      <section style={{ backgroundColor: 'var(--espresso)' }} className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="divider-ornament mb-8" style={{ '--gold': 'var(--gold)' } as React.CSSProperties}>
            <span className="font-sans-ui text-xs tracking-widest uppercase" style={{ color: 'var(--gold)' }}>Personalized AI</span>
          </div>
          <h2 className="editorial-serif text-4xl md:text-5xl mb-6" style={{ color: '#FAF7F2' }}>
            See yourself as<br /><em style={{ color: 'var(--gold)' }}>the bride you imagined</em>
          </h2>
          <p className="font-sans-ui text-base mb-10 leading-relaxed" style={{ color: 'rgba(250,247,242,0.65)', maxWidth: '36rem', margin: '0 auto 2.5rem' }}>
            Upload your photograph and our AI creates personalized bridal previews that preserve
            your facial identity, skin tone, and natural features. Powered by Google Gemini.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 text-left">
            {['Your face. Your skin tone.', 'Complete look in seconds.', 'Private by default.'].map(t => (
              <div key={t} className="p-5" style={{ border: '1px solid rgba(184,145,74,0.25)', backgroundColor: 'rgba(184,145,74,0.05)' }}>
                <div className="w-6 h-px mb-4" style={{ backgroundColor: 'var(--gold)' }} />
                <p className="editorial-serif text-sm" style={{ color: 'rgba(250,247,242,0.85)' }}>{t}</p>
              </div>
            ))}
          </div>
          <Link href="/my-model" className="btn-primary font-sans-ui">
            Upload My Photo
          </Link>
          <p className="font-sans-ui text-xs mt-4" style={{ color: 'rgba(250,247,242,0.3)' }}>
            AI-generated visualizations · Images are private by default · You control your data
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="editorial-serif text-4xl md:text-5xl mb-4" style={{ color: 'var(--espresso)' }}>
            Your bridal dream.<br /><em style={{ color: 'var(--burgundy)' }}>Your way.</em>
          </h2>
          <p className="font-sans-ui text-sm mb-10 leading-relaxed" style={{ color: 'var(--warm-gray)' }}>
            Explore freely. No account needed to discover styles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/discover" className="btn-primary font-sans-ui">Start Exploring</Link>
            <Link href="/look-lab" className="btn-outline font-sans-ui">Open Look Lab</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(184,145,74,0.15)', backgroundColor: 'var(--cream)' }} className="py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="editorial-serif text-lg" style={{ color: 'var(--burgundy)' }}>BRIDALVERSE</div>
          <p className="font-sans-ui text-xs" style={{ color: 'var(--warm-gray)' }}>
            AI-generated visualizations are for inspiration only. Results may vary from real garments.
          </p>
          <p className="font-sans-ui text-xs" style={{ color: 'var(--warm-gray)' }}>© 2026 BridalVerse</p>
        </div>
      </footer>

    </div>
  );
}
