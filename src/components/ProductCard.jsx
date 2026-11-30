import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { fmt } from "../data/products.js";
import { useProducts } from "../context/ProductsContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { flyToCart } from "../lib/flyToCart.js";

export default function ProductCard({ p, i = 0 }) {
  const { add } = useCart();
  const { cats: CATS } = useProducts();
  const out = p.stock != null && p.stock <= 0;
  const off =
    p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const [added, setAdded] = useState(false);
  const diwaliBadge = p.cats.includes("diwali") && p.cats[0] !== "diwali";
  const media = useRef();
  const onAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
    flyToCart({ from: media.current, src: p.img, tint: p.tint }).then(() =>
      add(p.id),
    );
  };
  return (
    <article className="card" style={{ "--i": i }}>
      <Link
        ref={media}
        to={`/product/${p.id}`}
        className="media"
        style={{ "--tint": p.tint }}
        aria-label={p.name}
      >
        <svg className="fb" viewBox="-100 -100 200 120">
          <use href="#lotus" />
        </svg>
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          onError={(e) => e.currentTarget.remove()}
        />
        <span className="badge">{CATS[p.cats[0]] || p.cats[0]}</span>
        {diwaliBadge && <span className="badge diwali">✦ Diwali</span>}
      </Link>
      <div className="info">
        <div>
          <h3>
            <Link to={`/product/${p.id}`}>{p.name}</Link>
          </h3>
          <p className="meta">{p.note}</p>
        </div>
        <p className="price">
          {fmt(p.price)}
          {off > 0 && (
            <>
              <s className="mrp">{fmt(p.mrp)}</s>
              <b className="off">{off}% off</b>
            </>
          )}
        </p>
      </div>
      <button
        className={`add${added ? " added" : ""}`}
        onClick={onAdd}
        disabled={out}
      >
        {out ? "Out of stock" : added ? "Added ✓" : "Add to basket +"}
      </button>
    </article>
  );
}
