import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosClient from '../api/axiosClient'
import ProductsFilter from '../components/filters/ProductsFilter'
import ProductsList from '../components/products/ProductsList'
import ProductChart from '../components/chart/ProductChart'
import LoadingSpinner from '../components/LoadingSpinner'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import sampleProducts from '../data/sampleProducts'
import { normalizeProduct, normalizeProducts } from '../utils/storeUtils'

function HomePage() {
  const auth = useAuth()
  const cart = useCart()
  const navigate = useNavigate()
  const [products, setProducts] = useState(sampleProducts)
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [priceFilter, setPriceFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [loadingFavorites, setLoadingFavorites] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const fetchProducts = async (query) => {
    setError('')
    setLoadingProducts(true)

    try {
      const endpoint = query ? `/api/products/search?query=${encodeURIComponent(query)}` : '/api/products'
      const response = await axiosClient.get(endpoint)
      const backendProducts = normalizeProducts(response.data, 'backend')

      if (backendProducts.length > 0) {
        setProducts(backendProducts)
        setMessage('')
      } else {
        setProducts([])
        setMessage(query ? 'No search results found.' : 'No products available.')
      }
    } catch (fetchError) {
      setError(fetchError.message)
      setProducts(sampleProducts.map((item) => normalizeProduct(item, `fallback-${item.id}`)))
    } finally {
      setLoadingProducts(false)
    }
  }

  const fetchFavorites = async () => {
    if (!auth.isAuthenticated) {
      setFavoriteIds([])
      return
    }

    setLoadingFavorites(true)
    try {
      const response = await axiosClient.get('/api/favorites')
      const items = normalizeProducts(response.data, 'favorite')
      setFavoriteIds(items.map((item) => item.id))
    } catch (fetchError) {
      setError(fetchError.message)
    } finally {
      setLoadingFavorites(false)
    }
  }

  useEffect(() => {
    fetchProducts('')
  }, [])

  useEffect(() => {
    fetchFavorites()
  }, [auth.isAuthenticated])

  const handleSearch = async (event) => {
    event.preventDefault()
    fetchProducts(searchQuery.trim())
  }

  const handleToggleFavorite = async (product) => {
    if (!auth.isAuthenticated) {
      navigate('/login')
      return
    }

    setError('')
    setMessage('')

    try {
      if (favoriteIds.includes(product.id)) {
        await axiosClient.delete(`/api/favorites/${product.id}`)
        setFavoriteIds((current) => current.filter((id) => id !== product.id))
        setMessage(`${product.name} removed from favorites.`)
      } else {
        await axiosClient.post(`/api/favorites/${product.id}`)
        setFavoriteIds((current) => [...current, product.id])
        setMessage(`${product.name} added to favorites.`)
      }
    } catch (fetchError) {
      setError(fetchError.message)
    }
  }

  const handleAddToCart = (product) => {
    const success = cart.addItem(product)
    if (success) {
      setMessage(`${product.name} added to cart.`)
    } else {
      setError(cart.message)
    }
  }

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => categoryFilter === 'All' || product.category === categoryFilter)
      .filter((product) => {
        const price = Number(product.price)
        if (priceFilter === 'Free') return price === 0
        if (priceFilter === '1 - 50') return price >= 1 && price <= 50
        if (priceFilter === '50 - 200') return price > 50 && price <= 200
        if (priceFilter === 'Above 200') return price > 200
        return true
      })
  }, [products, categoryFilter, priceFilter])

  return (
      <main className="container py-4">
        <section className="store-hero mb-4">
          <div>
            <p className="hero-kicker mb-2">Retro arcade storefront</p>
            <h1 className="display-5 fw-bold mb-2">Retro Game Store</h1>
            <p className="lead mb-0">
              Browse classic consoles, games, controllers, and accessories with backend-powered search, favorites, and cart support.
            </p>
          </div>
        </section>

        <div className="row gy-3 align-items-center mb-4">
          <div className="col-lg-8">
            <form className="d-flex gap-2" onSubmit={handleSearch}>
              <input
                className="form-control"
                type="search"
                value={searchQuery}
                placeholder="Search products..."
                aria-label="Search products"
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <button className="btn btn-warning" type="submit">
                Search
              </button>
            </form>
          </div>
          <div className="col-lg-4 text-lg-end">
            {auth.isAuthenticated ? (
              <div className="text-muted">Logged in as {auth.email}</div>
            ) : (
              <div className="text-muted">Sign in to save favorites and checkout.</div>
            )}
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        <div className="row g-4">
          <div className="col-lg-8">
            <ProductsFilter
              categoryFilter={categoryFilter}
              priceFilter={priceFilter}
              onCategoryChange={setCategoryFilter}
              onPriceChange={setPriceFilter}
            />

            {loadingProducts ? (
              <LoadingSpinner label="Loading products…" />
            ) : (
              <ProductsList
                products={filteredProducts}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
                favoriteIds={favoriteIds}
                onViewDetails={(product) => navigate(`/products/${product.id}`)}
              />
            )}
          </div>

          <div className="col-lg-4">
            <ProductChart products={products} />
            <div className="alert alert-secondary mt-4">
              {loadingFavorites ? 'Checking favorites…' : `${favoriteIds.length} favorite items saved.`}
            </div>
          </div>
        </div>
      </main>
  )
}

export default HomePage
