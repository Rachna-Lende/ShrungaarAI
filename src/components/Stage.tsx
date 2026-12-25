'use client';

import { useState } from 'react';
import type { ComposedLook } from '../lib/composeLook';
import { layerStyle } from '../lib/layerStyle';

/** The photograph with its jewellery. It keeps the photo's 2:3 shape, so layer percentages line up. */
export default function Stage({ look, alt, style }: { look: ComposedLook; alt: string; style?: React.CSSProperties }) {
  const [failed, setFailed] = useState<string | null>(null);
  return (
    <div className="stage" style={style}>
      {failed === look.image ? (
        <span className="asset-missing" role="alert">
          This look could not be loaded.
          <small>{look.image}</small>
        </span>
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="look" src={look.image} alt={alt} data-look={look.image} onError={() => setFailed(look.image)} />
          {look.layers.map((l) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l.key} className="layer" data-layer={l.jewelleryId} src={l.art} alt="" style={layerStyle(l)} />
          ))}
        </>
      )}
    </div>
  );
}
