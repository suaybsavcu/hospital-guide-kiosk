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
