import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import { dt, RETURN_STATUS } from "../../lib/orders.js";
import { Head, inr } from "./ui.jsx";

export default function Returns() {
  const [rows, setRows] = useState(null);
  const [filter, setFilter] = useState("open");
  const [busy, setBusy] = useState("");

  const load = useCallback(async () => {
    const { data } = await supabase
      .from("returns")
      .select(
        "*, orders(order_no, ship_name, ship_mobile, payment_status), order_items(name, img, unit_price)",
      )
      .order("created_at", { ascending: false });
    setRows(data || []);
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const act = async (r, status, extra = {}) => {
    setBusy(r.id);
    const { error } = await supabase.rpc("admin_process_return", {
      p_id: r.id,
      p_status: status,
      p_restock: !!extra.restock,
      p_note: extra.note ?? null,
      p_refund: extra.refund ?? null,
    });
    setBusy("");
    if (error) alert(error.message);
    else load();
  };
  const refund = (r) => {
    const v = prompt(
      `Refund amount for ${r.order_items?.name} × ${r.qty} (₹)`,
      r.refund_amount,
    );
    if (v === null) return;
    const n = Number(v);
    if (Number.isNaN(n) || n < 0) return alert("Invalid amount");
    act(r, "refunded", {
      refund: n,
      restock: confirm(
        "Add the item back to stock?\nOK = yes (item is resellable), Cancel = no (damaged)",
      ),
    });
  };

  if (!rows) return <p>Loading…</p>;
  const open = (r) => ["requested", "approved", "received"].includes(r.status);
  const list = rows.filter(
    (r) =>
      filter === "all" || (filter === "open" ? open(r) : r.status === filter),
  );
  const refundedTotal = rows
    .filter((r) => r.status === "refunded")
    .reduce((a, r) => a + Number(r.refund_amount), 0);

  return (
    <>
      <Head
        eyebrow="Wapsi"
        title={
          <>
            Returns & <em>refunds</em>
          </>
        }
        sub={`${rows.filter(open).length} open · ${inr(refundedTotal)} refunded so far`}
      />
      <div className="tabs">
        {[
          ["open", "Open"],
          ["requested", "New"],
          ["refunded", "Refunded"],
          ["rejected", "Rejected"],
          ["all", "All"],
        ].map(([k, l]) => (
          <button
            key={k}
            className={filter === k ? "on" : ""}
            onClick={() => setFilter(k)}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="adm-card flush">
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Date</th>
                <th>Order</th>
                <th>Product returned</th>
                <th>Reason</th>
                <th>Refund</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.id}>
                  <td>{dt(r.created_at)}</td>
                  <td>
                    <b>#{r.orders?.order_no}</b>
                    <small>
                      {r.orders?.ship_name} · {r.orders?.ship_mobile}
                    </small>
                  </td>
                  <td>
                    <b>{r.order_items?.name}</b>
                    <small>Qty {r.qty}</small>
                  </td>
                  <td>
                    {r.reason}
                    {r.admin_note && <small>Note: {r.admin_note}</small>}
                  </td>
                  <td>
                    <b>{inr(r.refund_amount)}</b>
                  </td>
                  <td>
                    <span className={`pill r-${r.status}`}>
                      {RETURN_STATUS[r.status]}
                    </span>
                  </td>
                  <td className="acts">
                    {r.status === "requested" && (
                      <>
                        <button
                          className="adm-btn pri"
                          disabled={busy === r.id}
                          onClick={() => act(r, "approved")}
                        >
                          Approve
                        </button>
                        <button
                          className="adm-btn danger"
                          disabled={busy === r.id}
                          onClick={() => {
                            const note = prompt(
                              "Reason for rejecting (customer can see this)",
                            );
                            if (note !== null) act(r, "rejected", { note });
                          }}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {r.status === "approved" && (
                      <button
                        className="adm-btn"
                        onClick={() =>
                          act(r, "received", {
                            restock: confirm(
                              "Item received back. Add to stock?",
                            ),
                          })
                        }
                      >
                        Mark received
                      </button>
                    )}
                    {["approved", "received"].includes(r.status) && (
                      <button className="adm-btn pri" onClick={() => refund(r)}>
                        Refund
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {!list.length && (
                <tr>
                  <td colSpan={7}>Nothing here</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="muted">
        Refund = you have sent the money back to the customer (UPI / cash). It
        then reduces net sales and profit in Accounts.
      </p>
    </>
  );
}
