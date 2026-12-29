import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import { REGIONS } from '../../data/heritage';

export const metadata = {
  title: 'श्रृंगार AI — भारतीय दुल्हन श्रृंगार स्टूडियो',
  description: 'भारतीय दुल्हन के पहनावे और गहने अलग-अलग रंग और कद की मॉडलों पर आज़माइए।',
  alternates: { canonical: '/hi', languages: { 'en-IN': '/', 'hi-IN': '/hi' } },
};

const NAMES: Record<string, string> = {
  maharashtra: 'महाराष्ट्र', gujarat: 'गुजरात', rajasthan: 'राजस्थान', punjab: 'पंजाब', 'west-bengal': 'पश्चिम बंगाल',
  'uttar-pradesh': 'उत्तर प्रदेश', 'tamil-nadu': 'तमिलनाडु', kerala: 'केरल', assam: 'असम',
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="page" lang="hi">
        <h1>आपकी शादी। आपकी विरासत। आपका श्रृंगार।</h1>
        <p>भारतीय दुल्हन के पहनावे देखिए, अपनी पसंद का रूप खोजिए और अपना पूरा श्रृंगार तैयार कीजिए।</p>
        <p className="cta">
          <Link className="btn" href="/studio">मुफ़्त में सजाना शुरू करें</Link>
          <Link className="btn btn-quiet" href="/stylist">तीन रूप सुझाएँ</Link>
        </p>
        <p className="fine">सभी तस्वीरें AI से बनी झलक हैं; असली कपड़ा या फ़िटिंग अलग हो सकती है। अभी बाकी पन्ने अंग्रेज़ी में हैं।</p>
        <h2>परंपरा से शुरू करें</h2>
        <ul className="region-links">
          {REGIONS.map((r) => (
            <li key={r.slug}><Link href={`/heritage/${r.slug}`}><strong>{NAMES[r.slug]}</strong><span lang="en">{r.textile}</span></Link></li>
          ))}
        </ul>
      </main>
    </>
  );
}
