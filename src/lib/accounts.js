// Money maths for the admin "Accounts" page.
// refunds are attributed to the order they belong to.
export function summarize(orders, returns) {
  const active = orders.filter((o) => o.status !== 'cancelled');
  const refundedByOrder = {};
  returns.filter((r) => r.status === 'refunded').forEach((r) => { refundedByOrder[r.order_id] = (refundedByOrder[r.order_id] || 0) + Number(r.refund_amount); });

  const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
  const gross = sum(active, (o) => Number(o.total));
  const shipping = sum(active, (o) => Number(o.shipping));
  const refunds = sum(active, (o) => refundedByOrder[o.id] || 0);
  const cogs = sum(active, (o) => sum(o.order_items, (i) => Number(i.unit_cost) * (i.qty - i.returned_qty)));
  const net = gross - refunds;
  const paid = active.filter((o) => ['paid', 'partial_refund', 'refunded'].includes(o.payment_status));
  const cashIn = sum(paid, (o) => Number(o.total));
  const cashOut = sum(paid, (o) => refundedByOrder[o.id] || 0);
  const pending = sum(active.filter((o) => o.payment_status === 'pending'), (o) => Number(o.total));
  const returnedUnits = sum(active, (o) => sum(o.order_items, (i) => i.returned_qty));
  return {
    orders: active.length, cancelled: orders.length - active.length,
    gross, shipping, refunds, net, cogs, profit: net - cogs,
    cashIn, cashOut, cashNet: cashIn - cashOut, pending, returnedUnits,
    refundedByOrder,
  };
}

export function byProduct(orders, returns) {
  const m = {};
  orders.filter((o) => o.status !== 'cancelled').forEach((o) => o.order_items.forEach((i) => {
    const k = i.product_id || i.name;
    const r = (m[k] ||= { name: i.name, sold: 0, returned: 0, revenue: 0, cost: 0 });
    r.sold += i.qty; r.returned += i.returned_qty;
    r.revenue += Number(i.unit_price) * (i.qty - i.returned_qty);
    r.cost += Number(i.unit_cost) * (i.qty - i.returned_qty);
  }));
  return Object.values(m).sort((a, b) => b.revenue - a.revenue);
}

export const toCSV = (rows) => rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
export function download(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
  a.download = name; a.click(); URL.revokeObjectURL(a.href);
}
