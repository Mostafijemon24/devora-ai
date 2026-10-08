/**
 * RFC4122-ish v4 UUID generator that works on Hermes without extra native deps.
 * Sufficient for mock/dev identifiers; the backend will issue real IDs later.
 */
export function uuidv4(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const rand = (Math.random() * 16) | 0;
    const value = char === 'x' ? rand : (rand & 0x3) | 0x8;
    return value.toString(16);
  });
}
