import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_BASE_URL } from './../config/api'
import axios from 'axios'
import { setToken } from './../services/authService'

const Register = () => {
  const navigate = useNavigate()
  const [newUser, setNewUser] = useState({
    UserName: '',
    Password: '',
    UserRole: '',
    RestaurantID: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setNewUser(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newUser.RestaurantID) {
      alert('RestaurantID is required')
      return
    }

    const payload = {
      UserName: newUser.UserName,
      Password: newUser.Password,
      UserRole: newUser.UserRole,
      RestaurantID: Number(newUser.RestaurantID)
    }

    setLoading(true)
    try {
      const response = await axios.post(`${API_BASE_URL}/users/signup`, payload)
      const returnedToken = response?.data?.token || response?.data?.accessToken || response?.data?.data?.token

      if (returnedToken) {
        setToken(returnedToken)
        alert('Registration successful! Redirecting to dashboard...')
        navigate('/dashboard')
      } else {
        alert('Registered successfully!')
        setNewUser({ UserName: '', Password: '', UserRole: '', RestaurantID: '' })
      }
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.message || err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const roles = ['manager', 'waiter', 'chef', 'cashier']

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-black h-screen">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <img
          alt="Restaurant POS"
          src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
          className="mx-auto h-10 w-auto"
        />
        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Create your account</h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="UserName" className="block text-sm/6 font-medium text-gray-100">
              Username
            </label>
            <div className="mt-2">
              <input
                id="UserName"
                name="UserName"
                type="text"
                required
                value={newUser.UserName}
                onChange={handleChange}
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              />
            </div>
          </div>

          <div>
            <label htmlFor="Password" className="block text-sm/6 font-medium text-gray-100">
              Password
            </label>
            <div className="mt-2">
              <input
                id="Password"
                name="Password"
                type="password"
                required
                value={newUser.Password}
                onChange={handleChange}
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              />
            </div>
          </div>

          <div>
            <label htmlFor="UserRole" className="block text-sm/6 font-medium text-gray-100">Role</label>
            <div className="mt-2 relative">
              <select
                id="UserRole"
                name="UserRole"
                value={newUser.UserRole}
                onChange={handleChange}
                required
                className="block w-full rounded-md bg-white px-3 py-2 text-base text-gray-900 border border-white/10 focus:outline-0 focus:ring-2 focus:ring-indigo-500 sm:text-sm/6 appearance-none pr-10"
              >
                <option value="" disabled>Select a role</option>
                {roles.map(role => (
                  <option key={role} value={role} className="bg-white text-gray-900">
                    {role.charAt(0).toUpperCase() + role.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="RestaurantID" className="block text-sm/6 font-medium text-gray-100">Restaurant ID</label>
            <div className="mt-2">
              <input
                id="RestaurantID"
                name="RestaurantID"
                type="number"
                required
                value={newUser.RestaurantID}
                onChange={handleChange}
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-50"
            >
              {loading ? 'Registering...' : 'Register'}
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm/6 text-gray-400">
          Already have an account?{' '}
          <a href="/login" className="font-semibold text-indigo-400 hover:text-indigo-300">Login</a>
        </p>
      </div>
    </div>
  )
}

export default Register