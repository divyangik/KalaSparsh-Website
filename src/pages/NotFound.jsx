import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <section className="nf page-top">
      <svg viewBox="-100 -100 200 120"><use href="#lotus" /></svg>
      <h1 className="h2">Oops, <em>lost?</em></h1>
      <p>We couldn't find that page.</p>
      <Link to="/shop" className="btn btn-pink">Go to the shop</Link>
    </section>
  );
}
