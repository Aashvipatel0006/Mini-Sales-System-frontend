This is the frontend application built using React + Tailwind CSS.
It allows users to:

View products and stock

Add new products

Place orders

Get instant success/error feedback with canvas confetti

* Tech Stack

React (Vite)

Tailwind CSS

Axios

React Router


* Pages
* Product List

Shows product name, price, and stock

Auto-updates after order placement

* Add Product

Add new products

Success message 

* Create Order

Customer name

Product dropdown

Quantity validation

* frontend/
├─ src/
│  ├─ pages/
│  │  ├─ ProductList.jsx
│  │  ├─ CreateProduct.jsx
│  │  └─ CreateOrder.jsx
│  ├─ services/api.js
│  ├─ App.jsx
│  └─ main.jsx
├─ vite.config.js
└─ package.json
