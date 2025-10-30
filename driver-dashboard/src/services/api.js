import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('driverToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

export const orderAPI = {
  getAvailableOrders: () => api.get('/orders/driver/available'),
  getMyOrders: (params) => api.get('/orders/driver/orders', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  assignDriver: (id) => api.post(`/orders/${id}/assign`),
  updateStatus: (id, status, note) => api.put(`/orders/${id}/status`, { status, note }),
};

export default api;
