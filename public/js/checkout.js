// checkout.js — PART 7 · Bag & checkout
// shows the order summary and sends the order to the server.

const SHIPPING = 120;

async function loadSummary() {
  const bag = getBag();
  if (bag.length === 0) { location.href = '/cart.html'; return; }

  const products = await (await fetch('/api/products')).json();
  let subtotal = 0;
  document.getElementById('items').innerHTML = bag.map(item => {
    const product = products.find(p => p.id === item.productId);
    subtotal += product.price * item.quantity;
    return `<div class="summary-row" style="font-size:14px">
      <span>${item.quantity} × ${product.title}<br><span style="color:var(--ink3)">${item.color} · ${item.size}</span></span>
      <span class="t-num">${formatPrice(product.price * item.quantity)}</span>
    </div>`;
  }).join('');
  document.getElementById('subtotal').textContent = formatPrice(subtotal);
  document.getElementById('total').textContent = formatPrice(subtotal + SHIPPING);
}

document.getElementById('checkout-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.target;
  const error = document.getElementById('error');
  const button = document.getElementById('place');

  // 1. Check the form in the browser first (the server checks again).
  if (!form.checkValidity()) {
    error.textContent = 'Please fill in every field with valid details.';
    form.reportValidity();
    return;
  }

  // 2. Send the order: customer details + what's in the bag.
  const customer = Object.fromEntries(new FormData(form));
  button.disabled = true;
  button.textContent = 'Placing order…';
  error.textContent = '';

  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ customer, items: getBag() }),
  });
  const result = await response.json();

  // 3. Show the error, or empty the bag and show the confirmation.
  if (!response.ok) {
    error.textContent = result.error;
    button.disabled = false;
    button.textContent = 'Place order';
    return;
  }

  saveBag([]);
  document.getElementById('checkout-page').innerHTML = `
    <div class="done">
      <p class="eyebrow">Order #${result.id} confirmed</p>
      <h1 class="t-h1">Thank you, ${escapeHtml(customer.name.split(' ')[0])}.</h1>
      <p class="t-body">We've received your order. You'll pay ${formatPrice(result.total)} in cash when it arrives in ${escapeHtml(customer.city)}.</p>
      <a href="/shop.html" class="btn" style="margin-top:12px">Continue shopping</a>
    </div>`;
});

loadSummary();
