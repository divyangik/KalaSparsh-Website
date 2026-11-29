import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Icon from './Icon.jsx';
import { CATEGORIES } from '../data/products.js';
import '../styles/hero-slider.css';

gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(pointer: fine)').matches;

const AUTOPLAY = 5500; // how long each slide stays (ms)
const SWAP = 1300;     // how long the old slide takes to leave (ms)

// Where the flying pieces land: x / y = % of hero, s = size (vmin), b = blur px, r = rotation,
// front = passes in front of the main piece
const SPOTS = [
  { x: 6,  y: 16, s: 9,   b: 3, r: -20 },
  { x: 84, y: 12, s: 7,   b: 2, r: 25 },
  { x: 27, y: 24, s: 7,   b: 0, r: -12 },
  { x: 69, y: 22, s: 4,   b: 0, r: 30 },
  { x: 35, y: 76, s: 4.5, b: 0, r: 45, front: true },
  { x: 65, y: 66, s: 7.5, b: 0, r: -8, front: true },
  { x: 87, y: 46, s: 10,  b: 5, r: 15, front: true },
  { x: 2,  y: 46, s: 8,   b: 4, r: -30, front: true },
];

// Shapes drawn in CSS; anything else in `pieces` is an image name from /images/*.jpg
const SHAPES = new Set(['mirror', 'petal', 'leaf', 'marigold', 'glow']);

const SLIDES = [
  {
    key: 'lippan', name: 'LIPPAN', color: '#D9531A', spin: true,
    img: 'lippan-surya-orange', alt: 'Hand-pressed Lippan mirror-work plate',
    line: 'Clay, mirrors and patience — Lippan plates pressed and set by hand, one tiny mirror at a time.',
    pieces: ['mirror', 'mirror', 'lippan-red-round', 'mirror', 'mirror', 'lippan-pink-square', 'mirror', 'marigold'],
  },
  {
    key: 'pipe', name: 'LOTUS', color: '#D4136F', spin: false,
    img: 'lotus-tealight-pink', alt: 'Pink pipe-cleaner lotus tealight holder',
    line: 'Velvety pipe-cleaner lotuses and tealight holders that glow soft and pink on every shelf.',
    pieces: ['petal', 'leaf', 'flower-tealight-pink', 'petal', 'petal', 'flower-tealight-set', 'leaf', 'petal'],
  },
  {
    key: 'fur', name: 'RANGOLI', color: '#17603A', spin: true,
    img: 'rangoli-marigold', alt: 'Fur-woolen marigold rangoli',
    line: 'Fur-woolen rangolis you lay down once and keep for every festival — nothing to sweep up.',
    pieces: ['marigold', 'leaf', 'rangoli-lotus', 'marigold', 'petal', 'marigold', 'marigold', 'leaf'],
  },
  {
    key: 'diwali', name: 'DIWALI', color: '#2B0A18', spin: false,
    img: 'hanging-lotus', alt: 'Glowing hanging lotus candle holder',
    line: 'Hanging lotus lights and festive décor to make your home glow a little brighter this Diwali.',
    pieces: ['glow', 'glow', 'lotus-tealight-pink', 'glow', 'marigold', 'glow', 'glow', 'glow'],
  },
];

const label = (s) =>
  CATEGORIES.find((c) => c.key === s.key)?.name ?? s.name[0] + s.name.slice(1).toLowerCase();

function Pieces({ idx, state, front }) {
  return SLIDES[idx].pieces.map((pc, i) => {
    const sp = SPOTS[i];
    if (!sp || !!sp.front !== front) return null;
    return (
      <div
        key={`${state}-${idx}-${i}`}
        className={`kh-p ${state}`}
        style={{
          left: `${sp.x}%`, top: `${sp.y}%`,
          '--s': `${sp.s}vmin`, '--r': `${sp.r}deg`, '--d': `${0.5 + i * 0.11}s`,
          filter: sp.b ? `blur(${sp.b}px)` : undefined,
        }}
      >
        <span className="kh-float" style={{ animationDelay: `${-i * 0.9}s` }}>
          {SHAPES.has(pc) ? (
            <i className={`kh-shape ${pc}`} />
          ) : (
            <span className="kh-thumb">
              <img src={`/images/${pc}.jpg`} alt="" onError={(e) => e.currentTarget.remove()} />
            </span>
          )}
        </span>
      </div>
    );
  });
}

const Orb = ({ s, state }) => (
  <div className={`kh-orb ${state}`}>
    <div className={`kh-orb-face${s.spin ? ' spin' : ''}`}>
      <img src={`/images/${s.img}.jpg`} alt={state === 'in' ? s.alt : ''} onError={(e) => e.currentTarget.remove()} />
    </div>
  </div>
);

