import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';

describe('production font portability', () => {
  it('uses CSS font stacks without build-machine font URLs', async () => {
    const [layout, styles] = await Promise.all([
      readFile('app/layout.tsx', 'utf8'),
      readFile('app/globals.css', 'utf8'),
    ]);

    expect(layout).not.toContain('next/font');
    expect(styles).toContain("--font-geist-sans: 'Segoe UI', Arial, sans-serif;");
    expect(styles).toContain("--font-geist-mono: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;");
  });
});
