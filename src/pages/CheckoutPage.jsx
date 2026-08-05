import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosClient from '../api/axiosClient'
import { useCart } from '../contexts/CartContext'
import LoadingSpinner from '../components/LoadingSpinner'

function CheckoutPage() {
  const navigate = useNavigate()
  const { cartItems, cartTotal, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (cartItems.length === 0) {
      setError('Your cart is empty. Add items before checking out.')
    }
  }, [cartItems])

  const handleCheckout = async () => {
    setError('')
    setSuccess('')

    if (cartItems.length === 0) {
      setError('You must have items in your cart to checkout.')
      return
    }

    const payload = {
      items: cartItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    }

    setLoading(true)

    try {
      const response = await axiosClient.post('/api/orders/checkout', payload)
      clearCart()
      setSuccess('Order placed successfully! Redirecting to orders…')
      sessionStorage.setItem('refreshProducts', '1')
      setTimeout(() => navigate('/orders'), 1200)
      return response.data
    } catch (fetchError) {
      setError(fetchError.message || 'Could not complete checkout. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container py-5">
      <div className="mb-4">
        <h1 className="display-6 text-light">Checkout</h1>
        <p className="text-muted">Review your order and complete payment on the backend.</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card bg-dark border-warning p-4">
        <div className="mb-3">
          <h2 className="h5 text-warning">Order summary</h2>
          <p className="text-light mb-1">Items: {cartItems.length}</p>
          <p className="text-light mb-0">Total: ${cartTotal.toFixed(2)}</p>
        </div>

        <button className="btn btn-warning" type="button" onClick={handleCheckout} disabled={loading || cartItems.length === 0}>
          {loading ? 'Processing order…' : 'Place order'}
        </button>
      </div>

      {loading && <LoadingSpinner label="Sending order to backend…" />}
    </main>
  )
}

export default CheckoutPage
