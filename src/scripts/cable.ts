/*
 * One cable down the page. It is rebuilt from the layout:
 *   [data-from] / [data-to]  the hero invoice and chat
 *   [data-lane]              sections the cable runs beside ("left" or "right")
 *   [data-node]              a ring on the cable, level with this element
 *   [data-plug]              where the cable ends
 *   [data-start]             where it begins on pages without the hero
 * Each run is its own small SVG, so drawing one never repaints the whole page.
 */
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Point = { x: number; y: number };
type Run = { paths: SVGPathElement[]; length: number; from: number; to: number; intro: boolean };

const NS = 'http://www.w3.org/2000/svg';
const LAYERS = [['#21104f', 9], ['#5a35c8', 6], ['#b9a8f2', 1.4]] as const;

export function startCable(calm: boolean) {
  const page = document.getElementById('page');
  const host = page?.querySelector<HTMLElement>('.cable');
  if (!page || !host) return;

  let runs: Run[] = [];
  let rings: { el: HTMLElement; y: number }[] = [];
  let introDone = calm;

  // Layout position that ignores transforms, so reveal animations don't move the cable.
  const box = (el: HTMLElement) => {
    let x = 0, y = 0, n: HTMLElement | null = el;
    while (n && n !== page) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };

  const svg = (points: Point[]) => {
    const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
    const x = Math.min(...xs) - 14, y = Math.min(...ys) - 14;
    const w = Math.max(...xs) - x + 14, h = Math.max(...ys) - y + 14;
    const el = document.createElementNS(NS, 'svg');
    el.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
    el.setAttribute('width', String(w));
    el.setAttribute('height', String(h));
    el.style.transform = `translate(${x}px, ${y}px)`;
    host.append(el);
    return el;
  };

  const run = (d: string, hull: Point[], intro = false) => {
    const el = svg(hull);
    const paths = LAYERS.map(([colour, width]) => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', colour);
      p.setAttribute('stroke-width', String(width));
      el.append(p);
      return p;
    });
    const length = paths[0]!.getTotalLength();
    for (const p of paths) p.style.strokeDasharray = `${length} ${length}`;
    runs.push({ paths, length, from: hull[0]!.y, to: hull.at(-1)!.y, intro });
  };

  const curve = (a: Point, b: Point, c1: Point, c2: Point, intro = false) =>
    run(`M${a.x} ${a.y}C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${b.x} ${b.y}`, [a, c1, c2, b], intro);

  const plug = (cx: number, cy: number, upright: boolean, dark = false) => {
    const [w, h] = upright ? [14, 22] : [22, 14];
    const el = document.createElement('i');
    el.className = dark ? 'plug on-dark' : 'plug';
    el.style.cssText = `width:${w}px;height:${h}px;transform:translate(${cx - w / 2}px,${cy - h / 2}px)`;
    host.append(el);
  };

  const build = () => {
    host.replaceChildren();
    runs = [];
    rings = [];
    const narrow = innerWidth < 760;
    const laneOffset = narrow ? 20 : 32;
    const laneX = (section: HTMLElement) => {
      const content = section.classList.contains('wrap') ? section : section.querySelector<HTMLElement>('.wrap')!;
      const b = box(content);
      return !narrow && section.dataset.lane === 'right' ? b.x + b.w + laneOffset : b.x - laneOffset;
    };

    let at: Point | null = null;
    const bill = page.querySelector<HTMLElement>('[data-from]');
    const chat = page.querySelector<HTMLElement>('[data-to]');
    if (bill && chat) {
      const b = box(bill), c = box(chat);
      if (c.x >= b.x + b.w) {
        // Phones: the two cards sit side by side, so the cable crosses between them.
        const a = { x: b.x + b.w + 6, y: b.y + b.h * 0.3 };
        const z = { x: c.x - 6, y: c.y + c.h * 0.6 };
        const mid = (a.x + z.x) / 2;
        curve(a, z, { x: mid, y: a.y }, { x: mid, y: z.y }, true);
        plug(a.x - 2, a.y, true);
        plug(z.x + 2, z.y, true);
      } else {
        const a = { x: b.x + (narrow ? 24 : 34), y: b.y + b.h + 8 };
        const z = { x: c.x - 8, y: c.y + c.h * 0.55 };
        curve(a, z, { x: a.x, y: z.y - 16 }, { x: a.x + 4, y: z.y }, true);
        plug(a.x, a.y - 4, false);
        plug(z.x + 1, z.y, true);
      }
      at = { x: c.x + c.w - 56, y: c.y + c.h + 8 };
      plug(at.x, at.y - 4, false);
    }

    const start = page.querySelector<HTMLElement>('[data-start]');
    const first = page.querySelector<HTMLElement>('[data-lane]');
    if (start && first) {
      const b = box(start);
      const a = { x: b.x - 8, y: b.y + b.h / 2 };
      const x = laneX(first);
      at = { x, y: a.y + 48 };
      curve(a, at, { x, y: a.y }, { x, y: a.y });
      plug(a.x - 1, a.y, true);
    }

    for (const section of page.querySelectorAll<HTMLElement>('[data-lane]')) {
      const s = box(section);
      const style = getComputedStyle(section);
      const x = laneX(section);
      const top = { x, y: s.y + parseFloat(style.paddingTop) * 0.8 };
      const bottom = { x, y: s.y + s.h - parseFloat(style.paddingBottom) * 0.8 };
      if (at) {
        const mid = (at.y + top.y) / 2;
        curve(at, top, { x: at.x, y: mid }, { x, y: mid });
      }
      run(`M${x} ${top.y}V${bottom.y}`, [top, bottom]);
      for (const node of section.querySelectorAll<HTMLElement>('[data-node]')) {
        // Steps sit side by side on wide screens, where rings on the lane would bunch up.
        if (node.dataset.node === 'stacked' && innerWidth >= 960) continue;
        const n = box(node);
        const ring = document.createElement('i');
        ring.className = 'ring';
        const y = n.y + Math.min(n.h, 34) / 2;
        ring.style.transform = `translate(${x - 9}px, ${y - 9}px)`;
        host.append(ring);
        rings.push({ el: ring, y });
      }
      at = bottom;
    }

    const end = page.querySelector<HTMLElement>('[data-plug]');
    if (end && at) {
      const b = box(end);
      const z = { x: b.x - 8, y: b.y + b.h / 2 };
      curve(at, z, { x: at.x, y: z.y }, { x: at.x, y: z.y });
      plug(z.x + 1, z.y, true, !!end.closest('[data-dark]'));
    }
    draw();
  };

  const draw = () => {
    const max = ScrollTrigger.maxScroll(window);
    // The drawing edge slides from 80% of the screen to the very bottom as you reach the end.
    const edge = scrollY + innerHeight * (0.8 + 0.2 * (max > 0 ? Math.min(1, scrollY / max) : 1));
    for (const r of runs) {
      if (r.intro) continue;
      const progress = calm ? 1 : Math.min(1, Math.max(0, (edge - r.from) / Math.max(1, r.to - r.from)));
      for (const p of r.paths) {
        p.style.strokeDashoffset = String(r.length * (1 - progress));
      }
    }
    for (const ring of rings) ring.el.classList.toggle('lit', calm || edge >= ring.y);
  };

  // Hero intro: the cable runs from the invoice to the chat, done within 1.1 seconds.
  const intro = () => {
    if (introDone) return;
    introDone = true;
    for (const r of runs.filter((run) => run.intro)) {
      for (const p of r.paths) {
        p.animate([{ strokeDashoffset: r.length }, { strokeDashoffset: 0 }], { duration: 600, delay: 300, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' });
      }
    }
  };

  let queued = 0;
  const rebuild = () => {
    cancelAnimationFrame(queued);
    queued = requestAnimationFrame(() => { build(); ScrollTrigger.refresh(); });
  };

  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: draw, onRefresh: draw });
  build();
  intro();
  let size = `${page.offsetWidth}x${page.offsetHeight}`;
  new ResizeObserver(() => {
    const now = `${page.offsetWidth}x${page.offsetHeight}`;
    if (now !== size) { size = now; rebuild(); }
  }).observe(page);
  document.fonts.ready.then(rebuild);
}
