export const ORDER_STATUS = {
  PENDING: 'pending',
  PREPARING: 'preparing',
  SERVED: 'served',
  PAID: 'paid'
}

export const TABLE_STATUS = {
  FREE: 'free',
  OCCUPIED: 'occupied'
}

export const USER_ROLES = {
  MANAGER: 'manager',
  WAITER: 'waiter',
  CHEF: 'chef',
  CASHIER: 'cashier'
}

export const ORDER_STATUS_COLORS = {
  pending: 'bg-yellow-600',
  preparing: 'bg-blue-600',
  served: 'bg-green-600',
  paid: 'bg-gray-600'
}

export const TABLE_STATUS_COLORS = {
  free: 'bg-green-600',
  occupied: 'bg-red-600'
}

export const ROLE_LABELS = {
  manager: 'Manager',
  waiter: 'Waiter',
  chef: 'Chef',
  cashier: 'Cashier'
}

export const API_MESSAGES = {
  SUCCESS: 'Operation successful',
  ERROR: 'An error occurred',
  UNAUTHORIZED: 'Please login to continue',
  FORBIDDEN: 'You do not have permission to perform this action',
  NOT_FOUND: 'Resource not found',
  SERVER_ERROR: 'Server error, please try again later'
}