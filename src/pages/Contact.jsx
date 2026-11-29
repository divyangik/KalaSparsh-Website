import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { INSTA_URL, WA_NUMBER } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';
import '../styles/contact.css';

const TOPICS = [['🛍️', 'Order help'], ['🎨', 'Custom order'], ['🚚', 'Delivery / pincode'], ['✨', 'Something else']];
const TIPS = [
  ['📸', 'A reference photo', 'Anything you love — a colour, a piece, a Pinterest idea.'],
  ['📍', 'Your pincode', 'So we can confirm delivery options and charges.'],
  ['🎨', 'Colours & names', 'English, हिन्दी or मराठी — we can do it all.'],
  ['📅', 'Date you need it by', 'Planning for Diwali or a wedding? Tell us early.'],
];
const NUMBER = '+91 98344 47639';

export default function Contact() {
  const ref = useRef(); useReveal(ref, []);
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const [pin, setPin] = useState('');
  const [msg, setMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const lines = ['Namaste Vaishnavi! 🌸'];
  if (name.trim()) lines.push(`I'm ${name.trim()}.`);
  if (topic) lines.push(`Topic: ${topic}`);
  if (pin.trim()) lines.push(`Pincode: ${pin.trim()}`);
  lines.push('', msg.trim() || 'I have a question about KalaSparsh.');
  const wa = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

  const copy = async () => {
    try { await navigator.clipboard.writeText(NUMBER); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };

  return (
    <div ref={ref} className="page-top contact-page">
      {/* ---------- hero ---------- */}
      <header className="ct-hero">
        <div className="ct-hero-copy">
          <p className="eyebrow" data-reveal>Say hello</p>
          <h1 className="h2" data-reveal>Let's <em>talk.</em></h1>
          <p className="page-sub" data-reveal>The quickest way to reach Vaishnavi is WhatsApp. Send a message, a reference photo or just your pincode.</p>
          <div className="ct-hero-btns" data-reveal>
            <a className="btn btn-pink wa-btn magnetic" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer"><Icon id="wa" /> Chat on WhatsApp</a>
            <button type="button" className={`btn btn-ghost magnetic ct-copy${copied ? ' done' : ''}`} onClick={copy} aria-live="polite">{copied ? 'Number copied ✓' : `Copy ${NUMBER.slice(4)}`}</button>
          </div>
        </div>
        <div className="ct-hero-art" aria-hidden="true">
          <div className="ct-maker">
            <span className="ct-logo"><img src="/images/logo.png" alt="" width="96" height="96" /></span>
            <b>Vaishnavi</b>
            <small>KalaSparsh · Art • Decor • Gifts</small>
          </div>
          <span className="ct-bub cb1">Hi! 👋</span>
          <span className="ct-bub cb2">Custom?</span>
          <span className="ct-bub cb3">Pincode ✿</span>
        </div>
      </header>

      {/* ---------- channels ---------- */}
      <section className="ct-channels">
        <a className="ct-ch ct-wa" data-reveal href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
          <Icon id="wa" /><h2>WhatsApp</h2><p>{NUMBER.slice(4)}</p>
          <span className="ct-go">Start a chat <Icon id="arrow" /></span>
        </a>
        <a className="ct-ch ct-ig" data-reveal href={INSTA_URL} target="_blank" rel="noopener noreferrer">
          <Icon id="ig" /><h2>Instagram</h2><p>@kalasparsh.byvaish</p>
          <span className="ct-go">See our latest <Icon id="arrow" /></span>
        </a>
      </section>

      {/* ---------- message composer ---------- */}
      <section className="ct-compose">
        <div className="ct-compose-head">
          <p className="eyebrow" data-reveal>Write it here</p>
          <h2 className="h2" data-reveal>Draft your <em>message.</em></h2>
          <p className="page-sub" data-reveal>Fill in what you can and we'll open WhatsApp with the message ready. You can edit it before sending.</p>
        </div>
        <div className="ct-compose-grid">
          <div className="ct-form">
            <fieldset>
              <legend>What's it about?</legend>
              <div className="ct-pills">
                {TOPICS.map(([e, t]) => (
                  <button type="button" key={t} className={`ct-pill${topic === t ? ' on' : ''}`} aria-pressed={topic === t} onClick={() => setTopic(topic === t ? '' : t)}><span aria-hidden="true">{e}</span> {t}</button>
                ))}
              </div>
            </fieldset>
            <div className="ct-row">
              <label className="ct-field"><span>Your name</span>
                <input type="text" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="e.g. Priya" autoComplete="name" />
              </label>
              <label className="ct-field"><span>Pincode <small>(optional)</small></span>
                <input type="text" inputMode="numeric" value={pin} maxLength={6} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} placeholder="e.g. 411001" autoComplete="postal-code" />
              </label>
            </div>
            <label className="ct-field"><span>Your message</span>
              <textarea rows="4" maxLength={400} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tell us what you're looking for…" />
            </label>
            <a className="btn btn-pink wa-btn magnetic ct-send" href={wa} target="_blank" rel="noopener noreferrer"><Icon id="wa" /> Send on WhatsApp</a>
          </div>

          <aside className="ct-tips" aria-label="What to include in your message">
            <h3>Helpful to include</h3>
            <ul>
              {TIPS.map(([e, t, p], i) => (
                <li key={t} style={{ '--r': i % 2 ? '1.2deg' : '-1.2deg' }}>
                  <span className="ct-tip-e" aria-hidden="true">{e}</span>
                  <div><b>{t}</b><p>{p}</p></div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* ---------- more places ---------- */}
      <section className="ct-more">
        <Link to="/custom" className="ct-link cl1" data-reveal><span>🎨</span><h3>Plan a custom piece</h3><p>Pick colours and see it come together.</p></Link>
        <Link to="/faq" className="ct-link cl2" data-reveal><span>💬</span><h3>Read the FAQs</h3><p>Ordering, delivery and care, answered.</p></Link>
        <Link to="/shop" className="ct-link cl3" data-reveal><span>🛍️</span><h3>Browse the shop</h3><p>Every handmade design in one place.</p></Link>
      </section>
    </div>
  );
}