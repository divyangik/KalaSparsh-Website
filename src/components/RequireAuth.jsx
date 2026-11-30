import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { BACKEND_ON } from "../lib/supabase.js";

export function BackendOff() {
  return (
    <section className="acct page-top">
      <h1 className="h2">
        Store <em>setup pending</em>
      </h1>
      <p className="acct-sub">
        Login, checkout and the admin panel need the database. Add your Supabase
        keys in <code>.env</code> (see README) and restart.
      </p>
    </section>
  );
}

export default function RequireAuth({ admin = false, children }) {
  const { user, isAdmin, ready } = useAuth();
  const loc = useLocation();
  if (!BACKEND_ON) return <BackendOff />;
  if (!ready)
    return (
      <section className="acct page-top">
        <p className="acct-sub">Loading…</p>
      </section>
    );
  if (!user)
    return (
      <Navigate
        to={`/login?next=${encodeURIComponent(loc.pathname)}`}
        replace
      />
    );
  if (admin && !isAdmin) return <Navigate to="/" replace />;
  return children;
}
