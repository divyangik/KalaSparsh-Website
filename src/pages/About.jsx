import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Features from '../components/Features.jsx';
import CustomCta from '../components/CustomCta.jsx';
import useReveal from '../hooks/useReveal.js';

export default function About() {
  const ref = useRef(); useReveal(ref, []);
  return (
    <div ref={ref} className="page-top">
      <section className="story" id="story">
        <div className="story-imgs">
          <div className="si si1 reveal-img"><img src="/images/shubh-labh.jpg" alt="Shubh Labh hangings" loading="lazy" onError={(e) => e.currentTarget.remove()} /></div>
          <div className="si si2 reveal-img"><img src="/images/hanging-lotus.jpg" alt="Hanging lotus" loading="lazy" onError={(e) => e.currentTarget.remove()} /></div>
          <div className="si si3 reveal-img"><img src="/images/rangoli-lotus.jpg" alt="Lotus rangoli" loading="lazy" onError={(e) => e.currentTarget.remove()} /></div>
        </div>
        <div className="story-copy">
          <p className="eyebrow" data-reveal>The hands behind it</p>
          <h1 className="h2" data-reveal>Kala <em>(art)</em><br />+ Sparsh <em>(touch)</em></h1>
          <p data-reveal>KalaSparsh is a small handmade studio run by Vaish. It grew out of a love for traditional Indian crafts — Lippan from Kutch, festive rangolis, the lotus in every corner of a puja room — remade in fresh colours for today's homes.</p>
          <p data-reveal>Everything is made in small batches, by hand, with lots of patience. No two pieces are ever exactly alike. That's the point.</p>
          <div className="stats">
            <div className="stat"><b data-count="4">0</b><span>collections</span></div>
            <div className="stat"><b data-count="15" data-suffix="+">0</b><span>handmade designs</span></div>
            <div className="stat"><b data-count="100" data-suffix="%">0</b><span>made by hand</span></div>
            <div className="stat"><b data-count="1">0</b><span>pair of hands</span></div>
          </div>
          <Link to="/shop" className="btn btn-pink magnetic" style={{ marginTop: '2rem' }}>Shop the collection</Link>
        </div>
      </section>
      <Features />
      <CustomCta />
    </div>
  );
}
