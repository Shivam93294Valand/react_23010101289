import api from '../utils/axios'

export async function getTables() {
  const res = await api.get('/tables')
  return res.data
}

export async function getTable(id) {
  const res = await api.get(`/tables/${id}`)
  return res.data
}

export async function createTable(payload) {
  const res = await api.post('/tables', payload)
  return res.data
}

export async function updateTable(id, payload) {
  const res = await api.patch(`/tables/${id}`, payload)
  return res.data
}

export async function deleteTable(id) {
  const res = await api.delete(`/tables/${id}`)
  return res.data
}
