import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fmt, WA_NUMBER } from "../data/products.js";
import { useProducts } from "../context/ProductsContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { flyToCart } from "../lib/flyToCart.js";
import ProductCard from "../components/ProductCard.jsx";
import Icon from "../components/Icon.jsx";
import NotFound from "./NotFound.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const { byId, products: PRODUCTS, cats: CATS, loading } = useProducts();
  const p = byId(id);
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);
  const ref = useRef();
  useEffect(() => {
    setQty(1);
    if (p) document.title = `${p.name} — KalaSparsh`;
  }, [id, p]);
  if (!p && loading)
    return (
      <section className="pd page-top">
        <p className="shop-note">Loading…</p>
      </section>
    );
  if (!p) return <NotFound />;
  const out = p.stock != null && p.stock <= 0;
  const off =
    p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;

  const related = PRODUCTS.filter(
    (x) => x.id !== p.id && x.cats.some((c) => p.cats.includes(c)),
  ).slice(0, 4);
  const ask = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi Vaish! 🌸 I'm interested in "${p.name}" (${fmt(p.price)}). Is it available?`)}`;

  return (
    <div ref={ref}>
      <section className="pd page-top">
        <nav className="crumbs">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> /{" "}
          <Link to={`/shop/${p.cats[0]}`}>{CATS[p.cats[0]] || p.cats[0]}</Link>
        </nav>
        <div className="pd-grid">
          <div className="pd-media" style={{ "--tint": p.tint }}>
            <svg className="fb" viewBox="-100 -100 200 120">
              <use href="#lotus" />
            </svg>
            <img
              src={p.img}
              alt={p.name}
              onError={(e) => e.currentTarget.remove()}
            />
          </div>
          <div className="pd-info">
            <div className="pd-cats">
              {p.cats.map((c) => (
                <Link key={c} to={`/shop/${c}`} className="chip">
                  {CATS[c] || c}
                </Link>
              ))}
            </div>
            <h1 className="pd-title">{p.name}</h1>
            <p className="pd-note">{p.note}</p>
            <p className="pd-price">
              {fmt(p.price)}
              {off > 0 && (
                <>
                  <s className="mrp">{fmt(p.mrp)}</s>
                  <b className="off">{off}% off</b>
                </>
              )}
            </p>
            {out ? (
              <p className="stock-note out">Out of stock</p>
            ) : (
              p.stock != null &&
              p.stock <= 5 && <p className="stock-note">Only {p.stock} left!</p>
            )}
            <p className="pd-desc">
              {p.description ||
                "Handmade in small batches by Vaish, so tiny variations make yours one of a kind. Want a different colour, size or a name on it? Customisation is available — just ask on WhatsApp."}
            </p>
            <div className="pd-buy">
              <div className="qty">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease"
                >
                  −
                </button>
                <span>{qty}</span>
                <button
                  onClick={() =>
                    setQty((q) =>
                      p.stock != null ? Math.min(p.stock, q + 1) : q + 1,
                    )
                  }
                  aria-label="Increase"
                >
                  +
                </button>
              </div>
              <button
                className="btn btn-pink magnetic"
                disabled={out}
                onClick={() =>
                  flyToCart({
                    from: document.querySelector(".pd-media"),
                    src: p.img,
                    tint: p.tint,
                  }).then(() => {
                    add(p.id, qty);
                    setOpen(true);
                  })
                }
              >
                Add to basket · {fmt(p.price * qty)}
              </button>
            </div>
            <a
              className="btn btn-ghost magnetic"
              href={ask}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon id="wa" /> Ask about this piece
            </a>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="shop">
          <div className="shop-head">
            <div>
              <p className="eyebrow">You might also love</p>
              <h2 className="h2">
                More <em>like this.</em>
              </h2>
            </div>
          </div>
          <div className="grid">
            {related.map((r, i) => (
              <ProductCard key={r.id} p={r} i={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
