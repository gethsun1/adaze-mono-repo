import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const fetchProducts = () => api.get('/products/');
export const createProduct = (productData) => api.post('/products/', productData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const fetchUsers = () => api.get('/users/list/');
export const loginUser = (credentials) => api.post('/users/login/', credentials);
export const registerUser = (userData) => api.post('/users/register/', userData);
export const fetchMe = () => api.get('/users/me/');

export const createOrder = (orderData) => api.post('/orders/', orderData);
export const fetchMyOrders = () => api.get('/orders/');

export default api;


