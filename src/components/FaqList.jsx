import { FAQS } from '../data/products.js';
export default function FaqList() {
  return <div>{FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;
}
