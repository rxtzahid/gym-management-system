import api from './api';

const userService = {
  getUserProfile: () => api.get('/users/profile'),
  
  updateProfile: (userData) => api.put('/users/profile', userData),
  
  changePassword: (passwordData) => api.post('/users/change-password', passwordData),
  
  uploadProfilePicture: (formData) => api.post('/users/profile-picture', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  
  getMemberships: () => api.get('/users/memberships'),
  
  getAttendanceHistory: (params) => api.get('/users/attendance', { params }),
  
  getAllUsers: (params) => api.get('/users', { params }),
  
  getUserById: (id) => api.get(`/users/${id}`),
  
  deleteUser: (id) => api.delete(`/users/${id}`),
};

export default userService;
