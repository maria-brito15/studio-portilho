import { animate } from 'motion';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const grid = document.getElementById('gallery-grid');
const items = grid ? [...grid.querySelectorAll<HTMLElement>('[data-item]')] : [];
const chips = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
const empty = document.getElementById('gallery-empty');
const dialog = document.getElementById('lightbox') as HTMLDialogElement | null;
const ease = [0.22, 1, 0.36, 1] as const;
const lock = (on: boolean) => { document.documentElement.style.overflow = on ? 'hidden' : ''; };

// ---------- Filtro ----------
const pfCta = document.querySelector<HTMLAnchorElement>('[data-pf-cta]');
const pfHrefs: Record<string, string> | null = pfCta?.dataset.hrefs ? JSON.parse(pfCta.dataset.hrefs) : null;

// A grade começa recolhida em "Todos"; o botão mostra o restante e as outras categorias aparecem inteiras.
const all = document.getElementById('gallery-all') as HTMLButtonElement | null;
let expanded = false;
function collapse(cat: string) {
  const on = !expanded && cat === 'todos' && items.length > 8;
  grid?.toggleAttribute('data-collapsed', on);
  if (all) all.hidden = !on;
}
collapse('todos');
all?.addEventListener('click', () => {
  const firstHidden = items.find((i) => i.offsetParent === null);
  expanded = true;
  collapse('todos');
  firstHidden?.querySelector<HTMLElement>('[data-open]')?.focus();
});

async function filter(cat: string) {
  if (pfCta && pfHrefs?.[cat]) pfCta.href = pfHrefs[cat];
  chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === cat)));
  const hide = items.filter((i) => cat !== 'todos' && i.dataset.cat !== cat && !i.hidden);
  const show = items.filter((i) => (cat === 'todos' || i.dataset.cat === cat));
  if (!reduce) await Promise.all(hide.map((i) => animate(i, { opacity: 0, transform: 'scale(.96)' }, { duration: 0.3 }).finished));
  items.forEach((i) => { i.hidden = !show.includes(i); });
  collapse(cat);
  if (empty) empty.hidden = show.length > 0;
  if (!reduce) animate(show, { opacity: [0, 1], transform: ['translateY(16px) scale(.98)', 'translateY(0px) scale(1)'] }, { duration: 0.7, delay: (i: number) => i * 0.05, ease });
}
chips.forEach((c) => c.addEventListener('click', () => filter(c.dataset.filter ?? 'todos')));

// ---------- Lightbox ----------
if (dialog) {
  const stage = dialog.querySelector<HTMLElement>('[data-lb-stage]')!;
  const count = dialog.querySelector<HTMLElement>('[data-lb-count]')!;
  let current: HTMLElement[] = [];
  let idx = 0;
  let opener: HTMLElement | null = null;

  const render = () => {
    const src = current[idx].querySelector<HTMLElement>('[data-photo]')!;
    const clone = src.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('img').forEach((im) => { im.loading = 'eager'; im.sizes = '90vw'; });
    stage.replaceChildren(clone);
    count.textContent = `${idx + 1} / ${current.length}`;
    if (!reduce) animate(clone, { opacity: [0, 1], transform: ['scale(.97)', 'scale(1)'] }, { duration: 0.5, ease });
  };
  const step = (d: number) => { idx = (idx + d + current.length) % current.length; render(); };

  grid?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-open]');
    if (!btn) return;
    current = items.filter((i) => !i.hidden && i.querySelector('[data-open]'));
    idx = current.indexOf(btn.closest<HTMLElement>('[data-item]')!);
    opener = btn;
    render();
    dialog.showModal();
    lock(true);
  });
  dialog.addEventListener('close', () => { lock(false); opener?.focus(); });
  dialog.querySelector('[data-lb-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lb-prev]')?.addEventListener('click', () => step(-1));
  dialog.querySelector('[data-lb-next]')?.addEventListener('click', () => step(1));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  // Swipe em telas de toque
  let x0 = 0;
  stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); });
}
