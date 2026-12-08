# ShopCart: Shopping Cart Application

A responsive shopping cart app built with **React**, **Redux Toolkit** and **Tailwind CSS**.
Browse products, add them to the cart, change quantities, remove items and see the total price update instantly.
All cart state is managed by Redux Toolkit.

## Features

- Product listing with image, name, description, price, discount and rating
- Add to Cart (adding the same product again increases its quantity; no duplicate entries)
- Separate Cart page with increase (+), decrease (−) and Remove controls
- Quantity never goes below 1; the Remove button handles complete removal
- Per-product subtotal, total items and grand total, all calculated dynamically from the Redux store
- Navbar cart badge showing the **total quantity** (e.g. 2 + 3 = 5)
- Empty-cart screen with a Continue Shopping button
- Cart is saved to localStorage, so it survives a page reload
- Extras: product search, category filter, checkout form and order confirmation page
- Fully responsive (mobile, tablet and desktop) with a mobile menu

## Tech stack

| Tool | Purpose |
| --- | --- |
| React 19 + Vite | UI and development server |
| Redux Toolkit + React Redux | Global cart state (`configureStore`, `createSlice`, `useSelector`, `useDispatch`) |
| React Router DOM | Routing between pages |
| Tailwind CSS v4 | Styling and responsive layout |
| Lucide React | Icons |
| Vitest | Unit tests for the cart logic |

## Getting started

**Requirements:** Node.js 20 or newer and npm.

```bash
# check versions
node -v
npm -v

# install dependencies
npm install

# start the development server
npm run dev
```

Open the URL shown in the terminal (usually <http://localhost:5173>).

### Other scripts

```bash
npm test          # run the cart unit tests
npm run build     # production build into dist/
npm run preview   # preview the production build
npm run lint      # lint the source code
```

## Project structure

```text
src/
├── app/
│   └── store.js              # configureStore: the central Redux store (+ localStorage save/load)
├── features/
│   └── cart/
│       ├── cartSlice.js      # cart state, reducers, actions and selectors
│       └── cartSlice.test.js # unit tests for all cart scenarios
├── components/
│   ├── Navbar.jsx            # brand, Home/Cart links, cart badge, mobile menu
│   ├── SearchBar.jsx         # product search
│   ├── CategoryBar.jsx       # shop-by-category filter
│   ├── ProductCard.jsx       # one product + Add to Cart
│   ├── CartItem.jsx          # one cart row: quantity controls, subtotal, remove
│   └── CartSummary.jsx       # total items, grand total, checkout
├── pages/
│   ├── Home.jsx              # hero section + product grid
│   ├── Cart.jsx              # cart list + summary / empty state
│   ├── CheckoutPage.jsx      # delivery address + payment method
│   └── OrderSuccessPage.jsx  # order confirmation
├── data/
│   └── products.js           # sample product list (unique ids)
├── utils/
│   └── format.js             # ₹ price formatting, image fallback
├── App.jsx                   # Navbar + routes
├── main.jsx                  # <Provider store> + <BrowserRouter>
└── index.css                 # Tailwind import + small custom styles
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home / Products |
| `/cart` | Shopping cart |
| `/checkout` | Checkout (requires items in the cart) |
| `/order-success` | Order confirmation |

## How the cart state works

The cart lives in a single Redux slice (`src/features/cart/cartSlice.js`):

```js
// state shape
cart: {
  items: [{ id, name, price, image, ..., quantity }]
}
```

| Reducer | Behaviour |
| --- | --- |
| `addToCart(product)` | Adds the product with `quantity: 1`, or increases the quantity if it is already in the cart |
| `removeFromCart(id)` | Removes the product completely |
| `increaseQuantity(id)` | Quantity + 1 |
| `decreaseQuantity(id)` | Quantity − 1, never below 1 |
| `clearCart()` | Empties the cart (used by "Clear cart" and after placing an order) |

Totals are **never stored**. They are derived from `items` by selectors, so they can't get out of sync:

```js
totalItems = items.reduce((total, item) => total + item.quantity, 0)
totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0)
subtotal   = item.price * item.quantity
```

Components read state with `useSelector` and change it with `useDispatch`. No cart data is kept in `useState`.

**Persistence:** `store.js` loads the saved cart from `localStorage` as the store's initial state and saves it
whenever the cart changes. Redux is still the single source of truth; localStorage only keeps a copy
so the cart survives a reload. Corrupt or missing data falls back to an empty cart.

## Testing

`npm test` runs automated tests for the cart logic covering:

- adding a product, and adding the same product again (quantity increases, no duplicate)
- increasing and decreasing quantity, with the quantity never going below 1
- removing a product and emptying the cart
- total item count (sum of quantities) and total price updating after every change
- product data having unique ids and all required fields

Manual checks: product display, the Navbar badge, the empty-cart screen and the responsive layout
on mobile, tablet and desktop (use your browser's device toolbar).
