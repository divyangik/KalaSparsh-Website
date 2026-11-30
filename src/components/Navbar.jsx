import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { INSTA_URL } from "../data/products.js";

export const LINKS = [
  ["/", "Home"],
  ["/shop", "Shop"],
  ["/collections", "Collections"],
  ["/about", "Our Story"],
  ["/custom", "Custom"],
  ["/faq", "FAQ"],
];

const isOn = (to, path) =>
  to === "/" ? path === "/" : path === to || path.startsWith(to + "/");

export default function Navbar() {
  const { count, setOpen } = useCart();
  const { user, isAdmin } = useAuth();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hide, setHide] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const show = () => setHide(false);
    window.addEventListener("ks-cart-fly", show);
    return () => window.removeEventListener("ks-cart-fly", show);
  }, []);

  // bouncy pill that follows hover and returns to the current page
  const activeIdx = LINKS.findIndex(([to]) => isOn(to, pathname));
  const linkRefs = useRef([]);
  const [on, setOn] = useState(activeIdx);
  const [blob, setBlob] = useState({ x: 0, w: 0, show: false });

  const place = useCallback((i) => {
    setOn(i);
    const el = linkRefs.current[i];
    setBlob((b) =>
      el
        ? { x: el.offsetLeft, w: el.offsetWidth, show: true }
        : { ...b, show: false },
    );
  }, []);

  useLayoutEffect(() => {
    place(activeIdx);
  }, [activeIdx, place]);
  useEffect(() => {
    const back = () => place(activeIdx);
    window.addEventListener("resize", back);
    document.fonts?.ready.then(back);
    return () => window.removeEventListener("resize", back);
  }, [activeIdx, place]);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHide(y > last && y > 400);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, []);

  return (
    <>
      <header
        className={`nav${scrolled ? " scrolled" : ""}${hide ? " hide" : ""}`}
      >
        <Link to="/" className="brand" aria-label="KalaSparsh home">
          <img
            src="/images/logo.png"
            alt=""
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <span className="brand-text">
            KalaSparsh<small>Handmade by Vaish</small>
          </span>
        </Link>

        <nav className="nav-links" onMouseLeave={() => place(activeIdx)}>
          {LINKS.map(([to, label], i) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              ref={(el) => (linkRefs.current[i] = el)}
              onMouseEnter={() => place(i)}
              onFocus={() => place(i)}
              onBlur={() => place(activeIdx)}
              className={({ isActive }) =>
                `${isActive ? "active" : ""}${on === i ? " on" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
          <span
            className="nav-blob"
            aria-hidden="true"
            style={{
              width: blob.w,
              transform: `translateX(${blob.x}px)`,
              opacity: blob.show ? 1 : 0,
            }}
          />
        </nav>

        <div className="nav-actions">
          <a
            className="icon-btn light hide-sm magnetic"
            href={INSTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <Icon id="ig" />
          </a>
          <Link
            className="login-btn"
            to={user ? (isAdmin ? "/admin" : "/account") : "/login"}
          >
            {user ? (isAdmin ? "Admin" : "Account") : "Login"}
          </Link>
          <button
            className="icon-btn magnetic"
            data-cart-target
            onClick={() => setOpen(true)}
            aria-label="Open basket"
          >
            <Icon id="bag" />
            <span key={count} className="cart-count bump">
              {count}
            </span>
          </button>
          <button
            className="icon-btn light menu-btn"
            onClick={() => setMenu(true)}
            aria-label="Open menu"
          >
            <Icon id="burger" />
          </button>
        </div>
      </header>

      <div className={`mmenu${menu ? " open" : ""}`}>
        <button
          className="close"
          onClick={() => setMenu(false)}
          aria-label="Close menu"
        >
          ×
        </button>
        {LINKS.map(([to, label], i) => (
          <Link
            key={to}
            to={to}
            onClick={() => setMenu(false)}
            className={isOn(to, pathname) ? "cur" : ""}
            style={{ "--i": i }}
          >
            {label}
          </Link>
        ))}
        <Link
          to={user ? "/account" : "/login"}
          onClick={() => setMenu(false)}
          style={{ "--i": LINKS.length }}
        >
          {user ? "My account" : "Login"}
        </Link>
        <p>@kalasparsh.byvaish</p>
      </div>
    </>
  );
}
