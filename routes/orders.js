// routes/orders.js — PART 3 · Orders & stats API
//
//   POST /api/orders   place an order
//   GET  /api/orders   every order, newest first (for the admin page)

const express = require('express');
const { products, orders, SHIPPING } = require('../data/store');

const router = express.Router();

// POST /api/orders
// Body: { customer: { name, email, phone, address, city }, items: [{ productId, color, size, quantity }] }
router.post('/', (req, res) => {
  const { customer, items } = req.body;

  // 1. Validate the customer details.
  const required = ['name', 'email', 'phone', 'address', 'city'];
  const missing = required.filter(field => !customer || !String(customer[field] || '').trim());
  if (missing.length) return res.status(400).json({ error: `Missing: ${missing.join(', ')}` });
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'Your bag is empty' });

  // 2. Check every item exists and is in stock. Prices come from our own data,
  //    never from the browser, so nobody can change a price before ordering.
  const lines = [];
  for (const item of items) {
    const product = products.find(p => p.id === item.productId);
    const quantity = Number(item.quantity);
    if (!product || !Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ error: 'Invalid item in bag' });
    }
    const key = `${item.color}|${item.size}`;
    const inStock = product.stock[key] ?? 0;
    if (quantity > inStock) {
      return res.status(400).json({ error: `Only ${inStock} left of ${product.title} (${item.color} / ${item.size})` });
    }
    lines.push({ product, key, color: item.color, size: item.size, quantity });
  }

  // 3. Take the items out of stock.
  lines.forEach(line => { line.product.stock[line.key] -= line.quantity; });

  // 4. Create and save the order.
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const order = {
    id: orders[orders.length - 1].id + 1,
    createdAt: new Date().toISOString(),
    customer: { name: customer.name, city: customer.city }, // keep only what the admin page shows
    status: 'new',
    items: lines.map(l => ({ productId: l.product.id, color: l.color, size: l.size, quantity: l.quantity, price: l.product.price })),
    subtotal,
    shipping: SHIPPING,
    total: subtotal + SHIPPING,
  };
  orders.push(order);

  res.status(201).json(order);
});

// GET /api/orders
router.get('/', (req, res) => {
  res.json([...orders].reverse());
});

module.exports = router;
