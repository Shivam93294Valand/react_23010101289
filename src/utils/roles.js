export const ROLES = {
  MANAGER: 'manager',
  WAITER: 'waiter',
  CHEF: 'chef',
  CASHIER: 'cashier'
}

export const getUserRole = (user) => {
  return user?.UserRole || null
}

export const hasRole = (user, allowedRoles) => {
  if (!user || !user.UserRole) return false
  if (!Array.isArray(allowedRoles)) allowedRoles = [allowedRoles]
  return allowedRoles.includes(user.UserRole)
}

export const isManager = (user) => {
  return user?.UserRole === ROLES.MANAGER
}

export const isWaiter = (user) => {
  return user?.UserRole === ROLES.WAITER
}

export const isChef = (user) => {
  return user?.UserRole === ROLES.CHEF
}

export const isCashier = (user) => {
  return user?.UserRole === ROLES.CASHIER
}

export const canCreateOrder = (user) => {
  return hasRole(user, [ROLES.MANAGER, ROLES.WAITER])
}

export const canManageTables = (user) => {
  return hasRole(user, [ROLES.MANAGER])
}

export const canUpdateTableStatus = (user) => {
  return hasRole(user, [ROLES.MANAGER, ROLES.CASHIER])
}

export const canManageMenu = (user) => {
  return hasRole(user, [ROLES.MANAGER])
}

export const canUpdateOrderStatus = (user) => {
  return hasRole(user, [ROLES.MANAGER, ROLES.CHEF, ROLES.CASHIER])
}

export const canDeleteOrder = (user) => {
  return hasRole(user, [ROLES.MANAGER])
}