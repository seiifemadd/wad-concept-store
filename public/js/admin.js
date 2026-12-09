// admin.js — PART 8 · Admin dashboard
// the store owner's dashboard: sales numbers, a chart and the latest orders.

async function loadAdmin() {
  const stats = await (await fetch('/api/stats')).json();
  const orders = await (await fetch('/api/orders')).json();

  // Headline numbers
  document.getElementById('revenue').textContent = 'EGP ' + (stats.revenue / 1e6).toFixed(2) + 'M';
  document.getElementById('orders').textContent = stats.orders.toLocaleString('en-US');
  document.getElementById('aov').textContent = formatPrice(stats.averageOrder);
  document.getElementById('units').textContent = stats.unitsSold.toLocaleString('en-US');

  // Bar chart: each bar's height is its day's revenue as a % of the best day
  const days = stats.revenueByDay.slice(-30);
  const best = Math.max(...days.map(([, amount]) => amount));
  document.getElementById('chart').innerHTML = days.map(([day, amount]) =>
    `<div style="height:${(amount / best) * 100}%" title="${day}: ${formatPrice(amount)}"></div>`).join('');

  // Top products
  document.getElementById('top').innerHTML = stats.topProducts.map(p =>
    `<li><span>${p.title}</span><span class="t-num">${formatPrice(p.total)}</span></li>`).join('');

  // Low stock
  document.getElementById('low').innerHTML = stats.lowStock.slice(0, 8).map(item =>
    `<li><span>${item.title}<br><span class="muted">${item.variant}</span></span>
      <span class="badge ${item.qty === 0 ? 'badge-clay' : ''}">${item.qty === 0 ? 'Sold out' : item.qty + ' left'}</span></li>`).join('');

  // Latest 12 orders. Customer names come from the checkout form, so they're escaped.
  document.getElementById('order-rows').innerHTML = orders.slice(0, 12).map(o => `
    <tr>
      <td>#${o.id} ${o.status === 'new' ? '<span class="badge badge-sage">New</span>' : ''}</td>
      <td class="muted">${new Date(o.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td>
      <td>${o.customer ? escapeHtml(o.customer.name) : '<span class="muted">Guest</span>'}</td>
      <td class="t-num">${o.items.reduce((sum, i) => sum + i.quantity, 0)}</td>
      <td class="num t-num">${formatPrice(o.total)}</td>
    </tr>`).join('');
}

loadAdmin();
