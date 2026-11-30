import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Link, useOutletContext } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icon from "../components/Icon.jsx";
import Marquee from "../components/Marquee.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Features from "../components/Features.jsx";
import CustomCta from "../components/CustomCta.jsx";
import InstaStrip from "../components/InstaStrip.jsx";
import HeroSlider from "../components/HeroSlider.jsx";
import Statement from "../components/Statement.jsx";
import { CATEGORIES } from "../data/products.js";
import { useProducts } from "../context/ProductsContext.jsx";
import useReveal from "../hooks/useReveal.js";

gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rnd = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export default function Home() {
  const { ready } = useOutletContext();
  const { products: PRODUCTS, accTypes: ACC_TYPES } = useProducts();
  const root = useRef();
  useReveal(root, []);

  const embers = useMemo(
    () =>
      rnd(22, () => {
        const s = 3 + Math.random() * 6;
        return {
          left: Math.random() * 100 + "%",
          width: s,
          height: s,
          animationDuration: 6 + Math.random() * 8 + "s",
          animationDelay: -Math.random() * 12 + "s",
        };
      }),
    [],
  );
  const mirrors = useMemo(
    () =>
      rnd(10, () => {
        const w = 10 + Math.random() * 14;
        return {
          left: Math.random() * 95 + "%",
          top: Math.random() * 90 + "%",
          width: w,
          height: w,
        };
      }),
    [],
  );

  useEffect(() => {
    document.title = "KalaSparsh — Handmade by Vaish | Art • Decor • Gifts";
  }, []);

  // collections animations (hero and statement animate themselves)
  useLayoutEffect(() => {
    if (reduce) return;
    let mm;
    const ctx = gsap.context(() => {
      mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const track = root.current.querySelector(".cat-track");
        const dist = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: "#collections",
            pin: true,
            scrub: 1,
            end: () => "+=" + dist(),
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray(".cat").forEach((cat, i) => {
          if (i === 0) return;
          gsap.from(cat.querySelector(".cat-imgs"), {
            y: 120,
            rotation: 8,
            ease: "none",
            scrollTrigger: {
              trigger: cat,
              containerAnimation: tween,
              start: "left 90%",
              end: "left 20%",
              scrub: true,
            },
          });
          gsap.from(cat.querySelector("h2"), {
            xPercent: 30,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: cat,
              containerAnimation: tween,
              start: "left 80%",
              end: "left 30%",
              scrub: true,
            },
          });
          gsap.from(cat.querySelector(".cat-deva"), {
            xPercent: 40,
            ease: "none",
            scrollTrigger: {
              trigger: cat,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          });
        });
      });
      mm.add("(max-width: 899px)", () => {
        gsap.utils.toArray(".cat").forEach((cat) =>
          gsap.from(cat.querySelectorAll(".ci"), {
            y: 80,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: { trigger: cat, start: "top 70%" },
          }),
        );
      });
    }, root);
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(t);
      mm && mm.revert();
      ctx.revert();
    };
  }, []);

  // accessories tiles: staggered pop-in
  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.from(".acc-tile", {
        y: 80,
        opacity: 0,
        scale: 0.92,
        duration: 0.9,
        stagger: 0.14,
        ease: "back.out(1.6)",
        scrollTrigger: { trigger: ".acc-grid", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <HeroSlider ready={ready} />

      <Marquee />

      <Statement />

      <div className="sec-head" id="collections-head">
        <p className="eyebrow" data-reveal>
          The collections
        </p>
        <h2 className="h2" data-reveal>
          Four ways to
          <br />
          <em>bring the festival</em> home.
        </h2>
      </div>

      <section className="cats" id="collections">
        <div className="cat-track">
          {CATEGORIES.map((c) => (
            <article className={`cat ${c.cls}`} key={c.key}>
              {c.key === "diwali" &&
                embers.map((s, i) => <i className="ember" style={s} key={i} />)}
              {c.key === "lippan" &&
                mirrors.map((s, i) => (
                  <i className="mirror" style={s} key={i} />
                ))}
              <div className="cat-copy">
                <p className="cat-num script">{c.num}</p>
                <h2
                  dangerouslySetInnerHTML={{
                    __html: c.name.split(" ").join("<br>"),
                  }}
                />
                <p>{c.blurb}</p>
                <Link
                  to={`/shop/${c.key}`}
                  className={`btn ${c.key === "fur" ? "" : "btn-cream"}`}
                >
                  Shop {c.name} <Icon id="arrow" />
                </Link>
              </div>
              <div className="cat-imgs">
                <div className="ci ci1">
                  <img
                    src={`/images/${c.imgs[0]}.jpg`}
                    alt=""
                    loading="lazy"
                    onError={(e) => e.currentTarget.remove()}
                  />
                </div>
                <div className="ci ci2">
                  <img
                    src={`/images/${c.imgs[1]}.jpg`}
                    alt=""
                    loading="lazy"
                    onError={(e) => e.currentTarget.remove()}
                  />
                </div>
              </div>
              <span className="cat-deva deva">{c.deva}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="acc" id="accessories">
        <div className="sec-head">
          <p className="eyebrow" data-reveal>
            Wear the handmade
          </p>
          <h2 className="h2" data-reveal>
            Our <em>accessories.</em>
          </h2>
        </div>
        <div className="acc-grid">
          {Object.entries(ACC_TYPES).map(([k, label], i) => {
            const items = PRODUCTS.filter((p) => p.sub === k);
            const first = items[0];
            return (
              <Link
                key={k}
                to={`/shop/accessories?type=${k}`}
                className={`acc-tile acc-t${i}`}
                aria-label={`${label} - view designs`}
              >
                <div className="acc-card">
                  <div className="acc-media" style={{ "--tint": first?.tint }}>
                    <svg
                      className="acc-fb"
                      viewBox="-100 -100 200 120"
                      aria-hidden="true"
                    >
                      <use href="#lotus" />
                    </svg>
                    {first && (
                      <img
                        src={first.img}
                        alt={label}
                        loading="lazy"
                        onError={(e) => e.currentTarget.remove()}
                      />
                    )}
                    <span className="acc-num script">0{i + 1}</span>
                  </div>
                  <div className="acc-info">
                    <h3>{label}</h3>
                    <span className="acc-go">
                      {items.length} design{items.length === 1 ? "" : "s"}{" "}
                      <Icon id="arrow" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="shop" id="shop">
        <div className="shop-head">
          <div>
            <p className="eyebrow" data-reveal>
              Fresh from the studio
            </p>
            <h2 className="h2" data-reveal>
              Pick your <em>pretty.</em>
            </h2>
          </div>
          <Link to="/shop" className="btn btn-ghost magnetic">
            View all {PRODUCTS.length} designs <Icon id="arrow" />
          </Link>
        </div>
        <div className="grid">
          {PRODUCTS.slice(0, 8).map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} />
          ))}
        </div>
      </section>

      <Features />
      <CustomCta />
      <InstaStrip />
    </div>
  );
}
