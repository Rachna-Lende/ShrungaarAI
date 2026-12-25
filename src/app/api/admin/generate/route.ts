import { timingSafeEqual } from 'node:crypto';
import { GARMENTS } from '../../../../data/garments';
import { jewelleryById } from '../../../../data/jewellery';
import { MODELS } from '../../../../data/models';
import { buildPrompt, ESTIMATED_USD_PER_IMAGE, planJobs, type Job } from '../../../../lib/generation';
import { editImage } from '../../../../lib/server/openai';
import { approve, baseImage, discard, isApproved, isPending, listPending, readPending, savePending } from '../../../../lib/server/store';

const fail = (error: string, status: number) => Response.json({ error }, { status });

function authorised(request: Request) {
  const expected = Buffer.from(process.env.ADMIN_TOKEN ?? '');
  const given = Buffer.from(request.headers.get('x-admin-token') ?? '');
  return expected.length > 0 && given.length === expected.length && timingSafeEqual(given, expected);
}

/** Never trust ids from the browser: every part must exist in the catalogue. */
function validJob(job: Job | undefined): Job | null {
  if (!job || !Array.isArray(job.worn)) return null;
  const known = MODELS.some((m) => m.id === job.modelId) && GARMENTS.some((g) => g.id === job.garmentId) && job.worn.every((w) => jewelleryById(w));
  return known ? planJobs([job.modelId], [job.garmentId], job.worn)[0] ?? null : null;
}

export async function POST(request: Request) {
  if (!process.env.ADMIN_TOKEN) return fail('Admin is switched off: set ADMIN_TOKEN in .env.local.', 503);
  if (!authorised(request)) return fail('Wrong admin password.', 401);
  const body = await request.json().catch(() => null);

  try {
    switch (body?.action) {
      case 'status':
        return Response.json({
          hasKey: !!process.env.OPENAI_API_KEY,
          writable: !process.env.VERCEL,
          usdPerImage: ESTIMATED_USD_PER_IMAGE,
          pending: listPending(),
        });
      case 'check': {
        const job = validJob(body.job);
        if (!job) return fail('Unknown combination.', 400);
        return Response.json({ exists: isApproved(job.id) || isPending(job.id) });
      }
      case 'generate': {
        const job = validJob(body.job);
        if (!job) return fail('Unknown combination.', 400);
        if (process.env.VERCEL) return fail('This server cannot save files. Run generation on your computer.', 409);
        if (isApproved(job.id) || isPending(job.id)) return Response.json({ id: job.id, skipped: true });
        if (!process.env.OPENAI_API_KEY) return fail('No OPENAI_API_KEY on the server, so nothing was generated.', 503);
        savePending(job.id, await editImage(baseImage(job), buildPrompt(job.garmentId, job.worn)));
        return Response.json({ id: job.id, skipped: false });
      }
      case 'preview':
        return new Response(new Uint8Array(readPending(body.id)), { headers: { 'content-type': 'image/webp' } });
      case 'approve':
        approve(body.id);
        return Response.json({ ok: true });
      case 'discard':
        discard(body.id);
        return Response.json({ ok: true });
      default:
        return fail('Unknown action.', 400);
    }
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Request failed.', 500);
  }
}
