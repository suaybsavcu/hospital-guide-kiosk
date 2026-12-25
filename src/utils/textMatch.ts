/**
 * Case- and accent-insensitive form used on both sides of keyword matching.
 *
 * Plain toLowerCase() is wrong for Turkish: "BAYILDI" becomes "bayildi", which does not
 * contain "bayıldı", so an emergency typed in capitals was missed. Folding also lets
 * "gogus agrisi" match "göğüs ağrısı" and drops Arabic vowel marks and hamza seats.
 */
export function foldText(input: string): string {
  return input
    .replace(/[İIı]/g, 'i')
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const LETTER = /\p{L}/u;
const ARABIC = /\p{Script=Arabic}/u;

/**
 * Whether folded `text` contains `term` at the start of a word, so suffixes still match
 * ("diz" in "dizim") but the middle of a word does not ("inme" in "dinmeyen"). Terms of one
 * or two letters must be a whole word: Kurdish "ta" (fever) would match "tansiyon".
 * Arabic attaches prefixes (ال، و، ب) to words, so there the term may start anywhere.
 */
export function containsTerm(text: string, term: string): boolean {
  const needle = foldText(term);
  if (!needle) return false;
  if (ARABIC.test(needle)) return text.includes(needle);

  for (let at = text.indexOf(needle); at !== -1; at = text.indexOf(needle, at + 1)) {
    const before = text[at - 1] ?? '';
    const after = text[at + needle.length] ?? '';
    if (!LETTER.test(before) && (needle.length > 2 || !LETTER.test(after))) return true;
  }
  return false;
}
