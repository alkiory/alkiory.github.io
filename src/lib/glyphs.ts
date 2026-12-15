// Stroke approximations of the fan-made "Human Tongue" alphabet (Mushoku Tensei), drawn on a 20x24 grid.
export const GLYPHS: Record<string, string> = {
  a: 'M6 16 C4 10 9 4 10 8 C11 12 6 18 8 19 C10 20 13 17 14 15',
  b: 'M4 8 L9 18 L13 6 C14 4 16 6 14 8',
  c: 'M4 18 C5 10 8 8 9 14 C10 18 12 8 14 9 C16 10 14 16 16 18',
  d: 'M5 8 L14 8 L6 17 L15 17',
  e: 'M13 9 C12 5 6 6 7 10 C8 13 13 12 13 9 L9 19',
  f: 'M10 5 L10 19',
  g: 'M5 6 L14 17 C15 18 16 17 16 16',
  h: 'M7 4 L7 18 M7 12 C9 8 14 9 12 14 C11 17 9 18 10 19',
  i: 'M5 9 L14 9 M9 6 C8 12 6 18 7 18 M12 12 C6 14 6 18 10 18 C14 18 15 14 12 12',
  j: 'M12 5 L12 16 C12 19 8 20 6 17',
  k: 'M5 10 C6 6 12 6 12 10 C12 14 7 14 6 18 M14 6 L15 8 M16 9 L17 11',
  l: 'M5 12 C8 8 10 14 8 17 M12 5 L13 8 M15 5 L16 8',
  m: 'M5 8 L9 14 M14 7 L8 20',
  n: 'M14 6 C6 6 7 12 12 13 C16 14 10 20 5 17',
  o: 'M9 4 L4 18 C7 12 10 11 11 16 C12 19 15 18 16 15',
  p: 'M5 18 C4 10 9 8 10 13 C10 17 7 16 8 11 C9 6 15 7 15 12 C15 17 11 18 12 14',
  q: 'M6 10 C6 6 13 6 13 10 C13 14 6 14 6 10 M13 10 L14 20',
  r: 'M5 18 L10 6 M7 12 L13 18 M14 9 L14.5 9.5 M15 13 L15.5 13.5',
  s: 'M4 12 L8 18 L16 5',
  t: 'M4 11 L16 9 M12 5 L7 19',
  u: 'M7 7 C10 4 14 7 13 12 C12 17 6 18 6 14 C6 11 10 10 13 12',
  v: 'M6 5 L5 19 M14 5 L13 19 M3 12 L17 11 M8 15 L13 7',
  w: 'M7 8 L12 5 L10 19',
  x: 'M5 8 L13 9 L6 16 L14 16 M14 6 L16 4',
  y: 'M6 18 L8 6 M5 9 C10 6 15 9 14 14 C13 18 9 18 9 15',
  z: 'M5 18 L9 6 M9 18 L13 6 M13 18 L17 6',
}

export function glyphFor(char: string): string | null {
  const base = char.normalize('NFD').charAt(0).toLowerCase()
  return GLYPHS[base] ?? null
}
