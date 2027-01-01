import Link from 'next/link';
import { redirect } from 'next/navigation';
import HeroPreview from '../components/HeroPreview';
import SiteHeader from '../components/SiteHeader';
import { REGIONS } from '../data/heritage';

export const metadata = { alternates: { canonical: '/' } };

const thumb = (model: string, garment: string) => `/assets/thumbs/${model}-${garment}.webp`;

const HERO = [
  { label: 'Before', image: thumb('model-f', 'white') },
  { label: 'Phulkari', image: thumb('model-f', 'punjabi-phulkari') },
  { label: 'Panetar', image: thumb('model-f', 'gujarati-panetar') },
  { label: 'Poshak', image: thumb('model-f', 'rajasthani-poshak') },
];

export default async function Page({ searchParams }: { searchParams: Promise<{ look?: string }> }) {
  // Links shared before the studio moved to /studio still open the look.
  const { look } = await searchParams;
  if (look) redirect(`/studio?look=${encodeURIComponent(look)}`);

  return (
    <>
      <SiteHeader />
      <main className="page">
        <section className="hero">
          <div>
            <p className="eyebrow">Every bride. Every shade. Every tradition.</p>
            <h1>Your Wedding. Your Heritage. Your Shrungaar.</h1>
            <p>Explore Indian bridal fashion, discover looks that celebrate your individuality, and put together your wedding ensemble.</p>
            <p className="cta">
              <Link className="btn btn-hero" href="/studio">Open the Studio — Free <span aria-hidden="true">→</span></Link>
              <Link className="btn btn-quiet" href="/heritage">Explore Bridal Traditions</Link>
            </p>
            <p className="fine">Nine women of different shades, heights and body shapes. All photographs are AI-generated previews, not a guarantee of how a garment will fit or look. <Link href="/guides/winter-wedding-guest-outfit-ideas">Wedding guest guide</Link> · <Link href="/about">About</Link> · <Link href="/privacy">Privacy</Link></p>
          </div>
          <div className="hero-side">
            <HeroPreview name="Kavya" looks={HERO} />
            <Link className="btn btn-hero btn-block" href="/studio">Try outfits in the Studio <span aria-hidden="true">→</span></Link>
          </div>
        </section>
        <section>
          <h2>Not sure where to start?</h2>
          <p><Link href="/stylist">Let the stylist suggest three complete looks</Link>, or <Link href="/planner">plan an outfit for every wedding occasion</Link>.</p>
        </section>
        <section>
          <h2>Start from a tradition</h2>
          <ul className="region-links">
            {REGIONS.map((r) => (
              <li key={r.slug}><Link href={`/heritage/${r.slug}`}><strong>{r.name}</strong><span>{r.textile}</span></Link></li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
