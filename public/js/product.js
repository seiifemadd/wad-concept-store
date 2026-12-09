// product.js — PART 6 · Shop & product pages
// one product: choose a colour and size, then add it to the bag.
// The product id comes from the URL: /product.html?id=triple-s-sneakers

const productId = new URLSearchParams(location.search).get('id');
let product;
let selectedColor;
let selectedSize = null;

async function loadProduct() {
  const response = await fetch(`/api/products/${productId}`);
  if (!response.ok) {
    document.getElementById('product').innerHTML =
      '<p class="empty muted">Product not found. <a href="/shop.html"><u>Back to shop</u></a></p>';
    return;
  }
  product = await response.json();
  selectedColor = product.colors[0];
  if (product.sizes.length === 1) selectedSize = product.sizes[0];   // e.g. "One Size"
  document.title = `${product.title} — ${BRAND}`;
  render();
  loadRelated();
}

const stockOf = (color, size) => product.stock[`${color}|${size}`] ?? 0;

function render() {
  const stock = selectedSize ? stockOf(selectedColor, selectedSize) : null;

  let note = 'Select a size';
  if (stock === 0) note = 'Sold out in this size';
  else if (stock !== null && stock <= 3) note = `Only ${stock} left`;
  else if (stock !== null) note = 'In stock — ships in 2–4 days';

  document.getElementById('product').innerHTML = `
    <div class="product-photo reveal in">
      <img src="${product.image}" alt="${product.title}">
    </div>

    <div class="product-info">
      <div>
        <p class="eyebrow">${product.collection} · ${product.category}</p>
        <h1 class="t-h2" style="margin-top:14px">${product.title}</h1>
        <p class="price t-num" style="margin-top:14px">${formatPrice(product.price)}</p>
      </div>

      <p class="t-body">${product.description}</p>

      <div>
        <div class="option-label"><span class="eyebrow">Colour</span><span class="muted">${selectedColor}</span></div>
        <div class="pills">
          ${product.colors.map(c =>
            `<button class="pill ${c === selectedColor ? 'active' : ''}" data-color="${c}">${c}</button>`).join('')}
        </div>
      </div>

      <div>
        <div class="option-label"><span class="eyebrow">Size</span></div>
        <div class="pills">
          ${product.sizes.map(s =>
            `<button class="pill ${s === selectedSize ? 'active' : ''}" data-size="${s}"
              ${stockOf(selectedColor, s) === 0 ? 'disabled' : ''}>${s}</button>`).join('')}
        </div>
      </div>

      <div>
        <button class="btn btn-block" id="add" ${!stock ? 'disabled' : ''}>Add to bag</button>
        <p class="stock-note ${stock !== null && stock <= 3 ? 'low' : ''}" style="margin-top:12px">${note}</p>
      </div>

      <div class="details">
        <div><span>Delivery</span><b>2–4 days · EGP 120</b></div>
        <div><span>Payment</span><b>Cash on delivery</b></div>
        <div><span>Returns</span><b>Within 14 days</b></div>
      </div>
    </div>`;
}

// One click handler for the whole product area (colour, size, add to bag)
document.getElementById('product').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;

  if (button.dataset.color) {
    selectedColor = button.dataset.color;
    // keep the size only if it's still in stock in the new colour
    if (selectedSize && stockOf(selectedColor, selectedSize) === 0) selectedSize = null;
    render();
  } else if (button.dataset.size) {
    selectedSize = button.dataset.size;
    render();
  } else if (button.id === 'add') {
    addToBag(product.id, selectedColor, selectedSize);
    button.textContent = 'Added ✓';
    setTimeout(() => { button.textContent = 'Add to bag'; }, 1400);
  }
});

async function loadRelated() {
  const response = await fetch(`/api/products?category=${encodeURIComponent(product.category)}`);
  let related = (await response.json()).filter(p => p.id !== product.id);
  if (related.length < 4) {
    const all = await (await fetch('/api/products')).json();
    related = related.concat(all.filter(p => p.id !== product.id && !related.some(r => r.id === p.id)));
  }
  document.getElementById('related').innerHTML = related.slice(0, 4).map(productCard).join('');
  animateIn();
}

loadProduct();
