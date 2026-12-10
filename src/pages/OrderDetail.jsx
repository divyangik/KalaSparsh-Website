import { useCallback, useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { supabase } from "../lib/supabase.js";
import { fmt } from "../data/products.js";
import {
  dt,
  orderWaLink,
  PAY_METHOD,
  PAY_STATUS,
  RETURN_STATUS,
  STATUS,
  STEPS,
} from "../lib/orders.js";
import Icon from "../components/Icon.jsx";

export default function OrderDetail() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const [o, setO] = useState(undefined);
  const [items, setItems] = useState([]);
  const [rets, setRets] = useState([]);
  const [days, setDays] = useState(7);
  const [ret, setRet] = useState(null); // {item, qty, reason}
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const [a, b, c, d] = await Promise.all([
      supabase.from("orders").select("*").eq("id", id).maybeSingle(),
      supabase
        .from("returns")
        .select("*")
        .eq("order_id", id)
        .order("created_at"),
      supabase
        .from("settings")
        .select("value")
        .eq("key", "return_days")
        .maybeSingle(),
      supabase.from("my_order_items").select("*").eq("order_id", id),
    ]);
    setItems(d.data || []);
    setO(a.data || null);
    setRets(b.data || []);
    if (c.data) setDays(Number(c.data.value) || 7);
  }, [id]);
  useEffect(() => {
    load();
    document.title = "Order — KalaSparsh";
  }, [load]);

  if (o === undefined)
    return (
      <section className="acct page-top">
        <p className="acct-sub">Loading…</p>
      </section>
    );
  if (o === null)
    return (
      <section className="acct page-top">
        <h1 className="h2">Order not found</h1>
        <Link className="btn" to="/account">
          My orders
        </Link>
      </section>
    );

  const step = STEPS.indexOf(o.status);
  const inWindow =
    o.status === "delivered" &&
    o.delivered_at &&
    Date.now() <= new Date(o.delivered_at).getTime() + days * 864e5;
  const usedQty = (itemId) =>
    rets
      .filter((r) => r.order_item_id === itemId && r.status !== "rejected")
      .reduce((a, r) => a + r.qty, 0);

  const cancel = async () => {
    if (!confirm("Cancel this order?")) return;
    const { error } = await supabase.rpc("cancel_my_order", { p_id: o.id });
    if (error) setErr(error.message);
    else load();
  };
  const submitReturn = async () => {
    setBusy(true);
    setErr("");
    const { error } = await supabase.rpc("request_return", {
      p_item: ret.item.id,
      p_qty: ret.qty,
      p_reason: ret.reason,
    });
    setBusy(false);
    if (error) return setErr(error.message);
    setRet(null);
    load();
  };

  return (
    <section className="acct page-top">
      {params.get("new") && (
        <div className="done-card">
          <h1 className="h2">
            Order <em>placed!</em> ✿
          </h1>
          <p>
            Your order <b>#{o.order_no}</b> is saved. <b>One last step</b> —
            send it to us on WhatsApp so we can confirm it.
          </p>
          <a
            className="btn btn-pink wa-btn"
            href={orderWaLink(o, items)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon id="wa" /> Send order on WhatsApp
          </a>
        </div>
      )}
      <p className="eyebrow">Order details</p>
      <h1 className="h2">
        Order <em>#{o.order_no}</em>
      </h1>
      <p className="acct-sub">
        Placed {dt(o.created_at)} · {PAY_METHOD[o.payment_method]} ·{" "}
        {PAY_STATUS[o.payment_status]}
      </p>

      {o.status === "cancelled" ? (
        <p className="form-err">This order was cancelled.</p>
      ) : (
        <ol className="track">
          {STEPS.map((s, i) => (
            <li key={s} className={i <= step ? "done" : ""}>
              <i />
              {STATUS[s]}
            </li>
          ))}
        </ol>
      )}
      {o.tracking && (
        <p className="acct-note">
          Tracking: <b>{o.tracking}</b>
        </p>
      )}

      <div className="co-grid">
        <div className="co-main">
          <div className="acct-card">
            <h3>Items</h3>
            <ul className="ord-items">
              {items.map((i) => (
                <li key={i.id}>
                  <div className="thumb">
                    <img
                      src={i.img}
                      alt=""
                      onError={(e) => e.currentTarget.remove()}
                    />
                  </div>
                  <div className="r-info">
                    <p className="r-name">{i.name}</p>
                    <small>
                      {fmt(i.unit_price)} × {i.qty}
                      {i.returned_qty ? ` · ${i.returned_qty} returned` : ""}
                    </small>
                  </div>
                  <div className="r">
                    <b>{fmt(i.unit_price * i.qty)}</b>
                    {inWindow && usedQty(i.id) < i.qty && (
                      <button
                        className="link-btn"
                        onClick={() => setRet({ item: i, qty: 1, reason: "" })}
                      >
                        Return
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {o.status === "delivered" && !inWindow && (
              <p className="acct-note">
                The {days}-day return window for this order has ended.
              </p>
            )}
            {inWindow && (
              <p className="acct-note">
                You can request a return within {days} days of delivery.
              </p>
            )}
          </div>
          {rets.length > 0 && (
            <div className="acct-card">
              <h3>Returns</h3>
              <ul className="ord-list">
                {rets.map((r) => {
                  const it = items.find((x) => x.id === r.order_item_id);
                  return (
                    <li key={r.id}>
                      <div className="static">
                        <div>
                          <b>
                            {it?.name} × {r.qty}
                          </b>
                          <small>
                            {r.reason || "No reason given"}
                            {r.admin_note ? ` · Note: ${r.admin_note}` : ""}
                          </small>
                        </div>
                        <div className="r">
                          <span className={`pill r-${r.status}`}>
                            {RETURN_STATUS[r.status]}
                          </span>
                          {r.status === "refunded" && (
                            <b>{fmt(r.refund_amount)}</b>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
        <aside className="acct-card">
          <h3>Summary</h3>
          <div className="sum-row">
            <span>Subtotal</span>
            <span>{fmt(o.subtotal)}</span>
          </div>
          <div className="sum-row">
            <span>Delivery</span>
            <span>{o.shipping ? fmt(o.shipping) : "FREE"}</span>
          </div>
          <div className="sum-row tot">
            <span>Total</span>
            <span>{fmt(o.total)}</span>
          </div>
          <h3 style={{ marginTop: "1.2rem" }}>Delivering to</h3>
          <p className="addr">
            {o.ship_name}
            <br />
            {o.ship_mobile}
            <br />
            {o.ship_address}, {o.ship_city}
            {o.ship_state ? `, ${o.ship_state}` : ""} — {o.ship_pincode}
          </p>
          <a
            className="btn btn-ghost wa-btn"
            href={orderWaLink(o, items)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon id="wa" /> Message us on WhatsApp
          </a>
          {["placed", "confirmed"].includes(o.status) && (
            <button className="btn btn-ghost" onClick={cancel}>
              Cancel order
            </button>
          )}
          {err && <p className="form-err">{err}</p>}
        </aside>
      </div>

      {ret && (
        <div className="modal-bg" onClick={() => setRet(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Return: {ret.item.name}</h3>
            <label className="fld">
              <span>Quantity</span>
              <select
                value={ret.qty}
                onChange={(e) =>
                  setRet({ ...ret, qty: Number(e.target.value) })
                }
              >
                {Array.from(
                  { length: ret.item.qty - usedQty(ret.item.id) },
                  (_, k) => k + 1,
                ).map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="fld">
              <span>Reason</span>
              <select
                value={ret.reason}
                onChange={(e) => setRet({ ...ret, reason: e.target.value })}
              >
                <option value="">Select a reason</option>
                {[
                  "Damaged / broken in transit",
                  "Wrong item received",
                  "Not as shown in photos",
                  "Quality issue",
                  "Changed my mind",
                ].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            {err && <p className="form-err">{err}</p>}
            <div className="acct-actions">
              <button
                className="btn btn-pink"
                disabled={busy || !ret.reason}
                onClick={submitReturn}
              >
                Submit return request
              </button>
              <button className="btn btn-ghost" onClick={() => setRet(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
