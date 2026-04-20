import api from './api';

const gymService = {
  getAllGyms: (params) => api.get('/gyms', { params }),
  
  getGymById: (id) => api.get(`/gyms/${id}`),
  
  createGym: (gymData) => api.post('/gyms', gymData),
  
  updateGym: (id, gymData) => api.put(`/gyms/${id}`, gymData),
  
  deleteGym: (id) => api.delete(`/gyms/${id}`),
  
  searchGyms: (query) => api.get('/gyms/search', { params: { q: query } }),
  
  getGymsByLocation: (latitude, longitude) => api.get('/gyms/location', { params: { lat: latitude, lng: longitude } }),
  
  rateGym: (id, rating) => api.post(`/gyms/${id}/rate`, { rating }),
  
  getGymReviews: (id) => api.get(`/gyms/${id}/reviews`),
};

export default gymService;
