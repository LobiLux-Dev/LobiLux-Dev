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
    id: 'case-study',
    en: '/projects/disags-erp',
    es: '/es/projects/disags-erp',
    heading: { en: 'DISAGS ERP', es: 'DISAGS ERP' },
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

  test('publishes exactly one project and hides filters', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.locator('[data-project-card]')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'DISAGS ERP' })).toBeVisible();
    await expect(page.locator('.project-catalog-grid')).toHaveClass(/project-grid--single/);
    await expect(page.locator('.project-filters')).toHaveCount(0);

    const body = await page.locator('body').innerText();
    expect(body).not.toContain('ESP32 sensor node');
    expect(body).not.toContain('Interface experiments');
    expect(body).not.toContain('LobiLux Portfolio');
  });

  test('homepage shows only the published project', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#projects [data-project-card]')).toHaveCount(1);
    await expect(
      page.locator('#projects').getByRole('heading', { name: 'DISAGS ERP' }),
    ).toBeVisible();
    const projects = await page.locator('#projects').innerText();
    expect(projects).not.toContain('ESP32 sensor node');
    expect(projects).not.toContain('Interface experiments');
    expect(projects).not.toContain('LobiLux Portfolio');
  });

  test('language switching preserves the projects route', async ({ page }) => {
    await page.goto('/projects');
    await page
      .locator('header')
      .getByRole('link', { name: /ES.*Switch to Spanish/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/es\/projects$/);
    await expect(
      page.getByRole('heading', { name: 'Construido, explorado, documentado.' }),
    ).toBeVisible();
  });

  test('published DISAGS case study renders in both locales', async ({ page }) => {
    for (const [locale, path, heading] of [
      ['en', '/projects/disags-erp', 'DISAGS ERP'],
      ['es', '/es/projects/disags-erp', 'DISAGS ERP'],
    ] as const) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
      await expect(page.locator('.case-study-nav__desktop a')).toHaveCount(10);
      await expect(page.locator('.architecture-diagram')).toHaveCount(1);
      await expect(page.locator('.case-study-media')).toHaveCount(0);
      await expect(page.locator('body')).toContainText(
        locale === 'en' ? 'SAP Business One' : 'SAP Business One',
      );
    }

    expect((await page.request.get('/projects/esp32-sensor-node')).status()).toBe(404);
    expect((await page.request.get('/projects/interface-experiments')).status()).toBe(404);
    expect((await page.request.get('/projects/lobilux-portfolio')).status()).toBe(404);
  });

  test('experience page keeps professional and education groups independent', async ({ page }) => {
    await page.goto('/experience');
    const state = await page.evaluate(() => {
      const layout = document.querySelector<HTMLElement>('.experience-layout');
      const professional = document.querySelector<HTMLElement>('.timeline--professional');
      const education = document.querySelector<HTMLElement>('.education-timeline');
      return {
        display: layout ? getComputedStyle(layout).display : null,
        professionalEntries: professional?.querySelectorAll('.timeline-entry').length ?? 0,
        educationEntries: education?.querySelectorAll('.timeline-education').length ?? 0,
        educationInsideProfessional: Boolean(professional?.querySelector('.timeline-education')),
        educationRails: education?.querySelectorAll('.timeline-entry__rail').length ?? 0,
      };
    });

    expect(state.display).toBe('flex');
    expect(state.professionalEntries).toBe(2);
    expect(state.educationEntries).toBe(2);
    expect(state.educationInsideProfessional).toBe(false);
    expect(state.educationRails).toBe(1);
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
    await expect(page.locator('.service-timeline__step')).toHaveCount(5);
    await expect(page.locator('.service-cta').getByRole('link')).toHaveAttribute(
      'href',
      '/#contact',
    );
  });

  test('sitemap contains published routes only', async ({ page }) => {
    const response = await page.request.get('/sitemap-0.xml');
    expect(response.ok()).toBeTruthy();
    const xml = await response.text();
    for (const route of [
      '/about',
      '/projects',
      '/projects/disags-erp',
      '/experience',
      '/services',
    ]) {
      expect(xml).toContain(route);
    }
    expect(xml).toContain('/es/projects/disags-erp');
    expect(xml).not.toContain('/projects/esp32-sensor-node');
    expect(xml).not.toContain('/projects/interface-experiments');
    expect(xml).not.toContain('/projects/lobilux-portfolio');
    expect(xml).not.toContain('/uses');
    expect(xml).not.toContain('/lab');
  });
});

test.describe('projects catalog without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('shows the single project and no filter controls', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.locator('[data-project-card]')).toHaveCount(1);
    await expect(page.locator('[data-project-card]:visible')).toHaveCount(1);
    await expect(page.locator('.project-filters')).toHaveCount(0);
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
