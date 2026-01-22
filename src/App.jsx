import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from "./pages/Login.jsx";
import Register from './pages/Register.jsx';
import UserList from './pages/Users/UserList.jsx';
import UserForm from './pages/Users/UserForm.jsx';
import Dashboard from './pages/Dashboard.jsx';
import TableList from './pages/Tables/TableList.jsx';
import TableForm from './pages/Tables/TableForm.jsx';
import MenuCategoryList from './pages/Menu/MenuCategoryList.jsx';
import MenuCategoryForm from './pages/Menu/MenuCategoryForm.jsx';
import MenuItemList from './pages/Menu/MenuItemList.jsx';
import MenuItemForm from './pages/Menu/MenuItemForm.jsx';
import OrderList from './pages/Orders/OrderList.jsx';
import OrderForm from './pages/Orders/OrderForm.jsx';
import OrderDetails from './pages/Orders/OrderDetails.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

const App = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            <Route path="/users" element={
              <ProtectedRoute allowedRoles={['manager']}>
                <UserList />
              </ProtectedRoute>
            } />
            <Route path="/users/new" element={
              <ProtectedRoute allowedRoles={['manager']}>
                <UserForm />
              </ProtectedRoute>
            } />
            <Route path="/users/:id" element={
              <ProtectedRoute allowedRoles={['manager']}>
                <UserForm />
              </ProtectedRoute>
            } />

            <Route path="/tables" element={
              <ProtectedRoute>
                <TableList />
              </ProtectedRoute>
            } />
            <Route path="/tables/new" element={
              <ProtectedRoute allowedRoles={['manager']}>
                <TableForm />
              </ProtectedRoute>
            } />
            <Route path="/tables/:id" element={
              <ProtectedRoute allowedRoles={['manager']}>
                <TableForm />
              </ProtectedRoute>
            } />

            <Route path="/menu-categories" element={
              <ProtectedRoute>
                <MenuCategoryList />
              </ProtectedRoute>
            } />
            <Route path="/menu-categories/new" element={
              <ProtectedRoute allowedRoles={['manager']}>
                <MenuCategoryForm />
              </ProtectedRoute>
            } />
            <Route path="/menu-categories/:id" element={
              <ProtectedRoute allowedRoles={['manager']}>
                <MenuCategoryForm />
              </ProtectedRoute>
            } />

            <Route path="/menu-items" element={
              <ProtectedRoute>
                <MenuItemList />
              </ProtectedRoute>
            } />
            <Route path="/menu-items/new" element={
              <ProtectedRoute allowedRoles={['manager']}>
                <MenuItemForm />
              </ProtectedRoute>
            } />
            <Route path="/menu-items/:id" element={
              <ProtectedRoute allowedRoles={['manager']}>
                <MenuItemForm />
              </ProtectedRoute>
            } />

            <Route path="/orders" element={
              <ProtectedRoute>
                <OrderList />
              </ProtectedRoute>
            } />
            <Route path="/orders/new" element={
              <ProtectedRoute allowedRoles={['manager', 'waiter']}>
                <OrderForm />
              </ProtectedRoute>
            } />
            <Route path="/orders/:id" element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            } />
        </Routes>
    </BrowserRouter>
  )
}

export default App