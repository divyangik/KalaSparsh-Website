import { Link } from 'react-router-dom';
import { INSTA_URL } from '../data/products.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="foot-top">
        <div>
          <h3>KalaSparsh</h3>
          <p className="foot-tag">Handmade creations for a more beautiful home ♡</p>
        </div>
        <div>
          <h3>Shop</h3>
          <Link to="/shop/lippan">Lippan Art</Link>
          <Link to="/shop/pipe">Pipe Cleaner Crafts</Link>
          <Link to="/shop/diwali">Diwali Special</Link>
          <Link to="/shop/fur">Fur Woolen</Link>
          <Link to="/shop/accessories">Accessories</Link>
        </div>
        <div>
          <h3>Say hello</h3>
          <a href="https://wa.me/919834447639" target="_blank" rel="noopener noreferrer">WhatsApp · 98344 47639</a>
          <a href={INSTA_URL} target="_blank" rel="noopener noreferrer">Instagram · @kalasparsh.byvaish</a>
          <Link to="/custom">Custom orders</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <div className="foot-big" aria-hidden="true">कला स्पर्श</div>
      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} KalaSparsh · Handmade by Vaish</span>
        <span>Art • Decor • Gifts</span>
      </div>
    </footer>
  );
}
