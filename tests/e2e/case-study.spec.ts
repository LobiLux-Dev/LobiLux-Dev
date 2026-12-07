import { expect, test } from '@playwright/test';

const caseStudy = {
  en: '/projects/disags-erp',
  es: '/es/projects/disags-erp',
} as const;

test.describe('DISAGS case study navigation', () => {
  test('uses comments instead of decorative numbering and exposes no A/B/C markers', async ({
    page,
  }) => {
    await page.goto(caseStudy.en);

    const navText = await page.locator('.case-study-nav__desktop a').allInnerTexts();
    expect(navText).toHaveLength(10);
    for (const item of navText) expect(item).not.toMatch(/^\d/);

    await expect(page.locator('.case-study-content')).toContainText('// context');
    await expect(page.locator('.case-study-content')).toContainText('// technical_decisions');
    await expect(page.locator('.case-study-content')).toContainText('// challenges_lessons');

    const decisionTitles = await page.locator('.case-study-content h3').allInnerTexts();
    expect(decisionTitles).not.toContain('A');
    expect(decisionTitles).not.toContain('B');
    expect(decisionTitles).not.toContain('C');
    await expect(page.locator('.case-study-media')).toHaveCount(0);
  });

  test('updates aria-current while scrolling in both directions', async ({ page }) => {
    await page.goto(caseStudy.en);
    const nav = page.locator('.case-study-nav__desktop');
    const scrollToHeading = async (id: string) => {
      await page.evaluate((target) => {
        const heading = document.getElementById(target);
        if (!heading) return;
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo(0, heading.getBoundingClientRect().top + window.scrollY - 110);
      }, id);
    };

    await scrollToHeading('interfaces');
    await expect(nav.locator('a[href="#interfaces"]')).toHaveAttribute('aria-current', 'location');

    await scrollToHeading('context');
    await expect(nav.locator('a[href="#context"]')).toHaveAttribute('aria-current', 'location');
    await expect(nav.locator('a[aria-current="location"]')).toHaveCount(1);
  });

  test('supports direct hash navigation and sticky boundaries', async ({ page }) => {
    await page.goto(`${caseStudy.en}#architecture`);
    const desktopNav = page.locator('.case-study-nav__desktop');
    const stickyNav = page.locator('.case-study-nav');
    await expect(desktopNav.locator('a[href="#architecture"]')).toHaveAttribute(
      'aria-current',
      'location',
    );

    const position = await stickyNav.evaluate((element) => getComputedStyle(element).position);
    expect(position).toBe('sticky');

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const navBox = await stickyNav.boundingBox();
    const footerBox = await page.locator('footer.site-footer').boundingBox();
    expect(navBox).not.toBeNull();
    expect(footerBox).not.toBeNull();
    expect((navBox?.y ?? 0) + (navBox?.height ?? 0)).toBeLessThanOrEqual((footerBox?.y ?? 0) + 1);
  });

  test('mobile contents collapses, exposes the active section and closes on selection', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(caseStudy.en);
    const details = page.locator('[data-case-study-details]');

    await expect(details).not.toHaveAttribute('open');
    await details.locator('summary').click();
    await expect(details).toHaveAttribute('open');

    await details.getByRole('link', { name: 'Interfaces' }).click();
    await expect(details).not.toHaveAttribute('open');
    await expect(page).toHaveURL(/#interfaces$/);
    await expect(details.locator('[data-case-study-current]')).toHaveText('Interfaces');
  });

  test('uses the hybrid authorization terminology in both locales', async ({ page }) => {
    await page.goto(caseStudy.en);
    await expect(page.locator('.case-study-content')).toContainText(
      'Hybrid authorization combining role-based access control (RBAC), grouped authorization policies (PBAC) and granular employee-level permission overrides.',
    );
    await expect(page.locator('.architecture-diagram')).toContainText('Hybrid · RBAC + PBAC');

    await page.goto(caseStudy.es);
    await expect(page.locator('.case-study-content')).toContainText(
      'Autorización híbrida que combina el control de acceso basado en roles (RBAC), políticas de autorización agrupadas (PBAC) y permisos granulares a nivel de empleado.',
    );
    await expect(page.locator('.architecture-diagram')).toContainText('Híbrida · RBAC + PBAC');
  });
});

test.describe('DISAGS card actions', () => {
  test('homepage and projects index expose localized case-study links and non-clickable private source', async ({
    page,
  }) => {
    for (const [locale, path, caseLabel, privateLabel, caseHref] of [
      ['en', '/', 'Case study', 'Private source', '/projects/disags-erp'],
      ['es', '/es', 'Caso de estudio', 'Código privado', '/es/projects/disags-erp'],
    ] as const) {
      await page.goto(path);
      const card = page.locator('.project-card').first();
      await expect(card.getByRole('link', { name: caseLabel })).toHaveAttribute('href', caseHref);
      const privateSource = card.locator('.project-card__action').filter({ hasText: privateLabel });
      await expect(privateSource).toHaveCount(1);
      expect(await privateSource.evaluate((element) => element.tagName)).toBe('SPAN');
      expect(locale).toBeTruthy();
    }

    await page.goto('/projects');
    await expect(
      page.locator('.project-card').getByRole('link', { name: 'Case study' }),
    ).toHaveAttribute('href', '/projects/disags-erp');
  });
});

test.describe('Services process', () => {
  test('uses markers instead of decorative numbering', async ({ page }) => {
    await page.goto('/services');
    await expect(page.locator('.service-timeline__marker')).toHaveCount(5);
    await expect(page.locator('.service-timeline__rail')).toHaveCount(4);
    await expect(page.locator('.service-process__number')).toHaveCount(0);
    await expect(page.getByText('Collaboration process')).toBeVisible();

    const processText = await page.locator('.service-timeline').innerText();
    expect(processText).not.toMatch(/\b0[1-5]\b/);
    for (const stage of ['Understand', 'Define', 'Build', 'Deliver', 'Iterate']) {
      expect(processText).toContain(stage);
    }
  });
});

test.describe('case study without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('preserves direct anchor navigation and contents links', async ({ page }) => {
    await page.goto(`${caseStudy.en}#interfaces`);
    await expect(page.locator('#interfaces')).toBeVisible();
    await expect(page.locator('.case-study-nav__desktop a[href="#interfaces"]')).toHaveAttribute(
      'href',
      '#interfaces',
    );
    await expect(page.locator('.case-study-nav__desktop a')).toHaveCount(10);
  });
});
