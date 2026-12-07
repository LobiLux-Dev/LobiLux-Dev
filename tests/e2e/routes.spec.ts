import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const routes = [
  {
    id: 'about',
    en: '/about',
    es: '/es/about',
    heading: { en: 'Curiosity is my default state.', es: 'La curiosidad es mi estado natural.' },
    nav: { en: 'About', es: 'Sobre mí' },
  },
  {
    id: 'projects',
    en: '/projects',
    es: '/es/projects',
    heading: { en: 'Built, explored, documented.', es: 'Construido, explorado, documentado.' },
    nav: { en: 'Projects', es: 'Proyectos' },
  },
  {
    id: 'experience',
    en: '/experience',
    es: '/es/experience',
    heading: { en: 'Building my path.', es: 'Construyendo mi camino.' },
    nav: { en: 'Experience', es: 'Experiencia' },
  },
  {
    id: 'services',
    en: '/services',
    es: '/es/services',
    heading: { en: 'Turning problems into solutions.', es: 'Convertir problemas en soluciones.' },
    nav: { en: 'Services', es: 'Servicios' },
  },
] as const;

test.describe('Phase 03.2 routes', () => {
  for (const route of routes) {
    for (const locale of ['en', 'es'] as const) {
      test(`${route.id} route is localized and marks navigation active in ${locale}`, async ({
        page,
      }) => {
        const response = await page.goto(route[locale]);
        expect(response?.status()).toBe(200);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.heading[locale]);

        const active = page.locator('header .nav-links').getByRole('link', {
          name: route.nav[locale],
        });
        await expect(active).toHaveAttribute('aria-current', 'page');

        const languageLink = page
          .locator('header')
          .getByRole('link', { name: locale === 'en' ? /ES.*Switch to Spanish/i : /EN.*Cambiar/i })
          .first();
        await expect(languageLink).toHaveAttribute('href', locale === 'en' ? route.es : route.en);
      });
    }
  }

  test('canonical and hreflang use the confirmed production host', async ({ page }) => {
    for (const route of routes) {
      await page.goto(route.en);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://lobilux.dev${route.en}`,
      );
      await expect(page.locator('link[hreflang="en"]')).toHaveAttribute(
        'href',
        `https://lobilux.dev${route.en}`,
      );
      await expect(page.locator('link[hreflang="es"]')).toHaveAttribute(
        'href',
        `https://lobilux.dev${route.es}`,
      );
      await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute(
        'href',
        `https://lobilux.dev${route.en}`,
      );

      await page.goto(route.es);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://lobilux.dev${route.es}`,
      );
    }
  });

  test('primary navigation and homepage actions use real routes', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('header .nav-links');
    await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    await expect(nav.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects');
    await expect(nav.getByRole('link', { name: 'Experience' })).toHaveAttribute(
      'href',
      '/experience',
    );
    await expect(nav.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services');
    await expect(page.locator('.hero-actions').getByRole('link').first()).toHaveAttribute(
      'href',
      '/projects',
    );
    await expect(page.locator('#projects .section-link')).toHaveAttribute('href', '/projects');
  });

  test('projects catalog filters with shareable URL state', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.locator('[data-project-card]')).toHaveCount(4);
    await expect(page.locator('[data-project-card]:visible')).toHaveCount(4);

    await page.getByRole('button', { name: 'Professional' }).click();
    await expect(page.locator('[data-project-card]:visible')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'DISAGS ERP' })).toBeVisible();
    await expect(page).toHaveURL(/category=professional$/);
    await expect(page.getByRole('button', { name: 'Professional' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await page.getByRole('button', { name: 'Academic' }).click();
    await expect(page.locator('[data-project-card]:visible')).toHaveCount(0);
    await expect(page.getByText('No projects in this category')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Show all projects' })).toBeVisible();
    await expect(page).toHaveURL(/category=academic$/);

    await page.getByRole('button', { name: 'Show all projects' }).click();
    await expect(page.locator('[data-project-card]:visible')).toHaveCount(4);
    await expect(page.getByText('No projects in this category')).toBeHidden();
  });

  test('language switching preserves the project filter', async ({ page }) => {
    await page.goto('/projects?category=personal');
    await expect(page.locator('[data-project-card]:visible')).toHaveCount(3);
    await page
      .locator('header')
      .getByRole('link', { name: /ES.*Switch to Spanish/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/es\/projects\?category=personal$/);
    await expect(page.getByRole('button', { name: 'Personal' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(page.locator('[data-project-card]:visible')).toHaveCount(3);
  });

  test('unpublished case study routes return 404', async ({ page }) => {
    expect((await page.request.get('/projects/disags-erp')).status()).toBe(404);
    expect((await page.request.get('/es/projects/disags-erp')).status()).toBe(404);
  });

  test('experience page keeps professional and education groups independent', async ({ page }) => {
    await page.goto('/experience');
    const state = await page.evaluate(() => {
      const layout = document.querySelector<HTMLElement>('.experience-layout');
      const professional = document.querySelector<HTMLElement>('.timeline--professional');
      const education = document.querySelector<HTMLElement>('.timeline-education');
      return {
        display: layout ? getComputedStyle(layout).display : null,
        professionalEntries: professional?.querySelectorAll('.timeline-entry').length ?? 0,
        educationInsideProfessional: Boolean(professional?.querySelector('.timeline-education')),
        educationRails: education?.querySelectorAll('.timeline-entry__rail').length ?? 0,
      };
    });

    expect(state.display).toBe('flex');
    expect(state.professionalEntries).toBe(2);
    expect(state.educationInsideProfessional).toBe(false);
    expect(state.educationRails).toBe(0);
  });

  test('about page links only to available routes', async ({ page }) => {
    await page.goto('/about');
    const hrefs = await page
      .locator('.about-links a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs).toEqual(['/projects', '/experience', '/#contact']);
    expect(hrefs).not.toContain('/uses');
    expect(hrefs).not.toContain('/lab');
    await expect(page.locator('.about-curiosity__item')).toHaveCount(6);
  });

  test('services page lists every service and collaboration step', async ({ page }) => {
    await page.goto('/services');
    await expect(page.locator('.service-detail')).toHaveCount(4);
    await expect(page.locator('.service-process__step')).toHaveCount(5);
    await expect(page.locator('.service-cta').getByRole('link')).toHaveAttribute(
      'href',
      '/#contact',
    );
  });

  test('sitemap contains implemented routes only', async ({ page }) => {
    const response = await page.request.get('/sitemap-0.xml');
    expect(response.ok()).toBeTruthy();
    const xml = await response.text();
    for (const route of ['/about', '/projects', '/experience', '/services']) {
      expect(xml).toContain(route);
    }
    expect(xml).not.toContain('/projects/disags-erp');
    expect(xml).not.toContain('/uses');
    expect(xml).not.toContain('/lab');
  });
});

test.describe('projects catalog without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('shows the complete catalog and hides filter controls', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.locator('[data-project-card]')).toHaveCount(4);
    await expect(page.locator('[data-project-card]:visible')).toHaveCount(4);
    await expect(page.locator('.project-filters')).toBeHidden();
  });
});

test.describe('Phase 03.2 responsive contract', () => {
  for (const route of routes) {
    for (const locale of ['en', 'es'] as const) {
      for (const width of [1440, 834, 390, 320]) {
        test(`${route.id} ${locale} at ${width}px`, async ({ page }, testInfo) => {
          await page.setViewportSize({ width, height: 900 });
          await page.goto(route[locale], { waitUntil: 'networkidle' });
          await page.evaluate(() => document.fonts.ready);

          const metrics = await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
          }));
          expect(metrics.scrollWidth).toBe(metrics.clientWidth);

          const dir = path.join('test-results', 'routes');
          fs.mkdirSync(dir, { recursive: true });
          const screenshot = path.join(dir, `${route.id}-${locale}-${width}.png`);
          await page.screenshot({ path: screenshot, fullPage: true });
          await testInfo.attach(`${route.id}-${locale}-${width}`, {
            path: screenshot,
            contentType: 'image/png',
          });
        });
      }
    }
  }
});
