# Retro Game Store

Retro Game Store is a React + Vite frontend for a Spring Boot retro gaming shop backend. The app preserves the existing arcade-inspired styling while adding real authentication, favorites, cart persistence, order checkout, and profile support.

The store categories are Consoles, Games, Controllers, and Accessories.

## Technologies Used

- React 19
- Vite
- Bootstrap 5
- Axios
- React Router DOM
- JavaScript
- CSS
- Spring Boot backend API

## Features

- Login and registration with JWT authentication
- AuthContext for session state and refresh persistence
- Protected routes for favorites, cart, checkout, orders, and profile
- Home page with backend product listing, search, category filters, and price filters
- Product cards showing image, name, category, price, stock, and out-of-stock badge
- Favorites page connected to backend favorites API
- Shopping cart with localStorage persistence, quantity controls, subtotal calculation, and empty-state messaging
- Checkout page calling real backend `/api/orders/checkout`
- Orders history page using `/api/orders/my-orders`
- Order details page using `/api/orders/{id}`
- Profile page showing authenticated email, role, and login status
- Responsive mobile-friendly layout and Bootstrap-powered alerts and spinners
- Reusable Axios client with auth token injection and error handling

## Backend Requirement

Run the Spring Boot backend before using the frontend. The backend should be available at:

```text
http://localhost:8080
```

The frontend expects these backend endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/{id}`
- `GET /api/products/search?query=`
- `GET /api/products/category/{category}`
- `GET /api/products/price/{range}`
- `GET /api/favorites`
- `POST /api/favorites/{productId}`
- `DELETE /api/favorites/{productId}`
- `POST /api/orders/checkout`
- `GET /api/orders/my-orders`
- `GET /api/orders/{id}`

## Setup Instructions

1. Install frontend dependencies:

```bash
npm install
```

2. Start the React development server:

```bash
npm run dev
```

3. Open the app at:

```text
http://localhost:5173
```

4. Build for production:

```bash
npm run build
```

## Authentication Flow

- Users register through `/register`.
- Login is handled at `/login` and stores JWT, email, and role in `localStorage`.
- AuthContext restores authentication after page refresh.
- Protected pages redirect unauthenticated users to `/login`.
- The backend token is attached automatically to authorized requests via Axios.
- Logout clears auth storage and returns the user to login.

## Demo Test Steps

1. Open the app at `http://localhost:5173`.
2. Register a new account.
3. Login with the registered credentials.
4. Search for a product using the search field.
5. Add a product to favorites and verify it appears on `/favorites`.
6. Add items to the cart, update quantities, and confirm totals.
7. Complete checkout on `/checkout` and verify redirection to `/orders`.
8. Open an order detail page from `/orders`.
9. View `/profile` and confirm your email and role.
10. Logout and ensure protected pages redirect to `/login`.

## Screenshots

Add screenshots to the `screenshots/` folder and update the links below as needed.

- `screenshots/home-page.png`
- `screenshots/login-page.png`
- `screenshots/register-page.png`
- `screenshots/cart-page.png`
- `screenshots/orders-page.png`

## Repository Links

- Frontend: `https://github.com/<your-org>/frontendstore`
- Backend: `https://github.com/<your-org>/retro-game-store-backend`
