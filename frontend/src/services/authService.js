import api from './api';

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  registerOwner: (data) => api.post('/auth/register-owner', data),
  getMe: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
  activate: (token) => api.post('/auth/activate', { token }),
  changePassword: (data) => api.put('/auth/change-password', data),
};

export const setToken = (token) => {
  localStorage.setItem('token', token);
};

export const getToken = () => localStorage.getItem('token');

export const removeToken = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => !!getToken();

export const isOwner = () => {
  const user = getUser();
  return user && user.role === 'owner';
};