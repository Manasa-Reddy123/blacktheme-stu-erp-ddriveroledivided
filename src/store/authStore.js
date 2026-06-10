import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      role: null,
      isAuthenticated: false,

      setAuth: (user, token, role) =>
        set({ user, token, role, isAuthenticated: true }),

      clearAuth: () =>
        set({ user: null, token: null, role: null, isAuthenticated: false }),
    }),
    { name: 'edu-erp-auth' }
  )
);

export default useAuthStore;
