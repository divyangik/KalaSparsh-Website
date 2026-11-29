const FEATS = [
  ['M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z', '100% Handmade', 'No machines, no moulds, no shortcuts. Every petal is bent, every mirror placed and every knot tied by hand.'],
  ['M4 20l4-1 10.5-10.5-3-3L5 16l-1 4zM13.5 7.5l3 3', 'Customisation Available', 'Wedding colours? Your name in Devanagari? A rangoli to match the sofa? Custom is our favourite kind of order.'],
  ['M4 11h16v9H4zM3 8h18v3H3zM12 8v12M12 8C10 4 6 5 7.5 8M12 8c2-4 6-3 4.5 0', 'Perfect for Gifting', 'Diwali hampers, housewarmings, return gifts or a simple "thinking of you" — pieces that feel personal because they are.'],
  ['M3 13c2 4 5 5.5 9 5.5s7-1.5 9-5.5H3zM12 3.5c2.2 2.6 2.2 5.2 0 7-2.2-1.8-2.2-4.4 0-7z', 'Home Decor Essentials', 'Made to light up your mandir, entrance and dining table every festival — and look lovely all year round.'],
];
export default function Features() {
  return (
    <section className="features">
      <p className="eyebrow" data-reveal>Why handmade</p>
      <h2 className="h2" data-reveal>Made slowly.<br /><em>Loved</em> for long.</h2>
      <div className="feat-grid">
        {FEATS.map(([d, t, p]) => (
          <div className="feat" data-reveal key={t}>
            <div className="ic"><svg viewBox="0 0 24 24"><path d={d} /></svg></div>
            <h3>{t}</h3><p>{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
