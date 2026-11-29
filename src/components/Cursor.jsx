import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// custom cursor + magnetic buttons (desktop / mouse only)
export default function Cursor() {
  const dot = useRef(); const ring = useRef();
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot.current, 'y', { duration: 0.08 });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' });
    let mag = null;
    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      const m = e.target.closest?.('.magnetic');
      if (m) { const r = m.getBoundingClientRect(); mag = m; gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.4 }); }
      else if (mag) { gsap.to(mag, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,.4)' }); mag = null; }
    };
    const over = (e) => ring.current?.classList.toggle('hover', !!e.target.closest?.('a,button,.media,summary'));
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', over); };
  }, []);
  return (<><div className="cursor" ref={dot} aria-hidden="true" /><div className="cursor-ring" ref={ring} aria-hidden="true" /></>);
}
