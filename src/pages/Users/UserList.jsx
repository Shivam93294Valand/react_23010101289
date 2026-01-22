import React, { useEffect, useState } from 'react'
import { getUsers, deleteUser } from '../../services/userService'
import { useNavigate } from 'react-router-dom'
import Layout from '../../components/Layout/Layout'

const UserList = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    getUsers()
      .then(res => { if (mounted) setUsers(res.data || []) })
      .catch(err => console.error(err))
      .finally(() => mounted && setLoading(false))
    return () => { mounted = false }
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return
    try {
      await deleteUser(id)
      setUsers(prev => prev.filter(u => u.UserID !== id))
    } catch (err) {
      console.error(err)
      alert('Failed to delete user')
    }
  }

  if (loading) return <Layout><p className="text-center text-gray-300">Loading users...</p></Layout>

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">Users</h1>
          <button onClick={() => navigate('/users/new')} className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Add User</button>
        </div>
        <div className="overflow-auto rounded bg-white/5">
          <table className="min-w-full text-left text-sm text-white">
            <thead className="bg-white/10">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Username</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Restaurant</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.UserID} className="border-t border-white/10">
                  <td className="px-4 py-3">{u.UserID}</td>
                  <td className="px-4 py-3">{u.UserName}</td>
                  <td className="px-4 py-3">{u.UserRole}</td>
                  <td className="px-4 py-3">{u.RestaurantID}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => navigate(`/users/${u.UserID}`)} className="text-indigo-400 mr-3 hover:text-indigo-300">Edit</button>
                    <button onClick={() => handleDelete(u.UserID)} className="text-red-400 hover:text-red-300">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {users.length === 0 && (
          <p className="text-center text-gray-400 mt-8">No users found</p>
        )}
      </div>
    </Layout>
  )
}

export default UserList