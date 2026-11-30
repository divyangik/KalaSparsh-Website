import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { fmt } from '../data/products.js';
import AddressForm, { useAddressDraft, validate } from '../components/AddressForm.jsx';

export default function Checkout() {
  const nav = useNavigate();
  const { items, total, clear, inc, dec, remove } = useCart();
  const { saveProfile } = useAuth();
  const [draft, setDraft, clean] = useAddressDraft();
  const [errors, setErrors] = useState({});
  const [pay, setPay] = useState('cod');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [cfg, setCfg] = useState({ shipping_fee: 0, free_shipping_above: 0 });

  useEffect(() => { document.title = 'Checkout — KalaSparsh'; }, []);
  useEffect(() => {
    supabase.from('settings').select('*').then(({ data }) => {
      const m = Object.fromEntries((data || []).map((r) => [r.key, r.value]));
      setCfg({ shipping_fee: Number(m.shipping_fee || 0), free_shipping_above: Number(m.free_shipping_above || 0) });
    });
  }, []);

  const ship = cfg.free_shipping_above > 0 && total >= cfg.free_shipping_above ? 0 : cfg.shipping_fee;

  const place = async () => {
    setErr('');
    const v = clean(); const e = validate(v); setErrors(e);
    if (Object.keys(e).length) return setErr('Please complete your delivery details');
    setBusy(true);
    try {
      await saveProfile(v);
      const { data, error } = await supabase.rpc('place_order', {
        p_items: items.map(({ product, qty }) => ({ id: product.id, qty })), p_payment: pay, p_notes: notes.trim() || null,
      });
      if (error) throw error;
      clear();
      nav(`/order/${data.id}?new=1`, { replace: true });
    } catch (x) { setErr(x.message || 'Could not place the order'); setBusy(false); }
  };

  if (!items.length) {
    return (
      <section className="acct page-top narrow">
        <h1 className="h2">Your basket is <em>empty</em></h1>
        <div className="acct-actions"><Link className="btn btn-pink" to="/shop">Browse the shop</Link></div>
      </section>
    );
  }

  return (
    <section className="acct page-top">
      <p className="eyebrow">Almost there</p>
      <h1 className="h2">Check<em>out</em></h1>
      <div className="co-grid">
        <div className="co-main">
          <div className="acct-card">
            <h3><span className="n">1</span> Delivery address</h3>
            <p className="acct-note">We'll save this to your profile for next time.</p>
            <AddressForm value={draft} onChange={setDraft} errors={errors} />
          </div>
          <div className="acct-card">
            <h3><span className="n">2</span> Payment</h3>
            <label className={`opt${pay === 'cod' ? ' on' : ''}`}><input type="radio" checked={pay === 'cod'} onChange={() => setPay('cod')} /><div><b>Cash on Delivery</b><small>Pay when your order arrives</small></div></label>
            <label className={`opt${pay === 'upi' ? ' on' : ''}`}><input type="radio" checked={pay === 'upi'} onChange={() => setPay('upi')} /><div><b>UPI / Online</b><small>We'll share the UPI details on WhatsApp</small></div></label>
          </div>
          <div className="acct-card">
            <h3><span className="n">3</span> Anything we should know? <small>(optional)</small></h3>
            <label className="fld"><textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Colour preference, gift message, name for customisation…" /></label>
          </div>
        </div>

        <aside className="co-sum acct-card">
          <h3>Order summary</h3>
          <ul>
            {items.map(({ product: p, qty }) => (
              <li key={p.id}>
                <div className="thumb" style={{ '--tint': p.tint }}><img src={p.img} alt="" onError={(e) => e.currentTarget.remove()} /></div>
                <div className="r-info">
                  <p className="r-name">{p.name}</p>
                  <div className="qty"><button onClick={() => dec(p.id)}>−</button><span>{qty}</span><button onClick={() => inc(p.id)}>+</button><button className="rm-t" onClick={() => remove(p.id)}>Remove</button></div>
                </div>
                <b>{fmt(p.price * qty)}</b>
              </li>
            ))}
          </ul>
          <div className="sum-row"><span>Subtotal</span><span>{fmt(total)}</span></div>
          <div className="sum-row"><span>Delivery</span><span>{ship ? fmt(ship) : 'FREE'}</span></div>
          {ship > 0 && cfg.free_shipping_above > 0 && <p className="acct-note">Add {fmt(cfg.free_shipping_above - total)} more for free delivery.</p>}
          <div className="sum-row tot"><span>Total</span><span>{fmt(total + ship)}</span></div>
          {err && <p className="form-err">{err}</p>}
          <button className="btn btn-pink" onClick={place} disabled={busy}>{busy ? 'Placing order…' : `Place order · ${fmt(total + ship)}`}</button>
          <p className="acct-note">After placing, you'll send the order to us on WhatsApp for confirmation.</p>
        </aside>
      </div>
    </section>
  );
}
