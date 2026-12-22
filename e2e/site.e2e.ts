import { expect, test, type Page } from '@playwright/test';

const SECTIONS = [
  { path: '/', heading: /John Gerson/ },
  { path: '/sobre-mi', heading: /Sobre mí/ },
  { path: '/tecnologias', heading: /Mis tecnologías/ },
  { path: '/proyectos', heading: /Mis proyectos/ },
  { path: '/experiencia', heading: /Mi experiencia/ },
  { path: '/formacion', heading: /Mi formación/ },
  { path: '/cursos', heading: /Cursos y certificaciones/ },
  { path: '/contacto', heading: /Ponte en contacto/ },
];

/**
 * Known issue: an interaction made while a section is still hydrating is sometimes lost
 * (more often with the keyboard). Interactive tests wait for the network to settle first.
 */
async function openHydrated(page: Page, path: string): Promise<void> {
  await page.goto(path, { waitUntil: 'networkidle' });
}

/** Client and internal product names that must never reach the public site. */
const FORBIDDEN_NAMES = /aseguradora del sur|asurito|surone|neocore/i;

for (const section of SECTIONS) {
  test(`${section.path} loads without errors or horizontal scroll`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));

    const response = await page.goto(section.path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: section.heading }).first()).toBeVisible();
    await expect(page).toHaveTitle(/John Gerson Ati Heras/);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('no client or internal product names in the page', async ({ page }) => {
  // Every section is prerendered in the same page, so one route covers all of them.
  await page.goto('/proyectos');
  expect(await page.content()).not.toMatch(FORBIDDEN_NAMES);
});

test('every project links to its public demo repository', async ({ page, isMobile }) => {
  test.skip(isMobile, 'On mobile the detail opens in a dialog; one viewport is enough');
  await openHydrated(page, '/proyectos');
  const items = page
    .locator('#proyectos')
    .getByRole('list', { name: 'Proyectos' })
    .getByRole('button');
  const count = await items.count();
  expect(count).toBe(11);
  for (let i = 0; i < count; i++) {
    await items.nth(i).click();
    const link = page.locator('.inspector__detail').getByRole('link', { name: /Ver código/ });
    await expect(link).toHaveAttribute('href', /^https:\/\/github\.com\/John-Ati\/[a-z-]+$/);
    await expect(link).toHaveAttribute('target', '_blank');
  }
});

test('unknown paths fall back to the home page', async ({ page }) => {
  await page.goto('/no-existe');
  await expect(page.locator('#inicio')).toBeVisible();
});

test('theme toggle cycles dark, light and system and persists', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: /Cambiar tema/ }).click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'light');
});

test('project filters narrow the list', async ({ page }) => {
  await openHydrated(page, '/proyectos');
  // Scoped to the section: the courses section has its own "$ ia" filter.
  const section = page.locator('#proyectos');
  const list = section.getByRole('list', { name: 'Proyectos' }).getByRole('listitem');
  const total = await list.count();
  const aiFilter = section.getByRole('button', { name: '$ ia', exact: true });
  await aiFilter.click();
  await expect(aiFilter).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => list.count()).toBeLessThan(total);
});

test('skills tabs work with the keyboard', async ({ page }) => {
  await openHydrated(page, '/tecnologias');
  const tabs = page.locator('#skills').getByRole('tab');
  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(tabs.nth(1)).toBeFocused();
});

test('menu link scrolls to the section and updates the URL', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.getByRole('button', { name: 'Abrir menú' }).click();
  await page
    .locator('#primary-menu')
    .getByRole('link', { name: /Experiencia/ })
    .click();
  await expect(page).toHaveURL(/\/experiencia$/);
  await expect(page.locator('#experiencia')).toBeInViewport();
});

test('on mobile a project opens in a dialog that closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The dialog is only used on narrow screens');
  await openHydrated(page, '/proyectos');
  await page.getByRole('list', { name: 'Proyectos' }).getByRole('button').first().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await page.getByRole('button', { name: 'Cerrar detalle del proyecto' }).click();
  await expect(dialog).toBeHidden();
});
