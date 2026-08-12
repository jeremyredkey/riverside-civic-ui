import { describe, expect, it } from 'vitest';
import {
  contrastRatio,
  meetsWcagAa,
  PROHIBITED_PAIRINGS,
  REQUIRED_PAIRINGS,
} from '../ts/utils/contrast.js';

describe('WCAG contrast pairings', () => {
  for (const pairing of REQUIRED_PAIRINGS) {
    it(`passes AA: ${pairing.name}`, () => {
      expect(meetsWcagAa(pairing.fg, pairing.bg, pairing.largeText)).toBe(true);
      expect(contrastRatio(pairing.fg, pairing.bg)).toBeGreaterThan(
        pairing.largeText ? 3 : 4.5,
      );
    });
  }

  for (const pairing of PROHIBITED_PAIRINGS) {
    it(`documents failure for prohibited: ${pairing.name}`, () => {
      expect(meetsWcagAa(pairing.fg, pairing.bg, false)).toBe(false);
    });
  }
});
