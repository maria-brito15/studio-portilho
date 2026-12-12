import { animate, inView, stagger } from 'motion';

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = [0.22, 1, 0.36, 1] as const;
root.classList.add('anim-ready');

if (!reduce) {
  // Títulos: palavras sobem de uma máscara (preserva <em>)
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const walk = (node: Node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          (child.textContent ?? '').split(/(\s+)/).forEach((p) => {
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
    inView(el, () => {
      animate(el.querySelectorAll('.w > span'), { transform: ['translateY(105%)', 'translateY(0%)'] }, { duration: 0.9, delay: stagger(0.06), ease });
    }, { amount: 0.5 });
  });

  // Fotos/composições em arco: revelação por máscara, uma vez
  document.querySelectorAll<HTMLElement>('[data-mask]').forEach((el) => {
    inView(el.parentElement ?? el, () => { animate(el, { clipPath: ['inset(100% 0 0 0)', 'inset(0% 0 0 0)'] }, { duration: 1.1, ease }); }, { amount: 0.2 });
  });
}
