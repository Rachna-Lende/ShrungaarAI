import type { ComposedLook } from './composeLook';
import { renderLook } from './exportLook';

/** One picture with several looks side by side, to send to family and friends. */
export async function renderCard(heading: string, looks: readonly { label: string; look: ComposedLook }[]): Promise<Blob> {
  const images = await Promise.all(looks.map(async (l) => createImageBitmap(await renderLook(l.look))));
  const w = 360;
  const h = 540;
  const gap = 20;
  const canvas = document.createElement('canvas');
  canvas.width = looks.length * (w + gap) + gap;
  canvas.height = h + 150;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f8f3ea';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6a1b35';
  ctx.font = '600 34px Georgia, serif';
  ctx.fillText(heading, canvas.width / 2, 52);
  looks.forEach((l, i) => {
    const x = gap + i * (w + gap);
    ctx.drawImage(images[i], x, 76, w, h);
    ctx.fillText(`${i + 1}`, x + 24, 116);
    ctx.font = '600 20px Georgia, serif';
    ctx.fillText(l.label, x + w / 2, h + 106, w);
    ctx.font = '600 34px Georgia, serif';
  });
  ctx.fillStyle = '#74666a';
  ctx.font = '16px sans-serif';
  ctx.fillText('Shrungaar AI · AI-generated preview', canvas.width / 2, canvas.height - 14);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Export failed'))), 'image/png'));
}

/** Shares the file where the device allows it, otherwise downloads it. */
export async function shareImage(blob: Blob, name: string): Promise<void> {
  const file = new File([blob], name, { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file] });
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}
