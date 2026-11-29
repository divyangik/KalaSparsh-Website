const PATH = 'M110 640C30 580 170 520 100 460C40 405 30 350 105 300C170 252 170 190 100 140C55 105 80 50 120 10';
const LEAVES = [[85.0, 604.0, -43.7, 0.8, 0], [101.2, 550.0, -116.6, 0.98, 1], [120.2, 496.0, -38.1, 1.15, 0], [70.3, 427.0, -180.2, 0.89, 1], [51.9, 378.1, -36.3, 1.06, 0], [69.9, 330.6, -105.7, 0.8, 1], [136.2, 269.7, 1.4, 0.98, 0], [153.1, 220.8, -146.3, 1.15, 1], [133.6, 171.2, -73.1, 0.89, 0], [81.0, 116.9, -169.8, 1.06, 1], [78.1, 76.9, -21.3, 0.8, 0], [98.2, 35.5, -109.5, 0.98, 1]]; // [x, y, rotation, scale, alt]
const BLOOMS = [[109.0, 469.0], [52.2, 370.1], [118.9, 155.3], [120.0, 10.0]];

const Vine = ({ side }) => (
  <div className={`hero-vine ${side}`} aria-hidden="true">
    <svg viewBox="0 0 200 640" preserveAspectRatio="xMidYMax meet">
      <path className="vine-path" d={PATH} />
      {LEAVES.map(([x, y, r, s, alt], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <g className="sway" style={{ animationDelay: `${(i % 5) * -0.7}s` }}>
            <path className={`leaf-shape${alt ? ' alt' : ''}`} d="M0 0C8 -13 26 -15 36 0C26 15 8 13 0 0Z" />
          </g>
        </g>
      ))}
      {BLOOMS.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="bloom">
            {[0, 72, 144, 216, 288].map((a) => <circle key={a} className="bud" cx={7 * Math.cos((a * Math.PI) / 180)} cy={7 * Math.sin((a * Math.PI) / 180)} r="5" />)}
            <circle className="bud-c" r="3.4" />
          </g>
        </g>
      ))}
    </svg>
  </div>
);

export default function HeroVine() {
  return (<><Vine side="l" /><Vine side="r" /></>);
}