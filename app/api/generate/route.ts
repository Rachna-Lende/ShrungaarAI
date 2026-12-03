import { NextRequest, NextResponse } from 'next/server';
import https from 'node:https';
import { readFileSync } from 'node:fs';

let httpsAgent: https.Agent;
try {
  const ca = readFileSync('C:\\SanskritClaude\\avg-root.pem');
  httpsAgent = new https.Agent({ ca: [ca] });
} catch {
  httpsAgent = new https.Agent();
}

function geminiRequest(prompt: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY!;
  const body = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.9, maxOutputTokens: 2048 },
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) },
        agent: httpsAgent,
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
          try {
            const json = JSON.parse(data);
            if (json.error) return reject(new Error(`${json.error.code}: ${json.error.message}`));
            const text = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
            resolve(text);
          } catch (e) {
            reject(new Error('Failed to parse Gemini response'));
          }
        });
      }
    );
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, type } = body as { prompt: string; type: 'look' | 'outfit' | 'jewellery' };

    if (!prompt) return NextResponse.json({ error: 'prompt required' }, { status: 400 });

    const systemContext = `You are a luxury Indian bridal styling expert.
You generate detailed, beautiful descriptions of Indian bridal looks for visualization.
Always include: outfit details, fabric, embroidery, colors, jewellery, makeup, hairstyle, and estimated budget range.
Be specific about regional traditions when mentioned. Respect all Indian traditions equally.
Never lighten or darken skin tone descriptions. Celebrate all complexions equally.`;

    const fullPrompt = type === 'look'
      ? `${systemContext}\n\nGenerate a complete Indian bridal look for: ${prompt}\n\nProvide a JSON response with: outfit, fabric, colors, embroidery, jewellery, makeup, hairstyle, accessories, estimatedBudgetINR (range like "2,00,000-5,00,000"), stylingNotes, whyItWorks`
      : `${systemContext}\n\nDescribe in detail: ${prompt}`;

    const text = await geminiRequest(fullPrompt);

    if (type === 'look') {
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return NextResponse.json({ success: true, data: JSON.parse(jsonMatch[0]), raw: text });
        }
      } catch {}
    }

    return NextResponse.json({ success: true, data: text });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Generation failed';
    console.error('Gemini error:', msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
