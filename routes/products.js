// routes/products.js — PART 2 · Products API
//
//   GET /api/products        every product (optional ?category= and ?collection= filters)
//   GET /api/products/:id    one product

const express = require('express');
const { products } = require('../data/store');

const router = express.Router();

// GET /api/products?category=Sneakers&collection=FW26
router.get('/', (req, res) => {
  const { category, collection } = req.query;
  let list = products;
  if (category) list = list.filter(p => p.category === category);
  if (collection) list = list.filter(p => p.collection === collection);
  res.json(list);
});

// GET /api/products/triple-s-sneakers
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

module.exports = router;
