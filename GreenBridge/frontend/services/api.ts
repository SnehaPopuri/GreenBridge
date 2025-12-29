import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (data: any) => api.put('/auth/profile', data)
};

// Products API
export const productsAPI = {
  getAll: (params?: any) => api.get('/products', { params }),
  getById: (id: string) => api.get(`/products/${id}`),
  create: (data: any) => api.post('/products', data),
  update: (id: string, data: any) => api.put(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
  getMyProducts: () => api.get('/products/farmer/my-products')
};

// Cart API
export const cartAPI = {
  get: () => api.get('/cart'),
  add: (data: any) => api.post('/cart/add', data),
  update: (data: any) => api.put('/cart/update', data),
  remove: (productId: string) => api.delete(`/cart/remove/${productId}`),
  clear: () => api.delete('/cart/clear')
};

// Orders API
export const ordersAPI = {
  create: (data: any) => api.post('/orders', data),
  getAll: () => api.get('/orders'),
  getById: (id: string) => api.get(`/orders/${id}`),
  updateStatus: (id: string, status: string) => api.put(`/orders/${id}/status`, { orderStatus: status }),
  getFarmerOrders: () => api.get('/orders/farmer/all')
};

// Favorites API
export const favoritesAPI = {
  getAll: () => api.get('/favorites'),
  add: (productId: string) => api.post('/favorites', { productId }),
  remove: (productId: string) => api.delete(`/favorites/${productId}`),
  check: (productId: string) => api.get(`/favorites/check/${productId}`)
};

// Farmers API
export const farmersAPI = {
  getAll: () => api.get('/farmers'),
  getById: (id: string, params?: any) => api.get(`/farmers/${id}`, { params })
};

// Analytics API
export const analyticsAPI = {
  getFarmerAnalytics: () => api.get('/analytics/farmer')
};

export default api;
