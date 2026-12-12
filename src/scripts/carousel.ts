// Carrossel "Por dentro do Studio": rolagem nativa com scroll-snap + botões e setas do teclado.
const track = document.querySelector<HTMLElement>('[data-sc-track]');
const prev = document.querySelector<HTMLButtonElement>('[data-sc-prev]');
const next = document.querySelector<HTMLButtonElement>('[data-sc-next]');

if (track && prev && next) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const step = () => {
    const item = track.querySelector<HTMLElement>('li');
    return item ? item.getBoundingClientRect().width + 20 : track.clientWidth * 0.8;
  };
  const go = (dir: 1 | -1) => track.scrollBy({ left: dir * step(), behavior: reduce ? 'auto' : 'smooth' });
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  update();
}
