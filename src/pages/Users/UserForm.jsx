import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getUser, createUser, updateUser, updatePassword } from '../../services/userService'
import Layout from '../../components/Layout/Layout'

const UserForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id
  const [form, setForm] = useState({ UserName: '', UserRole: 'waiter' })
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!isEdit) return
    let mounted = true
    getUser(id)
      .then(res => {
        if (mounted) setForm({ UserName: res.data?.UserName || '', UserRole: res.data?.UserRole || 'waiter' })
      })
      .catch(err => console.error(err))
    return () => { mounted = false }
  }, [id, isEdit])

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (isEdit) {
        await updateUser(id, 
          {
            UserName: form.UserName, 
            UserRole: form.UserRole 
          })
      } else {
        await createUser({ 
          UserName: form.UserName, 
          Password: password, 
          UserRole: form.UserRole 
        })
      }
      navigate('/users')
    } catch (err) {
      console.error(err)
      alert('Failed to save user')
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordUpdate = async () => {
    if (!password) return alert('Enter a password')
    try {
      await updatePassword(id, password)
      alert('Password updated')
      setPassword('')
    } catch (err) {
      console.error(err)
      alert('Failed to update password')
    }
  }

  return (
    <Layout>
      <div className="p-6 max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6">{isEdit ? 'Edit User' : 'Create User'}</h1>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-200 mb-2">Username</label>
            <input name="UserName" value={form.UserName} onChange={handleChange} className="block w-full rounded bg-white/5 px-3 py-2 text-white border border-white/10" />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">Role</label>
            <select name="UserRole" value={form.UserRole} onChange={handleChange} className="block w-full rounded bg-white px-3 py-2 text-gray-900 border border-white/10">
              <option value="manager">Manager</option>
              <option value="waiter">Waiter</option>
              <option value="chef">Chef</option>
              <option value="cashier">Cashier</option>
            </select>
          </div>

          {!isEdit && (
            <div>
              <label className="block text-sm text-gray-200 mb-2">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="block w-full rounded bg-white/5 px-3 py-2 text-white border border-white/10" />
            </div>
          )}

          <div className="flex items-center gap-2 pt-4">
            <button type="submit" disabled={loading} className="bg-indigo-600 px-4 py-2 text-white rounded hover:bg-indigo-700 disabled:opacity-50">{loading ? 'Saving...' : 'Save'}</button>
            <button type="button" onClick={() => navigate('/users')} className="bg-gray-600 px-4 py-2 text-white rounded hover:bg-gray-700">Cancel</button>
          </div>

          {isEdit && (
            <div className="mt-6 pt-6 border-t border-white/10">
              <label className="block text-sm text-gray-200 mb-2">Change Password</label>
              <div className="flex gap-2">
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="New password" className="block w-full rounded bg-white/5 px-3 py-2 text-white border border-white/10" />
                <button type="button" onClick={handlePasswordUpdate} className="bg-emerald-600 px-4 py-2 text-white rounded hover:bg-emerald-700">Update</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </Layout>
  )
}

export default UserForm