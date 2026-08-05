import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axiosClient from '../api/axiosClient'
import LoadingSpinner from '../components/LoadingSpinner'

function OrderDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadOrder = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await axiosClient.get(`/api/orders/${id}`)
        setOrder(response.data)
      } catch (fetchError) {
        setError(fetchError.message || 'Could not load order details.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      loadOrder()
    }
  }, [id])

  if (loading) {
    return <LoadingSpinner label="Loading order details…" />
  }

  if (error) {
    return <div className="container py-5"><div className="alert alert-danger">{error}</div></div>
  }

  if (!order) {
    return <div className="container py-5"><div className="alert alert-secondary">Order not found.</div></div>
  }

  const items = Array.isArray(order.items) ? order.items : []
  const total = Number(order.total || order.amount || items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0))

  return (
    <main className="container py-5">
      <button className="btn btn-outline-light mb-4" type="button" onClick={() => navigate('/orders')}>
        ← Back to Orders
      </button>

      <div className="card bg-dark border-warning p-4">
        <h1 className="h4 text-warning mb-3">Order #{order.id}</h1>
        <p className="text-light mb-1">Status: {order.status || 'Pending'}</p>
        <p className="text-light mb-1">Date: {new Date(order.createdAt || order.date || order.orderDate || order.timestamp).toLocaleString()}</p>
        <p className="text-light mb-4">Total: ${total.toFixed(2)}</p>

        {items.length === 0 ? (
          <div className="alert alert-secondary">This order has no line items.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-dark table-striped align-middle">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Qty</th>
                  <th scope="col">Price</th>
                  <th scope="col">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => {
                  const price = Number(item.price || 0)
                  const quantity = Number(item.quantity || 0)
                  return (
                    <tr key={`${item.id || item.productId || index}-${index}`}>
                      <td>{item.name || item.productName || item.title || 'Product'}</td>
                      <td>{quantity}</td>
                      <td>${price.toFixed(2)}</td>
                      <td>${(price * quantity).toFixed(2)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}

export default OrderDetailsPage
