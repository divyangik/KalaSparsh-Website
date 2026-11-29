import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Icon from './Icon.jsx';
import { STATEMENT, STATEMENT_LANGS } from '../data/statement.js';

gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'ks-statement-lang';

const readLang = () => {
  try {
    const v = localStorage.getItem(KEY);
    return STATEMENT[v] ? v : 'en';
  } catch {
    return 'en';
  }
};
const saveLang = (v) => {
  try { localStorage.setItem(KEY, v); } catch { /* storage blocked — ignore */ }
};

const Words = ({ text }) =>
  text.split(/(\s+)/).map((t, i) => (/^\s+$/.test(t) || !t ? t : <span className="w" key={i}>{t}</span>));

export default function Statement() {
  const root = useRef();
  const para = useRef();
  const sign = useRef();
  const animIn = useRef(false);
  const switching = useRef(false);
  const [lang, setLang] = useState(readLang);
  const t = STATEMENT[lang];
  const deva = lang !== 'en';

  // scroll-scrubbed word reveal, rebuilt whenever the words change
  useLayoutEffect(() => {
    const words = para.current.querySelectorAll('.w');
    if (reduce) { words.forEach((w) => (w.style.opacity = 1)); return; }

    const ctx = gsap.context(() => {
      gsap.to(words, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 65%', scrub: true },
      });

      if (animIn.current) {
        animIn.current = false;
        switching.current = false;
        gsap.fromTo([para.current, sign.current], { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' });
        gsap.from(words, { yPercent: 45, duration: 0.6, stagger: 0.012, ease: 'back.out(1.7)' });
        requestAnimationFrame(() => ScrollTrigger.refresh()); // text height changed
      }
    }, root);
    return () => ctx.revert();
  }, [lang]);

  const choose = (code) => {
    if (code === lang || switching.current) return;
    saveLang(code);
    if (reduce) { setLang(code); return; }
    switching.current = true;
    gsap.to([para.current, sign.current], {
      autoAlpha: 0, y: -10, duration: 0.25, ease: 'power1.in',
      onComplete: () => { animIn.current = true; setLang(code); },
    });
  };

  return (
    <section className="statement" ref={root}>
      <div className="lang-row">
        <span className="lang-hint" aria-hidden="true">✿ read this in</span>
        <div className="lang-switch" role="group" aria-label="Choose the language of this paragraph">
          {STATEMENT_LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              lang={l.code}
              className={l.deva ? 'deva' : ''}
              aria-pressed={lang === l.code}
              aria-label={l.label}
              onClick={() => choose(l.code)}
            >
              {l.short}
            </button>
          ))}
        </div>
      </div>

      <p ref={para} key={lang} lang={lang} className={`big${deva ? ' is-deva' : ''}`} aria-live="polite">
        <Words text={t.text} />
      </p>
      <p className={`sign script${deva ? ' is-deva' : ''}`} data-reveal>
        <span ref={sign} lang={lang}>{t.sign}</span>
      </p>
      <Link to="/about" className="btn btn-ghost magnetic" style={{ marginTop: '1.5rem' }}>Read our story <Icon id="arrow" /></Link>
    </section>
  );
}