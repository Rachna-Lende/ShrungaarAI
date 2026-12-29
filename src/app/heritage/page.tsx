import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import { BRIDAL_LOOKS } from '../../data/bridal';
import { REGIONS } from '../../data/heritage';

export const metadata = {
  title: 'Bridal Heritage of India — Shrungaar AI',
  description: 'Regional Indian bridal textiles and jewellery, with looks you can try in the styling studio.',
  alternates: { canonical: '/heritage' },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <h1>Bridal Heritage of India</h1>
        <p>Regional collections you can try on today. Wedding dress differs between communities and families within every state, so treat each look as one starting point.</p>
        <ul className="region-grid">
          {REGIONS.map((r) => (
            <li key={r.slug}>
              <Link href={`/heritage/${r.slug}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/assets/thumbs/model-h-${BRIDAL_LOOKS.find((l) => l.id === r.lookId)!.garmentId}.webp`} alt={`${r.textile} on a model`} loading="lazy" />
                <strong>{r.name}</strong>
                <span>{r.textile}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
