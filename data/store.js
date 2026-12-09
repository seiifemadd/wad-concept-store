// data/store.js — PART 1 · Server & data
//
// Loads the JSON files into memory once, when the server starts.
// Every route reads and changes these arrays directly.
//
// Nothing is written back to disk, so the store resets to the original data each time
// the server restarts. That keeps the public demo clean. A real store would use a
// database (MongoDB, PostgreSQL…) in place of these files.

const products = require('./products.json');
const orders = require('./orders.json');
const team = require('./team.json');

const SHIPPING = 120; // flat shipping fee in EGP

module.exports = { products, orders, team, SHIPPING };
