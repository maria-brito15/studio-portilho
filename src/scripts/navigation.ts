const header = document.getElementById('site-header');
const toggle = document.getElementById('menu-toggle') as HTMLButtonElement | null;
const menu = document.getElementById('mobile-menu');

// Header: estado ao rolar
const onScroll = () => header?.setAttribute('data-state', window.scrollY > 24 ? 'scrolled' : 'top');
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menu mobile
function setMenu(open: boolean) {
  if (!toggle || !menu || !header) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menu.hidden = !open;
  if (open) header.setAttribute('data-menu', 'open');
  else header.removeAttribute('data-menu');
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
});
window.matchMedia('(min-width: 64rem)').addEventListener('change', (e) => e.matches && setMenu(false));

// Seção ativa
const links = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
const map: Record<string, string> = { experiencia: 'sobre', cosmeticos: 'servicos', depoimentos: 'portfolio' };
const ids = ['inicio', 'sobre', 'servicos', 'portfolio', 'contato'];
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const id = map[en.target.id] ?? en.target.id;
    links.forEach((l) => l.setAttribute('aria-current', String(l.dataset.nav === id)));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
[...ids, ...Object.keys(map)].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });

// Botão flutuante: aparece após o hero
const wa = document.querySelector<HTMLElement>('[data-wa-float]');
const hero = document.getElementById('inicio');
if (wa && hero) {
  new IntersectionObserver(([en]) => wa.setAttribute('data-visible', String(!en.isIntersecting)), { threshold: 0.15 }).observe(hero);
}
