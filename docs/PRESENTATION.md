# Presentation guide

Each team member owns one part of the code. For your part, this guide gives you a one-line
summary, the order to walk through the code in, and questions you're likely to be asked.

Every file starts with a comment like `// PART 3 · Orders & stats API`, so you can find your files fast.

**The big picture (everyone should know this):**
The browser loads HTML pages. Each page's JavaScript calls our server with `fetch('/api/...')`.
The server (Node.js + Express) answers with JSON, and the page builds its content from that JSON.

```
Browser ── fetch('/api/products') ──▶ Express route ──▶ data in memory ──▶ JSON back to the browser
```

---

## Part 1 · Server & data
**Presented by:** Seif Emad Taha (202205363)
**Files:** `server.js`, `data/store.js`

**In one line:** starts the web server, serves the website files, and connects each API URL to its route file.

**Walk through:**
1. `express()` creates the app.
2. `express.json()` lets the server read JSON the browser sends (used when placing an order).
3. `express.static('public')` serves every file in `public/`, so `/shop.html` returns `public/shop.html`.
4. `app.use('/api/products', ...)` sends every URL starting with `/api/products` to `routes/products.js`.
5. `data/store.js` loads the JSON files once with `require()` and shares them with every route.

**Likely questions:**
- *Why no database?* The project is small, and JSON files are easy to read and show. A real store would use MongoDB or PostgreSQL. Only `store.js` would change.
- *What happens to new orders?* They live in memory and are cleared on restart. That keeps the public demo clean.
- *How does it run online?* Vercel imports the exported `app` and runs it as a serverless function.

## Part 2 · Products API
**Presented by:** Mohamed Mahmoud Salem Salem Helil (23012077)
**Files:** `routes/products.js`, `data/products.json`

**In one line:** returns the catalogue as JSON, either all products, filtered ones, or a single product.

**Walk through:**
1. Open `products.json` and show one product: `id`, `title`, `price`, `colors`, `sizes`, and `stock`.
2. `stock` is keyed by `"Colour|Size"`, for example `"Black|42": 20`.
3. `GET /` filters with `?category=` and `?collection=` using `Array.filter`.
4. `GET /:id` finds one product, or answers **404** if it doesn't exist.

**Likely questions:**
- *What's `req.query` vs `req.params`?* Query is the part after `?` (`?category=Bags`). Params are named parts of the path (`/:id`).
- *Demo it:* open `/api/products?category=Bags` in the browser.

## Part 3 · Orders & stats API
**Presented by:** Moaz Ibrahim Sayed Ahmed (23014878)
**Files:** `routes/orders.js`, `routes/stats.js`

**In one line:** checks and saves orders, and calculates the numbers on the admin dashboard.

**Walk through `POST /api/orders`:**
1. Validate the customer fields. If any are missing, answer **400** with a message.
2. For each item, check that the product exists and that there's enough stock.
3. **Prices come from the server, not the browser**, so nobody can edit a price before ordering.
4. Take the items out of stock, build the order, add it to the list, and answer **201 Created**.

**Walk through `GET /api/stats`:** revenue and units with `reduce`, the top 5 products by grouping and sorting, revenue per day for the chart, and sizes with 0–1 left.

**Likely questions:**
- *What do 400, 404 and 201 mean?* Bad request, not found, created.
- *What if two people buy the last item?* The stock check runs on the server for each order, so the second order is rejected.

## Part 4 · Design system & layout
**Presented by:** Mohamed Salah El-Nahas (23013308)
**Files:** `public/css/base.css`, `public/js/common.js`

**In one line:** the shared look (colours, fonts, buttons) and the shared code on every page (header, footer, bag, product card).

