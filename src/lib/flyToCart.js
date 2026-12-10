import gsap from 'gsap';

const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// little bounce + ripple on the basket icon
function pulse(target) {
  const icon = target.querySelector('svg') || target;
  gsap.timeline()
    .to(icon, { scale: 1.45, rotation: -16, duration: 0.14, ease: 'power2.out' })
    .to(icon, { scale: 1, rotation: 0, duration: 0.8, ease: 'elastic.out(1.2, 0.3)' });
  target.classList.remove('ripple');
  void target.offsetWidth; // restart the CSS animation
  target.classList.add('ripple');
  setTimeout(() => target.classList.remove('ripple'), 800);
}

// A round copy of the product photo pops out, flies in an arc to the basket
// icon (spinning and shrinking) and the basket bounces when it lands.
// Returns a Promise that resolves when it lands, so callers can add to the cart then.
export function flyToCart({ from, src, tint }) {
  window.dispatchEvent(new CustomEvent('ks-cart-fly')); // lets the navbar slide back in
  const target = document.querySelector('[data-cart-target]');
  if (!from || !target) return Promise.resolve();
  if (reduce) { pulse(target); return Promise.resolve(); }

  return new Promise((resolve) => {
    const r = from.getBoundingClientRect();
    const size = Math.max(56, Math.min(96, r.width * 0.5));
    const sx = r.left + r.width / 2;
    const sy = r.top + r.height / 2;

    const dot = document.createElement('div');
    dot.className = 'fly-dot';
    dot.style.width = dot.style.height = size + 'px';
    const safeSrc = src ? String(src).replace(/["'()\\\n\r]/g, '') : '';
    dot.style.background = `${tint || '#F7B6D2'} ${safeSrc ? `url("${safeSrc}") center/cover no-repeat` : ''}`;
    document.body.appendChild(dot);
    gsap.set(dot, { x: sx - size / 2, y: sy - size / 2, scale: 0 });

    // petals burst out of the button
    const petals = [];
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('span');
      p.className = 'fly-petal';
      p.textContent = i % 2 ? '✿' : '✦';
      document.body.appendChild(p);
      petals.push(p);
      const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
      const d = 40 + Math.random() * 40;
      gsap.fromTo(p, { x: sx, y: sy, scale: 0.4, opacity: 1 },
        { x: sx + Math.cos(a) * d, y: sy + Math.sin(a) * d, scale: 1.1, opacity: 0, rotation: Math.random() * 180, duration: 0.7, ease: 'power2.out', onComplete: () => p.remove() });
    }

    gsap.to(dot, { scale: 1, duration: 0.25, ease: 'back.out(3)' });

    const o = { p: 0 };
    const t = target.getBoundingClientRect();
    const arc = 120 + Math.hypot(t.left - sx, t.top - sy) * 0.15;
    gsap.to(o, {
      p: 1, duration: 1, delay: 0.18, ease: 'power2.inOut',
      onUpdate: () => {
        // read the basket position every frame, the navbar may still be sliding in
        const b = target.getBoundingClientRect();
        const tx = b.left + b.width / 2, ty = b.top + b.height / 2;
        const x = sx + (tx - sx) * o.p;
        const y = sy + (ty - sy) * o.p - Math.sin(Math.PI * o.p) * arc;
        const s = 1 - 0.78 * o.p;
        gsap.set(dot, { x: x - size / 2, y: y - size / 2, scale: s, rotation: 540 * o.p, opacity: o.p > 0.9 ? (1 - o.p) * 10 : 1 });
      },
      onComplete: () => { dot.remove(); pulse(target); resolve(); },
    });
  });
}