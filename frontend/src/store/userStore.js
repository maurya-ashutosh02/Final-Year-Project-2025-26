import { create } from 'zustand';
import { authAPI } from '../utils/api';

const useUserStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  loading: false,

  // Set user details after fetching or login
  setUser: (user) => set({ user, isAuthenticated: true }),

  // Save token (and persist in localStorage)
  setToken: (token) => {
    localStorage.setItem('token', token);
    set({ token, isAuthenticated: true });
  },

  // Fetch profile using JWT token
  fetchUser: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      set({ user: null, isAuthenticated: false });
      return;
    }

    try {
      set({ loading: true });
      const res = await authAPI.getProfile();
      set({ user: res.data.user, isAuthenticated: true, loading: false });
    } catch (err) {
      console.error('❌ JWT invalid or expired:', err);
      localStorage.removeItem('token');
      set({ user: null, token: null, isAuthenticated: false, loading: false });
    }
  },

  // Logout: clear all state and local storage
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, isAuthenticated: false });
  },

  // Rehydrate auth from localStorage when app loads
  initializeAuth: async () => {
    const token = localStorage.getItem('token');
    if (token) {
      set({ token, isAuthenticated: true });
      await useUserStore.getState().fetchUser();
    }
  },
}));

export default useUserStore;
