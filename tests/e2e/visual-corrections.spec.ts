import { expect, test, type Page } from '@playwright/test';

const locales = [
  { locale: 'en', route: '/', openLabel: 'Open navigation' },
  { locale: 'es', route: '/es', openLabel: 'Abrir navegación' },
] as const;

type TimelineGeometry = {
  markerCenter: number | null;
  markerWidth: number | null;
  markerHeight: number | null;
  railTop: number | null;
  railBottom: number | null;
};

async function timelineGeometry(page: Page): Promise<TimelineGeometry[]> {
  return page.evaluate(() => {
    return [...document.querySelectorAll<HTMLElement>('.timeline-entry')].map((entry) => {
      const marker = entry.querySelector<HTMLElement>('.timeline-marker');
      const rail = entry.querySelector<HTMLElement>('.timeline-entry__rail');
      const markerBox = marker?.getBoundingClientRect();
      const railBox = rail?.getBoundingClientRect();
      return {
        markerCenter: markerBox ? markerBox.top + markerBox.height / 2 : null,
        markerWidth: markerBox?.width ?? null,
        markerHeight: markerBox?.height ?? null,
        railTop: railBox?.top ?? null,
        railBottom: railBox?.bottom ?? null,
      };
    });
  });
}

function expectContinuousRail(geometry: TimelineGeometry[]) {
  expect(geometry.length).toBeGreaterThanOrEqual(3);

  for (let index = 0; index < geometry.length - 1; index += 1) {
    const entry = geometry[index];
    const next = geometry[index + 1];
    if (!entry || !next) throw new Error(`timeline geometry missing at entry ${index}`);

    expect(entry.markerCenter, `entry ${index} marker`).not.toBeNull();
    expect(next.markerCenter, `entry ${index + 1} marker`).not.toBeNull();
    expect(entry.markerWidth).toBeCloseTo(14, 0);
    expect(entry.markerHeight).toBeCloseTo(14, 0);
    expect(entry.railTop, `rail ${index} starts at its marker`).toBeCloseTo(
      entry.markerCenter as number,
      0,
    );
    expect(entry.railBottom, `rail ${index} reaches the next marker`).toBeCloseTo(
      next.markerCenter as number,
      0,
    );
  }

  expect(geometry.at(-1)?.railTop, 'education marker closes the rail').toBeNull();
}

