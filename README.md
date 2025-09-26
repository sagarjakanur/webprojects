# ShopCo — Static E‑commerce Demo

This is a lightweight, static e‑commerce storefront using only HTML, CSS, and vanilla JavaScript. No build step or framework required.

## Structure

- `index.html` — Home with featured products
- `products.html` — Product catalog with search/sort
- `product.html?id=ID` — Product detail & add to cart
- `cart.html` — Cart management and totals
- `checkout.html` — Mock checkout and order confirmation
- `assets/css/styles.css` — Global styles
- `assets/js/data.js` — Demo product data
- `assets/js/app.js` — UI helpers and product card rendering
- `assets/js/cart.js` — LocalStorage cart utilities

## Run locally

Because everything is static, you can open `index.html` directly in a browser. For best results (and to avoid CORS issues), serve the directory with a simple static server:

```bash
# Python
python3 -m http.server 8000 --directory /workspace
# Then open http://localhost:8000
```

Or using Node (if installed):

```bash
npx serve /workspace -l 8000 --single
```

## Notes

- Cart state is persisted in `localStorage` under the key `shopco_cart_v1`.
- Prices are stored as integer cents to avoid floating errors.
- External images are loaded from Unsplash.

## Customization

- Edit products in `assets/js/data.js`.
- Tweak styles in `assets/css/styles.css`.
- Utilities/components live in `assets/js/app.js` and `assets/js/cart.js`.
