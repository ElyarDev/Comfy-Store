# 🛋️ Comfy Store

### Modern Furniture & Home Decor E-Commerce Application

Comfy Store is a fully responsive e-commerce application built with **React**, designed for browsing and purchasing furniture and home essentials.

The application provides a complete shopping experience, including product discovery, search and filtering, shopping cart management, user authentication, checkout, and order history.

It integrates with an external **Strapi API** and uses modern React ecosystem tools for state management, data fetching, and application routing.

---

## 📌 Table of Contents

- [Features](#-features)
- [Pages](#-pages)
- [Reusable Components](#-reusable-components)
- [State Management](#-state-management)
- [API Integration](#-api-integration)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Author](#-author)

---

## ✨ Features

- **Product Discovery:** Browse featured products and explore the product catalog.
- **Search & Filtering:** Search, filter, and sort products.
- **Product Display:** Switch between grid and list layouts.
- **Pagination:** Navigate through product collections.
- **Shopping Cart:** Add, remove, and update product quantities.
- **Cart Calculations:** Automatically calculate subtotals, shipping, taxes, and order totals.
- **Authentication:** User registration, login, and logout.
- **Protected Routes:** Restrict checkout access to authenticated users.
- **Checkout:** Complete the order submission process.
- **Order Management:** View previously submitted orders.
- **Persistent State:** Store cart and user information using Local Storage.
- **Theme Switching:** Light and dark themes using DaisyUI (Winter and Dracula).
- **Responsive Design:** Adapted layouts for different screen sizes.
- **Notifications:** Interactive toast notifications using React Toastify.
- **Loading & Error Handling:** Handle loading states and application errors.

---

## 📄 Pages

| Page | Description |
|---|---|
| **Landing** | Hero section and featured products retrieved from the API |
| **Products** | Product catalog with search, filtering, sorting, and pagination |
| **SingleProduct** | Individual product details and shopping cart interaction |
| **Cart** | Shopping cart management and price calculations |
| **Checkout** | Checkout form and order submission |
| **Orders** | Displays submitted orders and order information |
| **Login** | User authentication |
| **Register** | New user registration |
| **About** | Store information |
| **Error** | Error and invalid route handling |
| **HomeLayout** | Shared application layout |

---

## 🧩 Reusable Components

Components are organized into reusable modules to keep the application maintainable and reduce code duplication.

| Category | Components |
|---|---|
| **Layout & Navigation** | `Header`, `Navbar`, `NavLinks`, `Hero`, `SectionTitle` |
| **Products** | `FeaturedProducts`, `Filters`, `ProductsContainer`, `ProductsGrid`, `ProductsList` |
| **Shopping Cart** | `CartItem`, `CartItemsList`, `CartTotals` |
| **Checkout & Orders** | `CheckoutForm`, `OrdersList` |
| **Forms** | `FormInput`, `FormCheckbox`, `FormRange`, `FormSelect`, `SubmitBtn` |
| **Pagination** | `PaginationContainer`, `ComplexPaginationContainer` |
| **Utilities** | `Loading`, `ErrorElement` |

---

## 🧠 State Management

Comfy Store uses **Redux Toolkit** and **React Redux** for centralized application state management.

The Redux store contains two main slices:

- **cartSlice:** Manages cart items, quantities, item counts, subtotals, shipping costs, taxes, and final order totals. Cart information is synchronized with Local Storage.
- **userSlice:** Manages authenticated user information and persistent user state.

---

## 🌐 API Integration

The application communicates with an external **Strapi API** for product data, authentication, and order-related operations.

- **Axios:** Handles HTTP requests through a centralized custom instance named `customFetch`.
- **TanStack Query:** Manages server-side data fetching and caching.
- **React Router:** Uses loaders and actions for route-based data loading and form operations.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| Vite | Development and build tooling |
| JavaScript (ES6+) | Application logic |
| React Router DOM | Routing and navigation |
| Redux Toolkit | State management |
| React Redux | Redux integration |
| Tailwind CSS | Styling |
| DaisyUI | UI components and themes |
| Axios | API requests |
| TanStack Query | Server-state management |
| React Toastify | Notifications |
| Day.js | Date and time utilities |
| React Icons | Icons |
| Strapi API | External API and backend services |

---

## 📁 Project Structure

```text
Comfy-Store/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── features/
│   │   ├── cartSlice.js
│   │   └── userSlice.js
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Error.jsx
│   │   ├── HomeLayout.jsx
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Orders.jsx
│   │   ├── Products.jsx
│   │   ├── Register.jsx
│   │   └── SingleProduct.jsx
│   │
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   ├── store.js
│   └── index.css
│
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/ElyarDev/Comfy-Store.git
```

**2. Navigate to the project directory**

```bash
cd Comfy-Store
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure the API**

Make sure the external Strapi API base URL and any required configuration are correctly set in the `customFetch` Axios instance.

**5. Start the development server**

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

---

## 👨‍💻 Author

**Elyar Athari**

Frontend Developer focused on building modern and interactive web applications with React and JavaScript.

- **GitHub:** [@ElyarDev](https://github.com/ElyarDev)
- **Repository:** [Comfy Store](https://github.com/ElyarDev/Comfy-Store)

---

<p align="center">
  <strong>Comfy Store — Making Furniture Shopping More Comfortable.</strong>
</p>