import { useMemo, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import useReveal from '../hooks/useReveal.js';
import { FAQS, WA_NUMBER } from '../data/products.js';
import '../styles/faq.css';

const TABS = [['All', '✿'], ['Ordering', '🛍️'], ['Custom', '🎨'], ['Care', '🧼']];
// category + emoji for each question, in the same order as FAQS in products.js
const META = [['Ordering', '🛍️'], ['Custom', '🎨'], ['Ordering', '🚚'], ['Ordering', '⏳'], ['Care', '🧼'], ['Care', '🪔']];
const BGS = ['#F7B6D2', '#F9D59B', '#BFE3C9', '#C9B6F2'];
const ask = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Namaste Vaishnavi! 🌸 I have a question about KalaSparsh.')}`;

export default function Faq() {
  const ref = useRef(); useReveal(ref, []);
  const [tab, setTab] = useState('All');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(0);

  const items = useMemo(() => FAQS.map(([q, a], i) => ({ q, a, i, cat: META[i]?.[0] || 'Ordering', emoji: META[i]?.[1] || '✿' })), []);
  const shown = items.filter((x) => (tab === 'All' || x.cat === tab) && (x.q + ' ' + x.a).toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div ref={ref} className="page-top faq-page">
      <header className="f-hero">
        <span className="f-bubble b1" aria-hidden="true">?</span>
        <span className="f-bubble b2" aria-hidden="true">✿</span>
        <span className="f-bubble b3" aria-hidden="true">!</span>
        <p className="eyebrow" data-reveal>Good to know</p>
        <h1 className="h2" data-reveal>Questions,<br /><em>answered.</em></h1>
        <p className="page-sub" data-reveal>Ordering, customising, delivery and care — the things people ask us most.</p>
      </header>

      <div className="f-layout">
        <div className="f-main">
          <div className="f-tools" data-reveal>
            <div className="f-tabs" role="tablist" aria-label="FAQ categories">
              {TABS.map(([t, e]) => (
                <button type="button" role="tab" aria-selected={tab === t} key={t} className={`f-tab${tab === t ? ' on' : ''}`} onClick={() => { setTab(t); setOpen(-1); }}>
                  <span aria-hidden="true">{e}</span> {t}
                </button>
              ))}
            </div>
            <label className="f-search">
              <span aria-hidden="true">🔍</span>
              <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setOpen(-1); }} placeholder="Search a question…" aria-label="Search questions" />
            </label>
          </div>

          <div className="f-list" key={tab + query}>
            {shown.map((x, n) => {
              const isOpen = open === x.i;
              return (
                <div className={`f-item${isOpen ? ' open' : ''}`} style={{ '--bg': BGS[x.i % BGS.length], '--n': n }} key={x.i}>
                  <h2 className="f-h">
                    <button type="button" className="f-q" id={`fq-${x.i}`} aria-expanded={isOpen} aria-controls={`fa-${x.i}`} onClick={() => setOpen(isOpen ? -1 : x.i)}>
                      <span className="f-emoji" aria-hidden="true">{x.emoji}</span>
                      <span className="f-text">{x.q}</span>
                      <span className="f-plus" aria-hidden="true">+</span>
                    </button>
                  </h2>
                  <div className="f-a" id={`fa-${x.i}`} role="region" aria-labelledby={`fq-${x.i}`}>
                    <div><p>{x.a}</p></div>
                  </div>
                </div>
              );
            })}
            {!shown.length && (
              <div className="f-empty">
                <p className="script">Hmm, nothing matches that.</p>
                <p>Try another word — or just ask us directly on WhatsApp.</p>
              </div>
            )}
          </div>
          <p className="f-count" aria-live="polite">Showing {shown.length} of {items.length} questions</p>
        </div>

        <aside className="f-ask" data-reveal>
          <span className="f-ask-logo"><img src="/images/logo.png" alt="KalaSparsh logo" width="72" height="72" /></span>
          <h2>Still curious?</h2>
          <p>Ask Vaishnavi directly on WhatsApp — send a message or a photo of what you have in mind.</p>
          <a className="btn btn-pink wa-btn magnetic" href={ask} target="_blank" rel="noopener noreferrer"><Icon id="wa" /> Ask on WhatsApp</a>
        </aside>
      </div>
    </div>
  );
}