# BALENCIAGA — Concept Store

A complete online clothing store built from scratch for the **Web Application Development** course.
Customers browse products, filter by category, pick a colour and size, add items to a bag and
go through checkout. The admin page shows sales numbers, a revenue chart, the latest orders and
low-stock alerts.

> Student project. A concept store using demo data. It is not affiliated with Balenciaga, and
> no real orders or payments are processed.

- **Live site:** https://wad-concept-store.vercel.app
- **Source code:** https://github.com/seiifemadd/wad-concept-store
- **Team page:** https://wad-concept-store.vercel.app/team.html
- **Presentation guide:** [docs/PRESENTATION.md](docs/PRESENTATION.md), which covers what each team member explains

## Run it on your laptop

You need [Node.js](https://nodejs.org) (version 18 or newer).

```bash
npm install
npm start
```

Then open **http://localhost:3000**.

## How it works

```
Browser (HTML + CSS + JavaScript)  ──fetch()──▶  Express server  ──▶  data in memory (loaded from data/*.json)
```

- **Frontend:** plain HTML, CSS and JavaScript. No framework, so every line can be read and explained.
- **Backend:** Node.js with Express. `server.js` starts the app; each group of API URLs has its own file in `routes/`.
- **Data:** JSON files, loaded into memory when the server starts. Orders placed on the site live in
  memory only, so the demo resets itself on every restart.
- **Bag:** saved in the browser's `localStorage`, so it survives a page refresh.

## The code, in 8 parts

Every file starts with a comment saying which part it belongs to.

| Part | What it covers | Files |
|---|---|---|
| 1 · Server & data | Starting the backend, serving the site, loading the data | `server.js`, `data/store.js` |
| 2 · Products API | The catalogue and the URLs that return it | `routes/products.js`, `data/products.json` |
| 3 · Orders & stats API | Placing an order, checking stock, admin numbers | `routes/orders.js`, `routes/stats.js` |
| 4 · Design system & layout | Colours, fonts, buttons, header, footer, product card, the bag | `public/css/base.css`, `public/js/common.js` |
| 5 · Home & team pages | The landing page and the team page | `public/index.html`, `public/team.html`, `public/js/home.js`, `public/js/team.js`, `public/css/home.css`, `routes/team.js` |
| 6 · Shop & product pages | Filtering, sorting, choosing colour and size | `public/shop.html`, `public/product.html`, `public/js/shop.js`, `public/js/product.js`, `public/css/shop.css` |
| 7 · Bag & checkout | Changing quantities, sending the order | `public/cart.html`, `public/checkout.html`, `public/js/cart.js`, `public/js/checkout.js`, `public/css/cart.css` |
| 8 · Admin dashboard | Sales numbers, chart, latest orders | `public/admin.html`, `public/js/admin.js`, `public/css/admin.css` |

## API

| Method | URL | What it does |
|---|---|---|
| GET | `/api/products` | All products. Optional `?category=Sneakers` or `?collection=FW26` |
| GET | `/api/products/:id` | One product |
| POST | `/api/orders` | Place an order. Checks stock and uses the server's prices |
| GET | `/api/orders` | All orders, newest first |
| GET | `/api/stats` | Revenue, order count, average order, top products, low stock |
| GET | `/api/team` | The team members and the part each one owns |

## Design

The look follows the seif.business design language: an off-white page (`#f3f5f6`) with
pure-white cards on top, a dark slate instead of pure black (`#1b2125`), **Inter** for headlines and
**Geist** for everything else, tight letter-spacing on large text, small uppercase labels, and
rounded pill buttons. All colours, radii and fonts are variables at the top of `public/css/base.css`.

## Hosting

The live site runs on [Vercel](https://vercel.com). Vercel runs `server.js` as a serverless function
and serves `public/` directly.
