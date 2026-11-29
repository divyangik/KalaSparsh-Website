export default function PageHead({ eyebrow, title, sub }) {
  return (
    <header className="page-head">
      <p className="eyebrow" data-reveal>{eyebrow}</p>
      <h1 className="h2" data-reveal>{title}</h1>
      {sub && <p className="page-sub" data-reveal>{sub}</p>}
    </header>
  );
}
