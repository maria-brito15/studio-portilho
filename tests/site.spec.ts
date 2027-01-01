import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('sem erros de console, sem rolagem horizontal e com headline', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('maps') && errors.push(m.text()));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(/Beleza,\s*do\sseu\s*jeito/i);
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

test('galeria começa recolhida e mostra tudo no botão', async ({ page }) => {
  await page.goto('/');
  const visible = page.locator('[data-item]').filter({ visible: true });
  const total = await page.locator('[data-item]').count();
  await expect(visible).toHaveCount(8);
  await page.click('#gallery-all');
  await expect(visible).toHaveCount(total);
  await expect(page.locator('#gallery-all')).toBeHidden();
  await expect(page.locator('[data-item]').nth(8).locator('[data-open]')).toBeFocused();
});

test('no celular, convite e botão de agendar aparecem sem rolar', async ({ page }) => {
  // 360x640: telefone pequeno, já descontadas as barras do navegador
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/');
  await expect(page.locator('.hero__photo')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('h1')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.hero').getByRole('link', { name: 'Agende seu horário' })).toBeInViewport({ ratio: 1 });
});

test('no celular: sem rolagem lateral, acessível e com avaliações que passam com o dedo', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.setViewportSize({ width: 390, height: 844 });
  const quotes = page.locator('[data-scroll-x]');
  await expect(quotes).toHaveAttribute('tabindex', '0');
  expect(await quotes.evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(true);
  await page.waitForTimeout(1000);
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test('tocar em um esmalte pinta o site, sempre com contraste', async ({ page }) => {
  await page.goto('/');
  const cta = page.locator('.hd__cta');
  const before = await cta.evaluate((e) => getComputedStyle(e).backgroundColor);
  for (const b of await page.locator('[data-color]').all()) {
    await b.click();
    await expect(b).toHaveAttribute('aria-pressed', 'true');
    await page.waitForTimeout(700);
    const { violations } = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
    expect(violations.flatMap((v) => v.nodes.map((n) => n.html))).toEqual([]);
  }
  expect(await cta.evaluate((e) => getComputedStyle(e).backgroundColor)).not.toBe(before);
});

test('nenhum texto do site fica abaixo de 17px', async ({ page }) => {
  for (const width of [360, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const small = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('header *, main *, footer *')]
      .filter((e) => e.offsetParent && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim()) && parseFloat(getComputedStyle(e).fontSize) < 17)
      .map((e) => e.textContent));
    expect(small).toEqual([]);
  }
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
    page.getByRole('link', { name: 'Perguntar sobre produtos' }),
    page.getByRole('link', { name: 'Quero um visual assim' }),
    page.getByRole('link', { name: 'Fale com nossa equipe' }),
    page.getByRole('link', { name: 'Chamar no WhatsApp' }),
  ];
  for (const c of ctas) {
    expect(await c.count()).toBeGreaterThan(0);
    expect(isContact(await contactHref(c))).toBe(true);
  }
  await expect(page.locator('.hd__cta')).toHaveText('Agendar horário');
  await expect(page.getByRole('link', { name: 'Ver serviços' })).toHaveAttribute('href', '#servicos');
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
