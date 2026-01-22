import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getTable, createTable, updateTable } from '../../services/tableService'
import Layout from '../../components/Layout/Layout'

const TableForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id
  const [form, setForm] = useState({
    TableNumber: '',
    TableCapacity: '',
    TableStatus: 'free'
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isEdit) {
      fetchTable()
    }
  }, [id])

  const fetchTable = async () => {
    try {
      const response = await getTable(id)
      if (!response.error && response.data) {
        setForm({
          TableNumber: response.data.TableNumber || '',
          TableCapacity: response.data.TableCapacity || '',
          TableStatus: response.data.TableStatus || 'free'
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
        TableNumber: Number(form.TableNumber),
        TableCapacity: Number(form.TableCapacity),
        TableStatus: form.TableStatus
      }

      if (isEdit) {
        await updateTable(id, payload)
      } else {
        await createTable(payload)
      }
      navigate('/tables')
    } catch (err) {
      console.error(err)
      alert('Failed to save table')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="p-6 max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6">{isEdit ? 'Edit Table' : 'Create Table'}</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-200 mb-2">Table Number</label>
            <input
              name="TableNumber"
              type="number"
              required
              value={form.TableNumber}
              onChange={handleChange}
              className="block w-full rounded bg-white/5 px-3 py-2 text-white border border-white/10"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">Capacity</label>
            <input
              name="TableCapacity"
              type="number"
              required
              value={form.TableCapacity}
              onChange={handleChange}
              className="block w-full rounded bg-white/5 px-3 py-2 text-white border border-white/10"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">Status</label>
            <select
              name="TableStatus"
              value={form.TableStatus}
              onChange={handleChange}
              className="block w-full rounded bg-white px-3 py-2 text-gray-900 border border-white/10"
            >
              <option value="free">Free</option>
              <option value="occupied">Occupied</option>
            </select>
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
              onClick={() => navigate('/tables')}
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

export default TableForm
