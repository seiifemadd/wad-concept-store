// cart.js — PART 7 · Bag & checkout
// shows what's in the bag and lets you change quantities.
// The bag only stores ids, colours and sizes, so we load the products
// to get each item's name, photo and price.

const SHIPPING = 120;
let products = [];

async function loadCart() {
  products = await (await fetch('/api/products')).json();
  render();
}

function render() {
  const bag = getBag();
  const lines = document.getElementById('lines');
  const count = bag.reduce((sum, i) => sum + i.quantity, 0);
  document.getElementById('count').textContent = `${count} item${count === 1 ? '' : 's'}`;

  if (bag.length === 0) {
    lines.innerHTML = `
      <div class="empty">
        <p class="t-title">Your bag is empty.</p>
        <a href="/shop.html" class="btn" style="margin-top:20px">Start shopping</a>
      </div>`;
    document.getElementById('subtotal').textContent = '—';
    document.getElementById('total').textContent = '—';
    document.getElementById('checkout').style.display = 'none';
    return;
  }

  let subtotal = 0;
  lines.innerHTML = bag.map((item, index) => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return '';
    subtotal += product.price * item.quantity;
    return `
      <div class="bag-line">
        <a href="/product.html?id=${product.id}" class="thumb"><img src="${product.image}" alt=""></a>
        <div>
          <p class="t-title">${product.title}</p>
          <p class="muted" style="font-size:14px;margin-top:4px">${item.color} · ${item.size}</p>
          <div class="qty">
            <button data-index="${index}" data-change="-1" aria-label="Decrease">−</button>
            <span class="t-num">${item.quantity}</span>
            <button data-index="${index}" data-change="1" aria-label="Increase">+</button>
          </div>
          <button class="remove" data-index="${index}" data-remove>Remove</button>
        </div>
        <p class="t-num" style="font-weight:500">${formatPrice(product.price * item.quantity)}</p>
      </div>`;
  }).join('');

  document.getElementById('subtotal').textContent = formatPrice(subtotal);
  document.getElementById('total').textContent = formatPrice(subtotal + SHIPPING);
}

// + / − / Remove buttons
document.getElementById('lines').addEventListener('click', event => {
  const button = event.target.closest('button[data-index]');
  if (!button) return;
  const bag = getBag();
  const item = bag[button.dataset.index];

  if (button.dataset.remove !== undefined) item.quantity = 0;
  else item.quantity += Number(button.dataset.change);

  saveBag(bag.filter(i => i.quantity > 0));
  render();
});

loadCart();
