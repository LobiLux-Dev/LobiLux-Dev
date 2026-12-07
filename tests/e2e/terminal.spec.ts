import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

test.describe('terminal island', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
  });

  test('server-renders the refined fastfetch identity and exact L mark', async ({ page }) => {
    await expect(page.getByRole('log')).toContainText('José Luis Sánchez Vázquez');
    await expect(page.getByRole('log')).toContainText('Software Development Intern');
    await expect(page.locator('.terminal__mark')).toHaveText(
      '██\n██\n██\n██\n██\n██\n████████\n████████',
    );
    const labels = await page.locator('.terminal__identity dt').allTextContents();
    expect(labels).toEqual([
      'Name:',
      'Alias:',
      'Role:',
      'Education:',
      'University:',
      'Focus:',
      'Interests:',
      'Status:',
    ]);
    expect(labels).not.toContain('Location:');
    expect(labels).not.toContain('OS:');
    expect(labels).not.toContain('Editor:');
  });

  test('keeps the terminal wide, readable, and complete', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const terminal = page.locator('.hero-terminal');
    const box = await terminal.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(560);
    expect(box?.width).toBeLessThanOrEqual(600);

    const values = await page.locator('.terminal__identity dd').evaluateAll((nodes) =>
      nodes.map((node) => ({
        text: node.textContent,
        scrollWidth: node.scrollWidth,
        clientWidth: node.clientWidth,
        whiteSpace: getComputedStyle(node).whiteSpace,
        textOverflow: getComputedStyle(node).textOverflow,
      })),
    );
    for (const value of values) {
      expect(value.scrollWidth).toBeLessThanOrEqual(value.clientWidth + 1);
      expect(value.whiteSpace).not.toBe('nowrap');
      expect(value.textOverflow).not.toBe('ellipsis');
    }

    const swatches = page.locator('.terminal__swatch');
    await expect(swatches).toHaveCount(8);
    const boxes = await swatches.evaluateAll((nodes) =>
      nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        return { top: rect.top, width: rect.width, height: rect.height };
      }),
    );
    expect(new Set(boxes.map((swatch) => Math.round(swatch.top))).size).toBe(1);
    for (const swatch of boxes) {
      expect(swatch.width).toBeGreaterThanOrEqual(14);
      expect(swatch.height).toBeGreaterThanOrEqual(14);
    }

    await expect(page.locator('.terminal__hint > span')).toHaveText(
      'Type help to discover available commands.',
    );
    await expect(page.getByRole('button', { name: 'Disable auto-focus' })).toBeVisible();
    await expect(page.locator('.terminal__cursor')).toHaveCount(0);
    await expect(page.locator('.terminal__caret')).toBeVisible();
    expect(
      await page
        .getByLabel('Terminal command')
        .evaluate((element: HTMLInputElement) => getComputedStyle(element).caretColor),
    ).toBe('rgba(0, 0, 0, 0)');

    const input = page.getByLabel('Terminal command');
    const caret = page.locator('.terminal__caret');
    const emptyCaret = await caret.boundingBox();
    await input.focus();
    expect(await input.evaluate((element: HTMLInputElement) => element.selectionStart)).toBe(0);
    await input.fill('fastfetch');
    expect(await input.evaluate((element: HTMLInputElement) => element.selectionStart)).toBe(9);
    const typedCaret = await caret.boundingBox();
    expect(typedCaret?.x ?? 0).toBeGreaterThan(emptyCaret?.x ?? 0);
    await input.press('Home');
    const homeCaret = await caret.boundingBox();
    expect(Math.abs((homeCaret?.x ?? 0) - (emptyCaret?.x ?? 0))).toBeLessThan(2);
    await input.press('End');
    const endCaret = await caret.boundingBox();
    expect(endCaret?.x ?? 0).toBeGreaterThan(homeCaret?.x ?? 0);
    await input.press('Control+a');
    await expect(caret).toHaveCount(0);
  });

  test('captures terminal states for visual review', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const dir = path.join('test-results', 'terminal');
    fs.mkdirSync(dir, { recursive: true });
    const terminal = page.locator('.terminal');
    const input = page.getByLabel('Terminal command');

    await terminal.screenshot({ path: path.join(dir, 'initial-en.png') });
    await input.focus();
    await terminal.screenshot({ path: path.join(dir, 'empty-prompt-en.png') });
    await input.fill('fast');
    await terminal.screenshot({ path: path.join(dir, 'typed-en.png') });
    await input.fill('help');
    await input.press('Enter');
    await terminal.screenshot({ path: path.join(dir, 'executed-en.png') });

    await page.goto('/es');
    await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
    await page.locator('.terminal').screenshot({ path: path.join(dir, 'initial-es.png') });

    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto('/');
    await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
    await page.locator('.terminal').screenshot({ path: path.join(dir, 'mobile-320.png') });
  });

  test('runs allowlisted commands and keeps output bounded', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    const output = page.getByRole('log');

    await input.fill('whoami');
    await input.press('Enter');
    await expect(output).toContainText('José Luis Sánchez Vázquez');

    await input.fill('stack');
    await input.press('Enter');
    await expect(output).toContainText('TypeScript');
    await expect(output).toContainText('SAP Business One');

    await input.fill('projects');
    await input.press('Enter');
    await expect(output).toContainText('DISAGS ERP');
    await expect(output).not.toContainText('ESP32 sensor node');
    await expect(output).not.toContainText('Interface experiments');
    await expect(output).not.toContainText('LobiLux Portfolio');

    await input.fill('deploy');
    await input.press('Enter');
    await expect(output).toContainText('Command not found: deploy');
  });

  test('navigates only to allowlisted routes', async ({ page }) => {
    const input = page.getByLabel('Terminal command');

    await input.fill('cd https://example.com');
    await input.press('Enter');
    await expect(page.getByRole('log')).toContainText('That route is not available');
    await expect(page).not.toHaveURL(/example\.com/);

    await input.fill('cd projects');
    await input.press('Enter');
    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.getByRole('heading', { name: 'Built, explored, documented.' })).toBeVisible();
  });

  test('supports history, clear, and restore', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    const output = page.getByRole('log');

    await input.fill('whoami');
    await input.press('Enter');
    await input.press('ArrowUp');
    await expect(input).toHaveValue('whoami');

    await input.fill('clear');
    await input.press('Enter');
    await expect(output).toHaveText('');

    await input.fill('exit');
    await input.press('Enter');
    await expect(output).toContainText('José Luis Sánchez Vázquez');
  });

  test('exposes LinkedIn and GitHub from the contact command', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    await input.fill('contact');
    await input.press('Enter');
    await expect(page.getByRole('log')).toContainText(
      'https://www.linkedin.com/in/luis-sanchez-vazquez/',
    );
    await expect(page.getByRole('log')).toContainText('https://github.com/LobiLux-Dev');
  });

  test('does not link the deferred résumé to a nonexistent file', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    await input.fill('cat resume.pdf');
    await input.press('Enter');
    await expect(page.getByRole('log')).toContainText('Résumé PDF is not available yet.');
    await expect(page).not.toHaveURL(/resume\.pdf/);
  });

  test('focuses the desktop input after hydration without scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 700 });
    await page.goto('/');
    const input = page.getByLabel('Terminal command');
    await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
    await expect(input).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('terminal-input');
  });

  test('activates on printable input and preserves the first typed character', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    await expect(input).toBeFocused();
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await page.keyboard.type('who');
    await expect(input).toBeFocused();
    await expect(input).toHaveValue('who');
  });

  test('Escape dismisses focus and typing does not recapture it until deliberate reactivation', async ({
    page,
  }) => {
    const input = page.getByLabel('Terminal command');
    await expect(input).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(input).not.toBeFocused();
    await page.keyboard.type('x');
    await expect(input).not.toBeFocused();
    await expect(input).toHaveValue('');

    await input.click();
    await page.keyboard.type('y');
    await expect(input).toBeFocused();
    await expect(input).toHaveValue('y');
  });

  test('does not intercept typing outside the hero', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    await expect(input).toBeFocused();
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = 'auto';
      const scroller = document.scrollingElement ?? document.documentElement;
      scroller.scrollTop = scroller.scrollHeight;
      (document.activeElement as HTMLElement | null)?.blur();
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    });
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

    await page.keyboard.type('z');
    await expect(input).not.toBeFocused();
    await expect(input).toHaveValue('');
  });

  test('does not intercept typing while another interactive control is focused', async ({
    page,
  }) => {
    const input = page.getByLabel('Terminal command');
    await expect(input).toBeFocused();
    const toggle = page.getByRole('button', { name: 'Disable auto-focus' });
    await toggle.focus();
    await page.keyboard.type('q');
    await expect(input).not.toBeFocused();
    await expect(input).toHaveValue('');
    await expect(toggle).toBeFocused();
  });

  test('does not steal focus from direct hash navigation', async ({ page }) => {
    await page.goto('/#contact');
    const input = page.getByLabel('Terminal command');
    await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
    await expect(page).toHaveURL(/#contact$/);
    await page.evaluate(() => {
      const frame = () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
      return frame();
    });
    await expect(input).not.toBeFocused();
  });

  test('does not autofocus on reload', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    await expect(input).toBeFocused();
    await page.reload();
    await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
    await page.evaluate(() => {
      const frame = () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
      return frame();
    });
    await expect(input).not.toBeFocused();
  });

  test('does not autofocus or open the virtual keyboard on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto('/');
    const input = page.getByLabel('Terminal command');
    await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
    await page.evaluate(() => {
      const frame = () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
      return frame();
    });
    await expect(input).not.toBeFocused();
  });

  test('allows Tab to leave the terminal without a keyboard trap', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    await expect(input).toBeFocused();
    await page.keyboard.press('Tab');
    const toggleFocused = await page.evaluate(
      () => document.activeElement?.classList.contains('terminal__autofocus-toggle') ?? false,
    );
    expect(toggleFocused).toBe(true);
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => Boolean(document.activeElement?.closest('.terminal')))).toBe(
      false,
    );
  });

  test('offers a persistent way to disable automatic keyboard activation', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    await expect(input).toBeFocused();
    await page.getByRole('button', { name: 'Disable auto-focus' }).click();
    await expect(page.getByRole('button', { name: 'Enable auto-focus' })).toBeVisible();
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await page.keyboard.type('a');
    await expect(input).not.toBeFocused();

    await page.reload();
    await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
    await expect(page.getByRole('button', { name: 'Enable auto-focus' })).toBeVisible();
    await page.evaluate(() => {
      const frame = () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
      return frame();
    });
    await expect(input).not.toBeFocused();
  });

  test('keeps essential information and navigation usable without JavaScript', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 900 },
    });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
      'José Luis Sánchez Vázquez',
    );
    await expect(
      page.getByRole('heading', { name: 'From ideas to running systems.' }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'The tools I use to build, test and ship.' }),
    ).toBeVisible();
    await expect(page.locator('.nojs-nav').getByRole('link', { name: 'Contact' })).toBeVisible();
    await expect(
      page.locator('.nojs-nav').getByRole('link', { name: /ES.*Switch to Spanish/ }),
    ).toBeVisible();
    await context.close();
  });
});
