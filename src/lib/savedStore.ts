import { parseSaved, type SavedLook } from './looks';

/** The same storage the studio uses, so looks saved anywhere show up everywhere. */
const STORE = 'shrungaar:v1';

function read(): Record<string, unknown> {
  try {
    return JSON.parse(localStorage.getItem(STORE) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

export const readSaved = (): SavedLook[] => parseSaved(read().saved);

export function addSaved(look: Omit<SavedLook, 'id'>): boolean {
  try {
    localStorage.setItem(STORE, JSON.stringify({ ...read(), saved: [...readSaved(), { ...look, id: crypto.randomUUID() }] }));
    return true;
  } catch {
    return false;
  }
}
