# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# 🛍️ React Product Display App

This is a simple React application that fetches product data from the [Fake Store API](https://fakestoreapi.com/) and allows users to:

- View **all products**
- Filter and view **products by category**
- **Clear** the displayed content with a button click

---

## 🚀 Features

- Uses `fetch()` with `useEffect` to get data from an API
- Manages UI display using multiple `useState` hooks
- Implements conditional rendering for:
  - All Products List (`ProductList`)
  - Category-wise Filtered View (`Filter`)
- Styled with Tailwind CSS for responsiveness and modern layout

---

## 🧩 Components

### 1. `App.jsx`
- Main container
- Manages fetching product data and view logic
- Has three buttons:
  - **List All Products**
  - **List By Products**
  - **Clear**
  
### 2. `ProductList.jsx`
- Displays all products with `title`, and "View" button for each item

### 3. `Filter.jsx`
- Groups products by category and renders category-wise listings

src/
│
├── App.jsx # Main app logic with API call and routing logic
├── productList.jsx # Displays all fetched products
├── filter.jsx # Handles category-wise grouping
├── card.jsx # Displays product card (title, image, price, etc.)
└── App.css # Tailwind CSS styling

---

## 📦 Installation & Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/react-product-display.git
   cd react-product-display

## 📁 Project Structure