**Walk through:**
1. The `:root` variables at the top of `base.css` hold every colour, radius and font. Change one and the whole site follows.
2. Typography: the bigger the text, the tighter the letter-spacing. Inter for headlines, Geist for UI.
3. `common.js` → `renderLayout()` adds the same header and footer to every page.
4. The bag is an array saved in `localStorage`, managed by `getBag`, `saveBag` and `addToBag`.
5. `productCard()` returns the HTML for one product tile, used on the home, shop and product pages.
6. `escapeHtml()` stops a customer's typed text from running as code (XSS protection).
7. The `IntersectionObserver` fades elements in as you scroll.

**Likely questions:**
- *Why localStorage for the bag?* It survives a refresh and doesn't need an account or the server.
- *Is it responsive?* Yes. `@media` rules change the grid columns on smaller screens.

## Part 5 · Home & team pages
**Presented by:** Ahmed Nasser Ahmed Abdel Wahab (23012784)
**Files:** `public/index.html`, `public/team.html`, `public/js/home.js`, `public/js/team.js`, `public/css/home.css`, `routes/team.js`

**In one line:** the landing page, with the hero, categories and product rows, plus the team page.

**Walk through:**
1. `index.html` is mostly fixed HTML: the hero, the category tiles and the service cards.
2. `home.js` fetches all products, filters for FW26 and essentials, and fills the two rows with `productCard()`.
3. `team.js` fetches `/api/team` and builds one card per member, with links to their files on GitHub.
4. `home.css` uses CSS Grid. The category section is a "bento" layout where the first tile spans two rows.

## Part 6 · Shop & product pages
**Presented by:** Ali Mahmoud Eissa Ahmed (23019185)
**Files:** `public/shop.html`, `public/product.html`, `public/js/shop.js`, `public/js/product.js`, `public/css/shop.css`

**In one line:** lists products with filters and sorting, and lets you choose a colour and size.

**Walk through `shop.js`:**
1. Read `?category=` from the URL with `URLSearchParams`.
2. `render()` filters, sorts, then redraws the title, filter pills and grid.
3. One click listener on the filter bar handles every pill (event delegation).

**Walk through `product.js`:**
1. Read `?id=` from the URL and fetch `/api/products/:id`.
2. Remember the selected colour and size in variables. Each click updates them and calls `render()` again.
3. Sizes with 0 stock are disabled. Showing "Only 2 left" comes from the same stock lookup.
4. "Add to bag" calls `addToBag()` from `common.js`.

## Part 7 · Bag & checkout
**Presented by:** Mostafa Amer Abdel Samie (23012732)
**Files:** `public/cart.html`, `public/checkout.html`, `public/js/cart.js`, `public/js/checkout.js`, `public/css/cart.css`

**In one line:** shows the bag, changes quantities, and sends the order to the server.

**Walk through:**
1. The bag stores only ids, colours and sizes. `cart.js` fetches the products to show names, photos and prices.
2. The + / − / Remove buttons change the quantity, save the bag, and redraw.
3. `checkout.js` checks the form in the browser (`checkValidity`), then sends it with `fetch` and `method: 'POST'`.
4. If the server answers with an error, it's shown under the button. On success, the bag is emptied and the confirmation is shown.

**Likely questions:**
- *Why validate twice?* Browser checks are for a fast, friendly message. Anyone can skip them, so the server always checks again.

## Part 8 · Admin dashboard
**Presented by:** Moaz Fathallah Taha El-Nouny (23013846)
**Files:** `public/admin.html`, `public/js/admin.js`, `public/css/admin.css`

**In one line:** the store owner's view, with revenue, orders, a revenue chart, top products, low stock and the latest orders.

**Walk through:**
1. Fetch `/api/stats` and `/api/orders`.
2. Fill the four number cards.
3. **The chart is plain HTML.** Each day is a `<div>` whose height is that day's revenue as a percentage of the best day, so no chart library is needed.
4. Customer names go through `escapeHtml()` before they're shown.

**Likely questions:**
- *Where does the data come from?* 30 days of demo orders (about EGP 4.4M across 703 orders), plus any order placed on the site.
- *Is the admin page protected?* Not in this demo. A real store would add a login (sessions or JWT).
