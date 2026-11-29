import { useRef, useState } from 'react';
import CustomCta from '../components/CustomCta.jsx';
import Icon from '../components/Icon.jsx';
import useReveal from '../hooks/useReveal.js';
import { WA_NUMBER } from '../data/products.js';
import '../styles/custom.css';

const IDEAS = [
  ['💍', 'Wedding palettes', 'Colours matched to your lehenga, mandap or theme.', '#F7B6D2'],
  ['🎁', 'Return-gift bundles', 'Small handmade gifts, made in the number you need.', '#F6C21A'],
  ['🪞', 'Name on a Lippan plate', 'Your family name, in English, हिन्दी or मराठी.', '#BFE3C9'],
  ['🌸', 'Rangoli for your room', 'A fur-woolen rangoli to match your living room.', '#C9B6F2'],
  ['🪔', 'Festival gifting', 'Diwali tealights and hangings, packed to gift.', '#F9D59B'],
  ['✨', 'Something else?', 'If you can imagine it, ask. We love a new idea.', '#FBE8DC'],
];

const PIECES = ['Lippan art plates', 'Pipe cleaner tealights', 'Shubh Labh hangings', 'Fur woolen rangoli', 'Accessories', 'Something else'];
const OCCASIONS = ['Wedding', 'Return gifts', 'Diwali', 'Housewarming', 'Birthday', 'Just because'];
const COLOURS = [
  ['Rani Pink', '#E5157A'], ['Red', '#C8102E'], ['Orange', '#F2661F'], ['Marigold', '#F6C21A'],
  ['Leaf Green', '#17603A'], ['Purple', '#7B3FA0'], ['Royal Blue', '#1F4FBF'], ['Gold', '#D9A520'], ['White', '#FFFFFF'],
];

const STEPS = [
  ['Tell us your idea', 'Colours, a name in Devanagari, a reference photo — anything you have in mind.'],
  ['We confirm the details', 'Design, size, timeline and price are shared with you on WhatsApp.'],
  ['Made by hand, just for you', 'Your piece is crafted slowly and carefully, then delivered to your door.'],
];

