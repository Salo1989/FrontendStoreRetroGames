import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosClient from '../api/axiosClient'
import LoadingSpinner from '../components/LoadingSpinner'

function OrdersPage() {
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadOrders = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await axiosClient.get('/api/orders/my-orders')
        setOrders(Array.isArray(response.data) ? response.data : [])
      } catch (fetchError) {
        setError(fetchError.message || 'Could not load orders.')
      } finally {
        setLoading(false)
      }
    }

    loadOrders()
  }, [])

  return (
    <main className="container py-5">
      <div className="mb-4 d-flex flex-column flex-md-row align-items-start justify-content-between gap-3">
        <div>
          <h1 className="display-6 text-light">Order History</h1>
          <p className="text-muted mb-0">Review your completed purchases and order status.</p>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? (
        <LoadingSpinner label="Loading your orders…" />
      ) : orders.length === 0 ? (
        <div className="alert alert-secondary">You have not placed any orders yet.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-dark table-striped align-middle">
            <thead>
              <tr>
                <th scope="col">Order ID</th>
                <th scope="col">Date</th>
                <th scope="col">Status</th>
                <th scope="col">Total</th>
                <th scope="col">Items</th>
                <th scope="col" className="text-end">Details</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{new Date(order.createdAt || order.date || order.orderDate || order.timestamp).toLocaleString()}</td>
                  <td>{order.status || 'Pending'}</td>
                  <td>${Number(order.total || order.amount || 0).toFixed(2)}</td>
                  <td>{Array.isArray(order.items) ? order.items.reduce((sum, item) => sum + (item.quantity || 0), 0) : 0}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-warning" type="button" onClick={() => navigate(`/orders/${order.id}`)}>
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default OrdersPage
