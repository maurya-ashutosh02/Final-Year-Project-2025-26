// utils/auth.js
import useUserStore from '../store/userStore';

export const isLoggedIn = () => {
  const token = localStorage.getItem('token');
  return !!token;
};
