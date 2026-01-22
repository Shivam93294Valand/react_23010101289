import axios from 'axios';

const STORAGE_KEY = 'jwtToken';
let token = null;

try {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    token = stored;
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
} catch (err) {
  token = null;
  console.log("Error: ", err);
}

export function setToken(nextToken) {
  token = nextToken || null;
  try {
    if (token) {
      localStorage.setItem(STORAGE_KEY, token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      localStorage.removeItem(STORAGE_KEY);
      delete axios.defaults.headers.common['Authorization'];
    }
  } catch (err) {
    console.warn('authService: failed to persist token', err);
  }
}

export function getToken() {
  if (token) return token;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      token = stored;
      return token;
    }
  } catch (err) {
    console.log("Error: ", err);
  }
  return null;
}

export function clearToken() {
  token = null;
  try { 
    localStorage.removeItem(STORAGE_KEY); 
  } catch (e) {
    console.warn('Failed to remove token from storage', e);
  }
  delete axios.defaults.headers.common['Authorization'];
}

export function getUserFromToken() {
  const currentToken = getToken();
  if (!currentToken) return null;

  try {
    const parts = currentToken.split('.');
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1]));
    return payload.data || null;
  } catch (err) {
    console.error('Failed to decode token', err);
    return null;
  }
}
  try { 
    delete axios.defaults.headers.common['Authorization']; 
} catch (e) {
    console.log("Error: ", e);
}

export function isAuthenticated() {
  return !!getToken();
}