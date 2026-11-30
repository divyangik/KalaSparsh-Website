import { useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useProducts } from "../context/ProductsContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import useReveal from "../hooks/useReveal.js";
import { useRef } from "react";

export default function Shop() {
  const { cat } = useParams();
  const {
    products: PRODUCTS,
    cats: CATS,
    accTypes: ACC_TYPES,
    loading,
  } = useProducts();
  const filter = CATS[cat] ? cat : "all";
  const ref = useRef();
  useReveal(ref, []);
  useEffect(() => {
    document.title = `${filter === "all" ? "Shop" : CATS[filter]} — KalaSparsh`;
  }, [filter]);
  const [params] = useSearchParams();
  const type =
    filter === "accessories" && ACC_TYPES[params.get("type")]
      ? params.get("type")
      : null;
  let list =
    filter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.cats.includes(filter));
  if (type) list = list.filter((p) => p.sub === type);

  return (
    <div ref={ref}>
      <section className="shop page-top">
        <div className="shop-head">
          <div>
            <p className="eyebrow" data-reveal>
              The shop
            </p>
            <h1 className="h2" data-reveal>
              Pick your <em>pretty.</em>
            </h1>
          </div>
          <div className="chips">
            <Link
              to="/shop"
              className={`chip${filter === "all" ? " active" : ""}`}
            >
              All
            </Link>
            {Object.entries(CATS).map(([k, label]) => (
              <Link
                key={k}
                to={`/shop/${k}`}
                className={`chip${filter === k ? " active" : ""}`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
        {filter === "accessories" && (
          <div className="chips sub-chips">
            <Link
              to="/shop/accessories"
              className={`chip${!type ? " active" : ""}`}
            >
              All accessories
            </Link>
            {Object.entries(ACC_TYPES).map(([k, label]) => (
              <Link
                key={k}
                to={`/shop/accessories?type=${k}`}
                className={`chip${type === k ? " active" : ""}`}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
        <p className="shop-note">
          Every piece is handmade, so tiny variations make yours one of a kind.
          Add to your basket, log in, and your order is confirmed on WhatsApp.
        </p>
        {loading && <p className="shop-note">Loading products…</p>}
        {!loading && !list.length && (
          <p className="shop-note">No products here yet — check back soon ✿</p>
        )}
        <div className="grid" key={filter + (type || "")}>
          {list.map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
