import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../../../components/SiteHeader';

const D: {
  title: string; desc: string; intro: string;
  sections: { h: string; p?: string[]; rows?: string[][] }[];
  faqs: string[][]; links: string[][];
} = {
  "title": "Winter Wedding Guest Outfit Ideas: What to Wear and How to Stay Warm",
  "desc": "Saree, lehenga and suit ideas for a winter wedding guest: warm fabrics, deep colours, layering tricks and jewellery that suits each look.",
  "intro": "Winter wedding season is kind to heavy fabrics and deep colours, and hard on bare arms at an outdoor function. Here is how to dress for both.",
  "sections": [
    {
      "h": "Fabrics that hold warmth",
      "rows": [
        [
          "Fabric",
          "Good for"
        ],
        [
          "Velvet",
          "Evening receptions, blouses and shawls"
        ],
        [
          "Banarasi silk",
          "The wedding ceremony"
        ],
        [
          "Kanjeevaram silk",
          "Daytime rituals and temple weddings"
        ],
        [
          "Brocade",
          "Jackets and lehengas"
        ]
      ]
    },
    {
      "h": "Colours by function",
      "p": [
        "Yellows and oranges for haldi, greens for mehendi, jewel tones such as wine, emerald and navy for the reception. Ask about family customs: some prefer guests to avoid red, white or black."
      ]
    },
    {
      "h": "Layer without hiding the outfit",
      "p": [
        "Try a full-sleeve or high-neck blouse, a velvet shawl worn as a second dupatta, a long brocade jacket over a lehenga, or thermals cut to stay out of sight."
      ]
    },
    {
      "h": "Jewellery",
      "p": [
        "With a high neckline, choose statement earrings or a long necklace. With a heavy silk saree, one strong piece often looks better than everything at once."
      ]
    }
  ],
  "faqs": [
    [
      "What should a guest wear to a winter wedding?",
      "A silk or velvet saree, lehenga or suit with a layer you can keep on outdoors."
    ],
    [
      "Can I preview colours before buying?",
      "You can try looks on models in the studio. It is a preview, not a guarantee of fit."
    ]
  ],
  "links": [
    [
      "/studio",
      "Try looks in the studio"
    ],
    [
      "/planner",
      "Plan your functions"
    ],
    [
      "/heritage",
      "Bridal traditions by region"
    ]
  ]
};

export const metadata: Metadata = {
  title: D.title,
  description: D.desc,
  alternates: { canonical: 'https://shrungaarai.in/guides/winter-wedding-guest-outfit-ideas' },
  openGraph: { title: D.title, description: D.desc, url: 'https://shrungaarai.in/guides/winter-wedding-guest-outfit-ideas', type: 'article' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Article', headline: D.title, description: D.desc, datePublished: '2027-01-01', url: 'https://shrungaarai.in/guides/winter-wedding-guest-outfit-ideas', author: { '@type': 'Organization', name: 'Shrungaar AI' }, publisher: { '@type': 'Organization', name: 'Shrungaar AI', url: 'https://shrungaarai.in' } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://shrungaarai.in' }, { '@type': 'ListItem', position: 2, name: D.title, item: 'https://shrungaarai.in/guides/winter-wedding-guest-outfit-ideas' }] },
    { '@type': 'FAQPage', mainEntity: D.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};

export default function Page() {
  return (
    <>
    <SiteHeader />
    <main className="page" style={{ lineHeight: 1.8 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <h1 style={{ fontSize: 'clamp(24px,5vw,34px)', fontWeight: 800, lineHeight: 1.25, marginBottom: 16 }}>{D.title}</h1>
        <p>{D.intro}</p>
        {D.sections.map((s) => (
          <section key={s.h}>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: '28px 0 10px' }}>{s.h}</h2>
            {s.p?.map((t) => <p key={t} style={{ marginBottom: 10 }}>{t}</p>)}
            {s.rows && (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>
                    {s.rows.map((r, i) => (
                      <tr key={r[0]}>
                        {r.map((c, j) => <td key={j} style={{ borderBottom: '1px solid rgba(128,128,128,0.35)', padding: '8px 6px', fontWeight: i === 0 ? 700 : 400 }}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
        <h2 style={{ fontSize: 22, fontWeight: 700, margin: '28px 0 10px' }}>Questions people ask</h2>
        {D.faqs.map(([q, a]) => (
          <div key={q} style={{ marginBottom: 14 }}>
            <h3 style={{ fontWeight: 700 }}>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
        <h2 style={{ fontSize: 22, fontWeight: 700, margin: '28px 0 10px' }}>Read next</h2>
        <ul>
          {D.links.map(([href, label]) => <li key={href}><Link href={href} style={{ textDecoration: 'underline' }}>{label}</Link></li>)}
        </ul>
      </article>
    </main>
    </>
  );
}
