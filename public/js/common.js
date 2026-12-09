// common.js — PART 4 · Design system & layout
// shared by every page. Loaded before the page's own script.
//
// Contains: the header and footer, the shopping bag (stored in localStorage),
// price formatting, the product card used in every grid, and the scroll animation.

const BRAND = 'BALENCIAGA';
const GITHUB_REPO = 'https://github.com/seiifemadd/wad-concept-store';

// ── Formatting ─────────────────────────────────────────────────────
const formatPrice = amount => 'EGP ' + amount.toLocaleString('en-US');

// Turns text into safe HTML, so a customer typing "<script>" in a form can't run code.
const escapeHtml = text => String(text).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ── The bag ────────────────────────────────────────────────────────
// The bag is an array saved in the browser's localStorage, so it survives a refresh:
//   [{ productId: 'triple-s-sneakers', color: 'Black', size: '42', quantity: 1 }, ...]
const getBag = () => JSON.parse(localStorage.getItem('bag') || '[]');

function saveBag(bag) {
  localStorage.setItem('bag', JSON.stringify(bag));
  updateBagCount();
}

function addToBag(productId, color, size, quantity = 1) {
  const bag = getBag();
  const existing = bag.find(i => i.productId === productId && i.color === color && i.size === size);
  if (existing) existing.quantity += quantity;
  else bag.push({ productId, color, size, quantity });
  saveBag(bag);
}

function updateBagCount() {
  const count = getBag().reduce((sum, i) => sum + i.quantity, 0);
  const el = document.querySelector('.bag-count');
  if (el) el.textContent = count;
}

// ── Product card (used on the home page and the shop page) ─────────
function totalStock(product) {
  return Object.values(product.stock).reduce((sum, n) => sum + n, 0);
}

function productCard(product) {
  const soldOut = totalStock(product) === 0;
  return `
    <a class="product-card reveal" href="/product.html?id=${product.id}">
      <div class="photo">
        ${soldOut ? '<span class="badge badge-clay">Sold out</span>'
          : product.collection === 'FW26' ? '<span class="badge">New</span>' : ''}
        <img src="${product.image}" alt="${product.title}" loading="lazy">
      </div>
      <div class="meta">
        <div>
          <p class="name">${product.title}</p>
          <p class="sub">${product.colors.length} colour${product.colors.length > 1 ? 's' : ''}</p>
        </div>
        <p class="price t-num">${formatPrice(product.price)}</p>
      </div>
    </a>`;
}

// ── Header & footer ────────────────────────────────────────────────
function renderLayout() {
  const page = location.pathname;
  const link = (href, label) =>
    `<a href="${href}" class="${page + decodeURIComponent(location.search) === href ? 'current' : ''}">${label}</a>`;

  document.body.insertAdjacentHTML('afterbegin', `
    <header class="site-header">
      <a href="/" class="wordmark">${BRAND}</a>
      <span class="badge student">Student project</span>
      <nav class="site-nav">
        ${link('/shop.html', 'Shop all')}
        ${link('/shop.html?category=Sneakers', 'Sneakers')}
        ${link('/shop.html?category=Ready to Wear', 'Ready to Wear')}
        ${link('/shop.html?category=Bags', 'Bags')}
        ${link('/shop.html?category=Accessories', 'Accessories')}
        ${link('/team.html', 'Team')}
      </nav>
      <a href="/cart.html" class="bag-link">Bag <span class="bag-count">0</span></a>
    </header>`);

  document.body.insertAdjacentHTML('beforeend', `
    <footer class="site-footer">
      <div>
        <p class="wordmark">${BRAND}</p>
        <p class="t-body" style="margin-top:12px;max-width:360px">Concept storefront. Built heavy, worn light.</p>
      </div>
      <div>
        <p class="eyebrow">Shop</p>
        <ul>
          <li><a href="/shop.html?category=Sneakers">Sneakers</a></li>
          <li><a href="/shop.html?category=Boots">Boots</a></li>
          <li><a href="/shop.html?category=Ready to Wear">Ready to Wear</a></li>
          <li><a href="/shop.html?category=Bags">Bags</a></li>
        </ul>
      </div>
      <div>
        <p class="eyebrow">Project</p>
        <ul>
          <li><a href="/team.html">The team</a></li>
          <li><a href="/admin.html">Store admin</a></li>
          <li><a href="${GITHUB_REPO}" target="_blank" rel="noopener">Source code on GitHub</a></li>
        </ul>
      </div>
      <p class="disclaimer">
        Student project for the Web Application Development course. A concept store using
        demo data. It is not affiliated with Balenciaga, and no real orders or payments are processed.
      </p>
    </footer>`);

  updateBagCount();
}

// ── Scroll animation ───────────────────────────────────────────────
// Any element with class "reveal" fades up the first time it scrolls into view.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function animateIn() {
  document.querySelectorAll('.reveal:not(.in)').forEach(el => observer.observe(el));
}

renderLayout();
animateIn();
