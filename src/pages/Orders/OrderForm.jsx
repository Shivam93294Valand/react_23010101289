import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTables } from '../../services/tableService'
import { getMenuItems } from '../../services/menuService'
import { orderService } from '../../services/orderService'
import Layout from '../../components/Layout/Layout'

const OrderForm = () => {
  const navigate = useNavigate()
  const [tables, setTables] = useState([])
  const [menuItems, setMenuItems] = useState([])
  const [selectedTable, setSelectedTable] = useState('')
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(false)
  const [dataLoading, setDataLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setDataLoading(true)
    setError('')
    try {
      const [tablesRes, itemsRes] = await Promise.all([
        getTables(),
        getMenuItems()
      ])

      if (tablesRes.error) {
        setError('Failed to load tables: ' + tablesRes.message)
      } else {
        setTables(tablesRes.data || [])
      }

      if (itemsRes.error) {
        setError('Failed to load menu items: ' + itemsRes.message)
      } else {
        setMenuItems(itemsRes.data || [])
      }
    } catch (err) {
      setError('Failed to load data: ' + (err.message || 'Unknown error'))
    } finally {
      setDataLoading(false)
    }
  }

  const addToCart = (item) => {
    const existing = cart.find(c => c.MenuItemID === item.MenuItemID)
    if (existing) {
      setCart(cart.map(c =>
        c.MenuItemID === item.MenuItemID
          ? { ...c, Quantity: c.Quantity + 1 }
          : c
      ))
    } else {
      setCart([...cart, { ...item, Quantity: 1 }])
    }
  }

  const updateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      setCart(cart.filter(c => c.MenuItemID !== itemId))
    } else {
      setCart(cart.map(c =>
        c.MenuItemID === itemId ? { ...c, Quantity: newQty } : c
      ))
    }
  }

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.MenuItemPrice * item.Quantity), 0).toFixed(2)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!selectedTable) {
      alert('Please select a table')
      return
    }

    if (cart.length === 0) {
      alert('Cart is empty. Please add items before placing order.')
      return
    }

    setLoading(true)
    try {
      const orderPayload = {
        TableID: Number(selectedTable),
        OrderStatus: 'pending'
      }

      const orderRes = await orderService.create(orderPayload)

      if (orderRes.error) {
        alert(orderRes.message || 'Failed to create order')
        setLoading(false)
        return
      }

      let orderId = null

      if (orderRes.data) {
        if (Array.isArray(orderRes.data)) {
          orderId = orderRes.data[0]?.OrderID || orderRes.data[0]?.orderID
        } else if (typeof orderRes.data === 'object') {
          orderId = orderRes.data.OrderID || orderRes.data.orderID || orderRes.data.id
        } else if (typeof orderRes.data === 'number') {
          orderId = orderRes.data
        }
      }

      if (!orderId) {
        alert('Order created but could not retrieve order ID. Please refresh the orders page.')
        navigate('/orders')
        return
      }

      let failedItems = []
      for (const item of cart) {
        try {
          await orderService.createOrderItem({
            OrderID: orderId,
            MenuItemID: item.MenuItemID,
            Quantity: item.Quantity
          })
        } catch (err) {
          failedItems.push(item.MenuItemName)
          console.log(err)
        }
      }

      if (failedItems.length > 0) {
        alert(`Order created but some items failed to add: ${failedItems.join(', ')}`)
      } else {
        alert('Order created successfully!')
      }

      navigate('/orders')
    } catch (err) {
      let errorMsg = 'Failed to create order. '

      if (err.response?.data?.message) {
        errorMsg += err.response.data.message
      } else if (err.message) {
        errorMsg += err.message
      } else {
        errorMsg += 'Please check your connection and try again.'
      }

      alert(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white mb-6">New Order</h1>

        {error && (
          <div className="bg-red-900/20 border border-red-500/30 text-red-400 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {dataLoading ? (
          <div className="text-center text-white py-8">Loading tables and menu...</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="mb-4">
                <label className="block text-white mb-2">Select Table</label>
                <select
                  value={selectedTable}
                  onChange={(e) => setSelectedTable(e.target.value)}
                  className="w-full bg-white text-gray-900 rounded px-3 py-2 border border-white/10"
                >
                  <option value="">Choose a table</option>
                  {tables.filter(t => t.TableStatus === 'free').map(table => (
                    <option key={table.TableID} value={table.TableID}>
                      Table {table.TableNumber} (Capacity: {table.TableCapacity})
                    </option>
                  ))}
                </select>
                {tables.filter(t => t.TableStatus === 'free').length === 0 && (
                  <p className="text-yellow-400 text-sm mt-2">No free tables available</p>
                )}
              </div>

              <h2 className="text-xl font-semibold text-white mb-4">Menu</h2>
              {menuItems.length === 0 ? (
                <p className="text-gray-400">No menu items available</p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {menuItems.map(item => (
                    <div
                      key={item.MenuItemID}
                      className="bg-white/5 p-4 rounded border border-white/10 cursor-pointer hover:bg-white/10 transition"
                      onClick={() => addToCart(item)}
                    >
                      <h3 className="text-white font-semibold">{item.MenuItemName}</h3>
                      <p className="text-indigo-400 font-bold">${item.MenuItemPrice}</p>
                      <p className="text-gray-400 text-xs">{item.MenuCategoryName}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white/5 p-4 rounded border border-white/10 h-fit">
              <h2 className="text-xl font-semibold text-white mb-4">Cart</h2>
              {cart.length === 0 ? (
                <p className="text-gray-400">No items added</p>
              ) : (
                <>
                  {cart.map(item => (
                    <div key={item.MenuItemID} className="flex justify-between items-center mb-3 pb-3 border-b border-white/10">
                      <div className="flex-1">
                        <p className="text-white font-semibold">{item.MenuItemName}</p>
                        <p className="text-gray-400 text-sm">${item.MenuItemPrice} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.MenuItemID, item.Quantity - 1)}
                          className="bg-red-600 text-white px-2 py-1 rounded text-sm hover:bg-red-700"
                        >
                          -
                        </button>
                        <span className="text-white">{item.Quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.MenuItemID, item.Quantity + 1)}
                          className="bg-green-600 text-white px-2 py-1 rounded text-sm hover:bg-green-700"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex justify-between text-xl font-bold text-white mb-4">
                      <span>Total:</span>
                      <span>${getTotal()}</span>
                    </div>
                    <button
                      onClick={handleSubmit}
                      disabled={loading || !selectedTable || cart.length === 0}
                      className="w-full bg-indigo-600 text-white py-3 rounded hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      {loading ? 'Creating Order...' : 'Place Order'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default OrderForm