import Icon from './Icon.jsx';
import { INSTA_URL } from '../data/products.js';
const PICS = ['lotus-tealight-red', 'lippan-surya-orange', 'shubh-labh', 'rangoli-star', 'flower-tealight-green', 'lippan-diamond-green'];
export default function InstaStrip() {
  return (
    <section className="insta">
      <div className="insta-head">
        <div>
          <p className="eyebrow" data-reveal>Follow the making</p>
          <h2 className="h2" data-reveal>@kalasparsh<em>.byvaish</em></h2>
        </div>
        <a className="btn magnetic" href={INSTA_URL} target="_blank" rel="noopener noreferrer"><Icon id="ig" /> Follow on Instagram</a>
      </div>
      <div className="insta-grid">
        {PICS.map((n) => (
          <a key={n} href={INSTA_URL} target="_blank" rel="noopener noreferrer" aria-label="View on Instagram">
            <img src={`/images/${n}.jpg`} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />
            <svg><use href="#ig" /></svg>
          </a>
        ))}
      </div>
    </section>
  );
}
