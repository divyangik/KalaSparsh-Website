import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import { byProduct, download, summarize, toCSV } from "../../lib/accounts.js";
import { dt, PAY_STATUS } from "../../lib/orders.js";
import { Head, Stat, inr } from "./ui.jsx";

// local calendar date (NOT toISOString, which shifts to UTC and breaks IST)
const iso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const localDay = (s) => new Date(`${s}T00:00:00`);
const PRESETS = [
  ["Today", () => [new Date(), new Date()]],
  [
    "This month",
    () => {
      const n = new Date();
      return [new Date(n.getFullYear(), n.getMonth(), 1), n];
    },
  ],
  [
    "Last month",
    () => {
      const n = new Date();
      return [
        new Date(n.getFullYear(), n.getMonth() - 1, 1),
        new Date(n.getFullYear(), n.getMonth(), 0),
      ];
    },
  ],
  [
    "This year",
    () => {
      const n = new Date();
      return [new Date(n.getFullYear(), 0, 1), n];
    },
  ],
];

export default function Accounts() {
  const init = PRESETS[1][1]();
  const [from, setFrom] = useState(iso(init[0]));
  const [to, setTo] = useState(iso(init[1]));
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(null);
    (async () => {
      const end = localDay(to);
      end.setDate(end.getDate() + 1);
      const { data: orders } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .gte("created_at", localDay(from).toISOString())
        .lt("created_at", end.toISOString())
        .order("created_at")
        .limit(5000);
      const ids = (orders || []).map((o) => o.id);
      const rets = [];
      for (let i = 0; i < ids.length; i += 200)
        rets.push(
          ...((
            await supabase
              .from("returns")
              .select("*")
              .in("order_id", ids.slice(i, i + 200))
          ).data || []),
        );
      setData({ orders: orders || [], rets });
    })();
  }, [from, to]);

  const pick = (fn) => {
    const [a, b] = fn();
    setFrom(iso(a));
    setTo(iso(b));
  };
  if (!data)
    return (
      <>
        <Head title="Accounts" />
        <p>Loading…</p>
      </>
    );
  const s = summarize(data.orders, data.rets);
  const prods = byProduct(data.orders, data.rets);

  const exportCSV = () =>
    download(
      `kalasparsh-orders-${from}-to-${to}.csv`,
      toCSV([
        [
          "Order",
          "Date",
          "Customer",
          "Mobile",
          "City",
          "Status",
          "Payment method",
          "Payment status",
          "Subtotal",
          "Shipping",
          "Total",
          "Refunded",
          "Product cost",
        ],
        ...data.orders.map((o) => [
          o.order_no,
          dt(o.created_at),
          o.ship_name,
          o.ship_mobile,
          o.ship_city,
          o.status,
          o.payment_method,
          o.payment_status,
          o.subtotal,
          o.shipping,
          o.total,
          s.refundedByOrder[o.id] || 0,
          o.order_items.reduce(
            (a, i) => a + i.unit_cost * (i.qty - i.returned_qty),
            0,
          ),
        ]),
      ]),
    );

  return (
    <>
      <Head
        eyebrow="Hisaab-kitaab"
        title={
          <>
            The <em>accounts</em>
          </>
        }
        sub="Sales, refunds, profit and pending money"
      >
        <button className="adm-btn" onClick={exportCSV}>
          ⬇ Export CSV
        </button>
      </Head>
      <div className="adm-card inline-form">
        {PRESETS.map(([l, fn]) => (
          <button key={l} className="adm-btn" onClick={() => pick(fn)}>
            {l}
          </button>
        ))}
        <input
          className="adm-input"
          type="date"
          value={from}
          max={to}
          onChange={(e) => setFrom(e.target.value)}
        />
        <span>to</span>
        <input
          className="adm-input"
          type="date"
          value={to}
          min={from}
          onChange={(e) => setTo(e.target.value)}
        />
      </div>
      <div className="adm-stats">
        <Stat
          icon="bag"
          label="Total orders value"
          value={inr(s.gross)}
          hint={`${s.orders} orders · ${s.cancelled} cancelled excluded`}
        />
        <Stat
          icon="ret"
          label="Refunded to customers"
          value={inr(s.refunds)}
          tone={s.refunds ? "bad" : ""}
          hint={`${s.returnedUnits} items returned`}
        />
        <Stat
          icon="rupee"
          label="Net sales"
          value={inr(s.net)}
          hint="orders value − refunds"
        />
        <Stat
          icon="tag"
          label="Product cost"
          value={inr(s.cogs)}
          hint="cost price of kept items"
        />
        <Stat
          icon="trend"
          label="Profit"
          value={inr(s.profit)}
          tone="good"
          hint="net sales − product cost"
        />
        <Stat
          icon="rupee"
          label="Money received"
          value={inr(s.cashNet)}
          hint={`${inr(s.cashIn)} in − ${inr(s.cashOut)} refunds`}
        />
        <Stat
          icon="clock"
          label="Money pending"
          value={inr(s.pending)}
          tone={s.pending ? "warn" : ""}
          hint="COD / UPI not yet marked paid"
        />
        <Stat
          icon="box"
          label="Delivery charges"
          value={inr(s.shipping)}
          hint="included in orders value"
        />
      </div>

      <section className="adm-card flush">
        <h3 className="pad">Product-wise</h3>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Product</th>
                <th>Sold</th>
                <th>Returned</th>
                <th>Revenue</th>
                <th>Cost</th>
                <th>Profit</th>
              </tr>
            </thead>
            <tbody>
              {prods.map((p) => (
                <tr key={p.name}>
                  <td>{p.name}</td>
                  <td>{p.sold}</td>
                  <td>
                    {p.returned ? <b className="bad">{p.returned}</b> : 0}
                  </td>
                  <td>{inr(p.revenue)}</td>
                  <td>{inr(p.cost)}</td>
                  <td>
                    <b>{inr(p.revenue - p.cost)}</b>
                  </td>
                </tr>
              ))}
              {!prods.length && (
                <tr>
                  <td colSpan={6}>No sales in this period</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="adm-card flush">
        <h3 className="pad">Orders in period</h3>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Order</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Refunded</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {data.orders.map((o) => (
                <tr
                  key={o.id}
                  className={o.status === "cancelled" ? "inactive" : ""}
                >
                  <td>
                    #{o.order_no}
                    {o.status === "cancelled" && <small>cancelled</small>}
                  </td>
                  <td>{dt(o.created_at)}</td>
                  <td>{o.ship_name}</td>
                  <td>{inr(o.total)}</td>
                  <td>
                    {s.refundedByOrder[o.id] ? (
                      <b className="bad">{inr(s.refundedByOrder[o.id])}</b>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td>{PAY_STATUS[o.payment_status]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
