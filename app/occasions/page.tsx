'use client';
import Link from 'next/link';
import { OCCASIONS, GARMENTS } from '@/lib/catalogue';
import { GARMENT_PHOTO } from '@/components/model/PhotoModelViewer';

const OCCASION_DETAIL: Record<string, { desc: string; icon: string; palette: string[] }> = {
  wedding:    { desc: 'The grandest day — heavy silks, full bridal jewellery, deepest reds and crimsons.', icon: '◈', palette: ['#8B1A1A','#C5962D','#4A0D1C'] },
  reception:  { desc: 'Glamorous and contemporary — indo-western cuts, velvet lehengas, statement pieces.', icon: '◇', palette: ['#2D1B2E','#C5962D','#1A5C45'] },
  sangeet:    { desc: 'Dance the night in silk — bright colours, easy drapes, swinging chandbalis.', icon: '◉', palette: ['#6B1F3A','#FF9933','#B8860B'] },
  mehndi:     { desc: 'Yellows and greens — the morning ritual. Flowy sharara sets and block prints.', icon: '◈', palette: ['#B8860B','#1A5C45','#FF9933'] },
  haldi:      { desc: 'Sunshine yellows and marigold oranges. Light fabrics that move with you.', icon: '◇', palette: ['#B8860B','#FF9933','#CC6600'] },
  engagement: { desc: 'Make your first impression unforgettable — pastels, purples, and pearl jewellery.', icon: '◉', palette: ['#3B0764','#E8A0B8','#C5962D'] },
  festival:   { desc: 'Bold colours, prints, and joy — Diwali, Dussehra, Navratri and beyond.', icon: '◈', palette: ['#CC6600','#B22222','#1A5C45'] },
  navratri:   { desc: 'Nine nights, nine colours — chaniya cholis, mirror work, whirling skirts.', icon: '◇', palette: ['#FF6B00','#FFD700','#CC4400'] },
  party:      { desc: 'Evening cocktails and rooftop celebrations — plunge necklaces and mermaid gowns.', icon: '◉', palette: ['#1A0D1E','#C5962D','#2D1B2E'] },
  office:     { desc: 'Elevated everyday — straight-cut suits, palazzo sets, and minimal jewellery.', icon: '◈', palette: ['#2A1430','#B8860B','#3D1F47'] },
  casual:     { desc: 'Relaxed and beautiful — cotton kurtas, printed dupattas, light silver jewellery.', icon: '◇', palette: ['#5C3317','#D4A87A','#1A5C45'] },
  formal:     { desc: 'Black tie with a desi edge — classic silhouettes with Indian embroidery details.', icon: '◉', palette: ['#0E3828','#C5962D','#2D1B2E'] },
};

export default function OccasionsPage() {
  return (
    <div className="occasions-page">
      <div className="occasions-header">
        <h1 className="occasions-title">Dress for Every Occasion</h1>
        <p className="occasions-sub">
          Every Indian occasion has its own palette, its own energy. Find yours.
        </p>
      </div>

      <div className="occasions-grid">
        {OCCASIONS.map(occ => {
          const detail = OCCASION_DETAIL[occ.id];
          const suggestedGarments = GARMENTS
            .filter(g => g.occasion?.includes(occ.id))
            .slice(0, 3);

          return (
            <div key={occ.id} className="occasion-detail-card" style={{ '--occ-color': occ.color } as React.CSSProperties}>
              <div className="occasion-detail-top">
                <div className="occasion-detail-palette">
                  {(detail?.palette ?? [occ.color]).map((c, i) => (
                    <span key={i} className="occasion-palette-dot" style={{ background: c }} />
                  ))}
                </div>
                <h2 className="occasion-detail-name">{occ.label}</h2>
                <p className="occasion-detail-desc">{detail?.desc ?? ''}</p>
              </div>

              {suggestedGarments.length > 0 && (
                <div className="occasion-suggested">
                  <p className="occasion-suggested-label">Suggested looks:</p>
                  <div className="occasion-suggested-list">
                    {suggestedGarments.map(g => (
                      <Link
                        key={g.id}
                        href={`/studio?garment=${g.id}&occasion=${occ.id}`}
                        className="occasion-suggested-item"
                      >
                        {GARMENT_PHOTO[g.id] ? (
                          <span className="occasion-suggested-swatch occasion-suggested-swatch--photo">
                            <img src={GARMENT_PHOTO[g.id]} alt={g.name} />
                          </span>
                        ) : (
                          <span
                            className="occasion-suggested-swatch"
                            style={{ background: g.baseColor }}
                          />
                        )}
                        <span className="occasion-suggested-name">{g.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <Link
                href={`/studio?occasion=${occ.id}`}
                className="btn-gold occasion-cta"
                style={{ background: occ.color, borderColor: occ.color } as React.CSSProperties}
              >
                Style for {occ.label}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
