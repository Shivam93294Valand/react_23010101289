import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getMenuItem, createMenuItem, updateMenuItem, getMenuCategories } from '../../services/menuService'
import Layout from '../../components/Layout/Layout'

const MenuItemForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    MenuItemName: '',
    MenuItemPrice: '',
    MenuCategoryID: '',
    MenuItemImagePath: ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchCategories()
    if (isEdit) fetchItem()
  }, [id])

  const fetchCategories = async () => {
    try {
      const response = await getMenuCategories()
      if (!response.error) setCategories(response.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  const fetchItem = async () => {
    try {
      const response = await getMenuItem(id)
      if (!response.error && response.data) {
        setForm({
          MenuItemName: response.data.MenuItemName || '',
          MenuItemPrice: response.data.MenuItemPrice || '',
          MenuCategoryID: response.data.MenuCategoryID || '',
          MenuItemImagePath: response.data.MenuItemImagePath || ''
        })
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const payload = {
        MenuItemName: form.MenuItemName,
        MenuItemPrice: Number(form.MenuItemPrice),
        MenuCategoryID: Number(form.MenuCategoryID),
        MenuItemImagePath: form.MenuItemImagePath
      }

      if (isEdit) {
        await updateMenuItem(id, payload)
      } else {
        await createMenuItem(payload)
      }
      navigate('/menu-items')
    } catch (err) {
      console.error(err)
      alert('Failed to save menu item')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="p-6 max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6">{isEdit ? 'Edit Menu Item' : 'Create Menu Item'}</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-200 mb-2">Item Name</label>
            <input
              name="MenuItemName"
              type="text"
              required
              value={form.MenuItemName}
              onChange={handleChange}
              className="block w-full rounded bg-white/5 px-3 py-2 text-white border border-white/10"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">Price</label>
            <input
              name="MenuItemPrice"
              type="number"
              step="0.01"
              required
              value={form.MenuItemPrice}
              onChange={handleChange}
              className="block w-full rounded bg-white/5 px-3 py-2 text-white border border-white/10"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">Category</label>
            <select
              name="MenuCategoryID"
              value={form.MenuCategoryID}
              onChange={handleChange}
              required
              className="block w-full rounded bg-white px-3 py-2 text-gray-900 border border-white/10"
            >
              <option value="">Select a category</option>
              {categories.map(cat => (
                <option key={cat.MenuCategoryID} value={cat.MenuCategoryID}>
                  {cat.MenuCategoryName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">Image Path (optional)</label>
            <input
              name="MenuItemImagePath"
              type="text"
              value={form.MenuItemImagePath}
              onChange={handleChange}
              className="block w-full rounded bg-white/5 px-3 py-2 text-white border border-white/10"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 px-4 py-2 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/menu-items')}
              className="bg-gray-600 px-4 py-2 text-white rounded hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Layout>
  )
}

export default MenuItemForm
