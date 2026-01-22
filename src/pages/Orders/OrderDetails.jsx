import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { orderService } from '../../services/orderService'
import Layout from '../../components/Layout/Layout'

const OrderDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [orderItems, setOrderItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrderDetails()
  }, [id])

  const fetchOrderDetails = async () => {
    try {
      const [orderRes, itemsRes] = await Promise.all([
        orderService.getById(id),
        orderService.getOrderItemsByOrder(id)
      ])

      if (!orderRes.error) setOrder(orderRes.data)
      if (!itemsRes.error) setOrderItems(itemsRes.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <Layout><p className="text-white">Loading order details...</p></Layout>
  if (!order) return <Layout><p className="text-white">Order not found</p></Layout>

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-600'
      case 'preparing': return 'bg-blue-600'
      case 'served': return 'bg-green-600'
      case 'paid': return 'bg-gray-600'
      default: return 'bg-gray-600'
    }
  }

  return (
    <Layout>
      <div className="p-6 max-w-4xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">Order #{order.OrderID}</h1>
          <button
            onClick={() => navigate('/orders')}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Back to Orders
          </button>
        </div>

        <div className="bg-white/5 p-6 rounded-lg border border-white/10 mb-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-gray-400 text-sm">Table Number</p>
              <p className="text-white font-semibold text-lg">Table {order.TableNumber}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Status</p>
              <span className={`inline-block px-3 py-1 rounded text-sm text-white ${getStatusColor(order.OrderStatus)}`}>
                {order.OrderStatus}
              </span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Created At</p>
              <p className="text-white">{new Date(order.CreatedAt).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Total Amount</p>
              <p className="text-indigo-400 font-bold text-xl">${order.TotalAmount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 p-6 rounded-lg border border-white/10">
          <h2 className="text-xl font-semibold text-white mb-4">Order Items</h2>
          <div className="space-y-3">
            {orderItems.map(item => (
              <div key={item.OrderItemID} className="flex justify-between items-center p-4 bg-white/5 rounded border border-white/10">
                <div>
                  <p className="text-white font-semibold">{item.MenuItemName}</p>
                  <p className="text-gray-400 text-sm">Quantity: {item.Quantity}</p>
                </div>
                <div className="text-right">
                  <p className="text-white">${item.SubTotal}</p>
                  <p className="text-gray-400 text-sm">${item.MenuItemPrice} each</p>
                </div>
              </div>
            ))}
          </div>

          {orderItems.length === 0 && (
            <p className="text-center text-gray-400">No items in this order</p>
          )}

          <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center">
            <span className="text-xl font-semibold text-white">Total:</span>
            <span className="text-2xl font-bold text-indigo-400">${order.TotalAmount}</span>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default OrderDetails