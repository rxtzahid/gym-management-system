import api from './api';

const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  
  register: (userData) => api.post('/auth/register', userData),
  
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },
  
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  
  setAuthToken: (token) => {
    if (token) {
      localStorage.setItem('authToken', token);
    }
  },
  
  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
  },
  
  refreshToken: () => api.post('/auth/refresh-token'),
  
  verifyEmail: (token) => api.post('/auth/verify-email', { token }),
  
  resetPassword: (email) => api.post('/auth/reset-password', { email }),
};

export default authService;
