// shop.js — PART 6 · Shop & product pages
// the product listing, with category filters and sorting.
// The page can be opened pre-filtered: /shop.html?category=Sneakers or ?collection=FW26

const CATEGORIES = ['All', 'Sneakers', 'Boots', 'Ready to Wear', 'Bags', 'Accessories'];

const params = new URLSearchParams(location.search);
let category = params.get('category') || 'All';
const collection = params.get('collection');
let products = [];

async function loadShop() {
  const response = await fetch('/api/products');
  products = await response.json();
  if (collection) products = products.filter(p => p.collection === collection);
  render();
}

function render() {
  // 1. Filter by category
  let list = category === 'All' ? [...products] : products.filter(p => p.category === category);

  // 2. Sort
  const sort = document.getElementById('sort').value;
  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));

  // 3. Draw the heading, filter pills and grid
  document.getElementById('title').textContent =
    collection ? `${collection} Collection` : category === 'All' ? 'Shop all' : category;
  document.getElementById('count').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;

  document.getElementById('filters').innerHTML = CATEGORIES.map(c =>
    `<button class="pill ${c === category ? 'active' : ''}" data-category="${c}">${c}</button>`).join('');

  document.getElementById('products').innerHTML = list.length
    ? list.map(productCard).join('')
    : '<p class="empty muted">Nothing here yet.</p>';
  animateIn();
}

// Clicking a filter pill
document.getElementById('filters').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  category = button.dataset.category;
  render();
});

document.getElementById('sort').addEventListener('change', render);

loadShop();
