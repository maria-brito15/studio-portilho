import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('sem erros de console e sem rolagem horizontal', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Ressalte');
  expect(errors).toEqual([]);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  expect(overflow).toBe(false);
});

test('acessibilidade (axe) sem violações sérias', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(2500);
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test('galeria filtra, abre lightbox e fecha com ESC', async ({ page }) => {
  await page.goto('/');
  await page.click('[data-filter=infantil]');
  await expect(page.locator('[data-item]:not([hidden])')).toHaveCount(2);
  await page.locator('[data-item]:not([hidden]) [data-open]').first().click();
  await expect(page.locator('#lightbox')).toHaveJSProperty('open', true);
  await page.keyboard.press('Escape');
  await expect(page.locator('#lightbox')).toHaveJSProperty('open', false);
});

test('CTAs sem número de WhatsApp levam ao contato, não a link falso', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('a[href*="wa.me"]').count();
  if (hrefs === 0) {
    await expect(page.locator('.header-cta .btn')).toHaveAttribute('href', '#contato');
  }
});
