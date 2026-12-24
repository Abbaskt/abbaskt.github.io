import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { startCable } from './cable';

gsap.registerPlugin(ScrollTrigger);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;

startCable(calm);

if (!calm) {
  // Headings and images reveal once. Anything already on screen is left alone.
  for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
    if (el.getBoundingClientRect().top < innerHeight * 0.92) continue;
    gsap.set(el, { opacity: 0, y: 28 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', clearProps: 'opacity,transform' }),
    });
  }
}

if (!calm && fine) {
  // Magnetic main button: it leans towards the cursor.
  for (const wrap of document.querySelectorAll<HTMLElement>('.magnet')) {
    const button = wrap.firstElementChild as HTMLElement;
    const x = gsap.quickTo(button, 'x', { duration: 0.25, ease: 'power3' });
    const y = gsap.quickTo(button, 'y', { duration: 0.25, ease: 'power3' });
    wrap.addEventListener('pointermove', (e) => {
      const r = wrap.getBoundingClientRect();
      x((e.clientX - r.x - r.width / 2) * 0.14);
      y((e.clientY - r.y - r.height / 2) * 0.28);
    });
    wrap.addEventListener('pointerleave', () => { x(0); y(0); });
  }

  // Project previews drift with the cursor, and a label follows it.
  for (const preview of document.querySelectorAll<HTMLElement>('.preview')) {
    preview.addEventListener('pointermove', (e) => {
      const r = preview.getBoundingClientRect();
      const px = e.clientX - r.x;
      const py = e.clientY - r.y;
      preview.style.setProperty('--mx', String(px / r.width - 0.5));
      preview.style.setProperty('--my', String(py / r.height - 0.5));
      const tag = preview.querySelector<HTMLElement>('.tag');
      if (tag) tag.style.transform = `translate(${px}px, ${py}px)`;
    });
    preview.addEventListener('pointerleave', () => {
      preview.style.setProperty('--mx', '0');
      preview.style.setProperty('--my', '0');
    });
  }
}
