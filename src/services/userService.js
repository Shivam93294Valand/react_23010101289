import api from '../utils/axios'

export async function getUsers() {
  const res = await api.get('/users')
  return res.data
}

export async function getUser(id) {
  const res = await api.get(`/users/${id}`)
  return res.data
}

export async function createUser(payload) {
  const res = await api.post('/users', payload)
  return res.data
}

export async function updateUser(id, payload) {
  const res = await api.patch(`/users/${id}`, payload)
  return res.data
}

export async function deleteUser(id) {
  const res = await api.delete(`/users/${id}`)
  return res.data
}

export async function updatePassword(id, password) {
  const res = await api.post(`/users/updatePassword/${id}`, { Password: password })
  return res.data
}
