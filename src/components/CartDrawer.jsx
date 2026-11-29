import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { useCart } from '../context/CartContext.jsx';
import { fmt } from '../data/products.js';

export default function CartDrawer() {
  const { items, total, open, setOpen, inc, dec, remove, checkout } = useCart();
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [setOpen]);

  return (
    <>
      <div className={`scrim${open ? ' show' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`drawer${open ? ' open' : ''}`} aria-label="Basket" data-lenis-prevent>
        <div className="dr-head"><h3>Your basket</h3><button className="dr-close" onClick={() => setOpen(false)} aria-label="Close basket">×</button></div>
        <ul className="dr-items">
          {items.length ? items.map(({ product: p, qty }) => (
            <li className="row" key={p.id}>
              <div className="thumb" style={{ '--tint': p.tint }}><img src={p.img} alt="" onError={(e) => e.currentTarget.remove()} /></div>
              <div className="r-info">
                <p className="r-name">{p.name}</p>
                <p className="r-price">{fmt(p.price)} · {p.note}</p>
                <div className="qty">
                  <button onClick={() => dec(p.id)} aria-label="Decrease">−</button><span>{qty}</span><button onClick={() => inc(p.id)} aria-label="Increase">+</button>
                </div>
              </div>
              <button className="rm" onClick={() => remove(p.id)} aria-label="Remove">×</button>
            </li>
          )) : (
            <li className="empty"><svg viewBox="-100 -100 200 120"><use href="#lotus" /></svg><p>Your basket is waiting for something handmade.</p></li>
          )}
        </ul>
        <div className="dr-foot">
          <div className="total"><span>Total</span><span>{fmt(total)}</span></div>
          <div className="fields">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" />
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City / Pincode" />
          </div>
          <button className="btn wa-btn" onClick={() => checkout(name.trim(), city.trim())}><Icon id="wa" /> Order on WhatsApp</button>
          <p className="dr-note">We'll confirm availability, delivery &amp; payment on WhatsApp.</p>
        </div>
      </aside>
    </>
  );
}
