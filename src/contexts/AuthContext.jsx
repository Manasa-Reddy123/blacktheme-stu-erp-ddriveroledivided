import React, { createContext, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { setAuth, clearAuth } = useAuthStore();
  const navigate = useNavigate();

  const login = (user, token, role) => {
    setAuth(user, token, role);
    navigate(`/${role}/dashboard`, { replace: true });
  };

  const logout = () => {
    clearAuth();
    navigate('/login', { replace: true });
  };

  return (
    <AuthContext.Provider value={{ login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthActions() {
  return useContext(AuthContext);
}
