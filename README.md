# E-Shop React E-Commerce Application

A modern and responsive E-Commerce web application built using React and Vite. The application fetches product data from the Platzi Fake API and provides a complete shopping experience including product browsing, searching, filtering, cart management, and order tracking.

## Features

* Dynamic product listing using Platzi Fake API
* Product detail pages with images, descriptions, and pricing
* Add products to cart
* Update product quantities in cart
* Remove products from cart
* Search products by name
* Filter products by category
* Sort products based on different criteria
* Order summary and mock checkout process
* Order history and order details pages
* Responsive design for mobile, tablet, and desktop devices
* Local Storage integration for cart and order persistence

## Technologies Used

* React.js
* Vite
* React Router DOM
* JavaScript (ES6+)
* Fetch API
* Context API
* CSS3
* CSS Grid
* Flexbox
* Local Storage

## Project Structure

```text
src/
├── components/      # Reusable UI components
├── pages/           # Application pages
├── context/         # Global state management
├── utils/           # API helper functions
├── App.jsx          # Main application routes
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project folder:

```bash
cd E-commerce
```

Install dependencies:

```bash
npm install
```

## Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## Production Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## API Endpoints

The application uses the Platzi Fake API:

* Products: https://fakeapi.platzi.com/api/products
* Product Details: https://fakeapi.platzi.com/api/products/{id}
* Categories: https://fakeapi.platzi.com/api/categories

## Future Enhancements

* User Authentication
* Wishlist Functionality
* Payment Gateway Integration
* Product Reviews and Ratings
* Backend Database Integration
* Admin Dashboard

## Project Goal

The main goal of this project is to demonstrate modern frontend development skills using React by building a fully responsive e-commerce application with dynamic API integration, state management, routing, and local storage functionality.

## Author

Manohar Chellaboina
Frontend Developer
