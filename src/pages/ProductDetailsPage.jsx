import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axiosClient from '../api/axiosClient'
import { useCart } from '../contexts/CartContext'
import LoadingSpinner from '../components/LoadingSpinner'

function ProductDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const cart = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await axiosClient.get(`/api/products/${id}`)
        setProduct({
          ...response.data,
          id: response.data.id || response.data.productId,
          name: response.data.name || response.data.productName || response.data.title,
          price: Number(response.data.price ?? response.data.amount ?? 0),
          stock: Number(response.data.stock ?? response.data.quantity ?? 0),
          image: response.data.image || response.data.imageUrl || '/images/placeholder.png',
          imageCredit: response.data.imageCredit || 'Placeholder image',
        })
      } catch (fetchError) {
        setError(fetchError.message || 'Could not load product details.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      loadProduct()
    }
  }, [id])

  const handleAddToCart = () => {
    if (!product) return
    const success = cart.addItem(product)
    if (success) {
      setMessage(`${product.name || 'Product'} added to cart.`)
    } else {
      setError(cart.message)
    }
  }

  if (loading) {
    return <LoadingSpinner label="Loading product…" />
  }

  if (error) {
    return (
      <main className="container py-5">
        <div className="alert alert-danger">{error}</div>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="container py-5">
        <div className="alert alert-secondary">Product not found.</div>
      </main>
    )
  }

  return (
    <main className="container py-5">
      <button className="btn btn-outline-light mb-4" type="button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card bg-dark border-warning p-4">
        <div className="row g-4">
          <div className="col-md-5">
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded"
              onError={(event) => {
                event.currentTarget.src = '/images/placeholder.png'
              }}
            />
            <p className="text-muted mt-2">{product.imageCredit}</p>
          </div>
          <div className="col-md-7 text-light">
            <h1 className="h3 mb-3">{product.name}</h1>
            <p className="mb-2">Category: {product.category}</p>
            <p className="mb-2">Price: ${product.price.toFixed(2)}</p>
            <p className="mb-3">Stock: {product.stock}</p>
            <p className="text-muted mb-4">ID: {product.id}</p>
            <button
              className="btn btn-warning"
              type="button"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ProductDetailsPage