export default function Custom() {
  const ref = useRef(); useReveal(ref, []);
  const [piece, setPiece] = useState('');
  const [cols, setCols] = useState([]);
  const [text, setText] = useState('');
  const [occ, setOcc] = useState('');
  const [qty, setQty] = useState(1);
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');

  const toggleCol = (n) => setCols((c) => (c.includes(n) ? c.filter((x) => x !== n) : [...c, n].slice(-4)));
  const hexOf = (n) => COLOURS.find(([x]) => x === n)[1];
  const palette = cols.length ? cols.map(hexOf) : ['#E5157A', '#F6C21A'];

  const lines = ['Namaste Vaishnavi! 🌸', "I'd like to place a custom order with KalaSparsh:", ''];
  if (piece) lines.push(`• Piece: ${piece}`);
  if (cols.length) lines.push(`• Colours: ${cols.join(', ')}`);
  if (text.trim()) lines.push(`• Name / text: ${text.trim()}`);
  if (occ) lines.push(`• Occasion: ${occ}`);
  lines.push(`• Quantity: ${qty}`);
  if (date) lines.push(`• Needed by: ${date}`);
  if (notes.trim()) lines.push(`• Notes: ${notes.trim()}`);
  const wa = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div ref={ref} className="page-top custom-page">
      {/* ---------- hero ---------- */}
      <header className="c-hero">
        <div className="c-hero-copy">
          <p className="eyebrow" data-reveal>Custom orders</p>
          <h1 className="h2" data-reveal>Made <em>just</em><br />for you.</h1>
          <p className="page-sub" data-reveal>Wedding palettes, return-gift bundles, a rangoli to match your living room — custom is our favourite kind of order.</p>
          <div className="c-hero-btns" data-reveal>
            <a href="#builder" className="btn btn-pink magnetic">Build your idea <Icon id="arrow" /></a>
            <a className="btn btn-ghost magnetic" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer"><Icon id="wa" /> Chat directly</a>
          </div>
        </div>
        <div className="c-hero-pics" aria-hidden="true">
          <figure className="pol pol1"><img src="/images/lippan-collection.jpg" alt="" /><figcaption className="script">Lippan plates</figcaption></figure>
          <figure className="pol pol2"><img src="/images/flower-tealight-set.jpg" alt="" /><figcaption className="script">Tealights</figcaption></figure>
          <figure className="pol pol3"><img src="/images/rangoli-marigold.jpg" alt="" /><figcaption className="script">Fur woolen rangoli</figcaption></figure>
          <span className="sticker s1">✿</span><span className="sticker s2">✦</span><span className="sticker s3">✿</span>
        </div>
      </header>

      {/* ---------- what can we make ---------- */}
      <section className="c-ideas">
        <p className="eyebrow" data-reveal>Ideas to start with</p>
        <h2 className="h2" data-reveal>What would you <em>like</em> made?</h2>
        <div className="c-idea-grid">
          {IDEAS.map(([emoji, t, p, bg], i) => (
            <article className="c-idea" style={{ '--bg': bg, '--r': i % 2 ? '1.5deg' : '-1.5deg' }} data-reveal key={t}>
              <span className="c-emoji" aria-hidden="true">{emoji}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- builder ---------- */}
      <section className="c-build" id="builder">
        <div className="c-build-head">
          <p className="eyebrow" data-reveal>Build your idea</p>
          <h2 className="h2" data-reveal>Pick, play and <em>send.</em></h2>
          <p className="page-sub" data-reveal>Choose what you like and watch your piece come together. When it feels right, send it to Vaishnavi on WhatsApp — nothing is booked until you both confirm.</p>
        </div>

        <div className="c-build-grid">
          <div className="c-form">
            <fieldset>
              <legend>1. What shall we make?</legend>
              <div className="c-pills">
                {PIECES.map((x) => (
                  <button type="button" key={x} className={`c-pill${piece === x ? ' on' : ''}`} aria-pressed={piece === x} onClick={() => setPiece(piece === x ? '' : x)}>{x}</button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>2. Pick colours <small>(up to 4)</small></legend>
              <div className="c-swatches">
                {COLOURS.map(([n, hex]) => (
                  <button type="button" key={n} className={`c-sw${cols.includes(n) ? ' on' : ''}`} style={{ '--c': hex }} aria-pressed={cols.includes(n)} aria-label={n} title={n} onClick={() => toggleCol(n)}>
                    <span>✓</span>
                  </button>
                ))}
              </div>
              <p className="c-sel">{cols.length ? cols.join(' · ') : 'Nothing picked yet — we can suggest colours too.'}</p>
            </fieldset>

            <fieldset>
              <legend>3. Name or text on it</legend>
              <input className="c-input" type="text" value={text} maxLength={40} onChange={(e) => setText(e.target.value)} placeholder="e.g. Joshi Parivar / जोशी परिवार / शुभ विवाह" aria-label="Name or text to put on the piece" />
            </fieldset>

            <fieldset>
              <legend>4. What's the occasion?</legend>
              <div className="c-pills">
                {OCCASIONS.map((x) => (
                  <button type="button" key={x} className={`c-pill${occ === x ? ' on' : ''}`} aria-pressed={occ === x} onClick={() => setOcc(occ === x ? '' : x)}>{x}</button>
                ))}
              </div>
            </fieldset>

            <div className="c-row">
              <fieldset>
                <legend>5. How many?</legend>
                <div className="c-qty">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
                  <span aria-live="polite">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => Math.min(500, q + 1))} aria-label="Increase quantity">+</button>
                </div>
              </fieldset>
              <fieldset>
                <legend>6. Needed by</legend>
                <input className="c-input" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} aria-label="Date you need it by" />
              </fieldset>
            </div>

            <fieldset>
              <legend>7. Anything else?</legend>
              <textarea className="c-input" rows="3" maxLength={300} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Size, theme, a reference you love…" aria-label="Extra notes" />
            </fieldset>
          </div>

          {/* live preview */}
          <aside className="c-preview" aria-label="Preview of your idea">
            <div className="c-card">
              <svg className="c-flower" viewBox="-100 -100 200 200" aria-hidden="true">
                <g className="c-spin">
                  {Array.from({ length: 12 }, (_, i) => (
                    <ellipse key={i} cx="0" cy="-58" rx="17" ry="32" transform={`rotate(${i * 30})`} style={{ fill: palette[i % palette.length] }} className="c-petal" />
                  ))}
                  <circle r="34" fill="#FFF5EE" />
                  <circle r="34" fill="none" stroke="#D9A520" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
                </g>
                <text y="8" textAnchor="middle" className="c-qty-text">×{qty}</text>
              </svg>
              <p className={`c-name script${text.trim() ? '' : ' ghost'}`}>{text.trim() || 'Your name here'}</p>
              <p className="c-meta">{[piece || 'Your piece', occ].filter(Boolean).join(' · ')}</p>
              <ul className="c-dots" aria-hidden="true">{palette.map((h) => <li key={h} style={{ background: h }} />)}</ul>
            </div>
            <a className="btn btn-pink wa-btn magnetic" href={wa} target="_blank" rel="noopener noreferrer"><Icon id="wa" /> Send on WhatsApp</a>
            <p className="c-note">This opens WhatsApp with your message ready. You can edit it before sending.</p>
          </aside>
        </div>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="c-steps">
        <p className="eyebrow" data-reveal>How it works</p>
        <h2 className="h2" data-reveal>Three little <em>steps.</em></h2>
        <ol className="c-step-row">
          {STEPS.map(([t, p], i) => (
            <li className="c-step" data-reveal key={t}>
              <span className="c-num script">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ol>
      </section>

      <CustomCta />
    </div>
  );
}