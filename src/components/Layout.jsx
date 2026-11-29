import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Sprite from './Sprite.jsx';
import Loader from './Loader.jsx';
import Cursor from './Cursor.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import CartDrawer from './CartDrawer.jsx';
import Icon from './Icon.jsx';
import { useCart } from '../context/CartContext.jsx';
import { scroll } from '../lib/scroll.js';

gsap.registerPlugin(ScrollTrigger);

export default function Layout() {
  const { pathname } = useLocation();
  const { open, toastMsg, toastShow } = useCart();
  const [loading, setLoading] = useState(() => pathname === '/' && !sessionStorage.getItem('ks-seen'));

  const onDone = useCallback(() => {
    try { sessionStorage.setItem('ks-seen', '1'); } catch {}
    setLoading(false);
  }, []);

  // smooth scroll (Lenis) wired to GSAP ScrollTrigger
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.09 });
    scroll.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); scroll.lenis = null; };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('loading', loading);
    const stop = loading || open;
    scroll.lenis && (stop ? scroll.lenis.stop() : scroll.lenis.start());
  }, [loading, open]);

  // every new page starts at the top
  useEffect(() => {
    scroll.lenis ? scroll.lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
    const t = setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <>
      <Sprite />
      {loading && <Loader onDone={onDone} />}
      <Cursor />
      <Navbar />
      <main>
        <Outlet context={{ ready: !loading }} />
      </main>
      <Footer />
      <CartDrawer />
      <div className={`toast${toastShow ? ' show' : ''}`}>{toastMsg}</div>
      <a className="wa-float" href="https://wa.me/919834447639" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><Icon id="wa" className="" /></a>
    </>
  );
}
