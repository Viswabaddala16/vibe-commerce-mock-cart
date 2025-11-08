import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

const api = axios.create({ baseURL: API_BASE });

// products
export default {
  getProducts: () => api.get('/products'),
  // cart
  addToCart: (data) => api.post('/cart', data),
  getCart: (params) => api.get('/cart', { params }),
  deleteCartItem: (id) => api.delete(`/cart/${id}`),
  updateCartItem: (id, data) => api.put(`/cart/${id}`, data),
  // checkout
  checkout: (data) => api.post('/checkout', data),
  __axios: api
};
