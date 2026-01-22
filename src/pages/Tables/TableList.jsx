import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTables, deleteTable, updateTable } from '../../services/tableService'
import Layout from '../../components/Layout/Layout'
import { useAuth } from '../../context/AuthContext'

const TableList = () => {
  const [tables, setTables] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    fetchTables()
  }, [])

  const fetchTables = async () => {
    try {
      const response = await getTables()
      if (!response.error) {
        setTables(response.data || [])
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this table?')) return
    try {
      await deleteTable(id)
      setTables(prev => prev.filter(t => t.TableID !== id))
    } catch (err) {
      console.error(err)
      alert('Failed to delete table')
    }
  }

  const handleStatusToggle = async (table) => {
    const newStatus = table.TableStatus === 'free' ? 'occupied' : 'free'
    try {
      await updateTable(table.TableID, { TableStatus: newStatus })
      fetchTables()
    } catch (err) {
      console.error(err)
      alert('Failed to update table status')
    }
  }

  if (loading) return <Layout><p className="text-white">Loading tables...</p></Layout>

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">Tables</h1>
          {user?.UserRole === 'manager' && (
            <button
              onClick={() => navigate('/tables/new')}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Add Table
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tables.map(table => (
            <div
              key={table.TableID}
              className={`p-6 rounded-lg ${table.TableStatus === 'free' ? 'bg-green-900/20 border-green-500' : 'bg-red-900/20 border-red-500'} border`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">Table {table.TableNumber}</h3>
                  <p className="text-gray-400">Capacity: {table.TableCapacity}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${table.TableStatus === 'free' ? 'bg-green-600' : 'bg-red-600'} text-white`}>
                  {table.TableStatus}
                </span>
              </div>

              <div className="flex gap-2">
                {user?.UserRole === 'manager' && (
                  <>
                    <button
                      onClick={() => navigate(`/tables/${table.TableID}`)}
                      className="flex-1 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(table.TableID)}
                      className="flex-1 bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </>
                )}
                {['manager', 'cashier'].includes(user?.UserRole) && (
                  <button
                    onClick={() => handleStatusToggle(table)}
                    className="flex-1 bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
                  >
                    Toggle Status
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {tables.length === 0 && (
          <p className="text-center text-gray-400 mt-8">No tables found</p>
        )}
      </div>
    </Layout>
  )
}

export default TableList