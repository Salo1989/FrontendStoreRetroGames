import { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from '../components/navbar/Navbar'
import ProductForm from '../components/productForm/ProductForm'
import ProductsFilter from '../components/filters/ProductsFilter'
import ProductsList from '../components/products/ProductsList'
import ProductChart from '../components/chart/ProductChart'
import Cart from '../components/cart/Cart'
import sampleProducts from '../data/sampleProducts'
import './HomePage.css'

// Backend URL can be overridden with VITE_PRODUCTS_API_URL for different environments.
const productsApiUrl = import.meta.env.VITE_PRODUCTS_API_URL || 'http://localhost:8080/api/products'

// Convert backend and sample product shapes into one consistent UI shape.
const normalizeProduct = (product, fallbackId) => ({
  ...product,
  id: product.id || fallbackId,
  name: product.name || product.productName || 'Retro product',
  category: product.category || 'Accessories',
  price: Number(product.price ?? 0),
  image: product.image || product.imageUrl || '/images/placeholder.png',
  imageCredit: product.imageCredit || 'Placeholder image',
})

function HomePage() {
  // Storefront state controls inventory, filters, messages, loading, and cart contents.
  const [products, setProducts] = useState(sampleProducts)
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [priceFilter, setPriceFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [message, setMessage] = useState('')
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [cartItems, setCartItems] = useState([])

  // Use a stable key when possible so cart operations work for saved and sample products.
  const getProductKey = (product) => product.id || product.name || product.productName

  useEffect(() => {
    // Load saved products from the backend; keep sample products if the request fails.
    const loadProducts = async () => {
      try {
        const response = await axios.get(productsApiUrl)
        const backendProducts = Array.isArray(response.data) ? response.data : []

        if (backendProducts.length > 0) {
          setProducts(
            backendProducts.map((product, index) => normalizeProduct(product, `backend-${index}`)),
          )
          setMessage('')
        }
      } catch {
        setMessage('Showing sample products. Start the Spring Boot backend to load saved products.')
      } finally {
        setLoadingProducts(false)
      }
    }

    loadProducts()
  }, [])

  // Save a new product through the backend, then add the normalized response to the UI.
  const handleAddProduct = async (product) => {
    setMessage('')

    try {
      const response = await axios.post(productsApiUrl, product)
      const savedProduct = response.data || product
      const productToDisplay = normalizeProduct({ ...product, ...savedProduct }, Date.now())

      setProducts((currentProducts) => [...currentProducts, productToDisplay])
      setMessage('Product saved to the backend.')
      setShowForm(false)
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Could not save product. Make sure the Spring Boot backend is running.'

      throw new Error(errorMessage, { cause: error })
    }
  }

  // Add a product to the cart, increasing quantity when it is already present.
  const handleAddToCart = (product) => {
    const productKey = getProductKey(product)

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => getProductKey(item) === productKey)

      if (existingItem) {
        return currentItems.map((item) => {
          if (getProductKey(item) === productKey) {
            return {
              ...item,
              quantity: item.quantity + 1,
            }
          }

          return item
        })
      }

      // Store a quantity with the product so the fake cart can calculate totals.
      return [
        ...currentItems,
        {
          ...product,
          quantity: 1,
        },
      ]
    })

    setMessage(`${product.name || product.productName || 'Product'} added to cart.`)
    setShowCart(true)
  }

  // Remove a matching product from the cart completely.
  const handleRemoveCartItem = (product) => {
    const productKey = getProductKey(product)

    setCartItems((currentItems) => {
      return currentItems.filter((item) => getProductKey(item) !== productKey)
    })
  }

  // Empty the cart without checking out.
  const handleClearCart = () => {
    setCartItems([])
    setMessage('Cart cleared.')
  }

  // Simulate checkout by clearing cart items and showing a thank-you message.
  const handleCheckout = () => {
    setCartItems([])
    setMessage('Thank you for your order!')
  }

  // Match products against the selected price range.
  const filterByPrice = (product) => {
    const price = Number(product.price)

    if (priceFilter === 'Free') {
      return price === 0
    }

    if (priceFilter === '1 - 50') {
      return price >= 1 && price <= 50
    }

    if (priceFilter === '50 - 200') {
      return price > 50 && price <= 200
    }

    if (priceFilter === 'Above 200') {
      return price > 200
    }

    return true
  }

  // Apply category and price filters before rendering product cards.
  const filteredProducts = products
    .filter((product) => {
      return categoryFilter === 'All' || product.category === categoryFilter
    })
    .filter(filterByPrice)
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <div className="home-page">
      {/* Navbar owns the top-level add-product and cart controls. */}
      <Navbar
        onAddClick={() => setShowForm(true)}
        cartCount={cartCount}
        onCartClick={() => setShowCart((currentValue) => !currentValue)}
      />

      <main className="container py-4">
        {/* Hero introduces the store without affecting product data. */}
        <section className="store-hero mb-4">
          <div>
            <p className="hero-kicker mb-2">Vintage inventory system</p>
            <h1 className="display-5 fw-bold mb-2">Retro Game Store</h1>
            <p className="lead mb-0">
              Consoles, games, controllers, and accessories from the golden ages of gaming.
            </p>
          </div>
        </section>

        {/* Status messages explain backend fallback, cart actions, and checkout. */}
        {message && <div className="alert alert-info">{message}</div>}

        {/* The add-product form is shown only when the user asks for it. */}
        {showForm && (
          <ProductForm
            onAddProduct={handleAddProduct}
            onCancel={() => setShowForm(false)}
          />
        )}

        <div className="row g-4">
          <div className="col-lg-8">
            <ProductsFilter
              categoryFilter={categoryFilter}
              priceFilter={priceFilter}
              onCategoryChange={setCategoryFilter}
              onPriceChange={setPriceFilter}
            />

            {/* Loading appears while the app checks for backend products. */}
            {loadingProducts && <div className="alert alert-secondary">Loading products...</div>}
            <ProductsList products={filteredProducts} onAddToCart={handleAddToCart} />
          </div>

          <div className="col-lg-4">
            {/* Sidebar summarizes inventory and optionally shows the cart. */}
            <ProductChart products={products} />
            {showCart && (
              <Cart
                cartItems={cartItems}
                onRemoveItem={handleRemoveCartItem}
                onClearCart={handleClearCart}
                onCheckout={handleCheckout}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default HomePage
