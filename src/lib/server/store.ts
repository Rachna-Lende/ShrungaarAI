// Local disk storage for generated images. Vercel's filesystem is read-only, so generation and approval run on your computer.
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { lookPath } from '../../data/assetManifest.ts';
import type { Job } from '../generation.ts';

const pendingDir = () => join(process.cwd(), 'generated-pending');
const approvedDir = () => join(process.cwd(), 'public', 'assets', 'generated');

const SAFE_ID = /^model-[a-z]__[a-z-]+__[a-z-]+(\+[a-z-]+)*$/;
function file(dir: string, id: string) {
  if (!SAFE_ID.test(id)) throw new Error('Invalid combination id');
  return join(dir, `${id}.webp`);
}

export const isApproved = (id: string) => existsSync(file(approvedDir(), id));
export const isPending = (id: string) => existsSync(file(pendingDir(), id));
export const readPending = (id: string) => readFileSync(file(pendingDir(), id));
export const listPending = () =>
  existsSync(pendingDir()) ? readdirSync(pendingDir()).filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5)) : [];

export function savePending(id: string, image: Buffer) {
  mkdirSync(pendingDir(), { recursive: true });
  writeFileSync(file(pendingDir(), id), image);
}
export function approve(id: string) {
  mkdirSync(approvedDir(), { recursive: true });
  renameSync(file(pendingDir(), id), file(approvedDir(), id));
}
export const discard = (id: string) => rmSync(file(pendingDir(), id), { force: true });

export const baseImage = (job: Job) => readFileSync(join(process.cwd(), 'public', lookPath(job.modelId, job.garmentId, 'none')));
