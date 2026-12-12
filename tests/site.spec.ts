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
  await expect(page.locator('[data-item]:not([hidden])')).toHaveCount(3);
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

const IG = 'https://www.instagram.com/studioportilho/';

test('CTAs: rótulos contextuais e destinos válidos (sem "Como chegar")', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).not.toContainText('Como chegar');

  const hasWa = (await page.locator('a[href*="wa.me"]').count()) > 0;
  // Destino de contato: WhatsApp quando configurado; senão Instagram oficial (nunca link quebrado).
  const contactHref = async (loc: ReturnType<typeof page.locator>) => (await loc.first().getAttribute('href')) ?? '';
  const isContact = (h: string) => (hasWa ? h.startsWith('https://wa.me/') : h === IG);

  const ctas = [
    page.locator('.hd__cta'),
    page.getByRole('link', { name: 'Agende seu horário' }).first(),
    page.getByRole('link', { name: 'Agendar cabelo' }),
    page.getByRole('link', { name: 'Agendar sobrancelhas' }),
    page.getByRole('link', { name: 'Agendar mãos e pés' }),
    page.getByRole('link', { name: 'Consultar produtos' }),
    page.getByRole('link', { name: 'Quero um visual assim' }),
    page.getByRole('link', { name: 'Fale com nossa equipe' }),
    page.getByRole('link', { name: 'Consultar disponibilidade' }),
    page.getByRole('link', { name: 'Quero agendar meu horário' }),
  ];
  for (const c of ctas) {
    expect(await c.count()).toBeGreaterThan(0);
    expect(isContact(await contactHref(c))).toBe(true);
  }
  await expect(page.locator('.hd__cta')).toHaveText('Agendar horário');
  await expect(page.getByRole('link', { name: 'Conheça nossos serviços' })).toHaveAttribute('href', '#servicos');
  await expect(page.getByRole('link', { name: 'Ver endereço no mapa' })).toHaveAttribute('href', /google\.com\/maps/);
  await expect(page.getByRole('link', { name: 'Veja mais no Instagram' })).toHaveAttribute('href', IG);
  // Barra fixa do mobile só existe com WhatsApp configurado
  if (!hasWa) await expect(page.locator('[data-bar]')).toHaveCount(0);
});

test('depoimentos reais e seção de cosméticos visível', async ({ page }) => {
  await page.goto('/');
  // depoimentos reais (avaliações do Google) no lugar dos campos a preencher
  await expect(page.locator('#contato')).toContainText('Terça a sábado');
  await expect(page.locator('#contato')).toContainText('9h às 18h');
  await expect(page.locator('#depoimentos blockquote')).toHaveCount(4);
  await expect(page.locator('#depoimentos')).not.toContainText('[ADICIONAR');
  await expect(page.locator('#cosmeticos')).toBeVisible();
});

test('carrossel "Por dentro do Studio" rola com os botões e usa fotos reais', async ({ page }) => {
  await page.goto('/');
  const items = page.locator('#espaco .sc__item');
  expect(await items.count()).toBeGreaterThanOrEqual(7);
  expect(await page.locator('#espaco img').count()).toBeGreaterThanOrEqual(7);
  const track = page.locator('[data-sc-track]');
  await expect(page.locator('[data-sc-prev]')).toBeDisabled();
  await page.locator('[data-sc-next]').click();
  await expect.poll(() => track.evaluate((e) => e.scrollLeft)).toBeGreaterThan(100);
  await expect(page.locator('[data-sc-prev]')).toBeEnabled();
});
