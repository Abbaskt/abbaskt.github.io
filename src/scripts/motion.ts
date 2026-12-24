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
    if (location.hash === `#${el.id}`) continue;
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

// The floating WhatsApp button: only after the first screen, and never beside another one.
const float = document.querySelector<HTMLElement>('[data-float]');
if (float) {
  const inView = new Set<Element>();
  const show = () => float.classList.toggle('show', scrollY > innerHeight * 0.6 && inView.size === 0);
  const watch = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? inView.add(e.target) : inView.delete(e.target);
    show();
  });
  for (const el of document.querySelectorAll('.magnet, .foot')) watch.observe(el);
  addEventListener('scroll', show, { passive: true });
  show();
}

// The strip behind the back button only appears once the page has scrolled under it.
const bar = document.querySelector<HTMLElement>('.backbar');
if (bar) {
  const mark = () => bar.classList.toggle('stuck', scrollY > bar.parentElement!.offsetTop);
  addEventListener('scroll', mark, { passive: true });
  mark();
}

// Back button: if you came from the home page, return to the exact spot you left.
// Otherwise the link itself takes you to this project on the home page.
document.querySelector<HTMLAnchorElement>('[data-back]')?.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || location.hash || !document.referrer) return;
  const from = new URL(document.referrer);
  if (from.origin !== location.origin || from.pathname !== '/') return;
  e.preventDefault();
  history.back();
});
