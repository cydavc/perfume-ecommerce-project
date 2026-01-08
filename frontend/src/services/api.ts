import axios from 'axios';

const API_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API
export const authAPI = {
  register: (data: { email: string; password: string; fullName: string; role?: string }) =>
    api.post('/auth/register', data),
  
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  
  getMe: (userId: number) =>
    api.get('/auth/me', { headers: { 'user-id': userId.toString() } }),
};

// Brand API
export const brandAPI = {
  getAll: () => api.get('/brands'),
  
  getOne: (id: number) => api.get(`/brands/${id}`),
  
  create: (data: any) => api.post('/brands', data),
  
  update: (id: number, data: any) => api.put(`/brands/${id}`, data),
  
  delete: (id: number) => api.delete(`/brands/${id}`),
};

// Perfume API
export const perfumeAPI = {
  getAll: () => api.get('/perfumes'),
  
  getOne: (id: number) => api.get(`/perfumes/${id}`),
  
  create: (data: any) => api.post('/perfumes', data),
  
  update: (id: number, data: any) => api.put(`/perfumes/${id}`, data),
  
  delete: (id: number) => api.delete(`/perfumes/${id}`),
};

// Order API
export const orderAPI = {
  getAll: () => api.get('/orders'),
  
  getByUser: (userId: number) => api.get(`/orders/user/${userId}`),
  
  getOne: (id: number) => api.get(`/orders/${id}`),
  
  create: (data: {
    userId: number;
    perfumeIds: number[];
    totalPrice: string | number;
    shippingAddress: string;
    notes?: string;
  }) => api.post('/orders', data),
  
  updateStatus: (id: number, status: string) =>
    api.put(`/orders/${id}/status`, { status }),
  
  delete: (id: number) => api.delete(`/orders/${id}`),
};

export default api;