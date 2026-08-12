/**
 * Relative luminance and WCAG contrast helpers for automated pairing checks.
 */

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '').trim();
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = Number.parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(foreground: string, background: string): number {
  const l1 = relativeLuminance(foreground);
  const l2 = relativeLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function meetsWcagAa(foreground: string, background: string, largeText = false): boolean {
  const ratio = contrastRatio(foreground, background);
  return ratio >= (largeText ? 3 : 4.5);
}

export function meetsWcagAaa(foreground: string, background: string, largeText = false): boolean {
  const ratio = contrastRatio(foreground, background);
  return ratio >= (largeText ? 4.5 : 7);
}

/** Documented semantic pairings that must pass AA. */
export const REQUIRED_PAIRINGS: Array<{
  name: string;
  fg: string;
  bg: string;
  largeText?: boolean;
}> = [
  { name: 'Navy text on Gold (primary CTA)', fg: '#002856', bg: '#ECAA00' },
  { name: 'White text on Navy', fg: '#FFFFFF', bg: '#002856' },
  { name: 'White text on Dark Teal', fg: '#FFFFFF', bg: '#005870' },
  { name: 'Body text on white', fg: '#212529', bg: '#FFFFFF' },
  { name: 'Muted text on white', fg: '#495057', bg: '#FFFFFF' },
  { name: 'Teal link on white', fg: '#005e68', bg: '#FFFFFF' },
  { name: 'Error text on white', fg: '#c62828', bg: '#FFFFFF' },
  { name: 'Success text on white', fg: '#2e7d32', bg: '#FFFFFF' },
  { name: 'Navy text on white', fg: '#002856', bg: '#FFFFFF' },
  { name: 'Gold focus on navy (large/UI)', fg: '#ECAA00', bg: '#002856', largeText: true },
  { name: 'Dark theme heading on near-black', fg: '#ccd7e1', bg: '#212529' },
  { name: 'Dark theme muted on near-black', fg: '#dee2e6', bg: '#212529' },
  { name: 'Dark theme body on near-black', fg: '#f8f9fa', bg: '#212529' },
];

/** Pairings that must fail / be prohibited in documentation. */
export const PROHIBITED_PAIRINGS: Array<{ name: string; fg: string; bg: string }> = [
  { name: 'Gold text on white (prohibited for normal text)', fg: '#ECAA00', bg: '#FFFFFF' },
];
