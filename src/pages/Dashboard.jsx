import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout/Layout'
import { useAuth } from '../context/AuthContext'
import { getTables } from '../services/tableService'
import { orderService } from '../services/orderService'
import { getMenuItems } from '../services/menuService'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalTables: 0,
    freeTables: 0,
    occupiedTables: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalMenuItems: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [tablesRes, ordersRes, menuRes] = await Promise.all([
        getTables(),
        orderService.getAll(),
        getMenuItems()
      ])

      const tables = tablesRes.data || []
      const orders = ordersRes.data || []

      setStats({
        totalTables: tables.length,
        freeTables: tables.filter(t => t.TableStatus === 'free').length,
        occupiedTables: tables.filter(t => t.TableStatus === 'occupied').length,
        totalOrders: orders.length,
        pendingOrders: orders.filter(o => o.OrderStatus === 'pending').length,
        totalMenuItems: menuRes.data?.length || 0
      })
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white">Welcome, {user?.UserName}!</h1>
          <p className="text-gray-400 mt-1">Role: {user?.UserRole}</p>
        </div>

        {loading ? (
          <p className="text-white">Loading stats...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-linner-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300 text-sm">Total Tables</p>
                  <p className="text-3xl font-bold text-white mt-2">{stats.totalTables}</p>
                </div>
                <div className="bg-blue-500/30 p-3 rounded-full">
                  <svg className="w-8 h-8 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="mt-4 flex gap-4 text-sm">
                <span className="text-green-400">Free: {stats.freeTables}</span>
                <span className="text-red-400">Occupied: {stats.occupiedTables}</span>
              </div>
            </div>

            <div className="bg-linner-to-br from-green-500/20 to-green-600/20 border border-green-500/30 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300 text-sm">Total Orders</p>
                  <p className="text-3xl font-bold text-white mt-2">{stats.totalOrders}</p>
                </div>
                <div className="bg-green-500/30 p-3 rounded-full">
                  <svg className="w-8 h-8 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <div className="mt-4">
                <span className="text-yellow-400 text-sm">Pending: {stats.pendingOrders}</span>
              </div>
            </div>

            <div className="bg-linner-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300 text-sm">Menu Items</p>
                  <p className="text-3xl font-bold text-white mt-2">{stats.totalMenuItems}</p>
                </div>
                <div className="bg-purple-500/30 p-3 rounded-full">
                  <svg className="w-8 h-8 text-purple-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 bg-white/5 border border-white/10 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {['manager', 'waiter'].includes(user?.UserRole) && (
              <a href="/orders/new" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg text-center transition">
                Create New Order
              </a>
            )}
            <a href="/tables" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg text-center transition">
              View Tables
            </a>
            <a href="/orders" className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg text-center transition">
              View Orders
            </a>
            {user?.UserRole === 'manager' && (
              <a href="/menu-items" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg text-center transition">
                Manage Menu
              </a>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Dashboard