import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getMenuItems, getMenuItemsByCategory, deleteMenuItem } from '../../services/menuService'
import Layout from '../../components/Layout/Layout'
import { useAuth } from '../../context/AuthContext'

const MenuItemList = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { user } = useAuth()
  const [searchParams] = useSearchParams()
  const categoryId = searchParams.get('category')

  useEffect(() => {
    fetchItems()
  }, [categoryId])

  const fetchItems = async () => {
    try {
      const response = categoryId
        ? await getMenuItemsByCategory(categoryId)
        : await getMenuItems()
      if (!response.error) {
        setItems(response.data || [])
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return
    try {
      await deleteMenuItem(id)
      setItems(prev => prev.filter(i => i.MenuItemID !== id))
    } catch (err) {
      console.error(err)
      alert('Failed to delete item')
    }
  }

  if (loading) return <Layout><p className="text-white">Loading menu items...</p></Layout>

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">Menu Items</h1>
          {user?.UserRole === 'manager' && (
            <button
              onClick={() => navigate('/menu-items/new')}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Add Item
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.map(item => (
            <div key={item.MenuItemID} className="bg-white/5 p-4 rounded-lg border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-2">{item.MenuItemName}</h3>
              <p className="text-indigo-400 font-bold text-xl mb-2">${item.MenuItemPrice}</p>
              <p className="text-gray-400 text-sm mb-4">{item.MenuCategoryName}</p>
              {user?.UserRole === 'manager' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/menu-items/${item.MenuItemID}`)}
                    className="flex-1 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.MenuItemID)}
                    className="flex-1 bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {items.length === 0 && (
          <p className="text-center text-gray-400 mt-8">No items found</p>
        )}
      </div>
    </Layout>
  )
}

export default MenuItemList
