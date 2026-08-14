# StateHub Store

A React state management project demonstrating **Context API** and **Redux Toolkit** side by side in one working application.

## Features

- React Context API for shared UI state
- Light / dark theme, switchable from the navbar and persisted in `localStorage`
- Shared notification (toast) state, driven by `useReducer`
- Redux Toolkit store with multiple slices
- Async product fetching with `createAsyncThunk`
- Full shopping cart (add, remove, increase/decrease quantity, clear, totals)
- Loading, error, and empty states
- Responsive UI (desktop, tablet, mobile)

## Tech Stack

- React 19
- Vite
- JavaScript (JSX, no TypeScript)
- Redux Toolkit
- React Redux
- Context API + hooks (`useState`, `useReducer`, `useContext`)
- Plain CSS (no Tailwind)
- [DummyJSON](https://dummyjson.com/products) products API

## State Management Architecture

```text
Context API
    |
    ├── Theme        → light / dark mode, applied app-wide
    └── Notifications → toast shown on "Add to cart"

Redux Toolkit
    |
    ├── Products Slice
    │      └── createAsyncThunk → GET https://dummyjson.com/products
    │
    └── Cart Slice
           └── add / remove / increase / decrease / clear
```

Context API and Redux Toolkit are deliberately kept to different jobs so the
separation is easy to see in the code:

- **Context** owns state that is small, purely client-side, and read by many
  unrelated components (`Navbar`, `ThemeToggle`, `Notification`).
- **Redux** owns state that is larger, comes from (or drives) a real API,
  and needs predictable, action-based updates (`ProductList`, `ProductCard`,
  `Cart`, `CartItem`).

## Redux Store

The store is created with `configureStore()` in `src/redux/store.js` and
combines two slices:

- **`productsSlice`** (`src/redux/slices/productsSlice.js`) — holds
  `{ items, loading, error }`. `fetchProducts` is a `createAsyncThunk` that
  calls the DummyJSON API; `extraReducers` handles its `pending`,
  `fulfilled`, and `rejected` actions.
- **`cartSlice`** (`src/redux/slices/cartSlice.js`) — holds `{ items }` and
  exposes `addToCart`, `removeFromCart`, `increaseQuantity`,
  `decreaseQuantity`, and `clearCart` actions, plus selectors for total
  quantity and total price.

## Context

`src/context/ThemeContext.jsx` creates the context, a `ThemeProvider`, and a
`useTheme()` hook. It exposes `theme`, `toggleTheme()`, `notification`, and
`showNotification()` / `hideNotification()`. Notification state uses
`useReducer` since it has a small, well-defined set of transitions
(show / hide).

## API

Product data comes from the public
[DummyJSON products API](https://dummyjson.com/products), fetched inside
`productsSlice` with `createAsyncThunk`. No product data is hard-coded in
the UI — everything rendered in the product grid comes from the Redux
store.

## Installation

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## Build

```bash
npm run build
```

Outputs a production build to `dist/`.

## Assignment Requirements

- [x] Built an app using Context API for shared state (theme + notifications)
- [x] Created a Redux store with at least 2 slices (`productsSlice`, `cartSlice`)
- [x] Used `createAsyncThunk` for an API call (`fetchProducts` in `productsSlice`)

## Folder Structure

```text
StateHub-Store/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Cart.jsx
│   │   ├── CartItem.jsx
│   │   ├── Notification.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── Footer.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── redux/
│   │   ├── store.js
│   │   └── slices/
│   │       ├── productsSlice.js
│   │       └── cartSlice.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```
