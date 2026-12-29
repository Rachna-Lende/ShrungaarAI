import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/SiteHeader';
import { BRIDAL_LOOKS } from '../../../data/bridal';
import { REGIONS } from '../../../data/heritage';
import { jewelleryById } from '../../../data/jewellery';
import { MODELS } from '../../../data/models';
import { cleanWorn, encodeLook } from '../../../lib/looks';

interface Props {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => REGIONS.map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const region = REGIONS.find((r) => r.slug === slug);
  return region && {
    title: `${region.name} bridal look: ${region.textile} — Shrungaar AI`,
    description: region.about.slice(0, 155),
    alternates: { canonical: `/heritage/${slug}` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const region = REGIONS.find((r) => r.slug === slug);
  if (!region) notFound();
  const look = BRIDAL_LOOKS.find((l) => l.id === region.lookId)!;
  const worn = cleanWorn(look.worn);

  return (
    <>
      <SiteHeader />
      <main className="page">
        <p className="eyebrow"><Link href="/heritage">Bridal Heritage of India</Link></p>
        <h1>{region.name}: {region.textile}</h1>
        <p>{region.about}</p>
        <h2>Jewellery in this look</h2>
        <ul className="pieces">{worn.map((id) => <li key={id}>{jewelleryById(id)!.name}</li>)}</ul>
        {look.missing && <p className="fine">Customary pieces not in our catalogue yet: {look.missing}.</p>}
        <h2>Try it on</h2>
        <ul className="try-grid">
          {MODELS.map((m) => (
            <li key={m.id}>
              <Link href={`/studio?look=${encodeLook({ modelId: m.id, garmentId: look.garmentId, worn })}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/assets/thumbs/${m.id}-${look.garmentId}.webp`} alt={`${m.name} in ${region.textile}`} loading="lazy" />
                <strong>Start styling {m.name}</strong>
                <span>{m.descriptor}</span>
              </Link>
            </li>
          ))}
        </ul>
        <h2>Further reading</h2>
        <ul>{region.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener noreferrer" target="_blank">{s.title}</a></li>)}</ul>
      </main>
    </>
  );
}
