# E-Shop React E-commerce

A responsive e-commerce web application built with React and Vite. The app uses the Platzi Fake API to dynamically render products, categories, prices, images, and descriptions.

## Features

- Product listing with dynamic data from the Platzi Fake API
- Product detail pages with full product information
- Add to cart, quantity update, and item removal
- Cart summary and mock checkout flow
- Order history preview and order detail pages
- Search, category filtering, and sort options
- Responsive design for desktop, tablet, and mobile
- Local storage persistence for cart and orders

## Technologies

- React
- Vite
- React Router DOM
- JavaScript
- Fetch API
- CSS Grid and Flexbox

## Getting Started

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## API

The app fetches product and category information from the Fake API by Platzi:

- https://fakeapi.platzi.com/api/products/
- https://fakeapi.platzi.com/api/products/{id}
- https://fakeapi.platzi.com/api/categories

## Project Structure

- src/App.jsx — route configuration and main layout
- src/context/CartContext.jsx — cart and order state management
- src/pages/ — page components for home, product details, cart, checkout, and orders
- src/components/ — reusable UI components
- src/utils/api.js — API helper functions
- src/index.css — global application styling

## Notes

This project provides a mock checkout flow only. No payment gateway integration is included.
