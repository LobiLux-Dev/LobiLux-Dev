import { expect, test } from '@playwright/test';

const education = {
  en: {
    home: '/',
    experience: '/experience',
    about: '/about',
    educationLabel: 'Education',
    institutions: 'Institutions',
    university: 'Universidad Politécnica de Aguascalientes',
    universityDegree: 'Computer Systems Engineering',
    universityNote: '2023 — 2027 (Expected) · In progress.',
    technical: 'CETIS No. 80',
    technicalDegree: 'Technical High School — Programming',
    technicalNote: '2020 — 2023 · Completed.',
  },
  es: {
    home: '/es',
    experience: '/es/experience',
    about: '/es/about',
    educationLabel: 'Educación',
    institutions: 'Instituciones',
    university: 'Universidad Politécnica de Aguascalientes',
    universityDegree: 'Ingeniería en Sistemas Computacionales',
    universityNote: '2023 — 2027 (Previsto) · En curso.',
    technical: 'CETIS No. 80',
    technicalDegree: 'Bachillerato tecnológico en Programación',
    technicalNote: '2020 — 2023 · Finalizado.',
  },
} as const;

for (const [locale, data] of Object.entries(education)) {
  test.describe(`education — ${locale}`, () => {
    test('homepage lists university first and CETIS No. 80 second', async ({ page }) => {
      await page.goto(data.home);
      const entries = page.locator('.education-timeline .timeline-education');
      await expect(entries).toHaveCount(2);

      const texts = await entries.allInnerTexts();
      expect(texts[0]).toContain(data.university);
      expect(texts[0]).toContain(data.universityDegree);
      expect(texts[0]).toContain(data.universityNote);
      expect(texts[1]).toContain(data.technical);
      expect(texts[1]).toContain(data.technicalDegree);
      expect(texts[1]).toContain(data.technicalNote);
      await expect(page.locator('.experience-education .experience-label')).toHaveText(
        data.educationLabel,
      );
    });

    test('experience page preserves the same education order', async ({ page }) => {
      await page.goto(data.experience);
      const texts = await page.locator('.education-timeline .timeline-education').allInnerTexts();
      expect(texts).toHaveLength(2);
      expect(texts[0]).toContain(data.university);
      expect(texts[1]).toContain(data.technical);
    });

    test('about page shows both institutions and no location metadata', async ({ page }) => {
      await page.goto(data.about);
      const keys = (await page.locator('.about-panel__key').allInnerTexts()).map((key) =>
        key.toLowerCase(),
      );
      expect(keys).toContain(data.educationLabel.toLowerCase());
      expect(keys).toContain(data.institutions.toLowerCase());
      expect(keys).not.toContain('location');
      expect(keys).not.toContain('ubicación');

      const panelText = await page.locator('.about-panel').innerText();
      expect(panelText).toContain(data.university);
      expect(panelText).toContain(data.universityDegree);
      expect(panelText).toContain(data.technical);
      expect(panelText).toContain(data.technicalDegree);
    });
  });
}
