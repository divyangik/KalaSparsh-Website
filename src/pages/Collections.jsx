import { useRef } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/products.js";
import { useProducts } from "../context/ProductsContext.jsx";
import PageHead from "../components/PageHead.jsx";
import Icon from "../components/Icon.jsx";
import useReveal from "../hooks/useReveal.js";

export default function Collections() {
  const { products: PRODUCTS } = useProducts();
  const ref = useRef();
  useReveal(ref, []);
  return (
    <div ref={ref} className="page-top">
      <PageHead
        eyebrow="The collections"
        title={
          <>
            Four ways to
            <br />
            <em>bring the festival</em> home.
          </>
        }
      />
      <section className="coll-grid">
        {CATEGORIES.map((c) => (
          <Link
            to={`/shop/${c.key}`}
            key={c.key}
            className={`coll-card ${c.cls}`}
            data-reveal
          >
            <div className="coll-imgs">
              <img
                src={`/images/${c.imgs[0]}.jpg`}
                alt=""
                loading="lazy"
                onError={(e) => e.currentTarget.remove()}
              />
              <img
                src={`/images/${c.imgs[1]}.jpg`}
                alt=""
                loading="lazy"
                onError={(e) => e.currentTarget.remove()}
              />
            </div>
            <div className="coll-copy">
              <p className="cat-num script">{c.num}</p>
              <h2>{c.name}</h2>
              <p>{c.blurb}</p>
              <span className="coll-link">
                {PRODUCTS.filter((p) => p.cats.includes(c.key)).length} designs{" "}
                <Icon id="arrow" />
              </span>
            </div>
            <span className="cat-deva deva">{c.deva}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
