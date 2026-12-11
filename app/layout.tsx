import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ShrungaarAI — Indian Fashion Creation Studio',
  description: 'Design your perfect Indian look — sarees, lehengas, jewellery, and more. Completely free, no account needed. Powered by SVG-based virtual dressing.',
  keywords: ['Indian fashion', 'lehenga designer', 'saree styling', 'virtual try-on India', 'bridal lehenga', 'Indian jewellery', 'outfit planner India'],
  openGraph: {
    title: 'ShrungaarAI — Indian Fashion Creation Studio',
    description: 'Create beautiful Indian looks with our virtual fashion studio.',
    url: 'https://shrungaar-ai.vercel.app',
    type: 'website',
  },
  alternates: { canonical: 'https://shrungaar-ai.vercel.app' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}

function Nav() {
  return (
    <nav className="shrungaar-nav">
      <div className="nav-inner">
        <a href="/" className="nav-brand">
          <span className="nav-brand-script">श्रृंगार</span>
          <span className="nav-brand-latin">ShrungaarAI</span>
        </a>
        <div className="nav-links">
          <a href="/studio" className="nav-link">Create Look</a>
          <a href="/occasions" className="nav-link">Occasions</a>
          <a href="/lookbook" className="nav-link">My Lookbook</a>
        </div>
        <a href="/studio" className="btn-gold nav-cta">
          Start Creating
        </a>
      </div>
    </nav>
  );
}
