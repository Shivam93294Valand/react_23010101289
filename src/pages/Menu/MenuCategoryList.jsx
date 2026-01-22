import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMenuCategories, deleteMenuCategory } from '../../services/menuService'
import Layout from '../../components/Layout/Layout'
import { useAuth } from '../../context/AuthContext'

const MenuCategoryList = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await getMenuCategories()
      if (!response.error) {
        setCategories(response.data || [])
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return
    try {
      await deleteMenuCategory(id)
      setCategories(prev => prev.filter(c => c.MenuCategoryID !== id))
    } catch (err) {
      console.error(err)
      alert('Failed to delete category')
    }
  }

  if (loading) return <Layout><p className="text-white">Loading categories...</p></Layout>

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">Menu Categories</h1>
          {user?.UserRole === 'manager' && (
            <button
              onClick={() => navigate('/menu-categories/new')}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Add Category
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map(category => (
            <div key={category.MenuCategoryID} className="bg-white/5 p-4 rounded-lg border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-2">{category.MenuCategoryName}</h3>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => navigate(`/menu-items?category=${category.MenuCategoryID}`)}
                  className="flex-1 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                >
                  View Items
                </button>
                {user?.UserRole === 'manager' && (
                  <>
                    <button
                      onClick={() => navigate(`/menu-categories/${category.MenuCategoryID}`)}
                      className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(category.MenuCategoryID)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {categories.length === 0 && (
          <p className="text-center text-gray-400 mt-8">No categories found</p>
        )}
      </div>
    </Layout>
  )
}

export default MenuCategoryList