// home.js — PART 5 · Home & team pages
// fills the two product rows on the home page.

async function loadHome() {
  const response = await fetch('/api/products');
  const products = await response.json();

  const newIn = products.filter(p => p.collection === 'FW26').slice(0, 4);
  const essentials = products.filter(p => p.category === 'Ready to Wear' && p.collection !== 'FW26').slice(0, 4);

  document.getElementById('new-in').innerHTML = newIn.map(productCard).join('');
  document.getElementById('essentials').innerHTML = essentials.map(productCard).join('');
  animateIn();
}

loadHome();
