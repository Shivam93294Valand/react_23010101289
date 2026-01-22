import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getMenuCategory, createMenuCategory, updateMenuCategory } from '../../services/menuService'
import Layout from '../../components/Layout/Layout'

const MenuCategoryForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id
  const [form, setForm] = useState({
    MenuCategoryName: '',
    MenuCategoryImagePath: ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isEdit) {
      fetchCategory()
    }
  }, [id])

  const fetchCategory = async () => {
    try {
      const response = await getMenuCategory(id)
      if (!response.error && response.data) {
        setForm({
          MenuCategoryName: response.data.MenuCategoryName || '',
          MenuCategoryImagePath: response.data.MenuCategoryImagePath || ''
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
        MenuCategoryName: form.MenuCategoryName,
        MenuCategoryImagePath: form.MenuCategoryImagePath
      }

      if (isEdit) {
        await updateMenuCategory(id, payload)
      } else {
        await createMenuCategory(payload)
      }
      navigate('/menu-categories')
    } catch (err) {
      console.error(err)
      alert('Failed to save category')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="p-6 max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6">{isEdit ? 'Edit Category' : 'Create Category'}</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-200 mb-2">Category Name</label>
            <input
              name="MenuCategoryName"
              type="text"
              required
              value={form.MenuCategoryName}
              onChange={handleChange}
              className="block w-full rounded bg-white/5 px-3 py-2 text-white border border-white/10"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">Image Path</label>
            <input
              name="MenuCategoryImagePath"
              type="text"
              value={form.MenuCategoryImagePath}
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
              onClick={() => navigate('/menu-categories')}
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

export default MenuCategoryForm
