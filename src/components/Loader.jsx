import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Shown only on the first visit of a browser session.
export default function Loader({ onDone }) {
  const root = useRef();
  const countRef = useRef();
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      gsap.set(root.current, { clipPath: 'inset(0 0 0% 0)' });
      gsap.timeline({ onComplete: onDone })
        .from('.lp', { scale: 0, svgOrigin: '0 0', duration: 0.9, stagger: 0.12, ease: 'back.out(1.7)' })
        .to(counter, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { if (countRef.current) countRef.current.textContent = Math.round(counter.v); } }, 0)
        .to('.loader svg', { rotation: 180, scale: 0.4, opacity: 0, duration: 0.6, ease: 'power2.in' }, '+=.1')
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power4.inOut' }, '-=.2');
    }, root);
    return () => ctx.revert();
  }, [onDone]);

  return (
    <div className="loader" ref={root}>
      <svg viewBox="-100 -100 200 120" aria-hidden="true">
        <g fill="currentColor">
          <g transform="rotate(-72)"><path className="lp" d="M0 0C-20-24-17-52 0-70C17-52 20-24 0 0Z" opacity=".7" /></g>
          <g transform="rotate(72)"><path className="lp" d="M0 0C-20-24-17-52 0-70C17-52 20-24 0 0Z" opacity=".7" /></g>
          <g transform="rotate(-36)"><path className="lp" d="M0 0C-24-28-20-62 0-82C20-62 24-28 0 0Z" opacity=".85" /></g>
          <g transform="rotate(36)"><path className="lp" d="M0 0C-24-28-20-62 0-82C20-62 24-28 0 0Z" opacity=".85" /></g>
          <path className="lp" d="M0 0C-26-30-22-70 0-94C22-70 26-30 0 0Z" fill="#fff" />
        </g>
      </svg>
      <div className="loader-count"><span ref={countRef}>0</span>%</div>
      <p className="loader-tag">handmade with love…</p>
    </div>
  );
}