export default function HeroSlider({ ready = true }) {
  const root = useRef();
  const curRef = useRef(0);
  const busy = useRef(false);
  const inView = useRef(true);
  const timer = useRef();
  const swapT = useRef();
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState(null);

  const go = useCallback((dir) => {
    if (busy.current) return;
    busy.current = true;
    const from = curRef.current;
    const to = (from + dir + SLIDES.length) % SLIDES.length;
    curRef.current = to;
    setPrev(from);
    setCur(to);
    clearTimeout(swapT.current);
    swapT.current = setTimeout(() => { setPrev(null); busy.current = false; }, SWAP);
  }, []);

  const restart = useCallback(() => {
    clearInterval(timer.current);
    if (!reduce) {
      timer.current = setInterval(() => { if (!document.hidden && inView.current) go(1); }, AUTOPLAY);
    }
  }, [go]);

  const step = (d) => { go(d); restart(); };

  // start autoplay once the loader is done
  useEffect(() => {
    if (ready) restart();
    return () => clearInterval(timer.current);
  }, [ready, restart]);

  useEffect(() => () => clearTimeout(swapT.current), []);

  // pause while hero is off-screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // white navbar while sitting on the coloured hero
  useEffect(() => {
    document.body.classList.add('kh-on');
    return () => document.body.classList.remove('kh-on');
  }, []);

  // scroll parallax + mouse drift
  useLayoutEffect(() => {
    if (reduce) return;
    let onMove;
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.kh-stage', { yPercent: 14, scale: 0.9, ease: 'none', scrollTrigger: st });
      gsap.to('.kh-title-wrap', { yPercent: 22, ease: 'none', scrollTrigger: st });
      gsap.to('.kh-copy, .kh-ctrl', { y: -60, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '60% top' } });

      if (fine) {
        const layers = gsap.utils.toArray('[data-depth]');
        onMove = (e) => {
          const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
          layers.forEach((l) => gsap.to(l, { x: x * l.dataset.depth * 40, y: y * l.dataset.depth * 40, duration: 1.2, ease: 'power3.out' }));
        };
        window.addEventListener('mousemove', onMove);
      }
    }, root);
    return () => { onMove && window.removeEventListener('mousemove', onMove); ctx.revert(); };
  }, []);

  const s = SLIDES[cur];
  const p = prev !== null ? SLIDES[prev] : null;

  return (
    <section ref={root} id="hero" className={`kh${ready ? ' is-ready' : ''}`} style={{ backgroundColor: s.color }}>
      <h1 className="kh-sr">KalaSparsh — handmade Lippan art, pipe-cleaner lotuses, rangolis and Diwali décor</h1>
      <svg className="kh-lotus" viewBox="-100 -100 200 120" aria-hidden="true"><use href="#lotus" /></svg>

      <div className="kh-title-wrap" aria-hidden="true">
        {p && <span key={`t-out-${prev}`} className="kh-title out" style={{ '--len': p.name.length }}>{p.name}</span>}
        <span key={`t-${cur}`} className="kh-title in" style={{ '--len': s.name.length }}>{s.name}</span>
      </div>

      <div className="kh-layer back" data-depth="1.2" aria-hidden="true">
        {p && <Pieces idx={prev} state="out" front={false} />}
        <Pieces idx={cur} state="in" front={false} />
      </div>

      <div className="kh-stage" data-depth="0.35">
        <div className="kh-ring" />
        {p && <Orb key={`o-out-${prev}`} s={p} state="out" />}
        <Orb key={`o-${cur}`} s={s} state="in" />
      </div>

      <div className="kh-layer front" data-depth="2" aria-hidden="true">
        {p && <Pieces idx={prev} state="out" front />}
        <Pieces idx={cur} state="in" front />
      </div>

      <div className="kh-copy">
        <p className="kh-kicker"><span className="deva">कला स्पर्श</span> &nbsp;·&nbsp; the touch of art</p>
        <div className="kh-swap">
          {p && <p key={`l-out-${prev}`} className="kh-line out">{p.line}</p>}
          <p key={`l-${cur}`} className="kh-line in">{s.line}</p>
        </div>
        <div className="kh-ctas">
          <Link to={`/shop/${s.key}`} className="btn btn-cream magnetic">Shop {label(s)} <Icon id="arrow" /></Link>
          <a href="https://wa.me/919834447639" target="_blank" rel="noopener noreferrer" className="kh-wa magnetic" aria-label="Order on WhatsApp">
            <Icon id="wa" />
          </a>
        </div>
      </div>

      <div className="kh-ctrl">
        <span className="kh-count">0{cur + 1}<i> / 0{SLIDES.length}</i></span>
        <button className="kh-arrow" onClick={() => step(-1)} aria-label="Previous">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </button>
        <button className="kh-arrow" onClick={() => step(1)} aria-label="Next">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
        </button>
      </div>

      <div className="scroll-cue kh-cue">scroll<i /></div>
    </section>
  );
}