import Icon from './Icon.jsx';
export default function CustomCta() {
  return (
    <div className="custom-wrap" id="custom">
      <section className="custom">
        <svg className="bg-lotus" viewBox="-100 -100 200 120" aria-hidden="true"><use href="#lotus" /></svg>
        <svg className="badge-rot" viewBox="0 0 200 200" aria-hidden="true">
          <defs><path id="circ" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
          <text><textPath href="#circ" textLength="460" lengthAdjust="spacing">MADE JUST FOR YOU ✦ MADE JUST FOR YOU ✦</textPath></text>
          <svg x="62" y="72" width="76" height="46" viewBox="-100 -100 200 120"><use href="#lotus" style={{ color: '#F7B6D2' }} /></svg>
        </svg>
        <div className="maker" data-reveal>
          <span className="maker-logo">
            <img src="/images/logo.png" alt="KalaSparsh logo" width="88" height="88" />
          </span>
          <span className="maker-text">
            <small>Made by hand by</small>
            <b>Vaishnavi</b>
            <i>KalaSparsh · Art • Decor • Gifts</i>
          </span>
        </div>
        <p className="eyebrow" style={{ color: 'var(--marigold)' }} data-reveal>Custom orders</p>
        <h2 className="h2" data-reveal>Got a colour, a name<br />or an <em>idea?</em></h2>
        <p data-reveal>Wedding palettes, return-gift bundles, your family name on a Lippan plate, a rangoli to match your living room — tell us what you have in mind and it'll be made by hand, just for you.</p>
        <a className="btn btn-cream magnetic" href="https://wa.me/919834447639?text=Hi%20Vaishnavi!%20I'd%20love%20a%20custom%20piece%20from%20KalaSparsh%20%F0%9F%8C%B8" target="_blank" rel="noopener noreferrer"><Icon id="wa" /> Start a custom order</a>
        <p className="custom-sign script" data-reveal>— Vaishnavi ♡</p>
      </section>
    </div>
  );
}