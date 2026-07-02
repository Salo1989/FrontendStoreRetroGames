# Retro Game Store

Retro Game Store is a React inventory frontend for a vintage gaming shop. The app lets users view products, add new inventory items through a controlled React form, filter products by category and price range, view a category chart, and optionally add products to a simple cart.

The store categories are Consoles, Games, Controllers, and Accessories.

## Technologies Used

- React
- Vite
- Bootstrap 5
- Axios
- JavaScript
- CSS
- Spring Boot backend API, run separately from IntelliJ

## Features

- Product form with product name, category, and price fields
- Add Product and Cancel buttons
- Controlled inputs with `useState`
- Empty and invalid form submission prevention
- Product list showing product name, category, price, and image
- Category filter for Consoles, Games, Controllers, and Accessories
- Price filter for All, Free, 1 - 50, 50 - 200, and Above 200
- Bar chart showing number of products per category
- Message when no products match the current filters
- Optional cart with quantity, subtotal, total, remove, clear, and checkout actions
- Backend API loading and product creation with Axios
- Sample product fallback when the backend is not running

## Backend Setup

Run the Spring Boot backend from IntelliJ before using the full frontend/backend flow.

Expected backend URL:

```text
http://localhost:8080
```

Expected products API:

```text
http://localhost:8080/api/products
```

The frontend expects products to use fields like:

```json
{
  "id": 1,
  "name": "Nintendo 64",
  "category": "Consoles",
  "price": 149.99,
  "imageUrl": "optional-image-url"
}
```

If your backend uses `productName` instead of `name`, the frontend also supports that.

Make sure the backend allows requests from the Vite frontend origin:

```text
http://localhost:5173
```

## Frontend Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:5173
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Environment Variables

The frontend uses this default API URL:

```text
http://localhost:8080/api/products
```

To use a different backend URL, create a `.env.local` file:

```env
VITE_PRODUCTS_API_URL=http://localhost:8080/api/products
```

## API Endpoints

The frontend currently uses these endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/products` | Load all products |
| POST | `/api/products` | Add a new product |

Example POST body:

```json
{
  "name": "GameCube Controller",
  "category": "Controllers",
  "price": 34.99
}
```

## Screenshots

Save your screenshots in a folder named `screenshots` in the project root, then use these file names so GitHub displays them automatically.

### Home Page and Products List

![Home page and products list](screenshots/home-page.png)

### Add Product Form

![Add product form](screenshots/add-product-form.png)

### Category and Price Filters

![Category and price filters](screenshots/filters.png)

### Products by Category Chart

![Products by category chart](screenshots/category-chart.png)

### Optional Cart View

![Shopping cart](screenshots/cart.png)

## Future Improvements

- Add edit and delete product features
- Add backend cart persistence
- Add product image upload support
- Add search by product name
- Add loading spinners and more detailed API error messages
- Add automated frontend tests
