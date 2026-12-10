import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase.js";
import { useAuth } from "../context/AuthContext.jsx";
import { fmt } from "../data/products.js";
import { dt, STATUS } from "../lib/orders.js";
import AddressForm, {
  useAddressDraft,
  validate,
} from "../components/AddressForm.jsx";

export default function Account() {
  const { user, profile, isAdmin, saveProfile, signOut } = useAuth();
  const [orders, setOrders] = useState(null);
  const [draft, setDraft, clean] = useAddressDraft();
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");

  useEffect(() => {
    document.title = "My account — KalaSparsh";
  }, []);
  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("orders")
        .select("id,order_no,status,total,created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      const list = data || [];
      const { data: its } = list.length
        ? await supabase
            .from("my_order_items")
            .select("order_id,name,qty")
            .in(
              "order_id",
              list.map((o) => o.id),
            )
        : { data: [] };
      setOrders(
        list.map((o) => ({
          ...o,
          order_items: (its || []).filter((i) => i.order_id === o.id),
        })),
      );
    })();
  }, [user.id]);

  const save = async () => {
    const v = clean();
    const e = validate(v);
    setErrors(e);
    setMsg("");
    if (Object.keys(e).length) return;
    try {
      await saveProfile(v);
      setMsg("Saved ✓");
    } catch (x) {
      setMsg(x.message);
    }
  };

  return (
    <section className="acct page-top">
      <p className="eyebrow">My account</p>
      <h1 className="h2">
        Namaste, <em>{profile?.full_name?.split(" ")[0] || "friend"}</em>
      </h1>
      <div className="acct-actions">
        {isAdmin && (
          <Link className="btn" to="/admin">
            Admin panel
          </Link>
        )}
        <button className="btn btn-ghost" onClick={signOut}>
          Log out
        </button>
      </div>
      <div className="co-grid">
        <div className="co-main">
          <div className="acct-card">
            <h3>My orders</h3>
            {orders === null ? (
              <p className="acct-note">Loading…</p>
            ) : !orders.length ? (
              <p className="acct-note">
                No orders yet.{" "}
                <Link to="/shop">
                  <u>Start shopping</u>
                </Link>
              </p>
            ) : (
              <ul className="ord-list">
                {orders.map((o) => (
                  <li key={o.id}>
                    <Link to={`/order/${o.id}`}>
                      <div>
                        <b>Order #{o.order_no}</b>
                        <small>
                          {dt(o.created_at)} ·{" "}
                          {o.order_items
                            .map((i) => `${i.name} ×${i.qty}`)
                            .join(", ")
                            .slice(0, 70)}
                        </small>
                      </div>
                      <div className="r">
                        <b>{fmt(o.total)}</b>
                        <span className={`pill s-${o.status}`}>
                          {STATUS[o.status]}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <aside className="acct-card">
          <h3>Delivery details</h3>
          <p className="acct-note">{user.email}</p>
          <AddressForm value={draft} onChange={setDraft} errors={errors} />
          <button className="btn btn-pink" onClick={save}>
            Save details
          </button>
          {msg && <p className="form-ok">{msg}</p>}
        </aside>
      </div>
    </section>
  );
}
