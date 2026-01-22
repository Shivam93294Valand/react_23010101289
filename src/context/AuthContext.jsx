import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../utils/axios';
import { setToken as persistToken, getToken as readToken, clearToken as removeToken } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    return {
      user: null,
      loading: false,
      login: async (username, password) => {
        try {
          const response = await api.post('/users/login', { UserName: username, Password: password });
          if (!response.data.error) {
            const token = response.data.data.token;
            persistToken(token);
            try { 
              const payload = JSON.parse(atob(token.split('.')[1])); 
              return { 
                success: true, 
                user: payload.data 
              }; 
            } 
            catch (e) {
               return {
                 success: true 
                }; 
              }
          }
          return { success: false, message: response.data.message };
        } catch (error) {
          return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
      },
      logout: () => { removeToken(); }
    };
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = readToken();
    if (token) {
      try { const payload = JSON.parse(atob(token.split('.')[1])); setUser(payload.data); } catch (error) { persistToken(null); }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const response = await api.post('/users/login', { UserName: username, Password: password });
      if (!response.data.error) {
        const token = response.data.data.token;
        persistToken(token);
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser(payload.data);
        return { success: true };
      }
      return { success: false, message: response.data.message };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  };

  const logout = () => { persistToken(null); setUser(null); };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};