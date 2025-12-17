<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->


TIMENEST is a modern e-commerce web application built using React + Vite.
It allows users to browse watches, filter products price, add items to a cart, manage quantities, and proceed to checkout.
The application focuses on clean UI, reusable components, and centralized state management using React Context API.
Tech Stack->
    React (Vite)
    JavaScript (ES6+)
    React Router DOM
    Context API
    CSS (Custom styling & animations)
 vistora/
│
├── node_modules/
├── public/
│
├── src/
│   ├── assets/            # Product images
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProductCard.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Cart.jsx
│   │
│   ├── CartContext.jsx    # Global cart state
│   ├── products.js        # Product data
│   ├── App.jsx            # Routes & layout
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles
│
├── package.json
├── vite.config.js
└── README.md

How to Run the Project
Step 1: Clone the repository
        git clone <my-github-repo-link>
        cd vistora
Step 2: Install dependencies
        npm install
Step 3: Start the development server
        npm run dev
Step 4: Open in browser
        http://localhost:5173
        
Features

    Product listing with images
    Responsive grid layout (max 4 products per row)
    Add to cart functionalit
    Quantity increment / decrement
    Remove item from cart
    Cart total calculation
    Price filter (dropdown-based)
    Smooth hover & animation effects
    Clean dark-themed navbar