import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { BACKEND_ON } from "../lib/supabase.js";
import { BackendOff } from "../components/RequireAuth.jsx";

export default function Login() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const { user, profile, isAdmin, ready, signIn, signUp, signOut } = useAuth();
  const [mode, setMode] = useState("login");
  const [f, setF] = useState({
    email: "",
    password: "",
    full_name: "",
    mobile: "",
  });
  const [err, setErr] = useState(
    params.get("denied") ? "This account does not have admin access." : "",
  );
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  // only same-site paths are allowed (blocks open-redirects like //evil.com or https://evil.com)
  const rawNext = params.get("next");
  const next =
    rawNext && /^\/(?!\/)[\w\-./?=&%#:@+,~]*$/.test(rawNext) ? rawNext : null;
  useEffect(() => {
    document.title = "Login — KalaSparsh";
  }, []);
  if (!BACKEND_ON) return <BackendOff />;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  // one login for everyone: the role stored in the database decides where you land
  const goAfter = (p) => {
    if (p?.role === "admin")
      return nav(next && next.startsWith("/admin") ? next : "/admin", {
        replace: true,
      });
    nav(next && !next.startsWith("/admin") ? next : "/", { replace: true });
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setInfo("");
    if (mode === "signup") {
      if (!f.full_name.trim()) return setErr("Please enter your name");
      if (!/^[6-9]\d{9}$/.test(f.mobile.replace(/\D/g, "").slice(-10)))
        return setErr("Please enter a valid 10-digit mobile number");
      if (f.password.length < 8)
        return setErr("Password must be at least 8 characters");
    }
    setBusy(true);
    try {
      if (mode === "login") goAfter(await signIn(f.email.trim(), f.password));
      else {
        const r = await signUp({
          email: f.email.trim(),
          password: f.password,
          full_name: f.full_name.trim(),
          mobile: f.mobile.replace(/\D/g, "").slice(-10),
        });
        if (r.needsConfirm)
          setInfo(
            "Account created! Please check your email and click the confirmation link, then log in.",
          );
        else goAfter(r.profile);
      }
    } catch (x) {
      setErr(
        /invalid login/i.test(x.message)
          ? "Wrong email or password"
          : x.message,
      );
    }
    setBusy(false);
  };

  if (ready && user && !busy) {
    return (
      <section className="acct page-top narrow">
        <p className="eyebrow">
          Namaste
          {profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""} ✿
        </p>
        <h1 className="h2">
          You're <em>logged in.</em>
        </h1>
        <p className="acct-sub">{user.email}</p>
        <div className="acct-actions">
          <Link className="btn btn-pink" to="/shop">
            Continue shopping
          </Link>
          <Link className="btn btn-ghost" to="/account">
            My orders
          </Link>
          {isAdmin && (
            <Link className="btn" to="/admin">
              Open admin panel
            </Link>
          )}
          <button className="btn btn-ghost" onClick={signOut}>
            Log out
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="acct page-top narrow">
      <p className="eyebrow">Welcome</p>
      <h1 className="h2">
        Log in to <em>KalaSparsh</em>
      </h1>
      <form className="acct-card" onSubmit={submit}>
        <div className="seg">
          <button
            type="button"
            className={mode === "login" ? "on" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "signup" ? "on" : ""}
            onClick={() => setMode("signup")}
          >
            Create account
          </button>
        </div>
        {mode === "signup" && (
          <>
            <label className="fld">
              <span>Full name</span>
              <input
                value={f.full_name}
                onChange={set("full_name")}
                autoComplete="name"
              />
            </label>
            <label className="fld">
              <span>Mobile number</span>
              <input
                value={f.mobile}
                onChange={set("mobile")}
                inputMode="numeric"
                maxLength={13}
                autoComplete="tel"
              />
            </label>
          </>
        )}
        <label className="fld">
          <span>Email</span>
          <input
            type="email"
            required
            value={f.email}
            onChange={set("email")}
            autoComplete="email"
          />
        </label>
        <label className="fld">
          <span>Password</span>
          <input
            type="password"
            required
            value={f.password}
            onChange={set("password")}
            autoComplete={
              mode === "login" ? "current-password" : "new-password"
            }
          />
        </label>
        {err && <p className="form-err">{err}</p>}
        {info && <p className="form-ok">{info}</p>}
        <button className="btn btn-pink" disabled={busy}>
          {busy
            ? "Please wait…"
            : mode === "login"
              ? "Login"
              : "Create account"}
        </button>
        <p className="acct-note">
          You'll add your delivery address & mobile when you place your first
          order.
        </p>
      </form>
    </section>
  );
}
