import api from '../utils/axios';

export const orderService = {
  getAll: async () => {
    const response = await api.get('/orders');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  getByTable: async (tableId) => {
    const response = await api.get(`/orders/table/${tableId}`);
    return response.data;
  },

  create: async (orderData) => {
    const response = await api.post('/orders', orderData);
    return response.data;
  },

  update: async (id, orderData) => {
    const response = await api.patch(`/orders/${id}`, orderData);
    return response.data;
  },

  updateStatus: async (id, status) => {
    const response = await api.patch(`/orders/${id}`, { OrderStatus: status });
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/orders/${id}`);
    return response.data;
  },

  // Order Items CRUD operations
  getOrderItems: async () => {
    const response = await api.get('/order-items');
    return response.data;
  },

  getOrderItem: async (id) => {
    const response = await api.get(`/order-items/${id}`);
    return response.data;
  },

  getOrderItemsByOrder: async (orderId) => {
    const response = await api.get(`/order-items/order/${orderId}`);
    return response.data;
  },

  createOrderItem: async (orderItemData) => {
    const response = await api.post('/order-items', orderItemData);
    return response.data;
  },

  updateOrderItem: async (id, orderItemData) => {
    const response = await api.patch(`/order-items/${id}`, orderItemData);
    return response.data;
  },

  deleteOrderItem: async (id) => {
    const response = await api.delete(`/order-items/${id}`);
    return response.data;
  },
};