import { expect, test } from '@playwright/test';

test.describe('terminal island', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
  });

  test('server-renders the initial fastfetch identity and exact L mark', async ({ page }) => {
    await expect(page.getByRole('log')).toContainText('José Luis Sánchez Vázquez');
    await expect(page.getByRole('log')).toContainText('Software Development Intern');
    await expect(page.locator('.terminal__mark')).toHaveText(
      '██\n██\n██\n██\n██\n██\n████████\n████████',
    );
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
    await expect(output).toContainText('ESP32 sensor node');

    await input.fill('deploy');
    await input.press('Enter');
    await expect(output).toContainText('Command not found: deploy');
  });

  test('navigates only to allowlisted anchors', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    await input.fill('cd projects');
    await input.press('Enter');
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.getByRole('log')).toContainText('Navigating to #projects');

    await input.fill('cd https://example.com');
    await input.press('Enter');
    await expect(page.getByRole('log')).toContainText('That route is not available');
    await expect(page).not.toHaveURL(/example\.com/);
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

  test('does not link the deferred résumé to a nonexistent file', async ({ page }) => {
    const input = page.getByLabel('Terminal command');
    await input.fill('cat resume.pdf');
    await input.press('Enter');
    await expect(page.getByRole('log')).toContainText('No file is available yet');
    await expect(page).not.toHaveURL(/resume\.pdf/);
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
