import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase.js";
import { summarize } from "../../lib/accounts.js";
import { dt, STATUS } from "../../lib/orders.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { Head, Stat, inr, Pill } from "./ui.jsx";

export default function Dashboard() {
  const { profile } = useAuth();
  const [d, setD] = useState(null);
  useEffect(() => {
    (async () => {
      const since = new Date();
      since.setDate(1);
      since.setHours(0, 0, 0, 0);
      const [m, recent, low, ret, newO] = await Promise.all([
        supabase
          .from("orders")
          .select("*, order_items(*)")
          .gte("created_at", since.toISOString()),
        supabase
          .from("orders")
          .select("id,order_no,ship_name,total,status,created_at")
          .order("created_at", { ascending: false })
          .limit(8),
        supabase
          .from("products")
          .select("id,name,stock")
          .not("stock", "is", null)
          .lte("stock", 3)
          .order("stock")
          .limit(8),
        supabase
          .from("returns")
          .select("id", { count: "exact", head: true })
          .eq("status", "requested"),
        supabase
          .from("orders")
          .select("id", { count: "exact", head: true })
          .eq("status", "placed"),
      ]);
      const orders = m.data || [];
      const rets = orders.length
        ? (
            await supabase
              .from("returns")
              .select("*")
              .in(
                "order_id",
                orders.map((o) => o.id),
              )
          ).data || []
        : [];
      setD({
        s: summarize(orders, rets),
        recent: recent.data || [],
        low: low.data || [],
        pendingReturns: ret.count || 0,
        newOrders: newO.count || 0,
      });
    })();
  }, []);
  if (!d) return <p>Loading…</p>;
  const { s } = d;
  return (
    <>
      <Head
        eyebrow={`Namaste, ${profile?.full_name?.split(" ")[0] || "Vaish"} ✿`}
        title={
          <>
            Your store, <em>at a glance</em>
          </>
        }
        sub="This month so far"
      />
      <div className="adm-stats">
        <Stat
          icon="box"
          label="New orders to confirm"
          value={d.newOrders}
          tone={d.newOrders ? "warn" : ""}
        />
        <Stat
          icon="ret"
          label="Return requests pending"
          value={d.pendingReturns}
          tone={d.pendingReturns ? "warn" : ""}
        />
        <Stat
          icon="bag"
          label="Orders (month)"
          value={s.orders}
          hint={`${s.cancelled} cancelled`}
        />
        <Stat
          icon="rupee"
          label="Net sales"
          value={inr(s.net)}
          hint={`after ${inr(s.refunds)} refunds`}
        />
        <Stat
          icon="trend"
          label="Profit"
          value={inr(s.profit)}
          tone="good"
          hint="net sales − product cost"
        />
        <Stat
          icon="clock"
          label="Money pending"
          value={inr(s.pending)}
          hint="COD / UPI not yet received"
        />
      </div>
      <div className="adm-two">
        <section className="adm-card">
          <h3>Recent orders</h3>
          <table className="tbl">
            <tbody>
              {d.recent.map((o) => (
                <tr key={o.id}>
                  <td>
                    <Link to={`/admin/orders?open=${o.id}`}>
                      <b>#{o.order_no}</b>
                    </Link>
                  </td>
                  <td>{o.ship_name}</td>
                  <td>{dt(o.created_at)}</td>
                  <td>{inr(o.total)}</td>
                  <td>
                    <Pill k={o.status}>{STATUS[o.status]}</Pill>
                  </td>
                </tr>
              ))}
              {!d.recent.length && (
                <tr>
                  <td>No orders yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
        <section className="adm-card">
          <h3>Low stock</h3>
          {d.low.length ? (
            <table className="tbl">
              <tbody>
                {d.low.map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>
                      <b className={p.stock <= 0 ? "bad" : ""}>
                        {p.stock <= 0 ? "Out of stock" : `${p.stock} left`}
                      </b>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="muted">
              All good ✓ (products without a stock number are treated as
              made-to-order)
            </p>
          )}
        </section>
      </div>
    </>
  );
}
