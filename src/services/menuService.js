import api from '../utils/axios'

export async function getMenuCategories() {
  const res = await api.get('/menu-categories')
  return res.data
}

export async function getMenuCategory(id) {
  const res = await api.get(`/menu-categories/${id}`)
  return res.data
}

export async function createMenuCategory(payload) {
  const res = await api.post('/menu-categories', payload)
  return res.data
}

export async function updateMenuCategory(id, payload) {
  const res = await api.patch(`/menu-categories/${id}`, payload)
  return res.data
}

export async function deleteMenuCategory(id) {
  const res = await api.delete(`/menu-categories/${id}`)
  return res.data
}

export async function getMenuItems() {
  const res = await api.get('/menu-items')
  return res.data
}

export async function getMenuItem(id) {
  const res = await api.get(`/menu-items/${id}`)
  return res.data
}

export async function getMenuItemsByCategory(categoryId) {
  const res = await api.get(`/menu-items/category/${categoryId}`)
  return res.data
}

export async function createMenuItem(payload) {
  const res = await api.post('/menu-items', payload)
  return res.data
}

export async function updateMenuItem(id, payload) {
  const res = await api.patch(`/menu-items/${id}`, payload)
  return res.data
}

export async function deleteMenuItem(id) {
  const res = await api.delete(`/menu-items/${id}`)
  return res.data
}
