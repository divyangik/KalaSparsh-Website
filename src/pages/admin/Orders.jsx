import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "../../lib/supabase.js";
import {
  customerWaLink,
  dt,
  dtt,
  PAY_METHOD,
  PAY_STATUS,
  STATUS,
} from "../../lib/orders.js";
import { Head, Modal, inr, Pill } from "./ui.jsx";

export default function Orders() {
  const [params, setParams] = useSearchParams();
  const [rows, setRows] = useState(null);
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(null);

  const load = useCallback(async () => {
    const { data } = await supabase
      .from("orders")
      .select("*, order_items(*)")
      .order("created_at", { ascending: false })
      .limit(1000);
    setRows(data || []);
    return data || [];
  }, []);
  useEffect(() => {
    load().then((d) => {
      const id = params.get("open");
      if (id) setSel(d.find((o) => o.id === id) || null);
    });
  }, [load, params]);

  const upd = async (o, patch) => {
    const { error } = await supabase
      .from("orders")
      .update(patch)
      .eq("id", o.id);
    if (error) return alert(error.message);
    const d = await load();
    setSel(d.find((x) => x.id === o.id));
  };

  if (!rows) return <p>Loading…</p>;
  const list = rows.filter(
    (o) =>
      (filter === "all" || o.status === filter) &&
      (!q ||
        `#${o.order_no} ${o.ship_name} ${o.ship_mobile}`
          .toLowerCase()
          .includes(q.toLowerCase())),
  );
  const cnt = (s) => rows.filter((o) => o.status === s).length;

  return (
    <>
      <Head
        eyebrow="Every order"
        title={
          <>
            All <em>orders</em>
          </>
        }
        sub={`${rows.length} orders`}
      >
        <input
          className="adm-input"
          placeholder="Search #, name, mobile"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </Head>
      <div className="tabs">
        {["all", ...Object.keys(STATUS)].map((s) => (
          <button
            key={s}
            className={filter === s ? "on" : ""}
            onClick={() => setFilter(s)}
          >
            {s === "all" ? "All" : STATUS[s]}
            {s !== "all" && cnt(s) ? <i>{cnt(s)}</i> : null}
          </button>
        ))}
      </div>
      <div className="adm-card flush">
        <div className="tbl-wrap">
          <table className="tbl click">
            <thead>
              <tr>
                <th>Order</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {list.map((o) => (
                <tr key={o.id} onClick={() => setSel(o)}>
                  <td>
                    <b>#{o.order_no}</b>
                  </td>
                  <td>{dt(o.created_at)}</td>
                  <td>
                    {o.ship_name}
                    <small>{o.ship_city}</small>
                  </td>
                  <td>{o.order_items.reduce((a, i) => a + i.qty, 0)}</td>
                  <td>
                    <b>{inr(o.total)}</b>
                  </td>
                  <td>
                    {PAY_METHOD[o.payment_method]}
                    <small>{PAY_STATUS[o.payment_status]}</small>
                  </td>
                  <td>
                    <Pill k={o.status}>{STATUS[o.status]}</Pill>
                  </td>
                </tr>
              ))}
              {!list.length && (
                <tr>
                  <td colSpan={7}>No orders</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {sel && (
        <Modal
          title={`Order #${sel.order_no}`}
          onClose={() => {
            setSel(null);
            setParams({});
          }}
          wide
        >
          <div className="ord-grid">
            <div>
              <table className="tbl">
                <tbody>
                  {sel.order_items.map((i) => (
                    <tr key={i.id}>
                      <td>
                        <div className="thumb-s">
                          {i.img && <img src={i.img} alt="" />}
                        </div>
                      </td>
                      <td>
                        <b>{i.name}</b>
                        <small>
                          {inr(i.unit_price)} × {i.qty}
                          {i.returned_qty
                            ? ` · ${i.returned_qty} returned`
                            : ""}
                        </small>
                      </td>
                      <td>{inr(i.unit_price * i.qty)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="sum">
                <span>Subtotal</span>
                <span>{inr(sel.subtotal)}</span>
                <span>Delivery</span>
                <span>{inr(sel.shipping)}</span>
                <b>Total</b>
                <b>{inr(sel.total)}</b>
              </div>
              {sel.notes && (
                <p className="note-box">
                  <b>Customer note:</b> {sel.notes}
                </p>
              )}
            </div>
            <div className="ord-side">
              <h4>Customer</h4>
              <p>
                {sel.ship_name}
                <br />
                <a href={`tel:${sel.ship_mobile}`}>{sel.ship_mobile}</a>
                <br />
                {sel.ship_address}, {sel.ship_city}
                {sel.ship_state ? `, ${sel.ship_state}` : ""} —{" "}
                {sel.ship_pincode}
              </p>
              <a
                className="adm-btn wa"
                href={customerWaLink(sel)}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp customer
              </a>
              <h4>Order status</h4>
              <select
                className="adm-input"
                value={sel.status}
                onChange={(e) => upd(sel, { status: e.target.value })}
              >
                {Object.entries(STATUS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <small>
                Placed {dtt(sel.created_at)}
                {sel.delivered_at
                  ? ` · Delivered ${dtt(sel.delivered_at)}`
                  : ""}
              </small>
              <h4>Payment ({PAY_METHOD[sel.payment_method]})</h4>
              <select
                className="adm-input"
                value={sel.payment_status}
                onChange={(e) => upd(sel, { payment_status: e.target.value })}
              >
                {Object.entries(PAY_STATUS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <h4>Tracking / courier note</h4>
              <input
                className="adm-input"
                defaultValue={sel.tracking || ""}
                placeholder="e.g. India Post EE123…"
                onBlur={(e) =>
                  e.target.value !== (sel.tracking || "") &&
                  upd(sel, { tracking: e.target.value })
                }
              />
              {sel.status === "cancelled" && (
                <p className="form-err">
                  Cancelled — stock was returned automatically.
                </p>
              )}
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
