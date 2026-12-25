'use client';

import { BRIDAL_LOOKS, type BridalLook } from '../data/bridal';
import { jewelleryById } from '../data/jewellery';
import type { ModelId } from '../data/models';

export default function BridalStudio({ modelId, onWear }: { modelId: ModelId; onWear: (look: BridalLook) => void }) {
  return (
    <section aria-label="Bridal studio">
      <h2>Bridal looks</h2>
      <p className="empty">Starting looks built from the pieces available now. Customs differ between families and communities.</p>
      <ul className="bridal">
        {BRIDAL_LOOKS.map((look) => (
          <li key={look.id}>
            <button type="button" className="card" data-bridal={look.id} onClick={() => onWear(look)}>
              <span className="card-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/assets/thumbs/${modelId}-${look.garmentId}.webp`} alt="" width={240} height={360} loading="lazy" />
              </span>
              <span className="bridal-text">
                <strong>{look.name}</strong>
                <small>{look.worn.map((id) => jewelleryById(id)!.name).filter((n, i, all) => all.indexOf(n) === i).join(', ')}</small>
                {look.missing && <small className="missing">Not yet available: {look.missing}</small>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
