// Server only: the API key is read from the environment and never sent to the browser.
export async function editImage(base: Buffer, prompt: string): Promise<Buffer> {
  const form = new FormData();
  form.set('model', process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1');
  form.set('image', new Blob([new Uint8Array(base)], { type: 'image/webp' }), 'base.webp');
  form.set('prompt', prompt);
  form.set('size', '1024x1536');
  form.set('input_fidelity', 'high');
  form.set('output_format', 'webp');
  const res = await fetch('https://api.openai.com/v1/images/edits', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: form,
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.error?.message ?? `OpenAI request failed (${res.status})`);
  const data = body?.data?.[0]?.b64_json;
  if (!data) throw new Error('OpenAI returned no image');
  return Buffer.from(data, 'base64');
}
