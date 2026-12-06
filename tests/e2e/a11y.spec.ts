import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const width of [1440, 834, 390, 320]) {
  for (const [locale, route] of [
    ['en', '/'],
    ['es', '/es'],
  ] as const) {
    test(`axe — ${locale} homepage at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const serious = results.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );

      expect(
        serious,
        serious
          .map(
            (violation) => `${violation.id}: ${violation.help} (${violation.nodes.length} nodes)`,
          )
          .join('\n'),
      ).toEqual([]);
    });
  }
}
