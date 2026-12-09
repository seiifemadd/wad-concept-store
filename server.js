// server.js — PART 1 · Server & data
//
// The entry point of the backend. It does three things:
//   1. Serves the website files in /public (HTML, CSS, JS, images).
//   2. Lets Express read JSON sent by the browser.
//   3. Connects each group of API URLs to the file that handles it (/routes).

const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());                                  // read JSON request bodies
app.use(express.static(path.join(__dirname, 'public')));  // serve the website

// API routes — each file handles one part of the API
app.use('/api/products', require('./routes/products'));  // Part 2
app.use('/api/orders', require('./routes/orders'));      // Part 3
app.use('/api/stats', require('./routes/stats'));        // Part 3
app.use('/api/team', require('./routes/team'));          // Part 5

// Locally: start the server with `npm start`.
// On Vercel: Vercel imports `app` and runs it for us, so we only export it.
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Store running at http://localhost:${PORT}`));
}

module.exports = app;
