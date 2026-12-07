import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const widths = [1920, 1440, 1366, 1280, 834, 402, 390, 320];
const locales = [
  { locale: 'en', path: '/' },
  { locale: 'es', path: '/es' },
] as const;

function gutterFor(width: number): number {
  if (width >= 1200) return 80;
  if (width >= 640) return 48;
  return 20;
}

test.describe('responsive visual contract', () => {
  for (const width of widths) {
    for (const { locale, path: route } of locales) {
      test(`${locale} at ${width}px`, async ({ page }, testInfo) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(route, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);

        const gutter = gutterFor(width);
        const expectedX = Math.max(gutter, (width - 1280) / 2);
        const expectedWidth = Math.min(width - gutter * 2, 1280);

        const metrics = await page.evaluate(() => {
          const doc = document.documentElement;
          const first = document.querySelector('.hero-name__first');
          const family = document.querySelector('.hero-name__family');
          const hero = document.querySelector('.home-hero__inner');
          const nav = document.querySelector('.nav-inner');
          const terminalMark = document.querySelector('.terminal__mark');
          const rect = (element: Element | null) => {
            if (!element) return null;
            const box = element.getBoundingClientRect();
            return { x: box.x, y: box.y, width: box.width, height: box.height };
          };
          return {
            scrollWidth: doc.scrollWidth,
            clientWidth: doc.clientWidth,
            first: rect(first),
            family: rect(family),
            hero: rect(hero),
            nav: rect(nav),
            terminalMark: terminalMark?.textContent ?? null,
          };
        });

        expect(metrics.scrollWidth, 'no horizontal page overflow').toBe(metrics.clientWidth);
        expect(metrics.hero?.x).toBeCloseTo(expectedX, 0);
        expect(metrics.hero?.width).toBeCloseTo(expectedWidth, 0);
        expect(metrics.nav?.height).toBe(width >= 1200 ? 60 : 56);
        expect(metrics.terminalMark).toBe('██\n██\n██\n██\n██\n██\n████████\n████████');

        if (metrics.first && metrics.family) {
          expect(
            metrics.family.y - (metrics.first.y + metrics.first.height),
            'outlined surname must not overlap the first name',
          ).toBeGreaterThanOrEqual(-0.5);
        }

        const dir = path.join('test-results', 'visual');
        fs.mkdirSync(dir, { recursive: true });
        await page.screenshot({
          path: path.join(dir, `${locale}-${width}.png`),
          fullPage: true,
        });

        await testInfo.attach(`${locale}-${width}`, {
          path: path.join(dir, `${locale}-${width}.png`),
          contentType: 'image/png',
        });
      });
    }
  }
});
