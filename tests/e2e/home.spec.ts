import { expect, test } from '@playwright/test';

test.describe('homepage — English', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders the approved identity and essential content', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
      'José Luis Sánchez Vázquez',
    );
    await expect(page.getByText('I like knowing how things work.')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'From ideas to running systems.' }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'The tools I use to build, test and ship.' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Building my path.' })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Turning problems into solutions.' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: /Let's build something/ })).toBeVisible();
  });

  test('keeps the résumé action honestly unavailable', async ({ page }) => {
    await expect(page.getByRole('button', { name: /Download résumé/ })).toBeDisabled();
    await expect(page.locator('footer').getByText('Résumé').first()).toBeVisible();
    await expect(page.locator('a[href*="resume.pdf"]')).toHaveCount(0);
  });

  test('exposes the confirmed LinkedIn profile and provisional contact actions', async ({
    page,
  }) => {
    const linkedin = 'https://www.linkedin.com/in/luis-sanchez-vazquez/';
    const github = 'https://github.com/LobiLux-Dev';
    await expect(
      page.locator('.hero-socials').getByRole('link', { name: /LinkedIn/ }),
    ).toHaveAttribute('href', linkedin);
    await expect(page.locator('footer').getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      linkedin,
    );
    await expect(
      page.locator('#contact').getByRole('link', { name: /Connect on LinkedIn/ }),
    ).toHaveAttribute('href', linkedin);
    await expect(page.locator('#contact').getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      github,
    );
  });

  test('removes internal design and development annotations', async ({ page }) => {
    await expect(page.getByText('SCROLL / 02')).toHaveCount(0);
    await expect(page.getByText(/GRID 18 × 80/)).toHaveCount(0);
    const body = await page.locator('body').innerText();
    expect(body).not.toMatch(/v0\.1|phase 03|inquiry form arrives|later phase|Design spec/i);
    const footer = await page.locator('footer').innerText();
    expect(footer).not.toMatch(/ARCH LINUX · ZED|v0\.1|phase 03/i);
    await expect(page.locator('footer').getByText('// CONNECT')).toBeVisible();
    await expect(page.locator('footer').getByText('// SITE')).toBeVisible();
  });

  test('navigates primary sections and footer contact', async ({ page }) => {
    const header = page.locator('header');
    await header.getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(
      page.getByRole('heading', { name: 'From ideas to running systems.' }),
    ).toBeVisible();

    await page.locator('footer').getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.getByRole('heading', { name: /Let's build something/ })).toBeVisible();
  });

  test('More is a disclosure, not a route', async ({ page }) => {
    const more = page.locator('summary').filter({ hasText: 'More' });
    await more.click();
    await expect(page.locator('.more__panel')).toBeVisible();
    await expect(page.getByRole('link', { name: /GitHub/ }).first()).toHaveAttribute(
      'href',
      'https://github.com/LobiLux-Dev',
    );
    await page.keyboard.press('Escape');
    await expect(page.locator('.more__panel')).toBeHidden();

    const response = await page.request.get('/more');
    expect(response.status()).toBe(404);
  });

  test('mobile drawer traps and restores focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    const open = page.getByRole('button', { name: 'Open navigation' });
    await open.click();
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: 'Contact' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    await expect(open).toBeFocused();
  });

  test('switches to Spanish and preserves the homepage route', async ({ page }) => {
    await page
      .getByRole('link', { name: /ES.*Switch to Spanish/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
      'José Luis Sánchez Vázquez',
    );
    await page
      .getByRole('link', { name: /EN.*Cambiar a Inglés/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('publishes canonical and hreflang metadata', async ({ page }) => {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /http:\/\/localhost:4321\/$/,
    );
    await expect(page.locator('link[hreflang="en"]')).toHaveCount(1);
    await expect(page.locator('link[hreflang="es"]')).toHaveCount(1);
    await expect(page.locator('link[hreflang="x-default"]')).toHaveCount(1);
  });

  test('honours reduced motion and uses the native input caret', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('.terminal__cursor')).toHaveCount(0);
    expect(
      await page
        .locator('.terminal__caret')
        .evaluate((element) => getComputedStyle(element).animationName),
    ).toBe('none');
    const input = page.getByLabel('Terminal command');
    await input.focus();
    expect(await input.evaluate((element: HTMLInputElement) => element.selectionStart)).toBe(0);
    await input.fill('fastfetch');
    expect(await input.evaluate((element: HTMLInputElement) => element.selectionStart)).toBe(9);
  });
});

test.describe('homepage — Spanish', () => {
  test('renders Spanish navigation and terminal', async ({ page }) => {
    await page.goto('/es');
    await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(
      page.getByRole('heading', { name: 'De las ideas a sistemas en marcha.' }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Proyectos' }).first()).toBeVisible();
    await page.getByLabel('Comando de terminal').fill('help');
    await page.getByLabel('Comando de terminal').press('Enter');
    await expect(page.getByRole('log')).toContainText('Comandos disponibles');
    await expect(
      page.locator('#contact').getByRole('link', { name: /Conecta en LinkedIn/ }),
    ).toHaveAttribute('href', 'https://www.linkedin.com/in/luis-sanchez-vazquez/');
  });
});
