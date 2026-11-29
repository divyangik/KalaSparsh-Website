import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// scroll-reveal animations for any page. Mark elements with:
//   data-reveal  -> fade/slide up      .reveal-img -> clip reveal
//   data-count="15" data-suffix="+"    -> number counter
export default function useReveal(ref, deps = []) {
  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) =>
        gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
      gsap.utils.toArray('.reveal-img').forEach((el, i) =>
        gsap.from(el, { clipPath: 'inset(100% 0% 0% 0%)', y: 60, duration: 1.3, delay: i * 0.12, ease: 'power4.out', scrollTrigger: { trigger: el.parentElement, start: 'top 80%' } }));
      gsap.utils.toArray('.insta-grid a').forEach((el, i) =>
        gsap.from(el, { opacity: 0, y: 40, scale: 0.9, duration: 0.7, delay: i * 0.06, ease: 'power3.out', scrollTrigger: { trigger: '.insta-grid', start: 'top 92%' } }));
      const custom = document.querySelector('.custom');
      if (custom) gsap.from(custom, { scale: 0.92, borderRadius: '120px', duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: custom, start: 'top 88%' } });
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const o = { v: 0 }, end = +el.dataset.count, suf = el.dataset.suffix || '';
        gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%' }, onUpdate: () => (el.textContent = Math.round(o.v) + suf) });
      });
    }, ref);
    const t = setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => { clearTimeout(t); ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
