import { fmt, WA_NUMBER } from '../data/products.js';

export const STATUS = {
  placed: 'Order placed', confirmed: 'Confirmed', packed: 'Packed', shipped: 'Shipped',
  delivered: 'Delivered', cancelled: 'Cancelled',
};
export const STEPS = ['placed', 'confirmed', 'packed', 'shipped', 'delivered'];
export const PAY_STATUS = { pending: 'Payment pending', paid: 'Paid', partial_refund: 'Partly refunded', refunded: 'Refunded' };
export const PAY_METHOD = { cod: 'Cash on Delivery', upi: 'UPI' };
export const RETURN_STATUS = { requested: 'Return requested', approved: 'Return approved', rejected: 'Return rejected', received: 'Item received back', refunded: 'Refunded' };

export const dt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
export const dtt = (d) => d ? new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—';

// order text that the customer sends to the shop on WhatsApp
export function orderWaLink(o, items) {
  const msg = `Namaste Vaish! 🌸\nNew order on KalaSparsh — *#${o.order_no}*\n\n` +
    items.map((i) => `• ${i.name} × ${i.qty} — ${fmt(i.unit_price * i.qty)}`).join('\n') +
    `\n\nSubtotal: ${fmt(o.subtotal)}\nDelivery: ${o.shipping ? fmt(o.shipping) : 'FREE'}\n*Total: ${fmt(o.total)}*\nPayment: ${PAY_METHOD[o.payment_method]}` +
    `\n\n*Deliver to:*\n${o.ship_name}\n${o.ship_mobile}\n${o.ship_address}, ${o.ship_city}${o.ship_state ? ', ' + o.ship_state : ''} - ${o.ship_pincode}` +
    `\n\nPlease confirm my order. Thank you!`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// admin -> message the customer
export function customerWaLink(o, text) {
  const num = (o.ship_mobile || '').replace(/\D/g, '').slice(-10);
  return `https://wa.me/91${num}?text=${encodeURIComponent(text || `Hi ${o.ship_name}! 🌸 Update on your KalaSparsh order #${o.order_no}: ${STATUS[o.status]}.`)}`;
}
