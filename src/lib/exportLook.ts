import type { ComposedLook } from './composeLook';

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });

/** Draws the look exactly as the preview shows it and returns a PNG. */
export async function renderLook(look: ComposedLook): Promise<Blob> {
  const [photo, ...art] = await Promise.all([load(look.image), ...look.layers.map((l) => load(l.art))]);
  const canvas = document.createElement('canvas');
  canvas.width = photo.naturalWidth;
  canvas.height = Math.round(photo.naturalWidth * 1.5);
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(photo, 0, 0, canvas.width, canvas.height);
  ctx.shadowColor = 'rgba(60, 30, 10, 0.45)';
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 2;
  look.layers.forEach((l, i) => {
    const w = (l.width / 100) * canvas.width;
    const h = (w * art[i].naturalHeight) / art[i].naturalWidth;
    const x = (l.left / 100) * canvas.width;
    const top = (l.top / 100) * canvas.height - l.originY * h;
    ctx.save();
    // Same order as the CSS transform: turn around the art's centre, then mirror.
    ctx.translate(x, top + h / 2);
    ctx.rotate((l.rotate * Math.PI) / 180);
    if (l.mirror) ctx.scale(-1, 1);
    ctx.drawImage(art[i], -w / 2, -h / 2, w, h);
    ctx.restore();
  });
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Export failed'))), 'image/png'));
}
