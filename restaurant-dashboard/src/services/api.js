import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('restaurantToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/profile'),
};

export const restaurantAPI = {
  create: (restaurantData) => api.post('/restaurants', restaurantData),
  getMyRestaurants: () => api.get('/restaurants/my/restaurants'),
  getById: (id) => api.get(`/restaurants/${id}`),
  update: (id, data) => api.put(`/restaurants/${id}`, data),
  toggleStatus: (id) => api.patch(`/restaurants/${id}/toggle-status`),
};

export const menuAPI = {
  create: (menuData) => api.post('/menu', menuData),
  getByRestaurant: (restaurantId) => api.get(`/menu/restaurant/${restaurantId}`),
  update: (id, data) => api.put(`/menu/${id}`, data),
  delete: (id) => api.delete(`/menu/${id}`),
  toggleAvailability: (id) => api.patch(`/menu/${id}/toggle-availability`),
};

export const orderAPI = {
  getRestaurantOrders: (params) => api.get('/orders/restaurant/orders', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  updateStatus: (id, status, note) => api.put(`/orders/${id}/status`, { status, note }),
};

export default api;
