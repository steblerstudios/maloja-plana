// Ecken B (Stebler Studios 21.12.2026, «ja zeig mal bitte»): Knopf 12 · Karte 20 · Blatt 28, dazu die
// kontinuierliche Ecke (Squircle) nur auf diesen drei Rollen — nie auf Kreisen und Pillen.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { radius } from '../config/tokens.js';

describe('Ecken B: Rollen-Radien und kontinuierliche Ecke', () => {
  const css = readFileSync(new URL('../tokens.css', import.meta.url), 'utf8');
  it('JS und CSS nennen dieselben Werte', () => {
    expect([radius.md, radius.lg, radius.xl]).toEqual([12, 20, 28]);
    expect(css).toContain('--mp-radius-md:  12px');
    expect(css).toContain('--mp-radius-lg:  20px');
    expect(css).toContain('--mp-radius-xl:  28px');
  });
  it('Squircle nur hinter @supports und nur auf den drei Rollen-Radien', () => {
    const block = css.match(/@supports \(corner-shape: squircle\) \{([\s\S]*?)\n\}/)[1];
    expect(block).toContain('border-radius: 12px');
    expect(block).toContain('border-radius: 20px');
    expect(block).toContain('border-radius: 28px');
    expect(block).not.toMatch(/9999|50%/);
    expect(css.match(/corner-shape:/g).length).toBe(2); // die Bedingung und die eine Regel
  });
});
