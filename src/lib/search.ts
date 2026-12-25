/** Every word typed must appear somewhere in the item's text. */
export function matches(query: string, ...fields: readonly (string | readonly string[])[]): boolean {
  const text = fields.flat().join(' ').toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((word) => text.includes(word));
}
