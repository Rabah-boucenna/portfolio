const GLYPHS = '01<>/\\[]{}#*+=-_';

/** The text part way through being decoded: solved from the left, noise after that. Spaces never move. */
export function decode(text: string, progress: number, noise: () => number = Math.random): string {
  const solved = Math.floor(Math.min(1, Math.max(0, progress)) * text.length);
  return [...text].map((c, i) => (i < solved || c === ' ' ? c : GLYPHS[Math.floor(noise() * GLYPHS.length)])).join('');
}
