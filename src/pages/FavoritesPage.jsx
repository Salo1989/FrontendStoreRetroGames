import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosClient from '../api/axiosClient'
import ProductsList from '../components/products/ProductsList'
import LoadingSpinner from '../components/LoadingSpinner'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'
import { normalizeProducts } from '../utils/storeUtils'

function FavoritesPage() {
  const auth = useAuth()
  const cart = useCart()
  const navigate = useNavigate()
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const loadFavorites = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await axiosClient.get('/api/favorites')
        const data = normalizeProducts(response.data, 'favorite')
        setFavorites(data)
      } catch (fetchError) {
        setError(fetchError.message || 'Could not load favorites.')
      } finally {
        setLoading(false)
      }
    }

    loadFavorites()
  }, [auth.isAuthenticated])

  const handleToggleFavorite = async (product) => {
    setError('')
    setMessage('')

    try {
      await axiosClient.delete(`/api/favorites/${product.id}`)
      setFavorites((current) => current.filter((item) => item.id !== product.id))
      setMessage(`${product.name || 'Product'} removed from favorites.`)
    } catch (fetchError) {
      setError(fetchError.message || 'Could not update favorites.')
    }
  }

  const handleAddToCart = (product) => {
    cart.addItem(product)
    if (cart.message) {
      setMessage(cart.message)
    }
  }

  return (
    <main className="container py-5">
      <div className="mb-4">
        <h1 className="display-6 text-light">My Favorites</h1>
        <p className="text-muted">Saved products from your account.</p>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <LoadingSpinner label="Loading favorites…" />
      ) : favorites.length === 0 ? (
        <div className="alert alert-secondary">You have no favorites yet. Browse the store and add your favorites.</div>
      ) : (
        <ProductsList
          products={favorites}
          onAddToCart={handleAddToCart}
          onToggleFavorite={handleToggleFavorite}
          favoriteIds={favorites.map((item) => item.id)}
          onViewDetails={(product) => navigate(`/products/${product.id}`)}
        />
      )}
    </main>
  )
}

export default FavoritesPage
