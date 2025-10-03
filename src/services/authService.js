// src/services/authService.js
import { authAPI } from './api';

// Save user data after login/signup
const saveUser = (userData) => {
  localStorage.setItem('token', userData.token);
  localStorage.setItem('user', JSON.stringify({
    _id: userData._id,
    name: userData.name,
    email: userData.email
  }));
};

// Get current user (from localStorage)
export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

// Signup with backend
export const signup = async (name, email, password) => {
  const response = await authAPI.signup({ name, email, password });
  saveUser(response.data);
  return response.data;
};

// Login with backend
export const login = async (email, password) => {
  const response = await authAPI.login({ email, password });
  saveUser(response.data);
  return response.data;
};

// Logout
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Forgot password (mock for now — you can connect to backend later)
export const forgotPassword = async (email) => {
  // In real app: call backend API
  console.log('Forgot password requested for:', email);
  return true;
};