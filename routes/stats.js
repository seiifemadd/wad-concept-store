// routes/stats.js — PART 3 · Orders & stats API
//
//   GET /api/stats   the numbers on the admin dashboard

const express = require('express');
const { products, orders } = require('../data/store');

const router = express.Router();

router.get('/', (req, res) => {
  // Totals
  const revenue = orders.reduce((sum, o) => sum + o.subtotal, 0);
  const unitsSold = orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0), 0);

  // Revenue per product → top 5
  const byProduct = {};
  orders.forEach(o => o.items.forEach(i => {
    byProduct[i.productId] = (byProduct[i.productId] || 0) + i.price * i.quantity;
  }));
  const topProducts = Object.entries(byProduct)
    .map(([id, total]) => ({ title: products.find(p => p.id === id)?.title || id, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 5);

  // Revenue per day → the bar chart
  const byDay = {};
  orders.forEach(o => {
    const day = o.createdAt.slice(0, 10);
    byDay[day] = (byDay[day] || 0) + o.subtotal;
  });

  // Sizes with 0–1 units left
  const lowStock = [];
  products.forEach(p => Object.entries(p.stock).forEach(([key, qty]) => {
    if (qty <= 1) lowStock.push({ title: p.title, variant: key.replace('|', ' / '), qty });
  }));

  res.json({
    revenue,
    orders: orders.length,
    averageOrder: Math.round(revenue / orders.length),
    unitsSold,
    topProducts,
    revenueByDay: Object.entries(byDay).sort(([a], [b]) => a.localeCompare(b)),
    lowStock,
  });
});

module.exports = router;
