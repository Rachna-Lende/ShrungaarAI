import type { Layer } from './composeLook.ts';

export const layerStyle = (l: Layer) => ({
  left: `${l.left}%`,
  top: `${l.top}%`,
  width: `${l.width}%`,
  transform: `translate(-50%, ${-l.originY * 100}%)${l.rotate ? ` rotate(${l.rotate}deg)` : ''}${l.mirror ? ' scaleX(-1)' : ''}`,
});
