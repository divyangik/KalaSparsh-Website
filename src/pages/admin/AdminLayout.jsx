import { useEffect } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import Sprite from "../../components/Sprite.jsx";
import { AIcon } from "./ui.jsx";

const NAV = [
  ["/admin", "Dashboard", "dash", true],
  ["/admin/orders", "Orders", "box"],
  ["/admin/returns", "Returns", "ret"],
  ["/admin/products", "Products", "bag"],
  ["/admin/categories", "Categories", "tag"],
  ["/admin/accounts", "Accounts", "rupee"],
  ["/admin/customers", "Customers", "users"],
  ["/admin/settings", "Settings", "cog"],
];

export default function AdminLayout() {
  const { profile, user, signOut } = useAuth();
  useEffect(() => {
    document.title = "Admin — KalaSparsh";
  }, []);
  return (
    <>
      <Sprite />
      <div className="adm">
        <aside className="adm-side">
          <Link to="/admin" className="adm-brand">
            <img
              src="/images/logo.png"
              alt=""
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
            <span>
              <b>KalaSparsh</b>
              <small>Admin panel</small>
            </span>
          </Link>
          <nav>
            {NAV.map(([to, l, ic, end]) => (
              <NavLink key={to} to={to} end={end}>
                <AIcon n={ic} />
                {l}
              </NavLink>
            ))}
          </nav>
          <svg
            className="adm-lotus"
            viewBox="-100 -100 200 120"
            aria-hidden="true"
          >
            <use href="#lotus" />
          </svg>
          <div className="adm-foot">
            <div className="adm-user">
              <b>{profile?.full_name || "Admin"}</b>
              <span>{user?.email}</span>
            </div>
            <div className="row">
              <Link to="/">← Store</Link>
              <button
                onClick={async () => {
                  await signOut();
                  location.href = "/login";
                }}
              >
                Log out
              </button>
            </div>
          </div>
        </aside>
        <main className="adm-main">
          <Outlet />
        </main>
      </div>
    </>
  );
}