test.describe('visual corrections', () => {
  for (const { locale, route, openLabel } of locales) {
    test(`omits decorative numbering in ${locale}`, async ({ page }) => {
      await page.goto(route);

      expect(await page.locator('.project-card__index').count()).toBe(0);
      expect(await page.locator('.project-card__cover-top').allInnerTexts()).not.toContainEqual(
        expect.stringMatching(/PROJECT\s*\//i),
      );
      expect(await page.locator('.service-row__index').count()).toBe(0);
      expect(await page.locator('.service-row__deliverable-label').count()).toBe(0);
      expect(await page.locator('.service-row svg').count()).toBe(0);

      for (const serviceText of await page.locator('.service-row').allInnerTexts()) {
        expect(serviceText).not.toMatch(/^\s*\d{2}\b/);
        expect(serviceText).not.toMatch(/DELIVERABLE/i);
      }

      await page.setViewportSize({ width: 390, height: 900 });
      await page.getByRole('button', { name: openLabel }).click();
      const drawer = page.locator('dialog[open]');
      await expect(drawer).toBeVisible();

      expect(await drawer.locator('.mobile-nav__index').count()).toBe(0);
      for (const itemText of await drawer.locator('.mobile-nav__item').allInnerTexts()) {
        expect(itemText).not.toMatch(/\d{2}/);
      }
    });
  }

  test('renders one continuous rail through every entry including education', async ({ page }) => {
    for (const width of [1440, 834, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/', { waitUntil: 'networkidle' });

      const geometry = await timelineGeometry(page);
      expect(geometry.length, `${width}px entries`).toBe(3);
      expectContinuousRail(geometry);
    }
  });

  test('keeps the rail continuous when temporary entries are appended', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const geometry = await page.evaluate(() => {
      const timeline = document.querySelector<HTMLElement>('.timeline');
      if (!timeline) throw new Error('timeline missing');

      const entries = [...timeline.querySelectorAll<HTMLElement>('.timeline-entry')];
      const last = entries.at(-1);
      if (!last) throw new Error('timeline entries missing');

      // Test-only fixture: clone existing entries in the DOM. Nothing is published.
      for (const source of entries.slice(0, 2)) {
        const clone = source.cloneNode(true) as HTMLElement;
        clone.querySelector('.timeline-entry__title')!.textContent =
          'Temporary fixture entry with additional content';
        timeline.insertBefore(clone, last);
      }

      return [...timeline.querySelectorAll<HTMLElement>('.timeline-entry')].map((entry) => {
        const marker = entry.querySelector<HTMLElement>('.timeline-marker');
        const rail = entry.querySelector<HTMLElement>('.timeline-entry__rail');
        const markerBox = marker?.getBoundingClientRect();
        const railBox = rail?.getBoundingClientRect();
        return {
          markerCenter: markerBox ? markerBox.top + markerBox.height / 2 : null,
          markerWidth: markerBox?.width ?? null,
          markerHeight: markerBox?.height ?? null,
          railTop: railBox?.top ?? null,
          railBottom: railBox?.bottom ?? null,
        };
      });
    });

    expect(geometry.length).toBe(5);
    expectContinuousRail(geometry);
  });

  test('service rows use the approved responsive composition', async ({ page }) => {
    await page.goto('/');
    const desktop = await page
      .locator('.service-row')
      .first()
      .evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          display: style.display,
          columns: style.gridTemplateColumns.split(' ').filter(Boolean).length,
        };
      });

    expect(desktop.display).toBe('grid');
    expect(desktop.columns).toBe(3);

    await page.setViewportSize({ width: 390, height: 900 });
    const mobile = await page
      .locator('.service-row')
      .first()
      .evaluate((element) => {
        const style = getComputedStyle(element);
        const title = element.querySelector('.service-row__title')?.getBoundingClientRect();
        const description = element
          .querySelector('.service-row__description')
          ?.getBoundingClientRect();
        const deliverable = element
          .querySelector('.service-row__deliverable')
          ?.getBoundingClientRect();
        return {
          display: style.display,
          titleTop: title?.top ?? null,
          descriptionTop: description?.top ?? null,
          deliverableTop: deliverable?.top ?? null,
        };
      });

    expect(mobile.display).toBe('flex');
    expect(mobile.titleTop).not.toBeNull();
    expect(mobile.descriptionTop).not.toBeNull();
    expect(mobile.deliverableTop).not.toBeNull();
    expect(mobile.descriptionTop as number).toBeGreaterThan(mobile.titleTop as number);
    expect(mobile.deliverableTop as number).toBeGreaterThan(mobile.descriptionTop as number);
  });

  test('drawer exposes language and confirmed social links with a keyboard trap', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto('/');

    const open = page.getByRole('button', { name: 'Open navigation' });
    await open.click();
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();

    await expect(dialog.locator('.mobile-dialog__actions a')).toHaveCount(2);
    await expect(dialog.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/LobiLux-Dev',
    );
    await expect(dialog.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/luis-sanchez-vazquez/',
    );
    await expect(dialog.getByRole('link', { name: /Switch to Spanish/ })).toBeVisible();
    await expect(dialog.getByText('Résumé')).toHaveCount(0);

    for (let index = 0; index < 12; index += 1) {
      await page.keyboard.press('Tab');
      expect(
        await page.evaluate(() =>
          document.querySelector('dialog[open]')?.contains(document.activeElement),
        ),
      ).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    await expect(open).toBeFocused();
  });

  test('short viewports scroll inside the drawer without page overflow', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 420 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Open navigation' }).click();
    const metrics = await page.evaluate(() => {
      const doc = document.documentElement;
      const inner = document.querySelector<HTMLElement>('.mobile-dialog__inner');
      if (!inner) throw new Error('drawer inner missing');
      const style = getComputedStyle(inner);
      return {
        scrollWidth: doc.scrollWidth,
        clientWidth: doc.clientWidth,
        overflowY: style.overflowY,
        scrollHeight: inner.scrollHeight,
        clientHeight: inner.clientHeight,
        bodyOverflow: getComputedStyle(document.body).overflow,
      };
    });

    expect(metrics.scrollWidth).toBe(metrics.clientWidth);
    expect(metrics.overflowY).toBe('auto');
    expect(metrics.bodyOverflow).toBe('hidden');
    expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight);

    const scrolled = await page.evaluate(() => {
      const inner = document.querySelector<HTMLElement>('.mobile-dialog__inner');
      if (!inner) return 0;
      inner.scrollTop = 240;
      return inner.scrollTop;
    });
    expect(scrolled).toBeGreaterThan(0);
  });
});
