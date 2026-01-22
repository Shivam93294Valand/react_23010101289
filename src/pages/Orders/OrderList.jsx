import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { orderService } from '../../services/orderService'
import Layout from '../../components/Layout/Layout'
import { useAuth } from '../../context/AuthContext'

const OrderList = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await orderService.getAll()
      if (!response.error) {
        setOrders(response.data || [])
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await orderService.updateStatus(orderId, newStatus)
      fetchOrders()
    } catch (err) {
      console.error(err)
      alert('Failed to update order status')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this order?')) return
    try {
      await orderService.delete(id)
      setOrders(prev => prev.filter(o => o.OrderID !== id))
    } catch (err) {
      console.error(err)
      alert('Failed to delete order')
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-600'
      case 'preparing': return 'bg-blue-600'
      case 'served': return 'bg-green-600'
      case 'paid': return 'bg-gray-600'
      default: return 'bg-gray-600'
    }
  }

  if (loading) return <Layout><p className="text-white">Loading orders...</p></Layout>

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">Orders</h1>
          {['manager', 'waiter'].includes(user?.UserRole) && (
            <button
              onClick={() => navigate('/orders/new')}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              New Order
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white/5 rounded-lg">
            <thead className="bg-white/10">
              <tr>
                <th className="px-4 py-3 text-left text-white">Order ID</th>
                <th className="px-4 py-3 text-left text-white">Table</th>
                <th className="px-4 py-3 text-left text-white">Status</th>
                <th className="px-4 py-3 text-left text-white">Total</th>
                <th className="px-4 py-3 text-left text-white">Created</th>
                <th className="px-4 py-3 text-left text-white">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.OrderID} className="border-t border-white/10">
                  <td className="px-4 py-3 text-white">#{order.OrderID}</td>
                  <td className="px-4 py-3 text-white">Table {order.TableNumber}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs text-white ${getStatusColor(order.OrderStatus)}`}>
                      {order.OrderStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-white">${order.TotalAmount}</td>
                  <td className="px-4 py-3 text-gray-400 text-sm">
                    {new Date(order.CreatedAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/orders/${order.OrderID}`)}
                        className="bg-blue-600 text-white px-2 py-1 rounded text-xs hover:bg-blue-700"
                      >
                        View
                      </button>

                      {user?.UserRole === 'chef' && order.OrderStatus === 'pending' && (
                        <button
                          onClick={() => handleStatusUpdate(order.OrderID, 'preparing')}
                          className="bg-orange-600 text-white px-2 py-1 rounded text-xs hover:bg-orange-700"
                        >
                          Start
                        </button>
                      )}

                      {user?.UserRole === 'chef' && order.OrderStatus === 'preparing' && (
                        <button
                          onClick={() => handleStatusUpdate(order.OrderID, 'served')}
                          className="bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700"
                        >
                          Served
                        </button>
                      )}

                      {user?.UserRole === 'cashier' && order.OrderStatus === 'served' && (
                        <button
                          onClick={() => handleStatusUpdate(order.OrderID, 'paid')}
                          className="bg-emerald-600 text-white px-2 py-1 rounded text-xs hover:bg-emerald-700"
                        >
                          Mark Paid
                        </button>
                      )}

                      {user?.UserRole === 'manager' && (
                        <button
                          onClick={() => handleDelete(order.OrderID)}
                          className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {orders.length === 0 && (
          <p className="text-center text-gray-400 mt-8">No orders found</p>
        )}
      </div>
    </Layout>
  )
}

export default OrderList
