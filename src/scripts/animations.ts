import { animate, inView, stagger } from 'motion';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = [0.22, 1, 0.36, 1] as const;

if (!reduce) {
  // Divide títulos em palavras (preserva <em> e <br>)
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const walk = (node: Node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = (child.textContent ?? '').split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.append(' '); return; }
            const w = document.createElement('span'); w.className = 'w';
            const s = document.createElement('span'); s.textContent = p; w.append(s); frag.append(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeName !== 'BR') walk(child);
      });
    };
    walk(el);
  });

  // Hero: entrada sequenciada
  const heroTitle = document.querySelector<HTMLElement>('[data-hero]');
  const heroEls = [...document.querySelectorAll<HTMLElement>('[data-hero-in]')];
  const run = () => {
    if (heroTitle) animate(heroTitle.querySelectorAll('.w > span'), { transform: ['translateY(110%)', 'translateY(0%)'] }, { duration: 1.1, delay: stagger(0.09, { startDelay: 0.15 }), ease });
    animate(heroEls, { opacity: [0, 1], transform: ['translateY(24px)', 'translateY(0px)'] }, { duration: 0.9, delay: stagger(0.12, { startDelay: 0.5 }), ease });
    const img = document.querySelector<HTMLElement>('[data-hero-img]');
    if (img) animate(img, { clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'] }, { duration: 1.4, delay: 0.3, ease });
  };
  document.fonts.ready.then(run);

  // Demais títulos
  document.querySelectorAll<HTMLElement>('[data-split]:not([data-hero])').forEach((el) => {
    inView(el, () => {
      animate(el.querySelectorAll('.w > span'), { transform: ['translateY(110%)', 'translateY(0%)'] }, { duration: 1, delay: stagger(0.07), ease });
    }, { amount: 0.4 });
  });

  // Revelações de bloco (agrupa irmãos para escalonar)
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    inView(el, () => {
      animate(el, { opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0px)'] }, { duration: 0.9, ease });
    }, { amount: 0.2 });
  });

  // Imagens: revelação por máscara (exceto hero)
  document.querySelectorAll<HTMLElement>('[data-image-reveal]:not([data-hero-img])').forEach((el) => {
    inView(el.parentElement ?? el, () => {
      animate(el, { clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'] }, { duration: 1.3, ease });
    }, { amount: 0.15 });
  });
}
