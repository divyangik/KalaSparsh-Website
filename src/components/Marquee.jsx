import { MARQUEE_WORDS } from '../data/products.js';

function Track() {
  const chunk = MARQUEE_WORDS.map((w) => (
    <span key={w} className={w === 'कला स्पर्श' ? 'deva' : undefined}>{w}<svg><use href="#spark" /></svg></span>
  ));
  return <div className="m-track">{chunk}{chunk}{chunk}{chunk}</div>;
}
export default function Marquee() {
  return (
    <div className="ribbons" aria-hidden="true">
      <div className="marquee m1"><Track /></div>
      <div className="marquee m2"><Track /></div>
    </div>
  );
}
