import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import { Head } from "./ui.jsx";

const FIELDS = [
  ["shipping_fee", "Delivery charge (₹)", "Charged on every order"],
  ["free_shipping_above", "Free delivery above (₹)", "0 = never free"],
  ["return_days", "Return window (days)", "After delivery"],
  ["upi_id", "Your UPI ID", "For your reference"],
];

export default function Settings() {
  const [v, setV] = useState(null);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    supabase
      .from("settings")
      .select("*")
      .then(({ data }) =>
        setV(Object.fromEntries((data || []).map((r) => [r.key, r.value]))),
      );
  }, []);
  if (!v) return <p>Loading…</p>;
  const save = async (e) => {
    e.preventDefault();
    const { error } = await supabase
      .from("settings")
      .upsert(FIELDS.map(([k]) => ({ key: k, value: String(v[k] ?? "") })));
    setMsg(error ? error.message : "Saved ✓");
  };
  return (
    <>
      <Head
        eyebrow="Store rules"
        title={
          <>
            <em>Settings</em>
          </>
        }
      />
      <form className="adm-card adm-form one" onSubmit={save}>
        {FIELDS.map(([k, l, h]) => (
          <label key={k}>
            {l} <small>{h}</small>
            <input
              className="adm-input"
              value={v[k] ?? ""}
              onChange={(e) => setV({ ...v, [k]: e.target.value })}
            />
          </label>
        ))}
        <div className="adm-form-foot">
          <button className="adm-btn pri">Save</button>
          {msg && <span className="muted">{msg}</span>}
        </div>
      </form>
    </>
  );
}
