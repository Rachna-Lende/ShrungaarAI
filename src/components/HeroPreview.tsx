'use client';

import { useState } from 'react';

interface HeroLook {
  label: string;
  image: string;
}

/** The same woman before and after, so visitors see what the studio does. */
export default function HeroPreview({ name, looks }: { name: string; looks: readonly HeroLook[] }) {
  const [at, setAt] = useState(1);
  return (
    <figure className="hero-preview">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={looks[at].image} alt={`${name} wearing ${looks[at].label}`} />
      <figcaption role="group" aria-label={`Change ${name}'s outfit`}>
        {looks.map((l, i) => (
          <button key={l.image} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{l.label}</button>
        ))}
      </figcaption>
    </figure>
  );
}
