import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import { dt } from "../../lib/orders.js";
import { Head, inr } from "./ui.jsx";

export default function Customers() {
  const [rows, setRows] = useState(null);
  const [q, setQ] = useState("");
  useEffect(() => {
    (async () => {
      const [p, o] = await Promise.all([
        supabase
          .from("profiles")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase.from("orders").select("user_id,total,status"),
      ]);
      const m = {};
      (o.data || [])
        .filter((x) => x.status !== "cancelled")
        .forEach((x) => {
          const r = (m[x.user_id] ||= { n: 0, t: 0 });
          r.n++;
          r.t += Number(x.total);
        });
      setRows(
        (p.data || []).map((x) => ({ ...x, ...(m[x.id] || { n: 0, t: 0 }) })),
      );
    })();
  }, []);
  if (!rows) return <p>Loading…</p>;
  const list = rows.filter(
    (r) =>
      !q ||
      `${r.full_name} ${r.email} ${r.mobile}`
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <>
      <Head
        eyebrow="Your people"
        title={
          <>
            Your <em>customers</em>
          </>
        }
        sub={`${rows.length} registered`}
      >
        <input
          className="adm-input"
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </Head>
      <div className="adm-card flush">
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>City</th>
                <th>Orders</th>
                <th>Spent</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.id}>
                  <td>
                    <b>{r.full_name || "—"}</b>
                    {r.role === "admin" && <small>admin</small>}
                  </td>
                  <td>{r.mobile || "—"}</td>
                  <td>{r.email}</td>
                  <td>{r.city || "—"}</td>
                  <td>{r.n}</td>
                  <td>{inr(r.t)}</td>
                  <td>{dt(r.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
