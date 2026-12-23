# Glacier

A modern e-commerce storefront built with React. It loads products from [FakeStoreAPI](https://fakestoreapi.com/), lets you search and filter them, and includes a slide-out shopping cart with a simulated checkout.

**Live demo:** [glacier-store-lime.vercel.app](https://glacier-store-lime.vercel.app)

<!-- Replace public/preview.png with a screenshot of the app (1200x630) -->
![Glacier storefront](public/preview.png)

## Features

- Product catalog fetched from FakeStoreAPI, with loading and error states
- Product cards with category, rating, price and badges ("Top rated", "Popular")
- Search by name and category filters (Electronics, Jewelry, Clothing)
- Slide-out cart drawer with a counter in the navbar
- Quantity controls on both the cards and the cart: add, remove and update units
- Subtotal, 8% tax and shipping (free over $100, otherwise $9.99)
- Cart persisted in `localStorage`
- Simulated checkout modal with form validation and order confirmation
- Interactive hero that reacts to the cursor and showcases top-rated products
- Responsive layout and reduced-motion support

## Tech stack

- React + Vite (JavaScript)
- Context API + `useReducer` for cart state
- CSS Grid and CSS Modules
- Native `<dialog>` for the checkout modal
- Deployed on Vercel

## Getting started

```bash
git clone https://github.com/AliciaV15/glacier-store.git
cd glacier-store
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |

## Project structure

```
src/
├── components/
│   ├── CartDrawer.jsx
│   ├── CheckoutModal.jsx
│   ├── Filters.jsx
│   ├── Hero.jsx
│   ├── ProductCard.jsx
│   └── ProductCard.module.css
├── context/CartContext.jsx
├── services/api.js
├── utils/
│   ├── cart.js
│   └── categories.js
├── App.jsx
├── index.css
└── main.jsx
```

## Notes

- **Cart logic:** `addToCart`, `removeFromCart` and `updateQuantity` are handled by a reducer in `CartContext`. `calculateTotal` in `utils/cart.js` returns subtotal, tax, shipping and total.
- **Money is calculated in cents** to avoid floating-point errors, and only formatted as dollars for display.
- **API quirks:** FakeStoreAPI spells the category "jewelery", and "Clothing" combines the men's and women's categories. The API has no badges, so they are derived from each product's rating.
- Checkout is simulated: no payment is processed and no data is sent anywhere.

## Possible improvements

- Product detail page
- Favorites list
- Unit tests for the cart reducer and `calculateTotal`