import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('sem erros de console, sem rolagem horizontal e com headline', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('maps') && errors.push(m.text()));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(/Beleza,\s*do seu\s*jeito/i);
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});

test('acessibilidade (axe) sem violações WCAG A/AA', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(2500);
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test('não expõe rótulos técnicos de foto', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).not.toContainText('[FOTO');
});

test('galeria filtra por categoria', async ({ page }) => {
  await page.goto('/');
  const total = await page.locator('[data-item]').count();
  await page.click('[data-filter=infantil]');
  await expect(page.locator('[data-item]:not([hidden])')).toHaveCount(2);
  await expect(page.locator('[data-filter=infantil]')).toHaveAttribute('aria-pressed', 'true');
  await page.click('[data-filter=todos]');
  await expect(page.locator('[data-item]:not([hidden])')).toHaveCount(total);
});

test('lightbox abre, navega e fecha com ESC (quando há fotos reais)', async ({ page }) => {
  await page.goto('/');
  const opens = page.locator('[data-item]:not([hidden]) [data-open]');
  test.skip((await opens.count()) === 0, 'sem fotos reais no portfólio ainda');
  await opens.first().click();
  await expect(page.locator('#lightbox')).toHaveJSProperty('open', true);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Escape');
  await expect(page.locator('#lightbox')).toHaveJSProperty('open', false);
});

test('menu mobile abre, navega e fecha', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.click('#menu-toggle');
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await page.click('#mobile-menu a[data-nav=sobre]');
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(page).toHaveURL(/#sobre$/);
});

test('sem WhatsApp configurado, CTAs não prometem agendamento nem geram link falso', async ({ page }) => {
  await page.goto('/');
  if ((await page.locator('a[href*="wa.me"]').count()) === 0) {
    await expect(page.locator('.hd__cta')).toHaveAttribute('href', '#contato');
    await expect(page.locator('.hd__cta')).toHaveText('Como chegar');
    await expect(page.locator('[data-bar]')).toHaveCount(0);
  }
});

test('seções sem dados exibem campos a preencher', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#depoimentos')).toContainText('[ADICIONAR DEPOIMENTO REAL]');
  await expect(page.locator('#cosmeticos')).toBeVisible();
});
